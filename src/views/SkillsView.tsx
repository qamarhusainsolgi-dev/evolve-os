import React, { useState } from 'react';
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
  Textarea,
} from '../components/UI';
import { useEvolve } from '../context/EvolveContext';

export const SkillsView: React.FC = () => {
  const { data, addSkill, logSkillPractice, toggleSkillRoadmapStep, addSkillProject, deleteSkill } =
    useEvolve();
  const [openAdd, setOpenAdd] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Technical');
  const [roadmapText, setRoadmapText] = useState('');
  const [projectInputs, setProjectInputs] = useState<Record<string, string>>({});

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const roadmap = roadmapText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((title, idx) => ({ id: `rs_${Date.now()}_${idx}`, title, completed: false }));

    addSkill({
      name: name.trim(),
      category: category.trim() || 'General',
      practiceMinutes: 0,
      roadmap,
      projects: [],
    });
    setName('');
    setRoadmapText('');
    setOpenAdd(false);
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Skills Development"
        subtitle="Deliberate practice, roadmaps, and real projects."
        action={
          <Button size="sm" onClick={() => setOpenAdd(true)}>
            <PlusIcon /> Add Skill
          </Button>
        }
      />

      {data.skills.length === 0 ? (
        <EmptyState
          title="No skills tracked"
          description="Add skills you are mastering along with learning roadmaps and practice hours."
          action={
            <Button size="sm" onClick={() => setOpenAdd(true)}>
              <PlusIcon /> Add First Skill
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {data.skills.map((skill) => {
            const completedSteps = skill.roadmap.filter((r) => r.completed).length;
            const roadmapPct =
              skill.roadmap.length > 0
                ? Math.round((completedSteps / skill.roadmap.length) * 100)
                : Math.min(100, Math.round((skill.practiceMinutes / 600) * 100));

            return (
              <Card key={skill.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-white">{skill.name}</h3>
                      <Badge>{skill.category}</Badge>
                    </div>
                    <p className="text-xs text-[#A3A3A3] mt-0.5 tabular-nums">
                      {(skill.practiceMinutes / 60).toFixed(1)}h practiced ({skill.practiceMinutes}m)
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Delete skill"
                    onClick={() => deleteSkill(skill.id)}
                    className="p-1.5 text-[#666666] hover:text-white"
                  >
                    <TrashIcon />
                  </button>
                </div>

                <ProgressBar value={roadmapPct} />

                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={() => logSkillPractice(skill.id, 30)}>
                    +30m Practice
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => logSkillPractice(skill.id, 60)}>
                    +60m Practice
                  </Button>
                </div>

                {skill.roadmap.length > 0 && (
                  <div className="pt-2 border-t border-[#292929] space-y-1.5">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                      Learning Roadmap
                    </p>
                    {skill.roadmap.map((step) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => toggleSkillRoadmapStep(skill.id, step.id)}
                        className="w-full flex items-center gap-2.5 py-1 text-left"
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            step.completed ? 'bg-white border-white text-black' : 'border-[#525252]'
                          }`}
                        >
                          {step.completed && <CheckIcon className="w-3 h-3" />}
                        </span>
                        <span
                          className={`text-xs ${
                            step.completed ? 'text-[#666666] line-through' : 'text-[#A3A3A3]'
                          }`}
                        >
                          {step.title}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Projects */}
                <div className="pt-2 border-t border-[#292929] space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                    Projects ({skill.projects.length})
                  </p>
                  {skill.projects.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {skill.projects.map((p, idx) => (
                        <Badge key={idx} variant="muted">
                          {p}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Input
                      className="!min-h-[36px] text-xs"
                      placeholder="Add project..."
                      value={projectInputs[skill.id] ?? ''}
                      onChange={(e) =>
                        setProjectInputs((prev) => ({ ...prev, [skill.id]: e.target.value }))
                      }
                    />
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        const val = projectInputs[skill.id] ?? '';
                        if (!val.trim()) return;
                        addSkillProject(skill.id, val);
                        setProjectInputs((prev) => ({ ...prev, [skill.id]: '' }));
                      }}
                    >
                      Add
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={openAdd} onClose={() => setOpenAdd(false)} title="Add Skill">
        <form onSubmit={handleCreate} className="space-y-3.5">
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1">Skill Name</label>
            <Input
              placeholder="e.g., TypeScript Systems, Public Speaking"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1">Category</label>
            <Input value={category} onChange={(e) => setCategory(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs text-[#A3A3A3] mb-1">
              Roadmap Steps (one per line)
            </label>
            <Textarea
              rows={4}
              placeholder="Master fundamentals&#10;Build 3 small projects&#10;Teach or document concepts"
              value={roadmapText}
              onChange={(e) => setRoadmapText(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full">
            Save Skill
          </Button>
        </form>
      </Modal>
    </div>
  );
};
