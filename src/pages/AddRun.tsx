import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { db } from '@/core/db';
import { Run, RunType } from '@/types';
import { calculatePace, calculateSpeed, estimateCalories } from '@/lib/calculate';

const schema = z.object({
  distance: z.number().min(0.1, "Distance must be > 0"),
  durationMinutes: z.number().min(1, "Duration must be > 0"),
  date: z.string().min(10),
  startTime: z.string().min(4),
  type: z.enum(['easy', 'recovery', 'tempo', 'intervals', 'long', 'race', 'walk-jog']),
  rpe: z.number().min(1).max(10),
  energyLevel: z.number().min(1).max(5),
  mood: z.number().min(1).max(5),
  sleepHours: z.number().min(0).max(24),
});

type FormValues = z.infer<typeof schema>;

export default function AddRun() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      startTime: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
      type: 'easy',
      rpe: 5,
      energyLevel: 3,
      mood: 3,
      sleepHours: 7,
      distance: 5,
      durationMinutes: 30
    }
  });

  const onSubmit = async (data: FormValues) => {
    const durationSeconds = data.durationMinutes * 60;
    const pace = calculatePace(durationSeconds, data.distance);
    const speed = calculateSpeed(durationSeconds, data.distance);
    const calories = estimateCalories(data.distance); // assumes default weight

    const newRun: Run = {
      id: crypto.randomUUID(),
      date: data.date,
      startTime: data.startTime,
      distance: data.distance,
      duration: durationSeconds,
      pace,
      speed,
      calories,
      type: data.type as RunType,
      rpe: data.rpe,
      energyLevel: data.energyLevel,
      mood: data.mood,
      sleepHours: data.sleepHours,
      plannedCompleted: true,
    };

    await db.runs.add(newRun);
    navigate('/');
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500 max-w-md mx-auto">
      <h2 className="text-2xl font-bold">{t('add_run')}</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>{t('distance')} ({t('km')})</Label>
            <Input type="number" step="0.01" {...register('distance', { valueAsNumber: true })} />
            {errors.distance && <p className="text-destructive text-sm">{errors.distance.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>{t('duration')} (min)</Label>
            <Input type="number" {...register('durationMinutes', { valueAsNumber: true })} />
            {errors.durationMinutes && <p className="text-destructive text-sm">{errors.durationMinutes.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>{t('date')}</Label>
            <Input type="date" {...register('date')} />
          </div>
          <div className="space-y-2">
            <Label>Time</Label>
            <Input type="time" {...register('startTime')} />
          </div>
        </div>

        <div className="space-y-2">
          <Label>{t('run_type')}</Label>
          <select 
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            {...register('type')}
          >
            <option value="easy">{t('easy')}</option>
            <option value="recovery">{t('recovery')}</option>
            <option value="tempo">{t('tempo')}</option>
            <option value="intervals">{t('intervals')}</option>
            <option value="long">{t('long_run')}</option>
            <option value="race">{t('race')}</option>
            <option value="walk-jog">{t('walk_jog')}</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label>{t('rpe')}</Label>
          <Input type="range" min="1" max="10" {...register('rpe', { valueAsNumber: true })} className="w-full form-range" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Very Easy</span>
            <span>Max Effort</span>
          </div>
        </div>

        <Button type="submit" className="w-full mt-6 bg-primary hover:bg-primary/90">{t('save')}</Button>
      </form>
    </div>
  );
}
