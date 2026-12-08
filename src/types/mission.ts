export interface Mission {
  id?: number;
  title: string;
  description: string;
  deadline: string; // YYYY-MM-DD
  finished: boolean;
  rewardClaimed: boolean;
  createdAt: string;
  finishedAt?: string;
}

export interface SubTask {
  id?: number;
  missionId: number;
  title: string;
  shortDesc: string;
  completed: boolean;
  focusMinutes: number;
  completedAt?: boolean;
}

export interface FocusSession {
  id?: number;
  missionId?: number;
  taskId?: number;
  durationMinutes: number;
  coinsEarned: number;
  completedAt: string;
  customTopic?: string;
}

export interface UserState {
  id: string;
  coins: number;
  streak: number;
  lastActiveDate: string;
  unlockedThemes?: string[]; 
  activeThemeId?: string;
}