import React, { useState } from 'react';
import { PlusIcon, TrashIcon } from '../components/Icons';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  SectionHeader,
  Select,
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { getTodayDateString } from '../engine/progression';
import type { WorkoutLog } from '../types/evolve';

export const FitnessView: React.FC = () => {
  const { data, addWorkout, deleteWorkout, upsertPhysicalDailyLog } = useEvolve();
  const today = getTodayDateString();
  const todayPhysical = data.physicalLogs.find((p) => p.date === today);

  // Daily biometric form
  const [steps, setSteps] = useState(todayPhysical?.steps ?? 0);
  const [sleepHours, setSleepHours] = useState(todayPhysical?.sleepHours ?? 7.5);
  const [energyLevel, setEnergyLevel] = useState(todayPhysical?.energyLevel ?? 4);

  // Workout form
  const [title, setTitle] = useState('');
  const [type, setType] = useState<WorkoutLog['type']>('strength');
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [intensity, setIntensity] = useState<WorkoutLog['intensity']>('moderate');
  const [notes, setNotes] = useState('');

  const handleSaveDaily = (e: React.FormEvent) => {
    e.preventDefault();
    upsertPhysicalDailyLog({
      date: today,
      steps: Math.max(0, steps),
      sleepHours: Math.max(0, Math.min(24, sleepHours)),
      energyLevel,
    });
  };

  const handleAddWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addWorkout({
      title: title.trim(),
      type,
      durationMinutes: Math.max(5, durationMinutes),
      intensity,
      notes: notes.trim(),
      date: today,
    });
    setTitle('');
    setNotes('');
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Physical Development"
        subtitle="Strength, movement, sleep, and physical readiness."
      />

      {/* Daily Activity & Sleep */}
      <Card elevated className="p-4">
        <form onSubmit={handleSaveDaily} className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
              Today&apos;s Activity &amp; Sleep ({today})
            </p>
            {todayPhysical && <Badge variant="solid">Saved</Badge>}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] text-[#A3A3A3] mb-1">Steps</label>
              <Input
                type="number"
                min={0}
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A3A3A3] mb-1">Sleep (hrs)</label>
              <Input
                type="number"
                step={0.5}
                min={0}
                max={24}
                value={sleepHours}
                onChange={(e) => setSleepHours(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#A3A3A3] mb-1">Energy (1-5)</label>
              <Input
                type="number"
                min={1}
                max={5}
                value={energyLevel}
                onChange={(e) => setEnergyLevel(Number(e.target.value))}
              />
            </div>
          </div>
          <Button type="submit" size="sm" className="w-full">
            Save Daily Metrics (7,000+ steps = +25 XP)
          </Button>
        </form>
      </Card>

      {/* Log Workout */}
      <Card className="p-4">
        <form onSubmit={handleAddWorkout} className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
            Log Workout
          </p>
          <Input
            placeholder="e.g., Upper Body Strength, 5km Tempo Run"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <div className="grid grid-cols-3 gap-2">
            <Select value={type} onChange={(e) => setType(e.target.value as WorkoutLog['type'])}>
              <option value="strength">Strength</option>
              <option value="cardio">Cardio</option>
              <option value="mobility">Mobility</option>
              <option value="sport">Sport</option>
              <option value="other">Other</option>
            </Select>
            <Input
              type="number"
              min={5}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              placeholder="Mins"
            />
            <Select
              value={intensity}
              onChange={(e) => setIntensity(e.target.value as WorkoutLog['intensity'])}
            >
              <option value="low">Low</option>
              <option value="moderate">Moderate</option>
              <option value="high">High</option>
            </Select>
          </div>
          <Textarea
            rows={2}
            placeholder="Sets, reps, distance, or notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <Button type="submit" size="sm" className="w-full">
            <PlusIcon /> Log Workout (+XP)
          </Button>
        </form>
      </Card>

      {/* Workout History */}
      <SectionHeader title="Recent Workouts" />
      {data.workouts.length === 0 ? (
        <EmptyState
          title="No workouts logged"
          description="Log training sessions to level up Physical Fitness."
        />
      ) : (
        <div className="space-y-2">
          {data.workouts.map((w) => (
            <Card key={w.id} className="p-3.5 flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <p className="text-sm font-medium text-white">{w.title}</p>
                  <Badge>{w.type}</Badge>
                  <Badge variant="muted">{w.durationMinutes}m · {w.intensity}</Badge>
                </div>
                {w.notes && <p className="text-xs text-[#A3A3A3] mt-1">{w.notes}</p>}
                <p className="text-[11px] text-[#666666] mt-1 tabular-nums">{w.date}</p>
              </div>
              <button
                type="button"
                aria-label="Delete workout"
                onClick={() => deleteWorkout(w.id)}
                className="p-1.5 text-[#666666] hover:text-white"
              >
                <TrashIcon />
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
