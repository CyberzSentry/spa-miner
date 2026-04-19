# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Goal

Reverse-engineer compiled SPA bundles (Angular, React) to extract API surface: endpoint paths, HTTP methods, request bodies, query parameters, and authentication headers. The approach is static analysis — trace backwards from browser HTTP primitives (`HttpClient.get/post/put/patch/delete`, `fetch`, `XMLHttpRequest`) through the call graph to reconstruct what the frontend sends and to which URLs.

## Components

### `extractor/` — AST-based API call extractor (primary tool)

Parses a compiled bundle with `@babel/parser`, walks the AST, and outputs every HTTP call with its resolved URL, body shape, query params, and headers.

```bash
cd extractor
npm install
node extract.js ../test_data/app_bundle.js          # human-readable + saves api-calls.json
node extract.js ../test_data/app_bundle.js --json   # JSON only (pipe-friendly)
node extract.js ../test_data/app_bundle.js | jq .   # JSON + filter
```

### `callgraph/` — legacy call graph visualiser (reference only)

Original tool (UglifyJS v2 + Babel 6) that generates Graphviz call graphs from small multi-file JS projects. **Not compatible with compiled SPA bundles** — use `extractor/` for that purpose.

```bash
cd callgraph && npm install && npm test   # tape test suite
```

## Extractor Architecture

**`extractor/extract.js`** runs in two AST traversal passes:

**Pass 1 — URL variable collection**  
Finds module-level `VariableDeclarator` nodes where the init matches `something.apiBaseUrl + '/path'`. Builds a `urlVarMap` (varName → path string).

**Pass 2 — HTTP call extraction**  
Finds `CallExpression` nodes matching `this.http.METHOD(...)`. For each:
- **URL resolution** (`resolveUrl`): handles identifier lookup in `urlVarMap`, `this.url` (resolved via `findThisUrlInScope`), and binary string concatenation.
- **`this.url` resolution** (`findThisUrlInScope`): walks up the path tree through enclosing functions until it finds a `this.url = X` assignment in the same class scope (Angular puts this in the constructor).
- **Method name** (`findEnclosingMethodName`): walks up to the ObjectProperty node in the `_createClass` descriptor `{ key: 'methodName', value: function() {...} }` and reads the sibling `key` property — NOT the `value` property key, which would incorrectly return `"value"`.
- **Body / params / headers**: extracted from the argument positions per HTTP method (body at arg[1] for POST/PUT/PATCH; options at arg[1] for GET/DELETE, arg[2] otherwise).

## Angular Bundle Patterns Handled

| Pattern | Example |
|---|---|
| Module-level URL var | `var nD = Jt.apiBaseUrl + '/flight-offers'` |
| Constructor `this.url` | `this.url = Jt.apiBaseUrl + '/endpoint'` |
| Inline concat | `this.http.post(this.url + '/subscriber', ...)` |
| Params object | `{ params: { keyword: e, page: n } }` |
| Token auth header | `{ headers: new HttpHeaders(this.tokenHeader + ': ' + this.token) }` |
| `_createClass` method name | `{ key: 'getOffers', value: function() { this.http.get(...) } }` |

## Known Gaps / Next Steps

- **Event-driven calls**: HTTP requests triggered by `addEventListener` / RxJS `fromEvent` chains are not traced back to their event source — only the call site is captured.
- **Dynamic URLs**: paths built from runtime variables (e.g., `'/items/' + id`) are partially resolved; the variable part shows as `<var:name>`.
- **Non-HttpClient patterns**: `fetch()`, `XMLHttpRequest`, `axios` are not yet matched — extend the `CallExpression` visitor in `extract.js` to cover these.
- **Body shape for opaque vars**: when body is a parameter (e.g., `<var:e>`), the actual object shape must be traced back through callers to understand the schema.
- **i18n loader**: call [16] (`getTranslation`) is the Angular i18n asset loader (`/assets/i18n/*.json`), not an application API — filter it by URL prefix if needed.
