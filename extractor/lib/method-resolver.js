'use strict';

/**
 * Finds the service method name that encloses an HTTP call site.
 *
 * Handles three compiled class formats emitted by Angular/webpack:
 *
 *  1. Babel _createClass() descriptor  (Angular Babel / webpack 4 output):
 *       _createClass(T, [{ key: 'methodName', value: function() { … } }])
 *     The HTTP call lives inside the `value` function. We look sideways at the
 *     sibling `key` property of the same descriptor object to get the real name.
 *
 *  2. Native ES6 class syntax  (webpack 5 / modern output):
 *       class Foo { methodName() { … } }
 *     The enclosing ClassMethod node carries the key directly.
 *
 *  3. Named function declaration / expression:
 *       function methodName() { … }
 */

const t = require('@babel/types');

// ── Public ────────────────────────────────────────────────────────────────────

/**
 * Walk up from `callPath` and return the name of the nearest enclosing
 * named method or function. Returns null if none is found.
 *
 * @param {import('@babel/traverse').NodePath} callPath
 * @returns {string|null}
 */
function findEnclosingMethodName(callPath) {
  let current = callPath.parentPath;

  while (current) {
    const { node } = current;

    if (t.isClassMethod(node) || t.isClassPrivateMethod(node)) {
      return keyName(node.key);
    }

    if (t.isObjectMethod(node)) {
      return keyName(node.key);
    }

    if (t.isObjectProperty(node)) {
      const name = keyName(node.key);
      // When inside the `value` slot of a _createClass descriptor, the real
      // method name is in the sibling `key` property of the same object.
      if (name === 'value') {
        const sibling = findSiblingKeyProp(current.parentPath);
        if (sibling) return sibling;
      }
      return name;
    }

    if (isNamedFunction(node)) {
      return node.id.name;
    }

    current = current.parentPath;
  }

  return null;
}

// ── Private ───────────────────────────────────────────────────────────────────

function keyName(key) {
  if (t.isIdentifier(key))    return key.name;
  if (t.isStringLiteral(key)) return key.value;
  return null;
}

function isNamedFunction(node) {
  return (
    (t.isFunctionDeclaration(node) || t.isFunctionExpression(node)) &&
    node.id !== null && node.id !== undefined
  );
}

/**
 * In a _createClass descriptor `{ key: 'name', value: fn }`, find the
 * sibling `key` property and return its string value.
 */
function findSiblingKeyProp(parentPath) {
  if (!parentPath || !t.isObjectExpression(parentPath.node)) return null;

  const keyProp = parentPath.node.properties.find(
    p =>
      t.isObjectProperty(p) &&
      t.isIdentifier(p.key, { name: 'key' }) &&
      t.isStringLiteral(p.value),
  );

  return keyProp ? keyProp.value.value : null;
}

module.exports = { findEnclosingMethodName };
