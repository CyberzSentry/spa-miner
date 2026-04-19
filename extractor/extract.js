#!/usr/bin/env node
'use strict';

/**
 * SPA API Extractor
 *
 * Parses a compiled Angular/React bundle with sequential passes:
 *
 *   Phase 1  — Collect module-level URL variable definitions
 *   Phase 2  — Extract Angular HttpClient calls   (this.http.METHOD())
 *   Phase 2b — Extract custom send() calls        (service.send("METHOD", "/path", …))
 *   Phase 2c — Extract native fetch() calls       (fetch(url, { method, body, headers }))
 *   Phase 2d — Extract XMLHttpRequest calls       (xhr.open("METHOD", url) + xhr.send(body))
 *   Phase 2e — Extract jQuery $.ajax() calls      ($.ajax({ url, method/type, data }))
 *   Phase 3  — Resolve opaque body variables      (<var:x>  →  { field1, field2 })
 *
 * Usage:
 *   node extract.js <bundle.js>         # human-readable table + saves api-calls.json
 *   node extract.js <bundle.js> --json  # JSON only (pipe-friendly)
 */

const { parse }    = require('@babel/parser');
const _traverse    = require('@babel/traverse');
const traverse     = _traverse.default || _traverse;
const _generate    = require('@babel/generator');
const generate     = _generate.default || _generate;
const t            = require('@babel/types');
const fs           = require('fs');
const path         = require('path');

const { extractUrlString, extractUrlTemplate, resolveUrl } = require('./lib/url-resolver');
const { findEnclosingMethodName }                          = require('./lib/method-resolver');
const { describeNode, extractOptions, resolveToObjectKeys, unwrapJsonStringify } = require('./lib/body-resolver');
const { prettyPrint }                                      = require(path.join(__dirname, '../lib/format'));

// ── Logging ───────────────────────────────────────────────────────────────────

const log = (msg) => process.stderr.write(msg + '\n');

// ── Entry point ───────────────────────────────────────────────────────────────

function main() {
  const bundlePath = process.argv[2];
  const jsonOnly   = process.argv.includes('--json');
  const pretty     = process.argv.includes('--pretty');

  if (!bundlePath) {
    process.stderr.write('Usage: node extract.js <bundle.js> [--json]\n');
    process.exit(1);
  }

  const code = fs.readFileSync(bundlePath, 'utf-8');
  log(`Parsing ${bundlePath} (${(code.length / 1024 / 1024).toFixed(1)} MB)...`);

  const ast = parse(code, {
    sourceType:                 'unambiguous',
    allowImportExportEverywhere: true,
    allowReturnOutsideFunction:  true,
    errorRecovery:               true,
  });

  log('AST built. Collecting URL variable definitions...');

  const urlVarMap = collectUrlVars(ast);
  log(`  Found ${urlVarMap.size} URL variable definitions.`);

  const results = [
    ...extractHttpClientCalls(ast, urlVarMap),
    ...extractSendCalls(ast),
    ...extractFetchCalls(ast, urlVarMap),
    ...extractXhrCalls(ast, urlVarMap),
    ...extractJQueryAjaxCalls(ast, urlVarMap),
  ];

  log(`Found ${results.length} API calls.`);

  traceOpaqueBodies(ast, results);

  log('');
  outputResults(results, bundlePath, { jsonOnly, pretty });
}

// ── Phase 1: URL variable collection ─────────────────────────────────────────

/**
 * Scan for module-level variable declarations that initialise to URL strings.
 * Pattern: `var nD = config.apiBaseUrl + '/endpoint'`
 *
 * @param {import('@babel/types').File} ast
 * @returns {Map<string, string>} varName → resolved URL string
 */
function collectUrlVars(ast) {
  const urlVarMap = new Map();

  traverse(ast, {
    VariableDeclarator(nodePath) {
      const { id, init } = nodePath.node;
      if (!t.isIdentifier(id) || !init) return;
      const urlStr = extractUrlString(init);
      if (urlStr !== null) urlVarMap.set(id.name, urlStr);
    },
  });

  return urlVarMap;
}

// ── Phase 2: Angular HttpClient calls ────────────────────────────────────────

const HTTP_METHODS = new Set(['get', 'post', 'put', 'patch', 'delete']);

/**
 * Find all `this.http.METHOD(url, options?)` calls — the Angular HttpClient pattern.
 *
 * @returns {ApiCall[]}
 */
