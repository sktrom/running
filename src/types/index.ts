export type RunType = 'easy' | 'recovery' | 'tempo' | 'intervals' | 'long' | 'race' | 'walk-jog';

export interface Run {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  distance: number; // km
  duration: number; // seconds
  pace: number; // seconds per km
  speed: number; // km/h
  calories: number; // kcal
  steps?: number;
  cadence?: number; // spm
  elevation?: number; // meters
  heartRateAvg?: number; // bpm
  heartRateMax?: number; // bpm
  type: RunType;
  rpe: number; // 1-10
  energyLevel: number; // 1-5
  mood: number; // 1-5
  sleepHours: number;
  bodyWeight?: number; // kg
  weather?: string;
  routeName?: string;
  notes?: string;
  plannedCompleted: boolean;
}

export type GoalType = 'weekly-distance' | 'monthly-distance' | 'target-weight' | 'target-pace' | 'target-5k' | 'target-10k' | 'target-half-marathon' | 'consistency';

export interface Goal {
  id: string;
  type: GoalType;
  targetValue: number; // interpretation depends on GoalType
  targetDate?: string; // YYYY-MM-DD
  createdAt: string; // YYYY-MM-DD
}
