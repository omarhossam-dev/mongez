import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      {/* أيقونة أو رسم تعبيري تفاعلي */}
      <div className="w-24 h-24 rounded-3xl bg-[var(--color-primary-light)] border-4 border-[var(--color-primary)]/20 border-b-8 flex items-center justify-center text-4xl mb-6 shadow-sm select-none animate-bounce">
        🧭
      </div>

      <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight mb-3">
        الصفحة غير موجودة!
      </h1>
      
      <p className="text-slate-500 max-w-sm text-base mb-8 font-medium">
        عذراً، يبدو أنك وصلت إلى مسار غير متاح أو تم نقل الصفحة التي تبحث عنها.
      </p>

      <Link
        to="/"
        className="px-8 py-3.5 rounded-2xl bg-[var(--color-primary)] text-white font-extrabold text-base border-b-4 border-[var(--color-primary-dark)] hover:brightness-105 active:translate-y-0.5 active:border-b-2 transition-all shadow-md flex items-center gap-2"
      >
        <span>العودة للرئيسية</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}