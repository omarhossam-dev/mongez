import { describe, it, expect } from "vitest";
import { calculateRemainingDays, calculateFocusCoins } from "./useMissionHelpers";

describe('Mission Helpers', () => {
  it('calculates remaining days accurately', () => {
    const today = new Date(2026, 11, 8) // 8 ديسمبر 2026

    expect(calculateRemainingDays('2026-12-13', today)).toBe(5);
    expect(calculateRemainingDays('2026-12-01', today)).toBe(0);
  });

  it('calculates coins every 60 focus minutes', () => {
    expect(calculateFocusCoins(45)).toBe(0);
    expect(calculateFocusCoins(60)).toBe(10);
    expect(calculateFocusCoins(130)).toBe(20);
  });
})