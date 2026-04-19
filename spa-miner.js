#!/usr/bin/env node
'use strict';

/**
 * spa-miner: Download all JavaScript sources from a target URL and extract
 * the API surface (endpoints, methods, bodies, parameters, auth flags).
 *
 * Handles single-file bundles, webpack multi-chunk apps (Angular, CRA),
 * Vite apps, and Next.js Turbopack apps. Performs BFS chunk discovery by
 * scanning downloaded JS for embedded path strings.
 *
 * Usage:
 *   node spa-miner.js <url> [options]
 *
 * Options:
 *   --out <dir>          Output directory                 (default: ./spa-miner-out)
 *   --no-verify-tls      Skip TLS certificate verification
 *   --cookie <string>    Cookie header  e.g. "session=abc; token=xyz"
 *   --header <k:v>       Extra request header (repeatable)
 *   --max-chunks <n>     Max lazy chunk files to chase    (default: 80)
 *   --timeout <ms>       Per-request timeout              (default: 20000)
 *   --verbose            Print every URL attempted
 */

const fs   = require('fs');
const fsp  = fs.promises;
const path = require('path');
const { spawnSync } = require('child_process');

const { fetchUrl, downloadBatch } = require('./lib/http');
const { extractScriptUrls, discoverChunkUrls, urlToFilename } = require('./lib/discovery');
const { prettyPrint } = require('./lib/format');

// ── Logging ───────────────────────────────────────────────────────────────────

const log  = (msg) => process.stderr.write(msg + '\n');
const info = (msg) => process.stdout.write(msg + '\n');

// ── CLI argument parsing ──────────────────────────────────────────────────────

const USAGE = 'Usage: node spa-miner.js <url> [--out <dir>] [--no-verify-tls] [--cookie "k=v"] [--header "Name:Value"] [--max-chunks 80] [--timeout 20000] [--verbose] [--pretty]';

function parseArgs(argv) {
  const args = argv.slice(2);
  const cfg = {
    url:       null,
    outDir:    path.join(process.cwd(), 'spa-miner-out'),
    noVerify:  false,
    verbose:   false,
    pretty:    false,
    maxChunks: 80,
    timeout:   20000,
    headers:   {},
  };

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if      (a === '--out')           cfg.outDir    = args[++i];
    else if (a === '--no-verify-tls') cfg.noVerify  = true;
    else if (a === '--verbose')       cfg.verbose   = true;
    else if (a === '--pretty')        cfg.pretty    = true;
    else if (a === '--max-chunks')    cfg.maxChunks = parseInt(args[++i], 10);
    else if (a === '--timeout')       cfg.timeout   = parseInt(args[++i], 10);
    else if (a === '--cookie')        cfg.headers['Cookie'] = args[++i];
    else if (a === '--header') {
      const raw   = args[++i];
      const colon = raw.indexOf(':');
      if (colon > 0) cfg.headers[raw.slice(0, colon).trim()] = raw.slice(colon + 1).trim();
    }
    else if (a.startsWith('http')) cfg.url = a;
  }

  return cfg;
}

// ── Main flow ─────────────────────────────────────────────────────────────────

async function main() {
  const cfg = parseArgs(process.argv);

  if (!cfg.url) {
    process.stderr.write(USAGE + '\n');
    process.exit(1);
  }

  const sourcesDir = path.join(cfg.outDir, 'sources');
  fs.mkdirSync(sourcesDir, { recursive: true });

  info(`\nTarget : ${cfg.url}`);
  info(`Output : ${cfg.outDir}\n`);

  // Step 1 — Fetch the entry page (or a direct JS URL)
  log('Step 1 — Fetching page...');
  const pageRes  = await fetchEntryPage(cfg);
  const isDirectJs = /javascript/.test(pageRes.contentType) || /\.m?js(\?|$)/.test(cfg.url.split('#')[0]);

  await fsp.writeFile(path.join(cfg.outDir, 'page.html'), pageRes.body);

  // Step 2 — Download initial scripts referenced in HTML
  log('\nStep 2 — Downloading initial scripts...');
  const { allContent, seen } = await downloadInitialScripts(pageRes, isDirectJs, cfg, sourcesDir);

  // Step 3 — BFS chunk discovery
  log('\nStep 3 — Discovering lazy chunks...');
  await discoverAndDownloadChunks(allContent, seen, cfg, sourcesDir);

  log(`\n  Total: ${allContent.size} file(s) downloaded.`);

  // Step 4 — Combine into a single file
  log('\nStep 4 — Combining scripts...');
  const combinedPath = await combineScripts(allContent, cfg.outDir);

  // Step 5 — Run the extractor
  log('\nStep 5 — Extracting API calls...');
  const apiCalls = runExtractor(combinedPath, cfg);

  // Step 6 — Save results and display
  await saveAndDisplay(apiCalls, allContent.size, cfg.outDir, cfg.pretty);
}

// ── Step implementations ──────────────────────────────────────────────────────

async function fetchEntryPage(cfg) {
  try {
    return await fetchUrl(cfg.url, cfg);
  } catch (e) {
    process.stderr.write(`Error: ${e.message}\n`);
    process.exit(1);
  }
}

