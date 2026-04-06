import { differenceInDays, parseISO, startOfWeek, startOfMonth, isWithinInterval, endOfWeek, endOfMonth, subDays } from 'date-fns';
import { Run } from '@/types';

// Pace in seconds per km
export const calculatePace = (durationSec: number, distanceKm: number): number => {
  if (distanceKm === 0) return 0;
  return durationSec / distanceKm;
};

// Speed in km/h
export const calculateSpeed = (durationSec: number, distanceKm: number): number => {
  if (durationSec === 0) return 0;
  return distanceKm / (durationSec / 3600);
};

// Simplified calorie estimate
export const estimateCalories = (distanceKm: number, weightKg: number = 70): number => {
  // Rough estimate: 1.036 calories per kg per km
  return Math.round(weightKg * distanceKm * 1.036);
};

export const calculateStreak = (runs: Run[], referenceDate: Date = new Date()): { current: number, longest: number } => {
  if (runs.length === 0) return { current: 0, longest: 0 };
  
  // Get unique run dates sorted descending
  const dates = [...new Set(runs.map(r => r.date))].sort((a, b) => b.localeCompare(a));
  
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  
  let lastDate: Date | null = null;
  
  for (let i = 0; i < dates.length; i++) {
    const curDate = parseISO(dates[i]);
    if (i === 0) {
      // Check if the most recent run was today or yesterday to count towards current
      const diffRef = differenceInDays(referenceDate, curDate);
      if (diffRef <= 1) {
        tempStreak = 1;
        currentStreak = 1; // start of streak
      } else {
        tempStreak = 1; // broken current, but starts a historical streak
      }
    } else {
      const diff = differenceInDays(lastDate!, curDate);
      if (diff === 1) {
        tempStreak++;
        if (currentStreak > 0 && i === currentStreak) {
          currentStreak++;
        }
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
      }
    }
    lastDate = curDate;
  }
  longestStreak = Math.max(longestStreak, tempStreak);

  return { current: currentStreak, longest: longestStreak };
};

export const getAggregatedTotals = (runs: Run[], date: Date = new Date()) => {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 }); // Monday start
  const weekEnd = endOfWeek(date, { weekStartsOn: 1 });
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);

  let weeklyDistance = 0;
  let monthlyDistance = 0;
  let totalDistance = 0;
  let maxDistance = 0;
  let fastestPaceFor5k = Infinity;

  runs.forEach(run => {
    const d = parseISO(run.date);
    totalDistance += run.distance;
    
    if (isWithinInterval(d, { start: weekStart, end: weekEnd })) {
      weeklyDistance += run.distance;
    }
    if (isWithinInterval(d, { start: monthStart, end: monthEnd })) {
      monthlyDistance += run.distance;
    }
    
    if (run.distance > maxDistance) {
      maxDistance = run.distance;
    }

    if (run.distance >= 5 && run.pace > 0 && run.pace < fastestPaceFor5k) {
      fastestPaceFor5k = run.pace;
    }
  });

  return {
    weeklyDistance,
    monthlyDistance,
    totalDistance,
    maxDistance,
    fastestPaceFor5k: fastestPaceFor5k === Infinity ? 0 : fastestPaceFor5k
  };
};

// Rolling 7-day distances vs 28 day distances for fatigue
export const getTrainingLoad = (runs: Run[], referenceDate: Date = new Date()) => {
  const today = referenceDate;
  let recent7 = 0;
  let recent28 = 0;

  runs.forEach(r => {
    const d = parseISO(r.date);
    const diff = differenceInDays(today, d);
    
    if (diff <= 7) recent7 += r.distance;
    if (diff <= 28) recent28 += r.distance;
  });

  const average28 = recent28 / 4; // average weekly volume over 4 weeks
  const ratio = average28 > 0 ? recent7 / average28 : 1;
  
  return {
    recent7,
    recent28,
    ratio
  };
};
