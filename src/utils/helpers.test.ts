import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { daysUntil } from "./helpers";

describe('daysUntil', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-06T12:00:00')); // we are using that for testing
  })

  afterEach(() => {
    vi.useRealTimers();
  })

  it('returns 0 for today', () => {
    expect(daysUntil('12/6/2026')).toBe(0);
  });

  it('returns 1 for tomorrow', () => {
    expect(daysUntil('12/7/2026')).toBe(1);
  });

  it('returns 50 days ahead', () => {
    expect(daysUntil('1/25/2027')).toBe(50);
  });

  it('returns 123 days ahead', () => {
    expect(daysUntil('4/8/2027')).toBe(123);
  });

  it('handles negative (past dates)', () => {
    expect(daysUntil('12/5/2026')).toBe(-1);
  });

  it('accepts localeDateString output', () => {
    const str = new Date('2027-04-08').toLocaleDateString();
    expect(daysUntil(str)).toBe(123);
  });
})