function extractHttpClientCalls(ast, urlVarMap) {
  const results = [];

  traverse(ast, {
    CallExpression(nodePath) {
      const { callee, arguments: args } = nodePath.node;
      if (!isHttpClientCall(callee)) return;

      const httpMethod = callee.property.name.toUpperCase();
      const optionsIdx = ['GET', 'DELETE'].includes(httpMethod) ? 1 : 2;
      const options    = args[optionsIdx] ? extractOptions(args[optionsIdx]) : {};

      let body = null;
      if (['POST', 'PUT', 'PATCH'].includes(httpMethod) && args.length >= 2) {
        body = describeNode(args[1]);
      }

      results.push(makeApiCall({
        method:        httpMethod,
        url:           resolveUrl(args[0], nodePath, urlVarMap),
        serviceMethod: findEnclosingMethodName(nodePath),
        body,
        params:        options.params,
        headers:       options.headers,
        line:          nodePath.node.loc?.start.line,
      }));
    },
  });

  return results;
}

function isHttpClientCall(callee) {
  return (
    t.isMemberExpression(callee) &&
    t.isMemberExpression(callee.object) &&
    t.isThisExpression(callee.object.object) &&
    t.isIdentifier(callee.object.property, { name: 'http' }) &&
    t.isIdentifier(callee.property) &&
    HTTP_METHODS.has(callee.property.name)
  );
}

// ── URL validity guard ────────────────────────────────────────────────────────

/**
 * Return true only when a resolved URL string looks like an actual HTTP path.
 * Rejects regex patterns, DOM property names, event names, and other non-URL
 * strings that analytics / tracking code occasionally passes to fetch() / XHR.
 */
function isApiLikeUrl(url) {
  if (!url || typeof url !== 'string') return false;
  if (url.startsWith('http://') || url.startsWith('https://')) return true;
  if (url.startsWith('/'))           return true;
  if (url.startsWith('<apiBaseUrl>')) return true;
  if (url.startsWith('<var:'))       return true;
  // {param}/rest  →  runtime-variable prefix followed by a path segment
  if (url.startsWith('{param}') && url.includes('/')) return true;
  return false;
}

// ── Phase 2b: Custom send("METHOD", "/path", …) calls ────────────────────────

