import { NavLink } from "react-router-dom";

export default function BottomNavbar() {
  const navItems = [
    {
      to: "/",
      label: "المهام",
      icon: (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
    },
    {
      to: "/focus",
      label: "وقت التركيز",
      icon: (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      to: "/stats",
      label: "إحصائيات",
      icon: (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
    },
  ];

  return (
    <nav
      aria-label="شريط التنقل السفلي"
      className="fixed bottom-0 right-0 left-0 z-50 bg-[var(--color-surface)]/95 backdrop-blur-md border-t-2 border-[var(--color-border)] px-4 py-2"
    >
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-1 px-4 rounded-2xl transition-all duration-150 ${
                isActive
                  ? "text-[var(--color-primary)] font-black scale-105"
                  : "text-slate-400 hover:text-slate-600 font-bold"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={`p-2 rounded-2xl transition-all ${
                    isActive
                      ? "bg-[var(--color-primary-light)] border-2 border-[var(--color-primary)] border-b-4 shadow-sm"
                      : "bg-transparent border-2 border-transparent"
                  }`}
                >
                  {item.icon}
                </div>
                <span className="text-xs tracking-wide">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}