import { useLiveQuery } from "dexie-react-hooks";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { db } from "../db/db";
import { calculateRemainingDays } from "../composables/useMissionHelpers";
import { hasSeenOnboarding } from "./Welcome";

export default function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!hasSeenOnboarding()) {
      navigate('/welcome', { replace: true });
    }
  }, [navigate]);

  const rawMissions = useLiveQuery(() => db.missions.toArray(), []);
  const missions = (rawMissions ?? []).map((m) => ({
    id: m.id!,
    title: m.title,
    finished: m.finished,
    remainingDays: calculateRemainingDays(m.deadline),
  }));

  // حالة الفلتر النشط: 'all' | 'finished' | 'unfinished' | 'urgent'
  const [filter, setFilter] = useState('all');

  // منطق تصفية المهام بناءً على الفلتر المحدد
  const filteredMissions = missions.filter((m) => {
    if (filter === 'finished') return m.finished;
    if (filter === 'unfinished') return !m.finished;
    if (filter === 'urgent') return !m.finished && m.remainingDays < 7;
    return true; // 'all'
  }).sort((a, b) => {
    // ترتيب المهام غير المكتملة أو الكل بناءً على الأيام المتبقي تصاعدياً (الأقرب أولاً)
    if (a.finished === b.finished) {
      return a.remainingDays - b.remainingDays;
    }
    return a.finished ? 1 : -1; // غير المكتمل أولاً
  });

  return (
    <main className="relative min-h-[85vh] flex flex-col pb-36">
      {/* رسم زخرفي علوي متناسق مع هوية التطبيق */}
      <div aria-hidden="true" className="w-full flex justify-center mb-3 select-none">
        <svg viewBox="0 0 360 76" className="w-full max-w-sm h-16 overflow-visible">
          <defs>
            <linearGradient id="skyArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.12" />
              <stop offset="50%" stopColor="var(--color-accent)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          <path
            d="M 20 66 Q 180 6 340 66"
            fill="none"
            stroke="url(#skyArc)"
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />

          <path d="M85 26 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" fill="var(--color-accent)" />
          <path d="M275 26 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" fill="var(--color-accent)" />
          <circle cx="52" cy="48" r="3" fill="var(--color-primary)" opacity="0.4" />
          <circle cx="308" cy="48" r="3" fill="var(--color-primary)" opacity="0.4" />

          <g transform="translate(156, 12)">
            <rect
              x="0"
              y="0"
              width="48"
              height="48"
              rx="16"
              fill="var(--color-primary-light)"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
            />
            <path
              d="M24 11 L27.5 19.5 L36.5 20.5 L29.8 26.5 L31.8 35.5 L24 30.8 L16.2 35.5 L18.2 26.5 L11.5 20.5 L20.5 19.5 Z"
              fill="var(--color-accent)"
              stroke="var(--color-accent-dark)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {/* رأس الصفحة الألعابى مع زر المهمة الجديدة */}
      <header className="relative z-10 bg-[var(--color-surface)] border-2 border-[var(--color-border)] border-b-4 rounded-3xl p-4 sm:p-5 mb-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 p-2.5 rounded-2xl bg-[var(--color-accent-light)] border-2 border-[var(--color-accent)] border-b-4 flex items-center justify-center text-2xl shrink-0">
            🗺️
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-800 leading-tight">
              طريق الإنجاز
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">
              أنجز مهامك خطوة بخطوة واصعد نحو القمة!
            </p>
          </div>
        </div>

        <Link
          to="/mission/new"
          aria-label="إضافة مهمة جديدة"
          className="w-full sm:w-auto justify-center px-5 py-3 rounded-2xl bg-[var(--color-primary)] text-white font-extrabold text-sm sm:text-base border-b-4 border-[var(--color-primary-dark)] hover:brightness-105 active:translate-y-0.5 active:border-b-2 transition-all shadow-md flex items-center gap-2"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>مهمة جديدة</span>
        </Link>
      </header>

      {/* أزرار الفلترة والتصفية */}
      <div 
        role="group" 
        aria-label="تصفية المهام" 
        className="relative z-10 flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none px-1"
      >
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 transition-all shrink-0 cursor-pointer ${
            filter === 'all'
              ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary-dark)] border-b-4 shadow-sm'
              : 'bg-white text-slate-600 border-[var(--color-border)] hover:border-slate-300'
          }`}
        >
          الكل ({missions.length})
        </button>

        <button
          type="button"
          onClick={() => setFilter('unfinished')}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 transition-all shrink-0 cursor-pointer ${
            filter === 'unfinished'
              ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary-dark)] border-b-4 shadow-sm'
              : 'bg-white text-slate-600 border-[var(--color-border)] hover:border-slate-300'
          }`}
        >
          قيد التنفيذ ({missions.filter(m => !m.finished).length})
        </button>

        <button
          type="button"
          onClick={() => setFilter('finished')}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 transition-all shrink-0 cursor-pointer ${
            filter === 'finished'
              ? 'bg-[var(--color-success)] text-white border-[var(--color-success-dark)] border-b-4 shadow-sm'
              : 'bg-white text-slate-600 border-[var(--color-border)] hover:border-slate-300'
          }`}
        >
          المكتملة ✓ ({missions.filter(m => m.finished).length})
        </button>

        <button
          type="button"
          onClick={() => setFilter('urgent')}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 transition-all shrink-0 cursor-pointer ${
            filter === 'urgent'
              ? 'bg-[var(--color-danger)] text-white border-[var(--color-danger-dark)] border-b-4 shadow-sm'
              : 'bg-white text-slate-600 border-[var(--color-border)] hover:border-slate-300'
          }`}
        >
          أقل من 7 أيام 🔥 ({missions.filter(m => !m.finished && m.remainingDays < 7).length})
        </button>
      </div>

      {/* مسار المهام المتعرج */}
      <section aria-label="قائمة مسار المهام" className="relative z-10 flex-1 flex flex-col items-center gap-10 py-2">
        {filteredMissions.length === 0 ? (
          <div className="text-center py-12 px-4 bg-white/60 border-2 border-dashed border-slate-200 rounded-3xl w-full max-w-sm">
            <span className="text-3xl mb-2 block">📭</span>
            <p className="text-slate-500 font-bold text-sm">لا توجد مهام مطابقة لهذا الفلتر حالياً</p>
          </div>
        ) : (
          <ol className="w-full flex flex-col items-center gap-10">
            {filteredMissions.map((m, index) => {
              const offsets = [
                "translate-x-0",
                "translate-x-12 sm:translate-x-20",
                "-translate-x-12 sm:-translate-x-20",
                "translate-x-6 sm:translate-x-12",
              ];
              const currentOffset = offsets[index % offsets.length];

              let bgClass = "bg-[var(--color-surface)] border-[var(--color-border)] text-slate-800 hover:border-[var(--color-primary)]";
              let badgeBg = "bg-[var(--color-primary-light)] text-[var(--color-primary-dark)]";
              let statusText = `${m.remainingDays} أيام متبقية`;

              if (m.finished) {
                bgClass = "bg-[var(--color-success-light)] border-[var(--color-success)] text-[var(--color-success-dark)]";
                badgeBg = "bg-[var(--color-success)] text-white";
                statusText = "مكتملة ✓";
              } else if (m.remainingDays < 5) {
                bgClass = "bg-[var(--color-danger-light)] border-[var(--color-danger)] text-[var(--color-danger-dark)]";
                badgeBg = "bg-[var(--color-danger)] text-white";
                statusText = m.remainingDays === 0 ? "اليوم! 🔥" : `باقي ${m.remainingDays} أيام`;
              }

              return (
                <li key={m.id} className="relative w-full flex flex-col items-center">
                  {index > 0 && (
                    <div
                      aria-hidden="true"
                      className={`mb-6 flex items-center gap-3 opacity-60 animate-wind ${
                        index % 2 === 0 ? "self-end ml-10 sm:ml-24" : "self-start mr-10 sm:mr-24"
                      }`}
                    >
                      <svg className="w-16 h-7 text-[var(--color-primary)]/40" viewBox="0 0 80 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M6 10 H48 C54 10 58 6 54 3 C50 0 46 4 48 8" />
                        <path d="M16 18 H68 C74 18 76 23 71 25 C67 26 64 22 66 19" />
                        <path d="M2 25 H34" />
                      </svg>
                    </div>
                  )}

                  <div className={`transition-transform duration-300 ${currentOffset}`}>
                    <Link
                      to={`/mission/${m.id}`}
                      aria-label={`مهمة ${m.title}، الحالة: ${statusText}`}
                      className={`group relative flex flex-col items-center justify-center w-40 h-40 sm:w-46 sm:h-46 rounded-full border-4 border-b-8 shadow-md hover:shadow-lg transition-all duration-150 active:translate-y-1 active:border-b-4 ${bgClass} text-center p-4`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -top-3 w-7 h-7 rounded-full bg-white border-2 border-slate-200 text-xs font-black text-slate-600 flex items-center justify-center shadow-xs"
                      >
                        {index + 1}
                      </span>

                      <span className={`text-[11px] sm:text-xs font-black px-3 py-1 rounded-full mb-2 ${badgeBg}`}>
                        {statusText}
                      </span>

                      <span className="font-extrabold text-xs sm:text-sm line-clamp-2 px-1.5 leading-snug">
                        {m.title}
                      </span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {/* خلفية الجبال والرياح في أسفل الصفحة */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 pointer-events-none select-none z-0">
        <svg className="w-24 h-10 text-indigo-300/60 mr-8 mb-1 animate-wind" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M10 15 H70 C78 15 82 9 76 6 C71 4 67 9 70 13" />
          <path d="M25 27 H85 C92 27 94 33 88 35" />
        </svg>

        <svg className="w-full h-32 sm:h-40 block" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="var(--color-primary-light)"
            d="M0,192L120,165.3C240,139,480,85,720,96C960,107,1200,181,1320,218.7L1440,256L1440,320L0,320Z"
          />
          <path
            fill="#e0e7ff"
            d="M0,256L90,229.3C180,203,360,149,540,154.7C720,160,900,224,1080,229.3C1260,235,1350,181,1395,154.7L1440,128L1440,320L0,320Z"
          />
        </svg>
      </div>
    </main>
  );
}