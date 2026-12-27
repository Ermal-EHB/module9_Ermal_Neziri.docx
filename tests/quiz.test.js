import test from 'node:test';
import assert from 'node:assert/strict';
import { average, getTotal, hasPassed, medal, winner } from '../src/quiz.js';
import { findPlayers, parseArchive } from '../src/archive.js';

test('a missing round counts as zero', () => {
  assert.equal(getTotal({ r1: 18, r2: null }), 18);
});

test('pass and medal thresholds follow the README', () => {
  assert.equal(hasPassed({ r1: 10, r2: 10 }), true);
  assert.equal(medal(35), 'goud');
  assert.equal(medal(30), 'zilver');
  assert.equal(medal(25), 'brons');
  assert.equal(medal(24), '');
});

test('winner tie is resolved by round two and then original order', () => {
  assert.equal(winner([{ naam: 'Noor', r1: 18, r2: 16 }, { naam: 'Yusuf', r1: 16, r2: 18 }]).naam, 'Yusuf');
  assert.equal(winner([{ naam: 'A', r1: 10, r2: 10 }, { naam: 'B', r1: 11, r2: 9 }]).naam, 'A');
});

test('average divides by the actual number of players', () => {
  assert.equal(average([{ r1: 14, r2: 17 }, { r1: 7, r2: 12 }]), 25);
  assert.equal(average([]), 0);
});

test('archive parsing and case-insensitive player search work', () => {
  const rows = parseArchive('date,name,r1,r2\n2026-01-02,Emma,10,12\n2026-02-02,emma,9,13');
  assert.equal(rows.length, 2);
  assert.deepEqual(findPlayers(rows, 'EM'), ['emma', 'Emma']);
});

