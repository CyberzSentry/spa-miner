# spa-miner

Static analysis tool for reverse-engineering the API surface of compiled Single Page Applications. Given a URL, it downloads all JavaScript sources, parses them into an AST, and extracts every HTTP call — endpoint paths, methods, request body fields, query parameters, and authentication flags — without executing any code.

## How it works

```
URL  →  [spa-miner.js]  →  combined.js  →  [extractor/extract.js]  →  api-calls.json
         download all                        AST analysis
         JS chunks
```

**spa-miner.js** fetches the HTML entry page, collects all `<script>` references, downloads them, then runs two rounds of BFS chunk discovery by scanning each downloaded file for embedded path strings (webpack hash chunks, Next.js `_next/static/chunks/`, Vite assets, etc.). Everything is concatenated into a single `combined.js`.

**extractor/extract.js** parses `combined.js` into an AST and runs five passes:

| Phase | Pattern matched | Frameworks |
|---|---|---|
| 1 | `var X = config.apiBaseUrl + '/path'` — URL constant collection | all |
| 2 | `this.http.get/post/put/patch/delete(url, opts)` | Angular HttpClient |
| 2b | `service.send("METHOD", "/path", body, authed)` | Bitwarden-style wrappers |
| 2c | `fetch(url, { method, body, headers })` | React, Next.js, vanilla JS |
| 2d | `xhr.open("METHOD", url)` + `xhr.send(body)` | XMLHttpRequest |
| 3 | Body variable tracing — resolves `<var:e>` → `{ field1, field2 }` | all |

## Requirements

- Node.js 18+
- No global dependencies — only `extractor/` has a local `node_modules`

```bash
cd extractor && npm install
```

## Quick start

```bash
# Analyse a live site
node spa-miner.js https://example.com --out ./out

# Analyse a local bundle directly
node extractor/extract.js path/to/bundle.js

# JSON output only (pipe-friendly)
node extractor/extract.js bundle.js --json | jq '.[] | select(.method == "POST")'
```

## spa-miner.js — full options

```
node spa-miner.js <url> [options]

Options:
  --out <dir>          Output directory              (default: ./spa-miner-out)
  --no-verify-tls      Skip TLS certificate verification (for self-signed certs)
  --cookie <string>    Cookie header for authenticated apps  e.g. "session=abc"
  --header <k:v>       Extra request header, repeatable
  --max-chunks <n>     Max lazy chunk files to chase  (default: 80)
  --timeout <ms>       Per-request timeout            (default: 20000)
  --verbose            Print every URL attempted
```

## Output

Running against a site creates:

```
out/
├── combined.js       single concatenated JS file (input to the extractor)
├── api-calls.json    structured results
├── api-calls.txt     human-readable results
├── page.html         saved entry page
└── sources/          individual downloaded JS files
```

**api-calls.json** — array of objects:

```json
[
  {
    "method": "POST",
    "url": "<apiBaseUrl>/orders",
    "service_method": "createOrder()",
    "body": "{ productId, quantity, coupon }",
    "auth": "required"
  },
  {
    "method": "GET",
    "url": "/api/users/{param}",
    "headers": "{ Authorization: <var:token> }"
  }
]
```

Fields present only when detected:

| Field | Description |
|---|---|
| `method` | HTTP method |
| `url` | Resolved endpoint path. `<apiBaseUrl>` = a runtime config value. `{param}` = a runtime variable segment. `<var:x>` = an unresolved variable. |
| `service_method` | Name of the enclosing function/method where the call lives |
| `body` | Request body shape. Object literals show field names; `<var:x>` means an opaque variable the tracer could not resolve. |
| `params` | Query parameter object shape |
| `headers` | Request headers |
| `auth` | `required` / `none` — from an explicit auth flag argument (Bitwarden pattern) |
| `line` | Source line in `combined.js` |

## Analysing a local bundle directly

If you already have a bundle file:

```bash
cd extractor
node extract.js ../path/to/app.bundle.js          # table + saves api-calls.json
node extract.js ../path/to/app.bundle.js --json   # JSON to stdout
```

## Known limitations

- **tRPC / React Query**: these call `trpc.router.procedure.query()` rather than a raw HTTP method. The extractor will not match them. The tRPC endpoint (`/trpc`) and all procedure names are still visible as strings in the bundle.
- **Dynamic URLs with complex expressions**: paths built from deeply nested runtime state show as `<var:x>` or truncated source text.
- **XHR on class properties**: `this.xhr.open(...)` is not followed — only local variable XHR objects are correlated.
- **Indirect bodies**: when a body variable is passed through multiple function call layers, Phase 3 tracing may not reach the object literal.
- **i18n loaders**: Angular i18n asset loaders (`/assets/i18n/*.json`) are extracted as API calls. Filter by URL prefix if needed.

## Project structure

```
spa-miner/
├── spa-miner.js          entry point: downloads sources, runs extractor
├── lib/
│   ├── http.js           fetchUrl, downloadBatch (redirect, decompression, TLS)
│   └── discovery.js      extractScriptUrls, discoverChunkUrls, urlToFilename
└── extractor/
    ├── extract.js         entry point: AST parsing and phase orchestration
    ├── package.json
    └── lib/
        ├── url-resolver.js    extractUrlString, extractUrlTemplate, resolveUrl
        ├── method-resolver.js findEnclosingMethodName
        └── body-resolver.js   describeNode, extractOptions, resolveToObjectKeys, unwrapJsonStringify
```