const SEND_METHODS = new Set(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD']);

/**
 * Find all `service.send("METHOD", "/path", body?, authed?)` calls.
 * Used by Bitwarden-style custom API service wrappers.
 *
 * @returns {ApiCall[]}
 */
function extractSendCalls(ast) {
  const results = [];

  traverse(ast, {
    CallExpression(nodePath) {
      const { callee, arguments: args } = nodePath.node;
      if (!isSendCall(callee, args)) return;

      const httpMethod = args[0].value.toUpperCase();
      const url        = extractUrlTemplate(args[1]);

      if (!isApiLikeUrl(url)) return;

      let body = null;
      if (['POST', 'PUT', 'PATCH'].includes(httpMethod) && args[2]) {
        const described = describeNode(args[2]);
        if (described !== 'null' && described !== 'false') body = described;
      }

      results.push(makeApiCall({
        method:        httpMethod,
        url,
        serviceMethod: findEnclosingMethodName(nodePath),
        body,
        auth:          args[3] ? parseAuthFlag(args[3]) : undefined,
        line:          nodePath.node.loc?.start.line,
      }));
    },
  });

  return results;
}

function isSendCall(callee, args) {
  return (
    t.isMemberExpression(callee) &&
    t.isIdentifier(callee.property, { name: 'send' }) &&
    args.length >= 2 &&
    t.isStringLiteral(args[0]) &&
    SEND_METHODS.has(args[0].value.toUpperCase())
  );
}

function parseAuthFlag(node) {
  if (t.isBooleanLiteral(node)) {
    return node.value ? 'required' : 'none';
  }
  // Minifier encoding: !0 = true (required), !1 = false (none)
  if (t.isUnaryExpression(node, { operator: '!' }) && t.isNumericLiteral(node.argument)) {
    return node.argument.value === 0 ? 'required' : 'none';
  }
  return undefined;
}

// ── Phase 2c: Native fetch() calls ───────────────────────────────────────────

const STANDARD_METHODS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']);

/**
 * Find all `fetch(url, options?)` calls — the browser-native fetch API.
 * Also matches `window.fetch(...)` and `globalThis.fetch(...)`.
 *
 * Extracts method, body, and headers from the inline options object.
 * When the body is `JSON.stringify(expr)`, the outer stringify is stripped so
 * the inner shape is reported instead.
 *
 * @returns {ApiCall[]}
 */
function extractFetchCalls(ast, urlVarMap) {
  const results = [];

  traverse(ast, {
    CallExpression(nodePath) {
      const { callee, arguments: args } = nodePath.node;
      if (!isFetchCall(callee) || args.length === 0) return;

      const url     = resolveUrl(args[0], nodePath, urlVarMap);
      if (!isApiLikeUrl(url)) return;

      const options = parseFetchOptions(args[1]);

      results.push(makeApiCall({
        method:           options.method,
        url,
        serviceMethod:    findEnclosingMethodName(nodePath),
        body:             options.body,
        headers:          options.headers,
        graphqlOperation: options.graphqlOperation,
        line:             nodePath.node.loc?.start.line,
      }));
    },
  });

  return results;
}

function isFetchCall(callee) {
  if (t.isIdentifier(callee, { name: 'fetch' })) return true;
  return (
    t.isMemberExpression(callee) &&
    t.isIdentifier(callee.property, { name: 'fetch' }) &&
    t.isIdentifier(callee.object) &&
    ['window', 'globalThis', 'self'].includes(callee.object.name)
  );
}

function parseFetchOptions(optsNode) {
  let method          = 'GET';
  let body            = null;
  let headers         = null;
  let graphqlOperation = null;

  if (!optsNode || !t.isObjectExpression(optsNode)) return { method, body, headers, graphqlOperation };

  for (const prop of optsNode.properties) {
    if (!t.isObjectProperty(prop)) continue;
    const key = t.isIdentifier(prop.key) ? prop.key.name : prop.key.value;

    if (key === 'method') {
      if (t.isStringLiteral(prop.value)) {
        method = prop.value.value.toUpperCase();
      } else {
        // Computed method (e.g. `o.method || "GET"`) — flag rather than silently default
        method = 'UNKNOWN';
      }
    } else if (key === 'body') {
      const inner    = unwrapJsonStringify(prop.value);
      const bodyNode = inner ?? prop.value;
      if (t.isObjectExpression(bodyNode) && isGraphQLBody(bodyNode)) {
        graphqlOperation = extractGraphQLInfo(bodyNode);
        body = graphqlOperation
          ? `GraphQL ${graphqlOperation.type}: ${graphqlOperation.name}`
          : 'GraphQL operation';
      } else {
        body = describeNode(bodyNode);
        if (body === 'null' || body === 'undefined') body = null;
      }
    } else if (key === 'headers') {
      headers = generate(prop.value).code.slice(0, 200);
    }
  }

  return { method, body, headers, graphqlOperation };
}

/**
 * Return true when an object expression is a GraphQL request body
 * (has a `query` or `operationName` property).
 */
function isGraphQLBody(objNode) {
  return objNode.properties.some(p => {
    if (!t.isObjectProperty(p)) return false;
    const key = t.isIdentifier(p.key) ? p.key.name : p.key?.value;
    return key === 'query' || key === 'operationName';
  });
}

/**
 * Extract the operation type and name from a GraphQL request body object.
 * Checks `operationName` first, then parses the `query` string/template.
 * Returns `{ type, name }` or null.
 */
function extractGraphQLInfo(objNode) {
  let operationName = null;
  let queryStr      = null;

  for (const prop of objNode.properties) {
    if (!t.isObjectProperty(prop)) continue;
    const key = t.isIdentifier(prop.key) ? prop.key.name : prop.key?.value;

    if (key === 'operationName' && t.isStringLiteral(prop.value)) {
      operationName = prop.value.value;
    }
    if (key === 'query') {
      if (t.isStringLiteral(prop.value)) {
        queryStr = prop.value.value;
      } else if (t.isTemplateLiteral(prop.value)) {
        queryStr = prop.value.quasis[0]?.value?.cooked || '';
      }
    }
  }

  if (operationName) return { type: 'operation', name: operationName };

  if (queryStr) {
    const match = queryStr.match(/^\s*(query|mutation|subscription)\s+([A-Za-z_][A-Za-z0-9_]*)/);
    if (match) return { type: match[1], name: match[2] };

    const anonMatch = queryStr.match(/^\s*(query|mutation|subscription)\b/);
    if (anonMatch) return { type: anonMatch[1], name: '(anonymous)' };
  }

  return null;
}

// ── Phase 2d: XMLHttpRequest calls ───────────────────────────────────────────

/**
 * Find all `xhr.open("METHOD", url)` call sites — the XMLHttpRequest pattern.
 *
 * The method and URL come from `.open()`. The body comes from the matching
 * `.send(body)` call on the same receiver variable within the same function
 * scope. Request headers from `.setRequestHeader(name, value)` are also collected.
 *
 * Limitation: only handles cases where the XHR object is held in a simple
 * local variable (Identifier), not a class property like `this.xhr`.
 *
 * @returns {ApiCall[]}
 */
function extractXhrCalls(ast, urlVarMap) {
  const results = [];

  traverse(ast, {
    CallExpression(nodePath) {
      const { callee, arguments: args } = nodePath.node;
      if (!isXhrOpenCall(callee, args)) return;

      const httpMethod   = args[0].value.toUpperCase();
      const url          = resolveUrl(args[1], nodePath, urlVarMap);
      if (!isApiLikeUrl(url)) return;

      const receiverName = t.isIdentifier(callee.object) ? callee.object.name : null;

      let body    = null;
      let headers = null;

      if (receiverName) {
        const fnPath = enclosingFunctionPath(nodePath);
        if (fnPath) {
          body    = findXhrSendBody(fnPath, receiverName);
          headers = findXhrHeaders(fnPath, receiverName);
        }
      }

      results.push(makeApiCall({
        method:        httpMethod,
        url,
        serviceMethod: findEnclosingMethodName(nodePath),
        body,
        headers,
        line:          nodePath.node.loc?.start.line,
      }));
    },
  });

  return results;
}

function isXhrOpenCall(callee, args) {
  return (
    t.isMemberExpression(callee) &&
    t.isIdentifier(callee.property, { name: 'open' }) &&
    args.length >= 2 &&
    t.isStringLiteral(args[0]) &&
    STANDARD_METHODS.has(args[0].value.toUpperCase())
  );
}

/** Walk up from `nodePath` to the nearest enclosing function. */
function enclosingFunctionPath(nodePath) {
  let current = nodePath.parentPath;
  while (current) {
    if (t.isFunction(current.node)) return current;
    current = current.parentPath;
  }
  return null;
}

/**
 * Within `fnPath`, find the first `receiverName.send(body)` call and return
 * a description of its body argument.
 */
function findXhrSendBody(fnPath, receiverName) {
  let body = null;

  fnPath.traverse({
    CallExpression(inner) {
      if (body !== null) return;
      const { callee, arguments: args } = inner.node;
      if (
        t.isMemberExpression(callee) &&
        t.isIdentifier(callee.object,   { name: receiverName }) &&
        t.isIdentifier(callee.property, { name: 'send' }) &&
        args.length > 0
      ) {
        const inner_ = unwrapJsonStringify(args[0]);
        const described = describeNode(inner_ ?? args[0]);
        if (described && described !== 'null' && described !== 'undefined') {
          body = described;
        }
      }
    },
  });

  return body;
}

/**
 * Within `fnPath`, collect all `receiverName.setRequestHeader(name, value)`
 * calls and return them as a comma-separated `"Name: value"` string.
 */
function findXhrHeaders(fnPath, receiverName) {
  const headers = [];

  fnPath.traverse({
    CallExpression(inner) {
      const { callee, arguments: args } = inner.node;
      if (
        t.isMemberExpression(callee) &&
        t.isIdentifier(callee.object,   { name: receiverName }) &&
        t.isIdentifier(callee.property, { name: 'setRequestHeader' }) &&
        args.length >= 2
      ) {
        const name  = t.isStringLiteral(args[0]) ? args[0].value : describeNode(args[0]);
        const value = t.isStringLiteral(args[1]) ? args[1].value : describeNode(args[1]);
        if (name) headers.push(`${name}: ${value}`);
      }
    },
  });

  return headers.length > 0 ? headers.join(', ') : null;
}

// ── Phase 2e: jQuery $.ajax() calls ──────────────────────────────────────────

/**
 * Find all `anything.ajax({ url, method/type, data })` calls.
 *
 * The discriminator is strong: the callee method must be `ajax` AND the first
 * argument must be an object with a `url` property that passes the URL guard.
 * jQuery uses `type` for the HTTP method in older versions, `method` in newer.
 * The payload is typically in `data`.
 *
 * @returns {ApiCall[]}
 */
function extractJQueryAjaxCalls(ast, urlVarMap) {
  const results = [];

  traverse(ast, {
    CallExpression(nodePath) {
      const { callee, arguments: args } = nodePath.node;

      if (
        !t.isMemberExpression(callee) ||
        !t.isIdentifier(callee.property, { name: 'ajax' }) ||
        args.length === 0 ||
        !t.isObjectExpression(args[0])
      ) return;

      const result = parseAjaxOptions(args[0], nodePath, urlVarMap);
      if (result) results.push(makeApiCall(result));
    },
  });

  return results;
}

function parseAjaxOptions(optsNode, nodePath, urlVarMap) {
  let url    = null;
  let method = 'GET';
  let body   = null;

  for (const prop of optsNode.properties) {
    if (!t.isObjectProperty(prop)) continue;
    const key = t.isIdentifier(prop.key) ? prop.key.name : prop.key?.value;

    if (key === 'url') {
      url = resolveUrl(prop.value, nodePath, urlVarMap);
    } else if ((key === 'method' || key === 'type') && t.isStringLiteral(prop.value)) {
      method = prop.value.value.toUpperCase();
    } else if (key === 'data') {
      const inner = unwrapJsonStringify(prop.value);
      body = describeNode(inner ?? prop.value);
      if (body === 'null' || body === 'undefined') body = null;
    }
  }

  if (!url || !isApiLikeUrl(url)) return null;

  return {
    method,
    url,
    serviceMethod: findEnclosingMethodName(nodePath),
    body,
    line: nodePath.node.loc?.start.line,
  };
}

// ── Phase 3: Opaque body resolution ──────────────────────────────────────────

/**
 * For any call where the body is an opaque variable (`<var:e>`), find callers
 * of that service method and resolve the argument back to its object field names.
 *
 * Mutates `results` in place — replaces `<var:x>` with `{ field1, field2, … }`.
 */
function traceOpaqueBodies(ast, results) {
  const opaqueMethodNames = new Set(
    results
      .filter(r => r.body?.startsWith('<var:') && r.service_method)
      .map(r => r.service_method),
  );

  if (opaqueMethodNames.size === 0) return;

  log(`Tracing body shapes for: ${[...opaqueMethodNames].join(', ')}...`);

  const resolvedBodies = new Map(); // methodName → Set<fieldName>

  traverse(ast, {
    CallExpression(nodePath) {
      const { callee, arguments: args } = nodePath.node;
      if (!isServiceMethodCall(callee, opaqueMethodNames)) return;
      if (!args[0]) return;

      const methodName = callee.property.name;
      const keys       = resolveToObjectKeys(args[0], nodePath, 0);

      if (keys?.length > 0) {
        if (!resolvedBodies.has(methodName)) resolvedBodies.set(methodName, new Set());
        keys.forEach(k => resolvedBodies.get(methodName).add(k));
      }
    },
  });

  for (const result of results) {
    if (!result.body?.startsWith('<var:')) continue;
    const keys = resolvedBodies.get(result.service_method);
    if (keys?.size > 0) result.body = `{ ${[...keys].join(', ')} }`;
  }
}

function isServiceMethodCall(callee, methodNames) {
  if (!t.isMemberExpression(callee))  return false;
  if (!t.isIdentifier(callee.property)) return false;
  if (!methodNames.has(callee.property.name)) return false;
  // Exclude this.http.X — those are the service definitions, not call sites
  if (
    t.isMemberExpression(callee.object) &&
    t.isIdentifier(callee.object.property, { name: 'http' })
  ) return false;
  return true;
}

// ── Output ────────────────────────────────────────────────────────────────────

function outputResults(results, bundlePath, { jsonOnly, pretty }) {
  if (jsonOnly) {
    process.stdout.write(JSON.stringify(results, null, 2) + '\n');
    return;
  }

  if (pretty) {
    prettyPrint(results);
  } else {
    printTable(results);
  }

  const outPath = path.join(path.dirname(bundlePath), 'api-calls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  log(`\nJSON saved to ${outPath}`);
}

function printTable(calls) {
  calls.forEach((c, i) => {
    console.log(`─── [${i + 1}] ${c.method} ${c.url}`);
    if (c.service_method)    console.log(`    method   : ${c.service_method}()`);
    if (c.auth)              console.log(`    auth     : ${c.auth}`);
    if (c.body)              console.log(`    body     : ${c.body}`);
    if (c.params)            console.log(`    params   : ${c.params}`);
    if (c.headers)           console.log(`    headers  : ${c.headers}`);
    if (c.graphql_operation) console.log(`    graphql  : ${c.graphql_operation.type} ${c.graphql_operation.name}`);
    if (c.line)              console.log(`    line     : ${c.line}`);
  });
}

// ── ApiCall factory ───────────────────────────────────────────────────────────

/**
 * Normalise an API call record, stripping undefined fields.
 */
function makeApiCall({ method, url, serviceMethod, body, params, headers, auth, graphqlOperation, line }) {
  const call = { method, url };
  if (serviceMethod)    call.service_method    = serviceMethod;
  if (auth)             call.auth              = auth;
  if (body)             call.body              = body;
  if (params)           call.params            = params;
  if (headers)          call.headers           = headers;
  if (graphqlOperation) call.graphql_operation = graphqlOperation;
  if (line)             call.line              = line;
  return call;
}

// ─────────────────────────────────────────────────────────────────────────────

main();
