import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { db } from '@/core/db';
import { Run } from '@/types';
import { getAggregatedTotals, calculateStreak } from '@/lib/calculate';
import { formatPace } from '@/lib/utils';
import { Flame, Medal, TrendingUp, Activity } from 'lucide-react';

export default function Dashboard() {
  const { t } = useTranslation();
  const [runs, setRuns] = useState<Run[]>([]);
  const [stats, setStats] = useState({
    weeklyDistance: 0,
    monthlyDistance: 0,
    currentStreak: 0,
    longestStreak: 0,
    fastestPace: 0
  });

  useEffect(() => {
    const loadStats = async () => {
      const allRuns = await db.runs.toArray();
      setRuns(allRuns);
      const totals = getAggregatedTotals(allRuns);
      const streaks = calculateStreak(allRuns);
      
      setStats({
        weeklyDistance: totals.weeklyDistance,
        monthlyDistance: totals.monthlyDistance,
        currentStreak: streaks.current,
        longestStreak: streaks.longest,
        fastestPace: totals.fastestPaceFor5k
      });
    };
    loadStats();
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      <h2 className="text-2xl font-bold tracking-tight">{t('welcome')}</h2>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-4">
            <CardTitle className="text-sm font-medium">{t('weekly_target')}</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-2xl font-bold">{stats.weeklyDistance.toFixed(1)} <span className="text-sm font-normal text-muted-foreground">{t('km')}</span></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-4">
            <CardTitle className="text-sm font-medium">{t('streak')}</CardTitle>
            <Flame className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-2xl font-bold">{stats.currentStreak} <span className="text-sm font-normal text-muted-foreground">{t('days')}</span></div>
            <p className="text-xs text-muted-foreground mt-1">
              Max: {stats.longestStreak}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <TrendingUp className="h-6 w-6 text-primary mb-2" />
            <p className="text-sm text-muted-foreground">{t('distance')}</p>
            <p className="text-xl font-semibold">{stats.monthlyDistance.toFixed(1)} {t('km')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <Medal className="h-6 w-6 text-primary mb-2" />
            <p className="text-sm text-muted-foreground">5K PR Pace</p>
            <p className="text-xl font-semibold">{stats.fastestPace > 0 ? formatPace(stats.fastestPace) : '--:--'}</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg">{t('recent_runs')}</h3>
        {runs.length === 0 ? (
          <p className="text-muted-foreground text-sm">{t('no_runs')}</p>
        ) : (
          <div className="space-y-3">
            {runs.sort((a,b) => b.date.localeCompare(a.date)).slice(0, 3).map(run => (
              <Card key={run.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-bold">{run.distance} {t('km')}</p>
                  <p className="text-xs text-muted-foreground">{run.date} • {t(run.type)}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">{formatPace(run.pace)}</p>
                  <p className="text-xs text-muted-foreground">{Math.round(run.duration/60)} min</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
