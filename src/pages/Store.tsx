import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Store, Coins, Check, Lock, Sparkles } from 'lucide-react';
import { db } from '../db/db';
import ActionButton from '../components/ui/ActionButton';
import {
  APP_THEMES,
  applyThemeVariables,
  getThemeById,
  purchaseOrEquipTheme,
} from '../composables/useThemeStore';

export default function StorePage() {
  const userStats = useLiveQuery(() => db.userStats.get('main'), []);
  const coins = userStats?.coins ?? 0;
  const activeThemeId = userStats?.activeThemeId ?? APP_THEMES[0].id;
  const unlockedThemes = new Set<string>(
    userStats?.unlockedThemes ?? [APP_THEMES[0].id]
  );

  const [busyThemeId, setBusyThemeId] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  useEffect(() => {
    if (userStats?.activeThemeId) {
      applyThemeVariables(getThemeById(userStats.activeThemeId));
    }
  }, [userStats?.activeThemeId]);

  const handleThemeAction = async (themeId: string) => {
    setBusyThemeId(themeId);
    setStatusBanner(null);
    try {
      const result = await purchaseOrEquipTheme(themeId);
      setStatusBanner({ ok: result.ok, text: result.message });
    } finally {
      setBusyThemeId(null);
    }
  };

  return (
    <section
      aria-labelledby="store-heading"
      className="w-full max-w-xl mx-auto pb-10 space-y-5"
    >
      {/* الهيدر وعرض الرصيد */}
      <header className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] border-b-4 rounded-3xl p-4 sm:p-5 shadow-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[var(--color-primary-light)] border-2 border-[var(--color-primary)]/30 flex items-center justify-center text-[var(--color-primary)] shrink-0">
            <Store className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h1
              id="store-heading"
              className="text-xl sm:text-2xl font-black text-slate-800"
            >
              متجر الثيمات
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-500">
              غيّر ألوان التطبيق بعملات إنجازك 🎨
            </p>
          </div>
        </div>

        <div
          aria-label={`رصيدك الحالي ${coins} عملة`}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[var(--color-accent-light)] border-2 border-[var(--color-accent)]/50 text-[var(--color-accent-dark)] font-black text-sm shrink-0"
        >
          <Coins className="w-4 h-4" aria-hidden="true" />
          <span dir="ltr">{coins}</span>
        </div>
      </header>

      {statusBanner && (
        <div
          role={statusBanner.ok ? 'status' : 'alert'}
          className={`p-3.5 rounded-2xl border-2 text-sm font-extrabold flex items-center gap-2 ${
            statusBanner.ok
              ? 'bg-[var(--color-success-light)] border-[var(--color-success)] text-[var(--color-success-dark)]'
              : 'bg-[var(--color-danger-light)] border-[var(--color-danger)] text-[var(--color-danger-dark)]'
          }`}
        >
          <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{statusBanner.text}</span>
        </div>
      )}

      {/* بطاقات الثيمات */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {APP_THEMES.map((theme) => {
          const isUnlocked = unlockedThemes.has(theme.id);
          const isActive = activeThemeId === theme.id;
          const canAfford = coins >= theme.price;

          return (
            <li
              key={theme.id}
              className={`bg-[var(--color-surface)] rounded-3xl border-2 border-b-4 p-4 shadow-xs flex flex-col justify-between gap-4 transition-colors ${
                isActive
                  ? 'border-[var(--color-primary)]'
                  : 'border-[var(--color-border)]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-black text-slate-800">
                    {theme.name}
                  </h2>
                  {isActive ? (
                    <span className="px-2.5 py-1 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary-dark)] text-xs font-black">
                      مفعّل ✓
                    </span>
                  ) : !isUnlocked ? (
                    <span
                      dir="ltr"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-black"
                    >
                      <Coins className="w-3.5 h-3.5 text-[var(--color-accent-dark)]" aria-hidden="true" />
                      {theme.price}
                    </span>
                  ) : null}
                </div>

                {/* معاينة ألوان الثيم */}
                <div
                  aria-hidden="true"
                  className="flex items-center gap-2 p-2.5 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <span
                    className="w-8 h-8 rounded-xl border border-black/10"
                    style={{ backgroundColor: theme.primary }}
                  />
                  <span
                    className="w-8 h-8 rounded-xl border border-black/10"
                    style={{ backgroundColor: theme.primaryLight }}
                  />
                  <span
                    className="w-8 h-8 rounded-xl border border-black/10"
                    style={{ backgroundColor: theme.accent }}
                  />
                  <span
                    className="w-8 h-8 rounded-xl border border-black/10"
                    style={{ backgroundColor: theme.accentLight }}
                  />
                </div>
              </div>

              {isActive ? (
                <ActionButton
                  type="button"
                  variant="ghost"
                  disabled
                  className="w-full py-2.5 px-4 text-sm"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>قيد الاستخدام</span>
                </ActionButton>
              ) : isUnlocked ? (
                <ActionButton
                  type="button"
                  variant="accent"
                  disabled={busyThemeId === theme.id}
                  onClick={() => handleThemeAction(theme.id)}
                  className="w-full py-2.5 px-4 text-sm"
                >
                  <span>
                    {busyThemeId === theme.id ? 'جاري التفعيل...' : 'تفعيل الثيم'}
                  </span>
                </ActionButton>
              ) : (
                <ActionButton
                  type="button"
                  variant={canAfford ? 'primary' : 'ghost'}
                  disabled={!canAfford || busyThemeId === theme.id}
                  onClick={() => handleThemeAction(theme.id)}
                  className="w-full py-2.5 px-4 text-sm"
                >
                  {!canAfford && <Lock className="w-4 h-4" aria-hidden="true" />}
                  <span>
                    {busyThemeId === theme.id
                      ? 'جاري الشراء...'
                      : canAfford
                        ? `شراء (${theme.price} عملة)`
                        : `ينقصك ${theme.price - coins} عملة`}
                  </span>
                </ActionButton>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}