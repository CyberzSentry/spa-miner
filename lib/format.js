'use strict';

/**
 * Pretty-printer for extracted API call results.
 *
 * Outputs a colour-coded, aligned table to stdout with a method-count summary.
 * ANSI colours are emitted unconditionally — if you pipe the output and don't
 * want escape codes, use the default (non-pretty) text format instead.
 */

// ── ANSI helpers ──────────────────────────────────────────────────────────────

const RESET  = '\x1b[0m';
const BOLD   = '\x1b[1m';
const DIM    = '\x1b[2m';

const METHOD_COLOR = {
  GET:     '\x1b[32m',   // green
  POST:    '\x1b[33m',   // yellow
  PUT:     '\x1b[34m',   // blue
  PATCH:   '\x1b[36m',   // cyan
  DELETE:  '\x1b[31m',   // red
  HEAD:    '\x1b[35m',   // magenta
  OPTIONS: '\x1b[35m',   // magenta
  UNKNOWN: '\x1b[90m',   // dark gray
};

// ── Public ────────────────────────────────────────────────────────────────────

/**
 * Print an array of ApiCall objects as a colour-coded terminal table.
 *
 * @param {Array<{method: string, url: string, service_method?: string,
 *                body?: string, params?: string, headers?: string,
 *                auth?: string, line?: number}>} calls
 */
function prettyPrint(calls) {
  const out = (s) => process.stdout.write(s);

  if (calls.length === 0) {
    out('\n  No API calls found.\n\n');
    return;
  }

  const indexWidth = String(calls.length).length;

  out('\n');

  for (let i = 0; i < calls.length; i++) {
    const c      = calls[i];
    const color  = METHOD_COLOR[c.method] || '';
    const index  = String(i + 1).padStart(indexWidth);
    const method = c.method.padEnd(7);   // longest standard method is OPTIONS (7)
    const origin = c.service_method ? `  ${DIM}← ${c.service_method}()${RESET}` : '';

    out(`${DIM}${index}${RESET}  ${color}${BOLD}${method}${RESET}  ${c.url}${origin}\n`);

    // Detail lines — only fields that are present
    const gql = c.graphql_operation
      ? `${c.graphql_operation.type} ${c.graphql_operation.name}`
      : null;
    const details = [
      c.auth    && ['auth',    c.auth],
      c.body    && ['body',    c.body],
      c.params  && ['params',  c.params],
      c.headers && ['headers', c.headers],
      gql       && ['graphql', gql],
    ].filter(Boolean);

    const indent = ' '.repeat(indexWidth + 2 + 1 + 7 + 2); // align under URL
    for (const [key, val] of details) {
      out(`${indent}${DIM}${key.padEnd(7)} : ${val}${RESET}\n`);
    }
  }

  out('\n' + '─'.repeat(72) + '\n');
  out(summary(calls) + '\n\n');
}

// ── Private ───────────────────────────────────────────────────────────────────

function summary(calls) {
  const counts = {};
  for (const c of calls) counts[c.method] = (counts[c.method] || 0) + 1;

  const countStr = Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .map(([method, n]) => `${METHOD_COLOR[method] || ''}${method}${RESET}:${n}`)
    .join('  ');

  const total = `${BOLD}${calls.length} endpoint${calls.length !== 1 ? 's' : ''}${RESET}`;
  return `${total}  ·  ${countStr}`;
}

module.exports = { prettyPrint };
