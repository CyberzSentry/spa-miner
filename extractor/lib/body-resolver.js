'use strict';

/**
 * Body description and field-tracing helpers.
 *
 * Two public functions are exported:
 *   describeNode        — produce a human-readable description of a body AST node
 *   extractOptions      — pull `params` and `headers` from an options object node
 *   resolveToObjectKeys — Phase 3: trace a body variable back to its field names
 */

const _generate = require('@babel/generator');
const generate  = _generate.default || _generate;
const t         = require('@babel/types');

// ── Public ────────────────────────────────────────────────────────────────────

/**
 * Produce a human-readable description of a request body AST node.
 *
 *   null / false           → "null" / "false"
 *   !0 / !1 (minifier)    → "true" / "false"
 *   identifier             → "<var:name>"
 *   object literal         → "{ key1, key2, ... }"
 *   new Ctor(...)          → "<new Ctor(...)>"
 *   anything else          → generated source text (truncated)
 */
function describeNode(node) {
  if (!node) return null;

  if (t.isNullLiteral(node))    return 'null';
  if (t.isBooleanLiteral(node)) return String(node.value);

  // Minifier encoding: !0 = true, !1 = false
  if (t.isUnaryExpression(node, { operator: '!' }) && t.isNumericLiteral(node.argument)) {
    return node.argument.value === 0 ? 'true' : 'false';
  }

  if (t.isIdentifier(node))       return `<var:${node.name}>`;
  if (t.isObjectExpression(node)) return `{ ${objectKeyNames(node).join(', ')} }`;

  if (t.isNewExpression(node)) {
    const ctorName = t.isIdentifier(node.callee)
      ? node.callee.name
      : generate(node.callee).code.slice(0, 20);
    return `<new ${ctorName}(...)>`;
  }

  return generate(node).code.slice(0, 100);
}

/**
 * Extract `params` and `headers` from an HTTP options argument object.
 * Returns an object with optional `params` and `headers` string fields.
 */
function extractOptions(node) {
  const result = {};
  if (!t.isObjectExpression(node)) return result;

  for (const prop of node.properties) {
    if (!t.isObjectProperty(prop)) continue;
    const key = t.isIdentifier(prop.key) ? prop.key.name : (prop.key.value || '');
    if (key === 'params')  result.params  = describeNode(prop.value);
    if (key === 'headers') result.headers = generate(prop.value).code.slice(0, 200);
  }

  return result;
}

/**
 * Resolve a body argument to a list of field name strings, or null on failure.
 *
 * Handles four node shapes:
 *   ObjectExpression          → extract keys directly
 *   Identifier                → look up var definition in the enclosing function
 *   CallExpression(this.X())  → locate method X in the same class IIFE, trace returns
 *   CallExpression(other)     → collect keys from all ObjectExpression arguments
 *                               (covers Babel spread helpers: _objectSpread(…))
 *   LogicalExpression(&&)     → take the right operand (conditional spread pattern)
 *
 * @param {import('@babel/types').Node} node
 * @param {import('@babel/traverse').NodePath|null} callerPath
 * @param {number} depth — recursion depth guard (max 6)
 */
function resolveToObjectKeys(node, callerPath, depth) {
  if (depth > 6 || !node) return null;

  if (t.isObjectExpression(node)) {
    return objectKeyNames(node);
  }

  if (t.isIdentifier(node)) {
    const init = findLocalVarInit(node.name, callerPath);
    return init ? resolveToObjectKeys(init, callerPath, depth + 1) : null;
  }

  if (isThisMethodCall(node)) {
    return resolveThisMethodCall(node.callee.property.name, callerPath, depth);
  }

  if (t.isCallExpression(node)) {
    return collectKeysFromArgs(node.arguments, callerPath, depth);
  }

  if (t.isLogicalExpression(node, { operator: '&&' })) {
    return resolveToObjectKeys(node.right, callerPath, depth + 1);
  }

  return null;
}

// ── Private ───────────────────────────────────────────────────────────────────

function objectKeyNames(node) {
  return node.properties
    .filter(p => t.isObjectProperty(p) || t.isObjectMethod(p))
    .map(p => (t.isIdentifier(p.key) ? p.key.name : String(p.key.value)))
    .filter(Boolean);
}

function isThisMethodCall(node) {
  return (
    t.isCallExpression(node) &&
    t.isMemberExpression(node.callee) &&
    t.isThisExpression(node.callee.object) &&
    t.isIdentifier(node.callee.property)
  );
}

