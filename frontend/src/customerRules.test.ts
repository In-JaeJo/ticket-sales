import { describe, expect, test } from 'vitest';
import { canBuy, canRetry, isAdmitted, orderResult, PASS_SECONDS, passSecondsLeft, peopleAhead } from './customerRules';

describe('queue position', () => {
  test('people ahead counts down as the cursor moves', () => {
    expect(peopleAhead(120, 100)).toBe(20);
  });

  test('people ahead never goes below 0 when the cursor passes my ticket', () => {
    expect(peopleAhead(100, 150)).toBe(0);
  });

  test('admitted when the cursor reaches my ticket', () => {
    expect(isAdmitted(100, 99)).toBe(false);
    expect(isAdmitted(100, 100)).toBe(true);
  });
});

describe('purchase pass', () => {
  test('pass lasts 180 seconds after admission', () => {
    const now = 1_000_000;
    expect(passSecondsLeft(now + PASS_SECONDS * 1000, now)).toBe(180);
  });

  test('buy button is disabled when 0 seconds are left', () => {
    const now = 1_000_000;
    expect(passSecondsLeft(now - 5000, now)).toBe(0);
    expect(canBuy(0)).toBe(false);
    expect(canBuy(1)).toBe(true);
  });
});

describe('order result', () => {
  test('200 goes to payment, not a result screen', () => {
    expect(orderResult(200, undefined)).toBeNull();
  });

  test('409 SOLD_OUT shows sold out, DUPLICATE shows already ordered, NO_PASS shows pass expired', () => {
    expect(orderResult(409, 'SOLD_OUT')).toBe('soldOut');
    expect(orderResult(409, 'DUPLICATE')).toBe('duplicate');
    expect(orderResult(403, 'NO_PASS')).toBe('noPass');
  });

  test('503 shows busy', () => {
    expect(orderResult(503, undefined)).toBe('busy');
  });

  test('retry button only for pass expired or busy', () => {
    expect(canRetry('noPass')).toBe(true);
    expect(canRetry('busy')).toBe(true);
    expect(canRetry('soldOut')).toBe(false);
    expect(canRetry('duplicate')).toBe(false);
  });
});
