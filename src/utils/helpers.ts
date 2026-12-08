export function daysUntil(dateStr: string): number {
  const [today, target]: Date[] = [new Date(), new Date(dateStr)];
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}