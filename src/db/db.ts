import Dexie, { type Table } from "dexie";
import type { Mission, SubTask, FocusSession, UserState } from "../types/mission";

export class AppDatabase extends Dexie {
  missions!: Table<Mission, number>;
  tasks!: Table<SubTask, number>;
  focusSessions!: Table<FocusSession, number>;
  userStats!: Table<UserState, string>;

  constructor() {
    super('MongezAppDB');

    this.version(1).stores({
      missions: '++id, finished, deadline, createdAt',
      tasks: '++id, missionId, completed',
      focusSessions: '++id, missionId, taskId, completedAt',
      userStats: 'id', 
    });
  }
}

export const db = new AppDatabase();