import React, { useState } from 'react';
import { Badge, Button, Card, Input, SectionHeader } from '../components/UI';
import { useEvolve } from '../context/EvolveContext';

const REFLECTION_PROMPTS = [
  'What was the highest-leverage action I took today, and what distracted me from it?',
  'Where did I choose comfort over discipline today?',
  'What is one skill or concept I understood deeper today than yesterday?',
  'If I repeated today for 90 days, where would my life be?',
];

const IMPROVEMENT_SUGGESTIONS = [
  {
    area: 'Discipline',
    tip: 'Anchor one non-negotiable morning habit before checking messages or social feeds.',
  },
  {
    area: 'Intelligence',
    tip: 'Replace passive consumption with 30 minutes of active note-taking on a single subject.',
  },
  {
    area: 'Physical Fitness',
    tip: 'Track sleep consistency and daily step count alongside strength sessions.',
  },
  {
    area: 'Financial Intelligence',
    tip: 'Review every expense weekly and allocate a fixed percentage to savings first.',
  },
];

const GOAL_TEMPLATES = [
  {
    title: '90-Day Deep Skill Mastery',
    structure: 'Outcome: Build 3 portfolio projects · Daily: 60m deliberate practice · Weekly: 1 review',
  },
  {
    title: 'Physical Baseline Protocol',
    structure: 'Outcome: 4x/week training + 8,000 daily steps + 7.5h sleep average for 30 days',
  },
  {
    title: 'Financial Runway Sprint',
    structure: 'Outcome: Log 100% of cashflow for 60 days and hit target emergency reserve',
  },
];

export const MentorView: React.FC = () => {
  const { data, updatePreferences } = useEvolve();
  const [endpoint, setEndpoint] = useState(data.preferences.aiApiEndpoint);
  const [model, setModel] = useState(data.preferences.aiModel);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    updatePreferences({
      aiApiEndpoint: endpoint.trim(),
      aiModel: model.trim(),
      aiApiKeyConfigured: Boolean(endpoint.trim()),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Mentor & Templates"
        subtitle="Structured prompts and future AI integration architecture."
      />

      <Card elevated className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
            Local Mode Active
          </p>
          <Badge>{data.preferences.aiApiKeyConfigured ? 'Endpoint Configured' : 'Offline Templates'}</Badge>
        </div>
        <p className="text-xs text-[#A3A3A3]">
          This module provides curated reflection prompts, planning templates, and review frameworks
          without simulating AI. You can configure a custom API endpoint below when ready.
        </p>
      </Card>

      {/* Daily Reflection Prompts */}
      <section className="space-y-2">
        <SectionHeader title="Daily Reflection Prompts" />
        <Card className="divide-y divide-[#292929]">
          {REFLECTION_PROMPTS.map((prompt, i) => (
            <div key={i} className="p-3.5 text-xs text-[#A3A3A3]">
              <span className="text-white font-mono mr-2">0{i + 1}.</span>
              {prompt}
            </div>
          ))}
        </Card>
      </section>

      {/* Self-Improvement Suggestions */}
      <section className="space-y-2">
        <SectionHeader title="Self-Improvement Protocols" />
        <div className="space-y-2">
          {IMPROVEMENT_SUGGESTIONS.map((item, i) => (
            <Card key={i} className="p-3.5 space-y-1">
              <Badge>{item.area}</Badge>
              <p className="text-xs text-[#A3A3A3] pt-1">{item.tip}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Goal Planning Templates */}
      <section className="space-y-2">
        <SectionHeader title="Goal & Review Templates" />
        <div className="space-y-2">
          {GOAL_TEMPLATES.map((tpl, i) => (
            <Card key={i} className="p-3.5 space-y-1">
              <p className="text-sm font-medium text-white">{tpl.title}</p>
              <p className="text-xs text-[#A3A3A3]">{tpl.structure}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Future AI API Configuration */}
      <section className="space-y-2">
        <SectionHeader title="Future AI API Configuration" />
        <Card className="p-4">
          <form onSubmit={handleSaveConfig} className="space-y-3">
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1">API Endpoint URL</label>
              <Input
                placeholder="https://api.example.com/v1/chat/completions"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1">Model Identifier</label>
              <Input
                placeholder="e.g., gpt-4o-mini, claude-3-5-sonnet"
                value={model}
                onChange={(e) => setModel(e.target.value)}
              />
            </div>
            <Button type="submit" size="sm" variant="secondary" className="w-full">
              {savedNotice ? 'Configuration Saved' : 'Save Endpoint Config'}
            </Button>
          </form>
        </Card>
      </section>
    </div>
  );
};