function collectKeysFromArgs(args, callerPath, depth) {
  const keys = new Set();
  for (const arg of args) {
    const k = resolveToObjectKeys(arg, callerPath, depth + 1);
    if (k) k.forEach(key => keys.add(key));
  }
  return keys.size > 0 ? [...keys] : null;
}

/**
 * Find the initialiser of a local variable in the nearest enclosing function.
 *   `var body = { ... }; service.create(body)` → returns the ObjectExpression
 */
function findLocalVarInit(name, fromPath) {
  if (!fromPath) return null;

  let fnPath = fromPath;
  while (fnPath && !t.isFunction(fnPath.node)) fnPath = fnPath.parentPath;
  if (!fnPath) return null;

  let found = null;
  fnPath.traverse({
    VariableDeclarator(inner) {
      if (found || !t.isIdentifier(inner.node.id, { name })) return;
      if (inner.node.init) found = inner.node.init;
    },
  });

  return found;
}

/**
 * Resolve `this.methodName()` by locating the method in the nearest enclosing
 * IIFE that wraps the caller, then collecting its return object field names.
 *
 * Scoped per IIFE so `createRequest` in component A won't bleed into component B.
 */
function resolveThisMethodCall(methodName, callerPath, depth) {
  if (!callerPath) return null;
  let current = callerPath.parentPath;

  while (current) {
    if (isIIFE(current.node)) {
      const returnNodes = findMethodReturnNodes(current, methodName);
      if (returnNodes?.length > 0) {
        const keys = new Set();
        for (const ret of returnNodes) {
          const k = resolveToObjectKeys(ret, null, depth + 1);
          if (k) k.forEach(key => keys.add(key));
        }
        return keys.size > 0 ? [...keys] : null;
      }
    }
    current = current.parentPath;
  }

  return null;
}

function isIIFE(node) {
  return t.isCallExpression(node) && t.isFunctionExpression(node.callee);
}

/**
 * Within an IIFE path, find the _createClass descriptor for `methodName` and
 * return the arguments of all its return statements.
 */
function findMethodReturnNodes(iifePath, methodName) {
  let returnNodes = null;

  iifePath.traverse({
    ObjectExpression(inner) {
      if (returnNodes) return;
      const { properties } = inner.node;

      const hasMatchingKey = properties.some(
        p =>
          t.isObjectProperty(p) &&
          t.isIdentifier(p.key, { name: 'key' }) &&
          t.isStringLiteral(p.value, { value: methodName }),
      );
      if (!hasMatchingKey) return;

      const valueProp = properties.find(
        p =>
          t.isObjectProperty(p) &&
          t.isIdentifier(p.key, { name: 'value' }) &&
          t.isFunction(p.value),
      );
      if (valueProp) returnNodes = collectReturnValues(valueProp.value);
    },
  });

  return returnNodes;
}

/**
 * Collect the argument of every ReturnStatement in a function body,
 * without descending into nested function definitions.
 */
function collectReturnValues(fnNode) {
  const FUNCTION_NODE_TYPES = new Set([
    'FunctionExpression',
    'FunctionDeclaration',
    'ArrowFunctionExpression',
  ]);

  const returns = [];

  function walk(node) {
    if (!node || typeof node !== 'object') return;

    if (node.type === 'ReturnStatement') {
      if (node.argument) returns.push(node.argument);
      return;
    }

    if (FUNCTION_NODE_TYPES.has(node.type)) return; // don't descend into nested functions

    for (const val of Object.values(node)) {
      if (Array.isArray(val)) {
        val.forEach(v => v && typeof v === 'object' && v.type && walk(v));
      } else if (val && typeof val === 'object' && val.type) {
        walk(val);
      }
    }
  }

  if (fnNode.body) walk(fnNode.body);
  return returns;
}

/**
 * If `node` is a `JSON.stringify(expr)` call, return the inner `expr` node.
 * Returns null for anything else.
 *
 * Useful for fetch/XHR bodies where the payload is serialised before sending:
 *   fetch(url, { body: JSON.stringify({ name, email }) })
 *   →  body: JSON.stringify(...)  →  unwrap  →  { name, email }
 */
function unwrapJsonStringify(node) {
  if (
    t.isCallExpression(node) &&
    t.isMemberExpression(node.callee) &&
    t.isIdentifier(node.callee.object,   { name: 'JSON' }) &&
    t.isIdentifier(node.callee.property, { name: 'stringify' }) &&
    node.arguments.length > 0
  ) {
    return node.arguments[0];
  }
  return null;
}

module.exports = { describeNode, extractOptions, resolveToObjectKeys, unwrapJsonStringify };
