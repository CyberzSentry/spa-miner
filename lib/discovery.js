'use strict';

/**
 * Script and lazy-chunk discovery helpers.
 *
 *   extractScriptUrls  — parse <script src> and <link rel="modulepreload"> from HTML
 *   discoverChunkUrls  — scan JS content for embedded chunk path strings (BFS step)
 *   urlToFilename      — convert a URL to a safe local filename
 */

const { URL } = require('url');
const path    = require('path');

// ── Public ────────────────────────────────────────────────────────────────────

/**
 * Extract all JS URLs referenced in an HTML page.
 * Covers <script src>, <link rel="preload" as="script">, <link rel="modulepreload">.
 *
 * @param {string} html
 * @param {string} pageUrl — base URL for resolving relative hrefs
 * @returns {string[]} de-duplicated absolute URLs
 */
function extractScriptUrls(html, pageUrl) {
  const seen = new Set();
  const urls = [];

  const add = (href) => {
    try {
      const abs = new URL(href, pageUrl).toString();
      if (!seen.has(abs) && /\.m?js(\?|#|$)/.test(abs)) {
        seen.add(abs);
        urls.push(abs);
      }
    } catch { /* ignore malformed hrefs */ }
  };

  for (const m of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
    add(m[1]);
  }

  for (const m of html.matchAll(/<link\b([^>]*)>/gi)) {
    const tag  = m[1];
    const href = (tag.match(/\bhref=["']([^"']+)["']/) || [])[1];
    if (!href) continue;
    if (/\brel=["']modulepreload["']/.test(tag)) add(href);
    if (/\brel=["']preload["']/.test(tag) && /\bas=["']script["']/.test(tag)) add(href);
  }

  return urls;
}

/**
 * Scan JS content for strings that look like local JS chunk paths.
 * Returns candidate absolute URLs not already in `seen`.
 *
 * Covers webpack 4/5 hash chunks, Angular CLI output, Vite/Rollup lazy imports,
 * and Next.js `_next/static/chunks/` paths.
 *
 * @param {string} content — JS source text to scan
 * @param {string} scriptUrl — absolute URL of the file the content came from
 * @param {Set<string>} seen — already-known URLs (candidates here are excluded)
 * @returns {string[]} new absolute URLs to fetch
 */
function discoverChunkUrls(content, scriptUrl, seen) {
  const origin    = new URL(scriptUrl).origin;
  const scriptDir = scriptUrl.replace(/\/[^/]+$/, '/');
  const candidates = new Set();

  // Pattern 1: any quoted string that looks like a relative/absolute JS path
  for (const m of content.matchAll(
    /["'`]((?:\.{0,2}\/)?(?:[a-zA-Z0-9._~!$&'()*+,;=:@%-]+\/)*[a-zA-Z0-9._~!$&'()*+,;=:@%[\]-]+\.m?js)["'`]/g,
  )) candidates.add(m[1]);

  // Pattern 2: hash-named chunks — filename.HEXHASH.js or filename-HEXHASH.js
  for (const m of content.matchAll(
    /["'`]([a-zA-Z0-9_-]+(?:[.-][0-9a-f]{6,20}){1,2}(?:\.chunk)?\.m?js)["'`]/g,
  )) candidates.add(m[1]);

  // Pattern 3: common static asset prefixes (webpack/vite/Next.js)
  for (const m of content.matchAll(
    /["'`]((?:static|assets|dist|build|js|_next|__nuxt)\/[a-zA-Z0-9._/-]+\.m?js)["'`]/g,
  )) candidates.add(m[1]);

  return [...candidates]
    .filter(ref => isUsableChunkRef(ref))
    .map(ref => { try { return new URL(ref, scriptDir).toString(); } catch { return null; } })
    .filter(abs => abs && new URL(abs).origin === origin && !seen.has(abs));
}

/**
 * Convert a URL to a safe, short filename for local storage.
 * e.g. https://example.com/static/js/main.abc123.chunk.js → main.abc123.chunk.js
 */
function urlToFilename(url) {
  const base = path.basename(new URL(url).pathname) || 'index.js';
  return base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 100);
}

// ── Private ───────────────────────────────────────────────────────────────────

function isUsableChunkRef(ref) {
  if (ref.length < 5)   return false;
  if (ref.includes('://')) return false; // already absolute external URL
  if (ref.includes(' '))   return false;
  if (/\.(map|css|png|svg|woff|ttf|html|json)$/.test(ref)) return false;
  return true;
}

module.exports = { extractScriptUrls, discoverChunkUrls, urlToFilename };
