export function daysUntil(dateStr) {
  const [today, target] = [new Date(), new Date(dateStr)];
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}