import { useLiveQuery } from 'dexie-react-hooks';
import { Coins, Flame, CheckCircle2, Clock } from 'lucide-react';
import { db } from '../db/db';
import DailyFocusChart from '../components/ui/DailyFocusChart';

export default function StatsPage() {
  const missions = useLiveQuery(() => db.missions.toArray(), []);
  const sessions = useLiveQuery(() => db.focusSessions.toArray(), []);
  const userStats = useLiveQuery(() => db.userStats.get('main'), []);

  const finishedMissionsCount = (missions ?? []).filter((m) => m.finished).length;
  const totalMissionsCount = (missions ?? []).length;
  const totalFocusMinutes = (sessions ?? []).reduce(
    (sum, s) => sum + s.durationMinutes,
    0
  );

  const cards = [
    {
      label: 'العملات الذهبية',
      value: userStats?.coins ?? 0,
      icon: <Coins className="w-6 h-6 text-[var(--color-accent-dark)]" aria-hidden="true" />,
      bg: 'bg-[var(--color-accent-light)] border-[var(--color-accent)]/40',
    },
    {
      label: 'أيام الحماس (Streak)',
      value: userStats?.streak ?? 0,
      icon: <Flame className="w-6 h-6 text-[var(--color-primary)]" aria-hidden="true" />,
      bg: 'bg-[var(--color-primary-light)] border-[var(--color-primary)]/30',
    },
    {
      label: 'المهام المكتملة',
      value: `${finishedMissionsCount} / ${totalMissionsCount}`,
      icon: <CheckCircle2 className="w-6 h-6 text-[var(--color-success-dark)]" aria-hidden="true" />,
      bg: 'bg-[var(--color-success-light)] border-[var(--color-success)]/40',
    },
    {
      label: 'إجمالي دقائق التركيز',
      value: `${totalFocusMinutes} د`,
      icon: <Clock className="w-6 h-6 text-slate-700" aria-hidden="true" />,
      bg: 'bg-slate-100 border-slate-200',
    },
  ];

  return (
    <main>
      <section aria-labelledby="stats-heading" className="w-full max-w-xl mx-auto pb-8 space-y-5">
        <header className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] border-b-4 rounded-3xl p-4 sm:p-5 shadow-xs">
          <h1 id="stats-heading" className="text-xl sm:text-2xl font-black text-slate-800">
            إحصائياتك
          </h1>
          <p className="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">
            ملخص تقدمك ومكافآتك في النسخة الأولى 📊
          </p>
        </header>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {cards.map((card) => (
            <div
              key={card.label}
              className={`rounded-3xl border-2 border-b-4 p-4 sm:p-5 bg-[var(--color-surface)] flex flex-col justify-between gap-3 shadow-xs`}
            >
              <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${card.bg}`}>
                {card.icon}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500">{card.label}</p>
                <p dir="ltr" className="text-2xl font-black text-slate-900 mt-1 text-right">
                  {card.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <DailyFocusChart />
      </section>
    </main>
  );
}