import React, { useMemo, useState } from 'react';
import { CheckIcon, PlusIcon, TrashIcon } from '../components/Icons';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  SectionHeader,
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { getTodayDateString } from '../engine/progression';
import { GoalsView } from './GoalsView';

export const PlannerView: React.FC = () => {
  const { data, addDailyTask, toggleDailyTask, deleteDailyTask, addWeeklyReview } = useEvolve();
  const [subTab, setSubTab] = useState<'daily' | 'goals' | 'weekly'>('daily');
  const [selectedDate, setSelectedDate] = useState(getTodayDateString());
  const [taskTitle, setTaskTitle] = useState('');
  const [timeBlock, setTimeBlock] = useState('09:00');

  // Weekly review form
  const [wins, setWins] = useState('');
  const [challenges, setChallenges] = useState('');
  const [nextWeekFocus, setNextWeekFocus] = useState('');
  const [rating, setRating] = useState(8);

  const dayTasks = useMemo(
    () =>
      data.dailyPlanTasks
        .filter((t) => t.date === selectedDate)
        .sort((a, b) => a.timeBlock.localeCompare(b.timeBlock)),
    [data.dailyPlanTasks, selectedDate]
  );

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addDailyTask({
      date: selectedDate,
      title: taskTitle.trim(),
      timeBlock: timeBlock.trim() || 'Anytime',
    });
    setTaskTitle('');
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wins.trim() && !nextWeekFocus.trim()) return;
    addWeeklyReview({
      weekStartDate: getTodayDateString(),
      wins: wins.trim(),
      challenges: challenges.trim(),
      nextWeekFocus: nextWeekFocus.trim(),
      rating,
    });
    setWins('');
    setChallenges('');
    setNextWeekFocus('');
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#292929] bg-[#0A0A0A] p-1">
        {(
          [
            { id: 'daily', label: 'Daily Plan' },
            { id: 'goals', label: 'Goals' },
            { id: 'weekly', label: 'Weekly Review' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`min-h-[38px] rounded-lg text-xs font-medium transition-colors ${
              subTab === tab.id ? 'bg-white text-black' : 'text-[#A3A3A3] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'daily' && (
        <div className="space-y-5">
          <SectionHeader
            title="Daily Planner"
            subtitle="Time-blocked execution for today."
            action={
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="!w-auto !min-h-[36px] text-xs"
              />
            }
          />

          <form onSubmit={handleAddTask} className="flex gap-2">
            <Input
              type="time"
              value={timeBlock}
              onChange={(e) => setTimeBlock(e.target.value)}
              className="!w-28 shrink-0"
            />
            <Input
              placeholder="Add planned task..."
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />
            <Button type="submit" aria-label="Add task" className="shrink-0">
              <PlusIcon />
            </Button>
          </form>

          {dayTasks.length === 0 ? (
            <EmptyState
              title="Clear schedule"
              description="Add time-blocked tasks for this date to structure your execution."
            />
          ) : (
            <Card className="divide-y divide-[#292929]">
              {dayTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between gap-3 px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleDailyTask(task.id)}
                    className="flex items-center gap-3 text-left flex-1 min-w-0"
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        task.completed ? 'bg-white border-white text-black' : 'border-[#525252]'
                      }`}
                    >
                      {task.completed && <CheckIcon className="w-3.5 h-3.5" />}
                    </span>
                    <span className="text-xs tabular-nums text-[#666666] shrink-0">
                      {task.timeBlock}
                    </span>
                    <span
                      className={`text-sm truncate ${
                        task.completed ? 'text-[#666666] line-through' : 'text-white'
                      }`}
                    >
                      {task.title}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="Delete planned task"
                    onClick={() => deleteDailyTask(task.id)}
                    className="p-1.5 text-[#666666] hover:text-white"
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))}
            </Card>
          )}
        </div>
      )}

      {subTab === 'goals' && <GoalsView />}

      {subTab === 'weekly' && (
        <div className="space-y-5">
          <SectionHeader
            title="Weekly Review"
            subtitle="Audit performance, extract lessons, set next week's focus."
          />

          <Card className="p-4">
            <form onSubmit={handleSaveReview} className="space-y-3.5">
              <div>
                <label className="block text-xs text-[#A3A3A3] mb-1">Key Wins</label>
                <Textarea
                  rows={2}
                  placeholder="What went well this week?"
                  value={wins}
                  onChange={(e) => setWins(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A3A3A3] mb-1">Friction & Challenges</label>
                <Textarea
                  rows={2}
                  placeholder="Where did discipline slip or momentum slow?"
                  value={challenges}
                  onChange={(e) => setChallenges(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A3A3A3] mb-1">Next Week Primary Focus</label>
                <Textarea
                  rows={2}
                  placeholder="The #1 outcome for next week..."
                  value={nextWeekFocus}
                  onChange={(e) => setNextWeekFocus(e.target.value)}
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-[#A3A3A3] mb-1">
                  <span>Week Execution Rating</span>
                  <span className="tabular-nums text-white font-medium">{rating} / 10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full accent-white"
                />
              </div>
              <Button type="submit" className="w-full">
                Save Weekly Review (+50 XP)
              </Button>
            </form>
          </Card>

          {data.weeklyReviews.length > 0 && (
            <div className="space-y-3">
              <SectionHeader title="Past Reviews" />
              {data.weeklyReviews.map((rev) => (
                <Card key={rev.id} className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-white tabular-nums">
                      Week of {rev.weekStartDate}
                    </span>
                    <Badge variant="solid">{rev.rating}/10</Badge>
                  </div>
                  {rev.wins && (
                    <p className="text-xs text-[#A3A3A3]">
                      <strong className="text-white">Wins:</strong> {rev.wins}
                    </p>
                  )}
                  {rev.challenges && (
                    <p className="text-xs text-[#A3A3A3]">
                      <strong className="text-white">Challenges:</strong> {rev.challenges}
                    </p>
                  )}
                  {rev.nextWeekFocus && (
                    <p className="text-xs text-[#A3A3A3]">
                      <strong className="text-white">Focus:</strong> {rev.nextWeekFocus}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
