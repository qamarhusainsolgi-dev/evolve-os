import React, { useMemo } from 'react';
import { MonochromeBarChart, MonochromeLineChart } from '../components/Charts';
import { Card, ProgressBar, SectionHeader } from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { ATTRIBUTE_DEFINITIONS, getPastDateString } from '../engine/progression';

export const AnalyticsView: React.FC = () => {
  const { data, totalXp, streak } = useEvolve();

  const last7DaysXp = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const dateStr = getPastDateString(6 - i);
      const dayLabel = new Date(`${dateStr}T12:00:00`).toLocaleDateString('en-US', {
        weekday: 'narrow',
      });
      const val = data.xpEvents
        .filter((e) => e.timestamp.slice(0, 10) === dateStr)
        .reduce((s, e) => s + e.amount, 0);
      return { label: dayLabel, value: val };
    });
  }, [data.xpEvents]);

  const last14DaysCumulative = useMemo(() => {
    let running = 0;
    const days = Array.from({ length: 14 }, (_, i) => getPastDateString(13 - i));
    const priorXp = data.xpEvents
      .filter((e) => e.timestamp.slice(0, 10) < days[0])
      .reduce((s, e) => s + e.amount, 0);
    running = priorXp;

    return days.map((d) => {
      const dayXp = data.xpEvents
        .filter((e) => e.timestamp.slice(0, 10) === d)
        .reduce((s, e) => s + e.amount, 0);
      running += dayXp;
      return { label: d.slice(5), value: running };
    });
  }, [data.xpEvents]);

  const habitCompletionRate = useMemo(() => {
    const active = data.habits.filter((h) => !h.archived);
    if (active.length === 0) return 0;
    const days = Array.from({ length: 30 }, (_, i) => getPastDateString(i));
    const possible = active.length * 30;
    const done = data.habitLogs.filter(
      (l) => l.completed && days.includes(l.date) && active.some((h) => h.id === l.habitId)
    ).length;
    return Math.round((done / possible) * 100);
  }, [data.habits, data.habitLogs]);

  const goalCompletionRate = useMemo(() => {
    if (data.goals.length === 0) return 0;
    const done = data.goals.filter((g) => g.completed).length;
    return Math.round((done / data.goals.length) * 100);
  }, [data.goals]);

  const missionCompletionRate = useMemo(() => {
    if (data.missions.length === 0) return 0;
    const done = data.missions.filter((m) => m.completed).length;
    return Math.round((done / data.missions.length) * 100);
  }, [data.missions]);

  const maxAttrScore = Math.max(1, ...data.attributes.map((a) => a.score));

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Analytics"
        subtitle="Real metrics derived from your local IndexedDB activity."
      />

      {/* Key KPIs */}
      <div className="grid grid-cols-2 gap-2.5">
        <Card className="p-3.5">
          <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">Total XP</p>
          <p className="text-xl font-semibold tabular-nums text-white mt-0.5">
            {totalXp.toLocaleString()}
          </p>
        </Card>
        <Card className="p-3.5">
          <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">Active Streak</p>
          <p className="text-xl font-semibold tabular-nums text-white mt-0.5">{streak} days</p>
        </Card>
        <Card className="p-3.5">
          <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">30d Habit Rate</p>
          <p className="text-xl font-semibold tabular-nums text-white mt-0.5">
            {habitCompletionRate}%
          </p>
        </Card>
        <Card className="p-3.5">
          <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">Goal Completion</p>
          <p className="text-xl font-semibold tabular-nums text-white mt-0.5">
            {goalCompletionRate}%
          </p>
        </Card>
      </div>

      {/* 7-Day XP Bar Chart */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
            7-Day Daily XP
          </p>
          <span className="text-[11px] text-[#666666] tabular-nums">
            Missions: {missionCompletionRate}% done
          </span>
        </div>
        <MonochromeBarChart data={last7DaysXp} />
      </Card>

      {/* 14-Day Cumulative XP */}
      <Card className="p-4 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
          14-Day Cumulative XP Trajectory
        </p>
        <MonochromeLineChart points={last14DaysCumulative} />
      </Card>

      {/* Attribute Distribution */}
      <Card className="p-4 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
          Attribute Growth Distribution
        </p>
        <div className="space-y-2.5">
          {ATTRIBUTE_DEFINITIONS.map((def) => {
            const score = data.attributes.find((a) => a.key === def.key)?.score ?? 0;
            return (
              <div key={def.key} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#A3A3A3]">{def.name}</span>
                  <span className="tabular-nums text-white">{score} pts</span>
                </div>
                <ProgressBar value={score} max={maxAttrScore} heightClass="h-1" />
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
