import { Link } from "react-router-dom";
import { db } from "../db/db";
import { useLiveQuery } from "dexie-react-hooks";

export default function TopNavbar() {
  const stats = useLiveQuery(() => db.userStats.get("main"), []);
  const streak = stats?.streak ?? 0;
  const coins = stats?.coins ?? 0;

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--color-surface)] border-b-2 border-[var(--color-border)] select-none">
      <nav
        aria-label="الشريط العلوي الرئيسي"
        className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between"
      >
        {/* اليمين: الشعار (Logo) */}
        <Link
          to="/"
          aria-label="الصفحة الرئيسية"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-2xl p-1"
        >
          <img
            src="/logo.png"
            alt="منجز"
            className="h-14 w-auto object-contain transition-transform duration-150 group-active:scale-95"
          />
        </Link>

        {/* اليسار: الحماس (Streak) ثم العملات (Coins) */}
        <div
          role="group"
          aria-label="إحصائيات التقدم"
          className="flex items-center gap-2.5 sm:gap-3"
        >
          {/* الحماس / الستريك */}
          <Link
            aria-label={`أيام الحماس المتتالية: ${streak} أيام`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[var(--color-primary-light)]/70 border-2 border-[var(--color-primary)]/20 border-b-4 hover:bg-[var(--color-primary-light)] active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
            to="/stats"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-5 h-5 sm:w-6 sm:h-6 shrink-0"
              fill="none"
            >
              <path
                d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248Z"
                fill="var(--color-accent)"
              />
              <path
                d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z"
                fill="var(--color-primary)"
              />
            </svg>
            <span
              dir="ltr"
              className="font-extrabold text-sm sm:text-base text-[var(--color-primary-dark)]"
            >
              {streak}
            </span>
          </Link>

          {/* العملات */}
          <Link
            type="button"
            aria-label={`رصيد العملات الذهبية: ${coins} عملة`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[var(--color-accent-light)]/70 border-2 border-[var(--color-accent)]/40 border-b-4 hover:bg-[var(--color-accent-light)] active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
            to="/store"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-5 h-5 sm:w-6 sm:h-6 shrink-0"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="9.5"
                fill="var(--color-accent)"
                stroke="var(--color-accent-dark)"
                strokeWidth="1.5"
              />
              <circle
                cx="12"
                cy="12"
                r="6.5"
                stroke="#FEF3C7"
                strokeWidth="1.2"
                strokeDasharray="2 1.5"
              />
              <path
                d="M12 8.5V15.5M10 10.5H13.5C14.3284 10.5 15 11.1716 15 12C15 12.8284 14.3284 13.5 13.5 13.5H10"
                stroke="#FFFBEB"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              dir="ltr"
              className="font-extrabold text-sm sm:text-base text-[var(--color-accent-dark)]"
            >
              {coins}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}