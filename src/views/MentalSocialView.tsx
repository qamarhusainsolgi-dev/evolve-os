import React, { useState } from 'react';
import { PlusIcon, TrashIcon } from '../components/Icons';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  ProgressBar,
  SectionHeader,
  Select,
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { getTodayDateString } from '../engine/progression';
import type { PersonalChallenge } from '../types/evolve';

export const MentalSocialView: React.FC = () => {
  const {
    data,
    addJournalEntry,
    deleteJournalEntry,
    addPersonalChallenge,
    incrementChallengeDay,
    deletePersonalChallenge,
  } = useEvolve();

  const [tab, setTab] = useState<'journal' | 'challenges'>('journal');

  // Journal form
  const [mood, setMood] = useState(4);
  const [reflection, setReflection] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [communicationPractice, setCommunicationPractice] = useState('');
  const [confidenceExercise, setConfidenceExercise] = useState('');

  // Challenge form
  const [chTitle, setChTitle] = useState('');
  const [chArea, setChArea] = useState<PersonalChallenge['area']>('confidence');
  const [chDays, setChDays] = useState(7);

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflection.trim()) return;
    addJournalEntry({
      date: getTodayDateString(),
      mood,
      reflection: reflection.trim(),
      gratitude: gratitude.trim(),
      communicationPractice: communicationPractice.trim(),
      confidenceExercise: confidenceExercise.trim(),
    });
    setReflection('');
    setGratitude('');
    setCommunicationPractice('');
    setConfidenceExercise('');
  };

  const handleAddChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chTitle.trim()) return;
    addPersonalChallenge({
      title: chTitle.trim(),
      area: chArea,
      durationDays: Math.max(1, chDays),
    });
    setChTitle('');
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Mental & Social"
        subtitle="Self-reflection, emotional awareness, confidence, and communication."
      />

      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#292929] bg-[#0A0A0A] p-1">
        {(
          [
            { id: 'journal', label: 'Daily Journal' },
            { id: 'challenges', label: 'Personal Challenges' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[36px] rounded-lg text-xs font-medium transition-colors ${
              tab === t.id ? 'bg-white text-black' : 'text-[#A3A3A3] hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'journal' && (
        <div className="space-y-4">
          <Card className="p-4">
            <form onSubmit={handleSaveJournal} className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
                  Daily Reflection
                </p>
                <span className="text-xs text-[#A3A3A3] tabular-nums">
                  Emotional State: {mood}/5
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={mood}
                onChange={(e) => setMood(Number(e.target.value))}
                className="w-full accent-white"
              />
              <Textarea
                rows={3}
                placeholder="What is on your mind today? What did you observe about yourself?"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                required
              />
              <Input
                placeholder="Gratitude / Grounding note"
                value={gratitude}
                onChange={(e) => setGratitude(e.target.value)}
              />
              <Input
                placeholder="Communication practice (e.g., active listening, concise speaking)"
                value={communicationPractice}
                onChange={(e) => setCommunicationPractice(e.target.value)}
              />
              <Input
                placeholder="Confidence exercise completed today"
                value={confidenceExercise}
                onChange={(e) => setConfidenceExercise(e.target.value)}
              />
              <Button type="submit" size="sm" className="w-full">
                Save Journal Entry (+30 XP)
              </Button>
            </form>
          </Card>

          {data.journalEntries.length === 0 ? (
            <EmptyState
              title="No journal entries yet"
              description="Daily reflection builds emotional clarity and mental strength."
            />
          ) : (
            <div className="space-y-2.5">
              {data.journalEntries.map((entry) => (
                <Card key={entry.id} className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-white tabular-nums">{entry.date}</span>
                      <Badge>State {entry.mood}/5</Badge>
                    </div>
                    <button
                      type="button"
                      aria-label="Delete journal entry"
                      onClick={() => deleteJournalEntry(entry.id)}
                      className="p-1 text-[#666666] hover:text-white"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <p className="text-xs text-[#A3A3A3] whitespace-pre-wrap">{entry.reflection}</p>
                  {entry.gratitude && (
                    <p className="text-[11px] text-[#666666]">
                      <strong className="text-[#A3A3A3]">Gratitude:</strong> {entry.gratitude}
                    </p>
                  )}
                  {entry.communicationPractice && (
                    <p className="text-[11px] text-[#666666]">
                      <strong className="text-[#A3A3A3]">Communication:</strong>{' '}
                      {entry.communicationPractice}
                    </p>
                  )}
                  {entry.confidenceExercise && (
                    <p className="text-[11px] text-[#666666]">
                      <strong className="text-[#A3A3A3]">Confidence:</strong>{' '}
                      {entry.confidenceExercise}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'challenges' && (
        <div className="space-y-4">
          <Card className="p-4">
            <form onSubmit={handleAddChallenge} className="space-y-3">
              <Input
                placeholder="Challenge (e.g., Initiate 1 conversation daily)"
                value={chTitle}
                onChange={(e) => setChTitle(e.target.value)}
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <Select
                  value={chArea}
                  onChange={(e) => setChArea(e.target.value as PersonalChallenge['area'])}
                >
                  <option value="confidence">Confidence</option>
                  <option value="communication">Communication</option>
                  <option value="emotional">Emotional Control</option>
                  <option value="mindset">Mindset</option>
                </Select>
                <Input
                  type="number"
                  min={1}
                  max={90}
                  value={chDays}
                  onChange={(e) => setChDays(Number(e.target.value))}
                  placeholder="Days"
                />
              </div>
              <Button type="submit" size="sm" className="w-full">
                <PlusIcon /> Start Challenge
              </Button>
            </form>
          </Card>

          {data.personalChallenges.length === 0 ? (
            <EmptyState
              title="No active challenges"
              description="Push your comfort zone with structured multi-day challenges."
            />
          ) : (
            <div className="space-y-2.5">
              {data.personalChallenges.map((ch) => (
                <Card key={ch.id} className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-white">{ch.title}</p>
                        <Badge variant={ch.completed ? 'solid' : 'default'}>{ch.area}</Badge>
                      </div>
                      <p className="text-xs text-[#A3A3A3] mt-0.5 tabular-nums">
                        Day {ch.completedDays} / {ch.durationDays}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Delete challenge"
                      onClick={() => deletePersonalChallenge(ch.id)}
                      className="p-1 text-[#666666] hover:text-white"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <ProgressBar value={ch.completedDays} max={ch.durationDays} />
                  {!ch.completed && (
                    <Button
                      size="sm"
                      variant="secondary"
                      className="w-full"
                      onClick={() => incrementChallengeDay(ch.id)}
                    >
                      Log Today&apos;s Rep (+20 XP)
                    </Button>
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
