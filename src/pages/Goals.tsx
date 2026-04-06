import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { db } from '@/core/db';
import { Goal } from '@/types';
import { getAggregatedTotals } from '@/lib/calculate';
import { Target } from 'lucide-react';

export default function Goals() {
  const { t } = useTranslation();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [progress, setProgress] = useState({ weekly: 0, monthly: 0 });

  useEffect(() => {
    const load = async () => {
      const allGoals = await db.goals.toArray();
      setGoals(allGoals);
      
      const runs = await db.runs.toArray();
      const totals = getAggregatedTotals(runs);
      setProgress({ weekly: totals.weeklyDistance, monthly: totals.monthlyDistance });
    };
    load();
  }, []);

  const addDefaultGoals = async () => {
    await db.goals.bulkAdd([
      { id: crypto.randomUUID(), type: 'weekly-distance', targetValue: 15, createdAt: new Date().toISOString() },
      { id: crypto.randomUUID(), type: 'monthly-distance', targetValue: 50, createdAt: new Date().toISOString() }
    ]);
    const allGoals = await db.goals.toArray();
    setGoals(allGoals);
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{t('goals')}</h2>
        <button onClick={addDefaultGoals} className="text-sm text-primary underline">Auto-set Starter Goals</button>
      </div>

      {goals.length === 0 ? (
        <p className="text-muted-foreground text-sm">No goals set yet. Click auto-set starter goals to begin.</p>
      ) : (
        <div className="space-y-4">
          {goals.map(g => {
            const current = g.type === 'weekly-distance' ? progress.weekly : progress.monthly;
            const pct = Math.min((current / g.targetValue) * 100, 100);
            return (
              <Card key={g.id}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    {g.type === 'weekly-distance' ? 'Weekly Distance' : 'Monthly Distance'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{current.toFixed(1)} km</span>
                    <span className="text-muted-foreground">{g.targetValue} km</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${pct}%` }} />
                  </div>
                  {pct >= 100 && <p className="text-xs text-primary mt-2 font-bold animate-pulse">Goal Achieved! 🎉</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
