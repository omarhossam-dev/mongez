import { db } from '../db/db';
import { MISSION_REWARD_COINS } from './useMissionHelpers';

const MAIN_STATS_ID = 'main';

async function awardMissionCoinsIfNeeded(missionId: number): Promise<void> {
  const mission = await db.missions.get(missionId);
  if (!mission || !mission.finished || mission.rewardClaimed) {
    return;
  }

  const nowIso = new Date().toISOString();
  const existingStats = await db.userStats.get(MAIN_STATS_ID);

  if (existingStats) {
    await db.userStats.update(MAIN_STATS_ID, {
      coins: existingStats.coins + MISSION_REWARD_COINS,
    });
  } else {
    await db.userStats.add({
      id: MAIN_STATS_ID,
      coins: MISSION_REWARD_COINS,
      streak: 0,
      lastActiveDate: nowIso.slice(0, 10),
    });
  }

  await db.missions.update(missionId, {
    rewardClaimed: true,
    finishedAt: mission.finishedAt ?? nowIso,
  });
}

export async function toggleSubTaskCompletion(
  missionId: number,
  taskId: number,
  completed: boolean
): Promise<void> {
  const nowIso = new Date().toISOString();

  await db.transaction('rw', db.missions, db.tasks, db.userStats, async () => {
    await db.tasks.update(taskId, {
      completed,
      completedAt: completed ? nowIso : undefined,
    });

    const missionTasks = await db.tasks.where('missionId').equals(missionId).toArray();
    const allCompleted =
      missionTasks.length > 0 && missionTasks.every((task) => task.completed);

    if (allCompleted) {
      await db.missions.update(missionId, {
        finished: true,
        finishedAt: nowIso,
      });
      await awardMissionCoinsIfNeeded(missionId);
    } else if (!completed) {
      await db.missions.update(missionId, {
        finished: false,
        finishedAt: undefined,
      });
    }
  });
}

export async function completeMissionManually(missionId: number): Promise<void> {
  const nowIso = new Date().toISOString();

  await db.transaction('rw', db.missions, db.userStats, async () => {
    await db.missions.update(missionId, {
      finished: true,
      finishedAt: nowIso,
    });
    await awardMissionCoinsIfNeeded(missionId);
  });
}

export async function updateMissionDetails(
  missionId: number,
  updates: { title: string; description: string; deadline: string }
): Promise<void> {
  const cleanTitle = updates.title.trim();
  if (!cleanTitle) {
    throw new Error('عنوان المهمة مطلوب');
  }

  await db.missions.update(missionId, {
    title: cleanTitle,
    description: updates.description.trim(),
    deadline: updates.deadline,
  });
}

export async function deleteMissionAndSubtasks(missionId: number): Promise<void> {
  await db.transaction('rw', db.missions, db.tasks, async () => {
    await db.tasks.where('missionId').equals(missionId).delete();
    await db.missions.delete(missionId);
  });
}