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
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { getTodayDateString } from '../engine/progression';
import type { GoalTimeframe } from '../types/evolve';

const TIMEFRAMES: { value: GoalTimeframe | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'long_term', label: 'Long-Term' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'daily', label: 'Daily' },
];

export const GoalsView: React.FC = () => {
  const { data, addGoal, updateGoal, toggleGoalComplete, toggleGoalMilestone, deleteGoal } =
    useEvolve();
  const [filter, setFilter] = useState<GoalTimeframe | 'all'>('all');
  const [openAdd, setOpenAdd] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [timeframe, setTimeframe] = useState<GoalTimeframe>('monthly');
  const [category, setCategory] = useState('Personal');
  const [targetDate, setTargetDate] = useState(getTodayDateString());
  const [milestonesText, setMilestonesText] = useState('');

  const filteredGoals = useMemo(() => {
    if (filter === 'all') return data.goals;
    return data.goals.filter((g) => g.timeframe === filter);
  }, [data.goals, filter]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const milestones = milestonesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((m, idx) => ({ id: `ms_${Date.now()}_${idx}`, title: m, completed: false }));

    addGoal({
      title: title.trim(),
      description: description.trim(),
      timeframe,
      category: category.trim() || 'General',
      targetDate,
      progress: 0,
      milestones,
    });

    setTitle('');
    setDescription('');
    setMilestonesText('');
    setOpenAdd(false);
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Goals & Milestones"
        subtitle="Long-term vision broken into executable targets."
        action={
          <Button size="sm" onClick={() => setOpenAdd(true)}>
            <PlusIcon /> New Goal
          </Button>
        }
      />

      {/* Filter Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {TIMEFRAMES.map((tf) => (
          <button
            key={tf.value}
            type="button"
            onClick={() => setFilter(tf.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
              filter === tf.value
                ? 'bg-white text-black border-white'
                : 'bg-[#111111] text-[#A3A3A3] border-[#292929] hover:text-white'
            }`}
          >
            {tf.label}
          </button>
        ))}
      </div>

      {filteredGoals.length === 0 ? (
        <EmptyState
          title="No goals in this view"
          description="Set clear long-term, monthly, weekly, or daily targets with milestones."
          action={
            <Button size="sm" onClick={() => setOpenAdd(true)}>
              <PlusIcon /> Add Goal
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredGoals.map((goal) => (
            <Card key={goal.id} className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <Badge variant={goal.completed ? 'solid' : 'default'}>
                      {goal.timeframe.replace('_', ' ')}
                    </Badge>
                    <Badge variant="muted">{goal.category}</Badge>
                    {goal.targetDate && (
                      <span className="text-[11px] text-[#666666] tabular-nums">
                        Due {goal.targetDate}
                      </span>
                    )}
                  </div>
                  <h3
                    className={`text-base font-medium ${
                      goal.completed ? 'text-[#666666] line-through' : 'text-white'
                    }`}
                  >
                    {goal.title}
                  </h3>
                  {goal.description && (
                    <p className="text-xs text-[#A3A3A3] mt-1">{goal.description}</p>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Toggle goal complete"
                    onClick={() => toggleGoalComplete(goal.id)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                      goal.completed
                        ? 'bg-white border-white text-black'
                        : 'border-[#525252] text-[#A3A3A3] hover:text-white'
                    }`}
                  >
                    <CheckIcon />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete goal"
                    onClick={() => deleteGoal(goal.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[#666666] hover:text-white"
                  >
                    <TrashIcon />
                  </button>
                </div>
              </div>

              {/* Progress bar + slider if no milestones */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-[#A3A3A3] tabular-nums">
                  <span>Progress</span>
                  <span>{goal.progress}%</span>
                </div>
                <ProgressBar value={goal.progress} />
                {goal.milestones.length === 0 && !goal.completed && (
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={goal.progress}
                    onChange={(e) => updateGoal(goal.id, { progress: Number(e.target.value) })}
                    className="w-full accent-white cursor-pointer mt-1"
                  />
                )}
              </div>

              {/* Milestones */}
              {goal.milestones.length > 0 && (
                <div className="pt-2 border-t border-[#292929] space-y-1.5">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                    Milestones
                  </p>
                  {goal.milestones.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleGoalMilestone(goal.id, m.id)}
                      className="w-full flex items-center gap-2.5 py-1 text-left"
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          m.completed ? 'bg-white border-white text-black' : 'border-[#525252]'
                        }`}
                      >
                        {m.completed && <CheckIcon className="w-3 h-3" />}
                      </span>
                      <span
                        className={`text-xs ${
                          m.completed ? 'text-[#666666] line-through' : 'text-[#A3A3A3]'
                        }`}
                      >
                        {m.title}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <Modal open={openAdd} onClose={() => setOpenAdd(false)} title="Create Goal">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1.5">Goal Title</label>
            <Input
              placeholder="e.g., Ship EVOLVE v1, Run 10km under 50m"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1.5">Description</label>
            <Textarea
              rows={2}
              placeholder="Why this matters and what done looks like..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1.5">Timeframe</label>
              <Select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as GoalTimeframe)}
              >
                <option value="long_term">Long-Term</option>
                <option value="monthly">Monthly</option>
                <option value="weekly">Weekly</option>
                <option value="daily">Daily Target</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1.5">Category</label>
              <Input value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1.5">Target Date</label>
            <Input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1.5">
              Milestones (one per line, optional)
            </label>
            <Textarea
              rows={3}
              placeholder="Complete research&#10;Build core prototype&#10;Finalize review"
              value={milestonesText}
              onChange={(e) => setMilestonesText(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full">
            Save Goal
          </Button>
        </form>
      </Modal>
    </div>
  );
};
