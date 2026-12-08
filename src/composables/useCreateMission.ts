import { db } from "../db/db";
import type { Mission, SubTask } from "../types/mission";

export interface NewSubTaskInput {
  title: string;
  shortDesc: string;
}

export interface CreateMissionPayload {
  title: string;
  description: string;
  deadline: string;
  subtasks: SubTask[];
}

/**
 *  saving a new mission with it's sub tasks in Dexie
 */
export async function createMissionWithSubtasks(
  payload: CreateMissionPayload
): Promise<number> {
  const cleanTitle = payload.title.trim()
  if (!cleanTitle) {
    throw new Error('يرجي ادخال عنوان المهمة');
  }

  const nowIso = new Date().toISOString()

  return db.transaction('rw', db.missions, db.tasks, async () => {
    const newMission: Mission = {
      title: payload.title.trim(),
      description: payload.description.trim(),
      deadline: payload.deadline,
      finished: false,
      rewardClaimed: false,
      createdAt: nowIso
    };

    const missionId = await db.missions.add(newMission);

    const validSubtasks: SubTask[] = payload.subtasks
      .filter((task) => task.title.trim().length > 0)
      .map((task) => ({
        missionId,
        title: task.title.trim(),
        shortDesc: task.shortDesc.trim(),
        completed: false,
        focusMinutes: 0
      }))

    if (validSubtasks.length > 0) {
      await db.tasks.bulkAdd(validSubtasks)
    }

    return missionId
  })
}