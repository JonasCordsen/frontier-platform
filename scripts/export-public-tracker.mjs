#!/usr/bin/env node
// Export the public subset of the full MVP tracker.
// Usage: node scripts/export-public-tracker.mjs <full-tracker.csv> [out.csv]
import { readFileSync, writeFileSync } from 'node:fs';
import { parseCsv, toCsv } from './lib/csv.mjs';
import { PUBLIC_COLUMNS, ELIGIBLE_STATUSES } from './lib/public-columns.mjs';

const [, , input, output = 'tracker/contributions.csv'] = process.argv;
if (!input) {
  console.error('Usage: node scripts/export-public-tracker.mjs <full-tracker.csv> [out.csv]');
  process.exit(2);
}

const { records } = parseCsv(readFileSync(input, 'utf8'));

const isPublic = (r) =>
  ELIGIBLE_STATUSES.includes(r.Status) &&
  (r.PaidOrEmployerFunded ?? 'N').toUpperCase() !== 'Y' &&
  /^https:\/\//.test(r.PublicURL ?? '');

const rows = records
  .filter(isPublic)
  .map((r) => Object.fromEntries(PUBLIC_COLUMNS.map((c) => [c, r[c] ?? ''])))
  .sort((a, b) => (b.StartDate || '').localeCompare(a.StartDate || ''));

writeFileSync(output, toCsv(PUBLIC_COLUMNS, rows));
console.log(`Exported ${rows.length} of ${records.length} rows to ${output}`);
