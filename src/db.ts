import Dexie from 'dexie';

export const db = new Dexie('AppDB');
db.version(1).stores({
  focusSessions: '++id, title, learnt, duration, date, startTime, endTime, isRunning',
  missions: '++id, title, date, addedAt, updatedAt, finished, description'
})