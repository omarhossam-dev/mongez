import { db } from '../db/db';
import { calculateFocusCoins } from './useMissionHelpers';

const MAIN_STATS_ID = 'main';

function getTodayDateString(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayDateString(date = new Date()): string {
  const yesterday = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
  return getTodayDateString(yesterday);
}

export interface SaveFocusSessionInput {
  missionId?: number;
  taskId?: number;
  customTopic?: string;
  durationMinutes: number;
}

/**
 * حفظ جلسة التركيز وتحديث دقائق المهمة الفرعية والعملات والستريك
 */
export async function saveFocusSession(
  input: SaveFocusSessionInput
): Promise<{ coinsEarned: number; totalMinutes: number }> {
  const minutes = Math.max(1, Math.round(input.durationMinutes));
  const now = new Date();
  const todayStr = getTodayDateString(now);
  const yesterdayStr = getYesterdayDateString(now);

  return db.transaction(
    'rw',
    db.focusSessions,
    db.tasks,
    db.userStats,
    async () => {
      const existingStats = await db.userStats.get(MAIN_STATS_ID);
      const previousMinutes = existingStats
        ? (await db.focusSessions.toArray()).reduce(
            (acc, s) => acc + s.durationMinutes,
            0
          )
        : 0;

      const prevCoinsAwarded = calculateFocusCoins(previousMinutes);
      const newTotalMinutes = previousMinutes + minutes;
      const newCoinsAwarded = calculateFocusCoins(newTotalMinutes);
      const coinsEarned = Math.max(0, newCoinsAwarded - prevCoinsAwarded);

      await db.focusSessions.add({
        missionId: input.missionId,
        taskId: input.taskId,
        customTopic: input.customTopic?.trim() || undefined,
        durationMinutes: minutes,
        coinsEarned,
        completedAt: now.toISOString(),
      });

      if (input.taskId) {
        const task = await db.tasks.get(input.taskId);
        if (task) {
          await db.tasks.update(input.taskId, {
            focusMinutes: (task.focusMinutes ?? 0) + minutes,
          });
        }
      }

      let nextStreak = existingStats?.streak ?? 0;
      if (!existingStats) {
        nextStreak = 1;
      } else if (existingStats.lastActiveDate === todayStr) {
        nextStreak = existingStats.streak;
      } else if (existingStats.lastActiveDate === yesterdayStr) {
        nextStreak = existingStats.streak + 1;
      } else {
        nextStreak = 1;
      }

      const currentCoins = existingStats?.coins ?? 0;
      const nextCoins = currentCoins + coinsEarned;

      if (existingStats) {
        await db.userStats.update(MAIN_STATS_ID, {
          coins: nextCoins,
          streak: nextStreak,
          lastActiveDate: todayStr,
        });
      } else {
        await db.userStats.add({
          id: MAIN_STATS_ID,
          coins: nextCoins,
          streak: nextStreak,
          lastActiveDate: todayStr,
        });
      }

      return { coinsEarned, totalMinutes: newTotalMinutes };
    }
  );
}