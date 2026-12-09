import { db } from '../db/db';

export interface AppTheme {
  id: string;
  name: string;
  price: number;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  accent: string;
  accentDark: string;
  accentLight: string;
}

export const APP_THEMES: AppTheme[] = [
  {
    id: 'indigo-gold',
    name: 'أفق النيلي والذهب',
    price: 0,
    primary: '#4f46e5',
    primaryDark: '#3730a3',
    primaryLight: '#e0e7ff',
    accent: '#f59e0b',
    accentDark: '#b45309',
    accentLight: '#fef3c7',
  },
  {
    id: 'emerald-sun',
    name: 'واحة الزمرد والشمس',
    price: 120,
    primary: '#059669',
    primaryDark: '#065f46',
    primaryLight: '#d1fae5',
    accent: '#eab308',
    accentDark: '#a16207',
    accentLight: '#fef9c3',
  },
  {
    id: 'berry-violet',
    name: 'شفق التوت والبنفسج',
    price: 180,
    primary: '#9333ea',
    primaryDark: '#6b21a8',
    primaryLight: '#f3e8ff',
    accent: '#ec4899',
    accentDark: '#9d174d',
    accentLight: '#fce7f3',
  },
  {
    id: 'ocean-amber',
    name: 'موج المحيط والعنبر',
    price: 240,
    primary: '#0284c7',
    primaryDark: '#075985',
    primaryLight: '#e0f2fe',
    accent: '#f97316',
    accentDark: '#9a3412',
    accentLight: '#ffedd5',
  },
];

const THEME_STORAGE_KEY = 'enjaz_active_theme_v1';
const MAIN_STATS_ID = 'main';

export function getThemeById(themeId?: string): AppTheme {
  return APP_THEMES.find((t) => t.id === themeId) ?? APP_THEMES[0];
}

export function applyThemeVariables(theme: AppTheme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--color-primary', theme.primary);
  root.style.setProperty('--color-primary-dark', theme.primaryDark);
  root.style.setProperty('--color-primary-light', theme.primaryLight);
  root.style.setProperty('--color-accent', theme.accent);
  root.style.setProperty('--color-accent-dark', theme.accentDark);
  root.style.setProperty('--color-accent-light', theme.accentLight);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme.id);
  } catch {
    // Ignore storage errors on restricted mobile browsers
  }
}

export function hydrateSavedTheme(): void {
  try {
    const savedId = localStorage.getItem(THEME_STORAGE_KEY) ?? undefined;
    applyThemeVariables(getThemeById(savedId));
  } catch {
    applyThemeVariables(APP_THEMES[0]);
  }
}

export async function purchaseOrEquipTheme(
  themeId: string
): Promise<{ ok: boolean; message: string }> {
  const targetTheme = getThemeById(themeId);
  const nowDate = new Date().toISOString().slice(0, 10);

  return db.transaction('rw', db.userStats, async () => {
    const stats = await db.userStats.get(MAIN_STATS_ID);
    const currentCoins = stats?.coins ?? 0;
    const unlocked = new Set<string>(stats?.unlockedThemes ?? [APP_THEMES[0].id]);

    if (unlocked.has(targetTheme.id)) {
      if (stats) {
        await db.userStats.update(MAIN_STATS_ID, { activeThemeId: targetTheme.id });
      } else {
        await db.userStats.add({
          id: MAIN_STATS_ID,
          coins: 0,
          streak: 0,
          lastActiveDate: nowDate,
          unlockedThemes: [APP_THEMES[0].id],
          activeThemeId: targetTheme.id,
        });
      }
      applyThemeVariables(targetTheme);
      return { ok: true, message: `تم تفعيل ثيم "${targetTheme.name}" ✨` };
    }

    if (currentCoins < targetTheme.price) {
      return {
        ok: false,
        message: `تحتاج إلى ${targetTheme.price} عملة لشراء هذا الثيم.`,
      };
    }

    unlocked.add(targetTheme.id);
    const nextCoins = currentCoins - targetTheme.price;

    if (stats) {
      await db.userStats.update(MAIN_STATS_ID, {
        coins: nextCoins,
        unlockedThemes: Array.from(unlocked),
        activeThemeId: targetTheme.id,
      });
    } else {
      await db.userStats.add({
        id: MAIN_STATS_ID,
        coins: nextCoins,
        streak: 0,
        lastActiveDate: nowDate,
        unlockedThemes: Array.from(unlocked),
        activeThemeId: targetTheme.id,
      });
    }

    applyThemeVariables(targetTheme);
    return { ok: true, message: `مبروك! اشتريت وفعّلت "${targetTheme.name}" 🎉` };
  });
}