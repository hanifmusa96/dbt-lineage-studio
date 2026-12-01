import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { findMatches } from '../../features/lineage/utils/search.tsx';

test('finds case-insensitive literal matches without interpreting regex characters', () => {
  assert.deepEqual(findMatches('A.b a.B axb', 'a.b'), [{ start: 0, end: 3 }, { start: 4, end: 7 }]);
  assert.deepEqual(findMatches('one\nTWO one\nTwo', 'one\ntwo'), [{ start: 0, end: 7 }, { start: 8, end: 15 }]);
  assert.deepEqual(findMatches('anything', ''), []);
  assert.deepEqual(findMatches('anything', 'missing'), []);
});
