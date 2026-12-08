export const MISSION_REWARD_COINS = 20;
export const FOCUS_HOUR_REWARD_COINS = 10;

export function calculateRemainingDays(
  deadline: string,
  fromDate = new Date()
): number {
  const start = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const [year, month, day] = deadline.split('-').map(Number);

  if (!year || !month || !day) return 0;

  const end = new Date(year, month - 1, day);
  const diffMs = end.getTime() - start.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24)) // 1000 (second) * 60 = 1 minute -> 1 * 60 minutes = 1 hour -> 1 hour * 24 = 24 hours = DAY
  
  return Math.max(0, diffDays)
}

export function calculateFocusCoins(totalMinutes: number): number {
  if (totalMinutes <= 0) return 0;
  return Math.floor(totalMinutes / 60) * FOCUS_HOUR_REWARD_COINS;
}