import React from 'react';
import { ChevronRightIcon } from '../components/Icons';
import { Card, SectionHeader } from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import type { SubView } from '../types/evolve';

export const GrowthHubView: React.FC<{
  onNavigate: (view: SubView) => void;
}> = ({ onNavigate }) => {
  const { data } = useEvolve();

  const modules: {
    id: SubView;
    title: string;
    subtitle: string;
    metric: string;
  }[] = [
    {
      id: 'attributes',
      title: 'Character Attributes',
      subtitle: '10 core dimensions & manual adjustments',
      metric: `${data.attributeHistory.length} logs`,
    },
    {
      id: 'habits',
      title: 'Discipline & Habits',
      subtitle: 'Daily habits, streaks, 14-day calendar',
      metric: `${data.habits.length} habits`,
    },
    {
      id: 'learning',
      title: 'Intelligence & Learning',
      subtitle: 'Study sessions, reading list, knowledge notes',
      metric: `${data.studySessions.length} sessions`,
    },
    {
      id: 'fitness',
      title: 'Physical Development',
      subtitle: 'Workouts, steps, sleep, physical readiness',
      metric: `${data.workouts.length} workouts`,
    },
    {
      id: 'skills',
      title: 'Skills Development',
      subtitle: 'Roadmaps, practice hours, projects',
      metric: `${data.skills.length} skills`,
    },
    {
      id: 'finance',
      title: 'Business & Finance',
      subtitle: 'Cashflow ledger, savings goals, business ideas',
      metric: `${data.financeEntries.length} entries`,
    },
    {
      id: 'mental',
      title: 'Mental & Social',
      subtitle: 'Daily journal, confidence, personal challenges',
      metric: `${data.journalEntries.length} entries`,
    },
    {
      id: 'analytics',
      title: 'Analytics & Telemetry',
      subtitle: 'XP trajectory, habit rates, attribute growth',
      metric: `${data.xpEvents.length} XP events`,
    },
    {
      id: 'mentor',
      title: 'Mentor & Templates',
      subtitle: 'Reflection prompts, protocols, AI config',
      metric: 'Templates',
    },
  ];

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Life Development"
        subtitle="Select a module to track and compound your progress."
      />
      <div className="space-y-2">
        {modules.map((mod) => (
          <Card
            key={mod.id}
            className="p-4 flex items-center justify-between gap-3"
            onClick={() => onNavigate(mod.id)}
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">{mod.title}</p>
              <p className="text-xs text-[#A3A3A3] mt-0.5">{mod.subtitle}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] tabular-nums text-[#666666]">{mod.metric}</span>
              <ChevronRightIcon className="w-4 h-4 text-[#666666]" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
