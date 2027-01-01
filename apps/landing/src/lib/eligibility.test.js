import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, monthlyRate } from './eligibility.js';

test('ajratma foizi daromad va eksportga qarab chiqadi', () => {
  assert.equal(monthlyRate(0, 0), 1);
  assert.equal(monthlyRate(1, 34), 2);
  assert.equal(monthlyRate(2, 34), 3);
  assert.equal(monthlyRate(1, 35), 1);
  assert.equal(monthlyRate(2, 35), 1);
});

test('kompaniya yoki mos faoliyat bo‘lmasa foiz ko‘rsatilmaydi', () => {
  const ok = { hasCompany: true, activity: 'soft', revenue: 0, exportShare: 40 };
  assert.equal(evaluate(ok).rate, 1);
  assert.equal(evaluate({ ...ok, hasCompany: false }).rate, null);
  assert.equal(evaluate({ ...ok, activity: 'none' }).rate, null);
});
