import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { db } from '@/core/db';
import { Run } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { formatPace, formatTime } from '@/lib/utils';
import { Calendar, Trash2 } from 'lucide-react';

export default function RunHistory() {
  const { t } = useTranslation();
  const [runs, setRuns] = useState<Run[]>([]);

  useEffect(() => {
    loadRuns();
  }, []);

  const loadRuns = async () => {
    const allRuns = await db.runs.orderBy('date').reverse().toArray();
    setRuns(allRuns);
  };

  const deleteRun = async (id: string) => {
    if (confirm('Delete this run?')) {
      await db.runs.delete(id);
      loadRuns();
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-500">
      <h2 className="text-2xl font-bold mb-6">{t('history')}</h2>
      
      {runs.length === 0 ? (
        <p className="text-muted-foreground">{t('no_runs')}</p>
      ) : (
        <div className="space-y-3">
          {runs.map(run => (
            <Card key={run.id} className="overflow-hidden">
              <CardContent className="p-4 flex gap-4 items-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg">{run.distance} {t('km')}</h3>
                    <button onClick={() => deleteRun(run.id)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{run.date} • {run.startTime} • {t(run.type)}</p>
                  <div className="flex gap-4 text-sm font-medium">
                    <span>{formatTime(run.duration)}</span>
                    <span className="text-primary">{formatPace(run.pace)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
