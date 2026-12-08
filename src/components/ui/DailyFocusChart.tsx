import type { FocusSession } from "../../types/mission";

interface DailyFocusChartProps {
  sessions: FocusSession[];
}

interface DayBucket {
  dateKey: string;
  shortLabel: string;
  minutes: number;
}

function formatDayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

interface DailyFocusChartProps {
  sessions?: FocusSession[];
}

export function buildLast7DaysFocus(
  sessions: FocusSession[] = [],
  now = new Date()
): DayBucket[] {
  const safeSessions = Array.isArray(sessions) ? sessions : [];
  const totalsByDay = new Map<string, number>();

  for (const session of safeSessions) {
    const dayKey = session.completedAt.slice(0, 10);
    totalsByDay.set(dayKey, (totalsByDay.get(dayKey) ?? 0) + session.durationMinutes);
  }

  const buckets: DayBucket[] = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    const key = formatDayKey(d);
    const shortLabel = d.toLocaleDateString('ar-EG', { weekday: 'short' });
    buckets.push({
      dateKey: key,
      shortLabel,
      minutes: totalsByDay.get(key) ?? 0,
    });
  }

  return buckets;
}

export default function DailyFocusChart({ sessions }: DailyFocusChartProps) {
  const days = buildLast7DaysFocus(sessions);
  const maxMinutes = Math.max(30, ...days.map((d) => d.minutes));

  const chartHeight = 140;
  const barWidth = 28;
  const gap = 18;
  const totalWidth = days.length * (barWidth + gap);

  return (
    <div className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] rounded-3xl p-4 sm:p-6 shadow-xs space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-black text-slate-800">
          التركيز اليومي (آخر 7 أيام)
        </h2>
        <span className="text-xs font-bold text-slate-400">بالدقائق</span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${totalWidth} ${chartHeight + 36}`}
          role="img"
          aria-label="رسم بياني لدقائق التركيز اليومية خلال آخر 7 أيام"
          className="w-full max-w-lg mx-auto h-48 block select-none"
        >
          {days.map((day, idx) => {
            const x = idx * (barWidth + gap) + gap / 2;
            const barHeight = Math.round((day.minutes / maxMinutes) * chartHeight);
            const y = chartHeight - barHeight;

            return (
              <g key={day.dateKey}>
                <title>{`${day.shortLabel} (${day.dateKey}): ${day.minutes} دقيقة`}</title>

                {/* مسار خلفية العمود */}
                <rect
                  x={x}
                  y={0}
                  width={barWidth}
                  height={chartHeight}
                  rx={10}
                  fill="var(--color-primary-light)"
                  opacity={0.45}
                />

                {/* عمود الدقائق المنجزة */}
                {barHeight > 0 && (
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    rx={10}
                    fill="var(--color-primary)"
                  />
                )}

                {/* قيمة الدقائق أعلى العمود */}
                {day.minutes > 0 && (
                  <text
                    x={x + barWidth / 2}
                    y={Math.max(12, y - 5)}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="800"
                    fill="var(--color-primary-dark)"
                  >
                    {day.minutes}
                  </text>
                )}

                {/* اسم اليوم أسفل العمود */}
                <text
                  x={x + barWidth / 2}
                  y={chartHeight + 20}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#64748b"
                >
                  {day.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}