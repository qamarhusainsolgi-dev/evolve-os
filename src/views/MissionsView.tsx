import React, { useMemo, useState } from 'react';
import { CheckIcon, PlusIcon, TrashIcon } from '../components/Icons';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  SectionHeader,
  Select,
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import { ATTRIBUTE_DEFINITIONS, DIFFICULTY_XP, getTodayDateString } from '../engine/progression';
import type { AttributeKey, Mission, MissionDifficulty, MissionType } from '../types/evolve';

const MISSION_TYPES: { value: MissionType | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'personal', label: 'Personal' },
  { value: 'learning', label: 'Learning' },
  { value: 'fitness', label: 'Fitness' },
  { value: 'discipline', label: 'Discipline' },
];

export const MissionsView: React.FC = () => {
  const { data, addMission, updateMission, toggleMissionComplete, deleteMission } = useEvolve();
  const [typeFilter, setTypeFilter] = useState<MissionType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'active' | 'completed' | 'all'>('active');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<MissionType>('daily');
  const [category, setCategory] = useState('Execution');
  const [difficulty, setDifficulty] = useState<MissionDifficulty>('medium');
  const [xpReward, setXpReward] = useState(DIFFICULTY_XP.medium);
  const [attributeKey, setAttributeKey] = useState<AttributeKey>('discipline');
  const [deadline, setDeadline] = useState(getTodayDateString());

  const openCreate = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setType('daily');
    setCategory('Execution');
    setDifficulty('medium');
    setXpReward(DIFFICULTY_XP.medium);
    setAttributeKey('discipline');
    setDeadline(getTodayDateString());
    setModalOpen(true);
  };

  const openEdit = (m: Mission) => {
    setEditingId(m.id);
    setTitle(m.title);
    setDescription(m.description);
    setType(m.type);
    setCategory(m.category);
    setDifficulty(m.difficulty);
    setXpReward(m.xpReward);
    setAttributeKey(m.attributeKey);
    setDeadline(m.deadline);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const payload = {
      title: title.trim(),
      description: description.trim(),
      type,
      category: category.trim() || 'General',
      difficulty,
      xpReward: Math.max(10, Math.min(500, xpReward)),
      attributeKey,
      deadline,
    };

    if (editingId) {
      updateMission(editingId, payload);
    } else {
      addMission(payload);
    }
    setModalOpen(false);
  };

  const filtered = useMemo(() => {
    return data.missions.filter((m) => {
      if (typeFilter !== 'all' && m.type !== typeFilter) return false;
      if (statusFilter === 'active' && m.completed) return false;
      if (statusFilter === 'completed' && !m.completed) return false;
      return true;
    });
  }, [data.missions, typeFilter, statusFilter]);

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Missions & Quests"
        subtitle="Turn daily objectives into structured XP missions."
        action={
          <Button size="sm" onClick={openCreate} className="whitespace-nowrap shrink-0">
            <PlusIcon /> New Mission
          </Button>
        }
      />

      {/* Status tabs */}
      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#292929] bg-[#0A0A0A] p-1">
        {(['active', 'completed', 'all'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatusFilter(s)}
            className={`min-h-[36px] rounded-lg text-xs font-medium capitalize transition-colors ${
              statusFilter === s ? 'bg-white text-black' : 'text-[#A3A3A3] hover:text-white'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Type filter */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {MISSION_TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setTypeFilter(t.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
              typeFilter === t.value
                ? 'bg-white text-black border-white'
                : 'bg-[#111111] text-[#A3A3A3] border-[#292929] hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No missions found"
          description="Create daily, weekly, learning, fitness, or discipline missions to earn XP."
          action={
            <Button size="sm" onClick={openCreate}>
              <PlusIcon /> Create Mission
            </Button>
          }
        />
      ) : (
        <div className="space-y-2.5">
          {filtered.map((mission) => (
            <Card key={mission.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() => toggleMissionComplete(mission.id)}
                  className="flex items-start gap-3 text-left flex-1 min-w-0"
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                      mission.completed ? 'bg-white border-white text-black' : 'border-[#525252]'
                    }`}
                  >
                    {mission.completed && <CheckIcon />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <Badge variant={mission.completed ? 'solid' : 'default'}>{mission.type}</Badge>
                      <Badge variant="muted">{mission.difficulty}</Badge>
                      <span className="text-[11px] text-[#A3A3A3] tabular-nums">
                        +{mission.xpReward} XP
                      </span>
                    </div>
                    <p
                      className={`text-sm font-medium ${
                        mission.completed ? 'text-[#666666] line-through' : 'text-white'
                      }`}
                    >
                      {mission.title}
                    </p>
                    {mission.description && (
                      <p className="text-xs text-[#A3A3A3] mt-1">{mission.description}</p>
                    )}
                    <p className="text-[11px] text-[#666666] mt-1.5 tabular-nums">
                      {mission.category} · Due {mission.deadline || 'No deadline'}
                    </p>
                  </div>
                </button>

                <div className="flex flex-col items-end gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(mission)}
                    className="text-[11px] text-[#A3A3A3] hover:text-white px-2 py-1"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label="Delete mission"
                    onClick={() => deleteMission(mission.id)}
                    className="p-1.5 text-[#666666] hover:text-white"
                  >
                    <TrashIcon />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Mission' : 'New Mission'}
      >
        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1">Title</label>
            <Input
              placeholder="e.g., Complete 2 hours of systems study"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1">Description</label>
            <Textarea
              rows={2}
              placeholder="Objective details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1">Mission Type</label>
              <Select value={type} onChange={(e) => setType(e.target.value as MissionType)}>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="personal">Personal Challenge</option>
                <option value="learning">Learning</option>
                <option value="fitness">Fitness</option>
                <option value="discipline">Discipline</option>
              </Select>
            </div>
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1">Difficulty</label>
              <Select
                value={difficulty}
                onChange={(e) => {
                  const diff = e.target.value as MissionDifficulty;
                  setDifficulty(diff);
                  setXpReward(DIFFICULTY_XP[diff]);
                }}
              >
                <option value="easy">Easy (25 XP)</option>
                <option value="medium">Medium (50 XP)</option>
                <option value="hard">Hard (100 XP)</option>
                <option value="elite">Elite (200 XP)</option>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1">Attribute</label>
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
              <label className="block text-xs text-[#A3A3A3] mb-1">XP Reward</label>
              <Input
                type="number"
                min={10}
                max={500}
                value={xpReward}
                onChange={(e) => setXpReward(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1">Category</label>
              <Input value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs text-[#A3A3A3] mb-1">Deadline</label>
              <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
            </div>
          </div>
          <Button type="submit" className="w-full">
            {editingId ? 'Update Mission' : 'Create Mission'}
          </Button>
        </form>
      </Modal>
    </div>
  );
};