async function downloadInitialScripts(pageRes, isDirectJs, cfg, sourcesDir) {
  const seen = new Set();
  let initialContent;

  if (isDirectJs) {
    log('  URL points directly to a JavaScript file.');
    seen.add(cfg.url);
    initialContent = new Map([[cfg.url, pageRes.body]]);
  } else {
    const urls = extractScriptUrls(pageRes.body, cfg.url);
    log(`  Found ${urls.length} script reference(s) in HTML.`);
    if (urls.length === 0) {
      log('  Warning: no <script src> tags found. The app may load scripts dynamically.');
    }
    urls.forEach(u => seen.add(u));
    initialContent = await downloadBatch(urls, cfg, 'script');

    if (initialContent.size === 0 && urls.length > 0) {
      log('  Error: downloaded 0 of ' + urls.length + ' script(s).');
      log('  Possible causes: bot protection (Cloudflare challenge), login required (try --cookie),');
      log('  or scripts are injected dynamically and not present in the raw HTML.');
      process.exit(1);
    }
  }

  await saveDownloadedFiles(initialContent, sourcesDir);
  return { allContent: new Map(initialContent), seen };
}

async function discoverAndDownloadChunks(allContent, seen, cfg, sourcesDir) {
  // Two BFS rounds: first pass scans initial scripts, second scans any chunks found
  for (let round = 1; round <= 2; round++) {
    const source  = round === 1 ? new Map(allContent) : allContent;
    const newUrls = collectNewChunkUrls(source, seen, cfg.maxChunks);

    if (newUrls.length === 0) break;

    log(`  Round ${round}: ${newUrls.length} candidate(s) found — downloading...`);
    const fetched = await downloadBatch(newUrls, cfg, 'chunk');

    await saveDownloadedFiles(fetched, sourcesDir);
    for (const [url, content] of fetched) allContent.set(url, content);

    if (fetched.size === 0) break;
  }
}

function collectNewChunkUrls(source, seen, maxChunks) {
  const newUrls = new Set();
  for (const [url, content] of source) {
    for (const candidate of discoverChunkUrls(content, url, seen)) {
      newUrls.add(candidate);
      seen.add(candidate);
    }
  }
  return [...newUrls].slice(0, maxChunks);
}

async function saveDownloadedFiles(contentMap, sourcesDir) {
  for (const [url, content] of contentMap) {
    const filename = urlToFilename(url);
    await fsp.writeFile(path.join(sourcesDir, filename), content);
    log(`  ${String((content.length / 1024).toFixed(0)).padStart(6)} KB  ${filename}`);
  }
}

async function combineScripts(allContent, outDir) {
  const combined = [...allContent.entries()]
    .map(([url, content]) => `// ════ ${url} ════\n${content}`)
    .join('\n\n');

  const combinedPath = path.join(outDir, 'combined.js');
  await fsp.writeFile(combinedPath, combined);
  log(`  ${(combined.length / 1024 / 1024).toFixed(1)} MB written to combined.js`);
  return combinedPath;
}

function runExtractor(combinedPath, cfg) {
  const extractorPath = path.join(__dirname, 'extractor', 'extract.js');

  if (!fs.existsSync(extractorPath)) {
    process.stderr.write(`Error: extractor not found at ${extractorPath}\nRun: cd extractor && npm install\n`);
    process.exit(1);
  }

  const result = spawnSync(
    process.execPath,
    ['--max-old-space-size=4096', extractorPath, combinedPath, '--json'],
    { encoding: 'utf-8', maxBuffer: 100 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] },
  );

  if (result.error) {
    process.stderr.write(`Extractor error: ${result.error.message}\n`);
    process.exit(1);
  }

  if (result.stderr) {
    result.stderr.split('\n').filter(Boolean).forEach(l => log('  ' + l));
  }

  try {
    return JSON.parse(result.stdout || '[]');
  } catch (e) {
    process.stderr.write(`Warning: could not parse extractor output — ${e.message}\n`);
    if (cfg.verbose) process.stderr.write((result.stdout || '').slice(0, 500) + '\n');
    return [];
  }
}

async function saveAndDisplay(apiCalls, fileCount, outDir, pretty) {
  const jsonPath = path.join(outDir, 'api-calls.json');
  const txtPath  = path.join(outDir, 'api-calls.txt');

  await fsp.writeFile(jsonPath, JSON.stringify(apiCalls, null, 2));

  const lines = apiCalls.map((c, i) => {
    const parts = [`[${i + 1}] ${c.method} ${c.url}`];
    if (c.service_method) parts.push(`    method  : ${c.service_method}()`);
    if (c.auth)           parts.push(`    auth    : ${c.auth}`);
    if (c.body)           parts.push(`    body    : ${c.body}`);
    if (c.params)         parts.push(`    params  : ${c.params}`);
    if (c.headers)        parts.push(`    headers : ${c.headers}`);
    return parts.join('\n');
  });

  await fsp.writeFile(txtPath, lines.join('\n\n') + '\n');

  info('\n' + '═'.repeat(64));
  info(`Extracted ${apiCalls.length} API call(s) from ${fileCount} script(s)`);
  info(`  JSON    : ${jsonPath}`);
  info(`  Text    : ${txtPath}`);
  info(`  Sources : ${path.join(outDir, 'sources')}`);

  if (pretty) {
    prettyPrint(apiCalls);
  } else {
    info('');
    lines.forEach(l => info(l));
    info('');
  }
}

// ─────────────────────────────────────────────────────────────────────────────

main().catch(e => { process.stderr.write(`Fatal: ${e.message}\n`); process.exit(1); });
