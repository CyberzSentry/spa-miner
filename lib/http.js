'use strict';

/**
 * HTTP utilities: single-URL fetching with redirect following and decompression,
 * and a concurrency-limited batch downloader.
 */

const https = require('https');
const http  = require('http');
const zlib  = require('zlib');
const { URL } = require('url');

const MAX_REDIRECTS  = 6;
const BATCH_SIZE     = 8;

const DEFAULT_HEADERS = {
  'User-Agent':      'Mozilla/5.0 (compatible; spa-miner/1.0)',
  'Accept':          'text/html,application/javascript,*/*;q=0.9',
  'Accept-Encoding': 'gzip, deflate, br',
  'Accept-Language': 'en-US,en;q=0.9',
};

// ── Public ────────────────────────────────────────────────────────────────────

/**
 * Fetch a URL, following redirects and decompressing gzip/brotli/deflate bodies.
 *
 * @param {string} rawUrl
 * @param {{ noVerify: boolean, timeout: number, headers: Record<string,string>, verbose: boolean }} cfg
 * @param {number} [hops=0] — internal redirect counter
 * @returns {Promise<{ status: number, body: string, url: string, contentType: string }>}
 *
 * Never throws for 404/410 — returns { status: 404, body: '' } instead.
 */
function fetchUrl(rawUrl, cfg, hops = 0) {
  return new Promise((resolve, reject) => {
    if (hops > MAX_REDIRECTS) {
      return reject(new Error(`Too many redirects: ${rawUrl}`));
    }

    let parsed;
    try { parsed = new URL(rawUrl); }
    catch { return reject(new Error(`Invalid URL: ${rawUrl}`)); }

    const mod     = parsed.protocol === 'https:' ? https : http;
    const options = buildRequestOptions(parsed, cfg);

    const req = mod.request(options, (res) => {
      if (isRedirect(res)) {
        res.resume();
        const next = new URL(res.headers.location, rawUrl).toString();
        return fetchUrl(next, cfg, hops + 1).then(resolve).catch(reject);
      }

      if (res.statusCode === 404 || res.statusCode === 410) {
        res.resume();
        return resolve({ status: res.statusCode, body: '', url: rawUrl, contentType: '' });
      }

      if (res.statusCode < 200 || res.statusCode >= 300) {
        res.resume();
        return reject(new Error(`HTTP ${res.statusCode} for ${rawUrl}`));
      }

      collectBody(res, rawUrl, resolve, reject);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error(`Timeout (${cfg.timeout}ms): ${rawUrl}`));
    });
    req.on('error', reject);
    req.end();
  });
}

/**
 * Download a list of URLs with bounded concurrency.
 * Silently skips 404s and individual fetch errors.
 *
 * @param {string[]} urls
 * @param {object} cfg
 * @param {string} label — label printed in verbose mode, e.g. "script" or "chunk"
 * @returns {Promise<Map<string, string>>} url → body for every successful download
 */
async function downloadBatch(urls, cfg, label) {
  const results = new Map();

  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const slice = urls.slice(i, i + BATCH_SIZE);
    await Promise.allSettled(slice.map(url => downloadOne(url, cfg, label, results)));
  }

  return results;
}

// ── Private ───────────────────────────────────────────────────────────────────

function buildRequestOptions(parsed, cfg) {
  return {
    hostname: parsed.hostname,
    port:     parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
    path:     parsed.pathname + (parsed.search || ''),
    method:   'GET',
    headers:  Object.assign({}, DEFAULT_HEADERS, cfg.headers),
    rejectUnauthorized: !cfg.noVerify,
    timeout:  cfg.timeout,
  };
}

function isRedirect(res) {
  return res.statusCode >= 300 && res.statusCode < 400 && res.headers.location;
}

function collectBody(res, url, resolve, reject) {
  const encoding    = res.headers['content-encoding'] || '';
  const contentType = res.headers['content-type'] || '';
  const chunks      = [];

  res.on('data', c => chunks.push(c));
  res.on('error', reject);
  res.on('end', () => {
    const buf  = Buffer.concat(chunks);
    const done = (d) => resolve({ status: res.statusCode, body: d.toString('utf-8'), url, contentType });
    if      (encoding === 'br')      zlib.brotliDecompress(buf, (e, d) => e ? reject(e) : done(d));
    else if (encoding === 'gzip')    zlib.gunzip(buf,           (e, d) => e ? reject(e) : done(d));
    else if (encoding === 'deflate') zlib.inflate(buf,          (e, d) => e ? reject(e) : done(d));
    else                             done(buf);
  });
}

async function downloadOne(url, cfg, label, results) {
  if (cfg.verbose) process.stderr.write(`  [${label}] ${url}\n`);
  try {
    const res = await fetchUrl(url, cfg);
    if (res.body && res.status < 300) results.set(url, res.body);
  } catch (e) {
    if (cfg.verbose) process.stderr.write(`    FAIL: ${e.message}\n`);
  }
}

module.exports = { fetchUrl, downloadBatch };
