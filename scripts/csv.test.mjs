import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv, toCsv } from './lib/csv.mjs';

test('parses quoted fields with commas, quotes and newlines', () => {
  const { header, records } = parseCsv('A,B\n"x, y","say ""hi""\nthere"\n');
  assert.deepEqual(header, ['A', 'B']);
  assert.equal(records[0].A, 'x, y');
  assert.equal(records[0].B, 'say "hi"\nthere');
});

test('round-trips', () => {
  const header = ['A', 'B'];
  const records = [{ A: 'a,1', B: 'b"2' }];
  assert.deepEqual(parseCsv(toCsv(header, records)).records, records);
});

test('skips blank lines and handles CRLF', () => {
  const { records } = parseCsv('A\r\n1\r\n\r\n2\r\n');
  assert.deepEqual(records.map((r) => r.A), ['1', '2']);
});
