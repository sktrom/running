import Dexie, { Table } from 'dexie';
import { Run, Goal } from '@/types';

export class RunTrackerDB extends Dexie {
  runs!: Table<Run, string>;
  goals!: Table<Goal, string>;

  constructor() {
    super('RunTrackerDB');
    this.version(1).stores({
      runs: 'id, date, type', // primary key 'id', indexed keys 'date' and 'type'
      goals: 'id, type'
    });
  }
}

export const db = new RunTrackerDB();
