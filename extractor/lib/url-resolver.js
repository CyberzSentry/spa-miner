'use strict';

/**
 * URL resolution helpers for AST nodes.
 *
 * Three public functions are exported:
 *   extractUrlString  — Phase 1: pull a static string out of a var initialiser
 *   extractUrlTemplate — Phase 2b: build a path template (replaces runtime vars with {param})
 *   resolveUrl        — Phase 2: resolve the first arg of an http.METHOD() call
 */

const _generate = require('@babel/generator');
const generate  = _generate.default || _generate;
const t         = require('@babel/types');

// ── Public ────────────────────────────────────────────────────────────────────

/**
 * Try to extract a plain URL string from a variable initialiser node.
 * Returns the string, or null if the node is not a URL-like expression.
 *
 * Handles:
 *   "https://example.com/path"               → the string itself
 *   config.apiBaseUrl + "/path"              → "<apiBaseUrl>/path"
 *   (config.apiBaseUrl + "/a") + "/b"        → "<apiBaseUrl>/a/b"  (recursive)
 */
function extractUrlString(node) {
  if (!node) return null;

  if (t.isStringLiteral(node)) return node.value;

  if (t.isBinaryExpression(node, { operator: '+' }) && t.isStringLiteral(node.right)) {
    const leftStr = extractUrlString(node.left);
    if (leftStr !== null) return leftStr + node.right.value;

    // something.apiBaseUrl + "/path"
    if (
      t.isMemberExpression(node.left) &&
      t.isIdentifier(node.left.property, { name: 'apiBaseUrl' })
    ) {
      return '<apiBaseUrl>' + node.right.value;
    }
  }

  return null;
}

/**
 * Build a URL path template from a node, replacing runtime variable references
 * with `{param}`. Used for the `.send()` pattern where URLs are built via concat.
 *
 *   "/orgs/" + orgId + "/users/" + userId  →  /orgs/{param}/users/{param}
 */
function extractUrlTemplate(node) {
  if (!node) return '';

  if (t.isStringLiteral(node)) return node.value;

  if (t.isTemplateLiteral(node)) {
    let result = '';
    for (let i = 0; i < node.quasis.length; i++) {
      result += node.quasis[i].value.cooked || '';
      if (i < node.expressions.length) result += '{param}';
    }
    return result;
  }

  if (t.isBinaryExpression(node, { operator: '+' })) {
    return extractUrlTemplate(node.left) + extractUrlTemplate(node.right);
  }

  if (t.isIdentifier(node) || t.isMemberExpression(node) || t.isCallExpression(node)) {
    return '{param}';
  }

  return generate(node).code.slice(0, 40);
}

/**
 * Resolve the URL argument of an `this.http.METHOD(url, ...)` call to a string.
 *
 * Resolution order:
 *   Identifier        → look up in urlVarMap (Phase 1 results)
 *   StringLiteral     → the literal value
 *   this.url          → search enclosing scopes for `this.url = X` assignment
 *   BinaryExpr (+)    → concatenate left and right recursively
 *   anything else     → generate source text as fallback
 *
 * @param {import('@babel/types').Node} node
 * @param {import('@babel/traverse').NodePath} nodePath
 * @param {Map<string, string>} urlVarMap
 */
function resolveUrl(node, nodePath, urlVarMap) {
  if (!node) return '<unknown>';

  if (t.isIdentifier(node)) {
    return urlVarMap.get(node.name) || `<var:${node.name}>`;
  }

  if (t.isStringLiteral(node)) {
    return node.value;
  }

  if (isThisUrl(node)) {
    return findThisUrlInScope(nodePath) || 'this.url';
  }

  // Template literal: `/api/users/${id}`  →  /api/users/{param}
  if (t.isTemplateLiteral(node)) {
    return extractUrlTemplate(node);
  }

  if (t.isBinaryExpression(node, { operator: '+' })) {
    return resolveUrl(node.left, nodePath, urlVarMap) +
           resolveUrl(node.right, nodePath, urlVarMap);
  }

  return generate(node).code.slice(0, 150);
}

// ── Private ───────────────────────────────────────────────────────────────────

function isThisUrl(node) {
  return (
    t.isMemberExpression(node) &&
    t.isThisExpression(node.object) &&
    t.isIdentifier(node.property, { name: 'url' })
  );
}

/**
 * Walk up the path tree from an HTTP call to find `this.url = X` in the
 * enclosing class scope. Angular services assign the base URL in the constructor.
 */
function findThisUrlInScope(callPath) {
  let current = callPath.parentPath;

  while (current) {
    if (t.isFunction(current.node) || t.isArrowFunctionExpression(current.node)) {
      const found = findThisUrlAssignment(current);
      if (found) return found;
    }
    current = current.parentPath;
  }

  return null;
}

function findThisUrlAssignment(fnPath) {
  let result = null;

  fnPath.traverse({
    AssignmentExpression(inner) {
      if (result) return;
      const { left, right } = inner.node;
      if (
        t.isMemberExpression(left) &&
        t.isThisExpression(left.object) &&
        t.isIdentifier(left.property, { name: 'url' })
      ) {
        result = extractUrlString(right);
      }
    },
  });

  return result;
}

module.exports = { extractUrlString, extractUrlTemplate, resolveUrl };
