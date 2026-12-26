import React, { useMemo } from 'react';
import { CheckIcon, ChevronRightIcon } from '../components/Icons';
import { Badge, Card, EmptyState, ProgressBar, SectionHeader } from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import {
  ATTRIBUTE_DEFINITIONS,
  getAttributeLevelInfo,
  getPastDateString,
  getTodayDateString,
} from '../engine/progression';
import type { SubView } from '../types/evolve';

export const DashboardView: React.FC<{
  onNavigate: (view: SubView) => void;
}> = ({ onNavigate }) => {
  const {
    data,
    levelInfo,
    totalXp,
    streak,
    todayCompletionPercent,
    toggleHabitForDate,
    toggleMissionComplete,
  } = useEvolve();

  const today = getTodayDateString();

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const formattedDate = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }, []);

  const todayXp = useMemo(
    () =>
      data.xpEvents
        .filter((e) => e.timestamp.slice(0, 10) === today)
        .reduce((sum, e) => sum + e.amount, 0),
    [data.xpEvents, today]
  );

  const weeklyXp = useMemo(() => {
    const weekDates = new Set(Array.from({ length: 7 }, (_, i) => getPastDateString(i)));
    return data.xpEvents
      .filter((e) => weekDates.has(e.timestamp.slice(0, 10)))
      .reduce((sum, e) => sum + e.amount, 0);
  }, [data.xpEvents]);

  const activeHabits = useMemo(() => data.habits.filter((h) => !h.archived), [data.habits]);
  const completedHabitsToday = useMemo(
    () =>
      activeHabits.filter((h) =>
        data.habitLogs.some((l) => l.habitId === h.id && l.date === today && l.completed)
      ).length,
    [activeHabits, data.habitLogs, today]
  );

  const todayMissions = useMemo(
    () => data.missions.filter((m) => m.type === 'daily' || m.deadline === today || !m.completed).slice(0, 4),
    [data.missions, today]
  );

  const activeGoals = useMemo(
    () => data.goals.filter((g) => !g.completed).slice(0, 3),
    [data.goals]
  );

  const topAttributes = useMemo(() => {
    return [...data.attributes]
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((attr) => ({
        ...attr,
        def: ATTRIBUTE_DEFINITIONS.find((d) => d.key === attr.key)!,
        info: getAttributeLevelInfo(attr.score),
      }));
  }, [data.attributes]);

  return (
    <div className="space-y-6">
      {/* Greeting & Date */}
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666]">{formattedDate}</p>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          {greeting}, {data.preferences.displayName}
        </h1>
        <p className="text-xs text-[#A3A3A3]">{data.preferences.motto}</p>
      </header>

      {/* Level & XP Hero Card */}
      <Card elevated className="p-4 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                Level {levelInfo.level}
              </span>
              <Badge variant="solid">{levelInfo.rankTitle}</Badge>
            </div>
            <p className="mt-1.5 text-3xl font-semibold tabular-nums tracking-tight text-white">
              {totalXp.toLocaleString()} <span className="text-sm font-normal text-[#A3A3A3]">XP</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#666666]">Today</p>
            <p className="text-lg font-semibold tabular-nums text-white">
              +{todayXp} <span className="text-xs text-[#666666]">/ {data.preferences.dailyXpTarget}</span>
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px] text-[#A3A3A3] tabular-nums">
            <span>Next Level Progress</span>
            <span>
              {levelInfo.xpIntoLevel} / {levelInfo.xpForNextLevel} XP ({levelInfo.progressPercent}%)
            </span>
          </div>
          <ProgressBar value={levelInfo.xpIntoLevel} max={levelInfo.xpForNextLevel} heightClass="h-2" />
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#292929]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">Daily Done</p>
            <p className="text-base font-semibold tabular-nums text-white mt-0.5">{todayCompletionPercent}%</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">Streak</p>
            <p className="text-base font-semibold tabular-nums text-white mt-0.5">
              {streak} {streak === 1 ? 'day' : 'days'}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">7-Day XP</p>
            <p className="text-base font-semibold tabular-nums text-white mt-0.5">+{weeklyXp}</p>
          </div>
        </div>
      </Card>

      {/* Today's Habits */}
      <section>
        <SectionHeader
          title="Habit Progress"
          subtitle={`${completedHabitsToday} of ${activeHabits.length} completed today`}
          action={
            <button
              type="button"
              onClick={() => onNavigate('habits')}
              className="text-xs text-[#A3A3A3] hover:text-white flex items-center gap-0.5"
            >
              Manage <ChevronRightIcon className="w-3.5 h-3.5" />
            </button>
          }
        />
        {activeHabits.length === 0 ? (
          <EmptyState
            title="No habits configured"
            description="Create daily habits to build discipline and earn consistent XP."
            action={
              <button
                type="button"
                onClick={() => onNavigate('habits')}
                className="text-xs font-medium text-white underline underline-offset-4"
              >
                Add first habit
              </button>
            }
          />
        ) : (
          <Card className="divide-y divide-[#292929]">
            {activeHabits.slice(0, 5).map((habit) => {
              const done = data.habitLogs.some(
                (l) => l.habitId === habit.id && l.date === today && l.completed
              );
              return (
                <button
                  key={habit.id}
                  type="button"
                  onClick={() => toggleHabitForDate(habit.id, today)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#181818] transition-colors min-h-[48px]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        done ? 'bg-white border-white text-black' : 'border-[#525252] bg-transparent'
                      }`}
                    >
                      {done && <CheckIcon className="w-3.5 h-3.5" />}
                    </span>
                    <span className={`text-sm truncate ${done ? 'text-[#666666] line-through' : 'text-white'}`}>
                      {habit.title}
                    </span>
                  </div>
                  <span className="text-[11px] tabular-nums text-[#A3A3A3] shrink-0">+{habit.xpReward} XP</span>
                </button>
              );
            })}
          </Card>
        )}
      </section>

      {/* Today's Missions */}
      <section>
        <SectionHeader
          title="Today's Missions"
          action={
            <button
              type="button"
              onClick={() => onNavigate('missions')}
              className="text-xs text-[#A3A3A3] hover:text-white flex items-center gap-0.5"
            >
              All Missions <ChevronRightIcon className="w-3.5 h-3.5" />
            </button>
          }
        />
        {todayMissions.length === 0 ? (
          <EmptyState
            title="No active missions"
            description="Create daily or weekly missions to turn your objectives into executable quests."
            action={
              <button
                type="button"
                onClick={() => onNavigate('missions')}
                className="text-xs font-medium text-white underline underline-offset-4"
              >
                Create mission
              </button>
            }
          />
        ) : (
          <Card className="divide-y divide-[#292929]">
            {todayMissions.map((mission) => (
              <button
                key={mission.id}
                type="button"
                onClick={() => toggleMissionComplete(mission.id)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#181818] transition-colors min-h-[48px]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                      mission.completed ? 'bg-white border-white text-black' : 'border-[#525252]'
                    }`}
                  >
                    {mission.completed && <CheckIcon className="w-3.5 h-3.5" />}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-sm truncate ${
                        mission.completed ? 'text-[#666666] line-through' : 'text-white'
                      }`}
                    >
                      {mission.title}
                    </p>
                    <p className="text-[11px] text-[#666666] uppercase tracking-wider">
                      {mission.type} · {mission.difficulty}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] tabular-nums text-[#A3A3A3] shrink-0">+{mission.xpReward} XP</span>
              </button>
            ))}
          </Card>
        )}
      </section>

      {/* Active Goals */}
      <section>
        <SectionHeader
          title="Active Goals"
          action={
            <button
              type="button"
              onClick={() => onNavigate('goals')}
              className="text-xs text-[#A3A3A3] hover:text-white flex items-center gap-0.5"
            >
              All Goals <ChevronRightIcon className="w-3.5 h-3.5" />
            </button>
          }
        />
        {activeGoals.length === 0 ? (
          <EmptyState
            title="No active goals"
            description="Define long-term, monthly, or weekly goals with measurable milestones."
            action={
              <button
                type="button"
                onClick={() => onNavigate('goals')}
                className="text-xs font-medium text-white underline underline-offset-4"
              >
                Set a goal
              </button>
            }
          />
        ) : (
          <div className="space-y-2.5">
            {activeGoals.map((goal) => (
              <Card key={goal.id} className="p-3.5 space-y-2" onClick={() => onNavigate('goals')}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-white truncate">{goal.title}</p>
                  <Badge>{goal.timeframe.replace('_', ' ')}</Badge>
                </div>
                <div className="flex items-center gap-3">
                  <ProgressBar value={goal.progress} />
                  <span className="text-xs tabular-nums text-[#A3A3A3] shrink-0">{goal.progress}%</span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Personal Development Summary */}
      <section>
        <SectionHeader
          title="Personal Development Summary"
          subtitle="Top character attributes"
          action={
            <button
              type="button"
              onClick={() => onNavigate('attributes')}
              className="text-xs text-[#A3A3A3] hover:text-white flex items-center gap-0.5"
            >
              All 10 <ChevronRightIcon className="w-3.5 h-3.5" />
            </button>
          }
        />
        <div className="grid grid-cols-2 gap-2.5">
          {topAttributes.map((attr) => (
            <Card key={attr.key} className="p-3 space-y-2" onClick={() => onNavigate('attributes')}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white truncate">{attr.def.name}</span>
                <span className="text-[11px] tabular-nums text-[#A3A3A3]">L{attr.info.level}</span>
              </div>
              <ProgressBar value={attr.info.progressPercent} />
              <p className="text-[11px] tabular-nums text-[#666666]">{attr.score} pts</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
