import React, { useMemo, useState } from 'react';
import { CheckIcon, PlusIcon, TrashIcon } from '../components/Icons';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  ProgressBar,
  SectionHeader,
  Select,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import {
  ATTRIBUTE_DEFINITIONS,
  computeStreak,
  getPastDateString,
  getTodayDateString,
} from '../engine/progression';
import type { AttributeKey } from '../types/evolve';

export const HabitsView: React.FC = () => {
  const { data, addHabit, toggleHabitForDate, deleteHabit } = useEvolve();
  const [openAdd, setOpenAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Discipline');
  const [attributeKey, setAttributeKey] = useState<AttributeKey>('discipline');
  const [xpReward, setXpReward] = useState(20);
  const [targetDaysPerWeek, setTargetDaysPerWeek] = useState(7);

  const today = getTodayDateString();
  const last14Days = useMemo(
    () => Array.from({ length: 14 }, (_, i) => getPastDateString(13 - i)),
    []
  );
  const last7Days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => getPastDateString(6 - i)),
    []
  );

  const activeHabits = useMemo(() => data.habits.filter((h) => !h.archived), [data.habits]);

  const weeklyStats = useMemo(() => {
    if (activeHabits.length === 0) return { completed: 0, possible: 0, rate: 0 };
    const possible = activeHabits.length * 7;
    const completed = data.habitLogs.filter(
      (l) => l.completed && last7Days.includes(l.date) && activeHabits.some((h) => h.id === l.habitId)
    ).length;
    return {
      completed,
      possible,
      rate: Math.round((completed / possible) * 100),
    };
  }, [activeHabits, data.habitLogs, last7Days]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addHabit({
      title: title.trim(),
      category: category.trim() || 'General',
      attributeKey,
      xpReward: Math.max(5, Math.min(100, xpReward)),
      targetDaysPerWeek,
    });
    setTitle('');
    setOpenAdd(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Discipline & Habits"
        subtitle="Daily consistency compounds into character."
        action={
          <Button size="sm" onClick={() => setOpenAdd(true)}>
            <PlusIcon /> New Habit
          </Button>
        }
      />

      {/* Weekly Report Card */}
      <Card elevated className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#A3A3A3]">7-Day Completion Rate</p>
            <p className="text-2xl font-semibold tabular-nums text-white mt-0.5">{weeklyStats.rate}%</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#666666]">Check-ins</p>
            <p className="text-sm font-medium tabular-nums text-[#A3A3A3] mt-1">
              {weeklyStats.completed} / {weeklyStats.possible}
            </p>
          </div>
        </div>
        <ProgressBar value={weeklyStats.rate} />
      </Card>

      {/* Habit List + 14-day calendar */}
      {activeHabits.length === 0 ? (
        <EmptyState
          title="No habits yet"
          description="Add your core daily non-negotiables: reading, training, deep work, hydration, or sleep."
          action={
            <Button size="sm" onClick={() => setOpenAdd(true)}>
              <PlusIcon /> Create First Habit
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {activeHabits.map((habit) => {
            const doneToday = data.habitLogs.some(
              (l) => l.habitId === habit.id && l.date === today && l.completed
            );
            const habitDates = data.habitLogs
              .filter((l) => l.habitId === habit.id && l.completed)
              .map((l) => l.date);
            const habitStreak = computeStreak(habitDates);

            return (
              <Card key={habit.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleHabitForDate(habit.id, today)}
                    className="flex items-start gap-3 text-left min-w-0 flex-1"
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                        doneToday ? 'bg-white border-white text-black' : 'border-[#525252]'
                      }`}
                    >
                      {doneToday && <CheckIcon />}
                    </span>
                    <div className="min-w-0">
                      <p className={`text-sm font-medium ${doneToday ? 'text-[#A3A3A3] line-through' : 'text-white'}`}>
                        {habit.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        <Badge>{habit.category}</Badge>
                        <span className="text-[11px] text-[#A3A3A3] tabular-nums">
                          {habitStreak}d streak · +{habit.xpReward} XP
                        </span>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    aria-label="Delete habit"
                    onClick={() => deleteHabit(habit.id)}
                    className="p-2 text-[#666666] hover:text-white"
                  >
                    <TrashIcon />
                  </button>
                </div>

                {/* 14-day monochrome completion calendar */}
                <div className="pt-2 border-t border-[#292929]">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                      14-Day History
                    </span>
                    <span className="text-[10px] text-[#666666] tabular-nums">
                      {habitDates.filter((d) => last14Days.includes(d)).length}/14 days
                    </span>
                  </div>
                  <div className="grid grid-cols-14 gap-1">
                    {last14Days.map((d) => {
                      const completed = habitDates.includes(d);
                      const isToday = d === today;
                      return (
                        <button
                          key={d}
                          type="button"
                          title={d}
                          onClick={() => toggleHabitForDate(habit.id, d)}
                          className={`h-5 rounded-sm border transition-colors ${
                            completed
                              ? 'bg-white border-white'
                              : isToday
                              ? 'bg-[#181818] border-[#666666]'
                              : 'bg-[#0A0A0A] border-[#292929]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={openAdd} onClose={() => setOpenAdd(false)} title="New Custom Habit">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1.5">Habit Title</label>
            <Input
              placeholder="e.g., Read 20 pages, 45m Deep Work"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1.5">Category</label>
              <Input value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1.5">Target Days / Week</label>
              <Input
                type="number"
                min={1}
                max={7}
                value={targetDaysPerWeek}
                onChange={(e) => setTargetDaysPerWeek(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1.5">Attribute</label>
              <Select
                value={attributeKey}
                onChange={(e) => setAttributeKey(e.target.value as AttributeKey)}
              >
                {ATTRIBUTE_DEFINITIONS.map((a) => (
                  <option key={a.key} value={a.key}>
                    {a.name}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1.5">XP Reward</label>
              <Input
                type="number"
                min={5}
                max={100}
                value={xpReward}
                onChange={(e) => setXpReward(Number(e.target.value))}
              />
            </div>
          </div>
          <Button type="submit" className="w-full">
            Save Habit
          </Button>
        </form>
      </Modal>
    </div>
  );
};
