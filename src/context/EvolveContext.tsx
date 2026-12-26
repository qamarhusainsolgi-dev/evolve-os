import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  createEmptySnapshot,
  loadSnapshotFromIndexedDB,
  resetIndexedDB,
  saveSnapshotToIndexedDB,
} from '../db/indexedDb';
import {
  computeStreak,
  evaluateAchievements,
  getLevelInfo,
  getTodayDateString,
  type Achievement,
} from '../engine/progression';
import type {
  AttributeKey,
  BusinessIdea,
  DailyPlanTask,
  EvolveDatabaseSnapshot,
  FinanceEntry,
  Goal,
  Habit,
  JournalEntry,
  KnowledgeNote,
  Mission,
  PersonalChallenge,
  PhysicalDailyLog,
  ReadingItem,
  SavingsGoal,
  SkillItem,
  StudySession,
  UserPreferences,
  WeeklyReview,
  WorkoutLog,
  XpEvent,
} from '../types/evolve';

function uid(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

interface EvolveContextValue {
  data: EvolveDatabaseSnapshot;
  isLoading: boolean;
  levelInfo: ReturnType<typeof getLevelInfo>;
  totalXp: number;
  streak: number;
  todayCompletionPercent: number;
  achievements: Achievement[];
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  // XP & Attributes
  awardXp: (params: {
    sourceId: string;
    sourceType: XpEvent['sourceType'];
    amount: number;
    reason: string;
    attributeKey?: AttributeKey;
    attributeDelta?: number;
  }) => boolean;
  adjustAttributeManually: (key: AttributeKey, delta: number, reason: string) => void;
  // Goals & Planner
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt' | 'completed'>) => void;
  updateGoal: (id: string, patch: Partial<Goal>) => void;
  toggleGoalComplete: (id: string) => void;
  toggleGoalMilestone: (goalId: string, milestoneId: string) => void;
  deleteGoal: (id: string) => void;
  addDailyTask: (task: Omit<DailyPlanTask, 'id' | 'createdAt' | 'completed'>) => void;
  toggleDailyTask: (id: string) => void;
  deleteDailyTask: (id: string) => void;
  addWeeklyReview: (review: Omit<WeeklyReview, 'id' | 'createdAt'>) => void;
  // Habits
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'archived'>) => void;
  toggleHabitForDate: (habitId: string, date?: string) => void;
  deleteHabit: (id: string) => void;
  // Missions
  addMission: (mission: Omit<Mission, 'id' | 'createdAt' | 'completed'>) => void;
  updateMission: (id: string, patch: Partial<Mission>) => void;
  toggleMissionComplete: (id: string) => void;
  deleteMission: (id: string) => void;
  // Learning
  addStudySession: (session: Omit<StudySession, 'id' | 'createdAt'>) => void;
  deleteStudySession: (id: string) => void;
  addReadingItem: (item: Omit<ReadingItem, 'id' | 'updatedAt'>) => void;
  updateReadingItem: (id: string, patch: Partial<ReadingItem>) => void;
  deleteReadingItem: (id: string) => void;
  addKnowledgeNote: (note: Omit<KnowledgeNote, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteKnowledgeNote: (id: string) => void;
  // Fitness
  addWorkout: (workout: Omit<WorkoutLog, 'id' | 'createdAt'>) => void;
  deleteWorkout: (id: string) => void;
  upsertPhysicalDailyLog: (log: Omit<PhysicalDailyLog, 'id'>) => void;
  // Skills
  addSkill: (skill: Omit<SkillItem, 'id' | 'createdAt'>) => void;
  logSkillPractice: (id: string, minutes: number) => void;
  toggleSkillRoadmapStep: (skillId: string, stepId: string) => void;
  addSkillProject: (skillId: string, projectName: string) => void;
  deleteSkill: (id: string) => void;
  // Finance
  addFinanceEntry: (entry: Omit<FinanceEntry, 'id' | 'createdAt'>) => void;
  deleteFinanceEntry: (id: string) => void;
  addSavingsGoal: (goal: Omit<SavingsGoal, 'id' | 'createdAt'>) => void;
  updateSavingsGoalAmount: (id: string, currentAmount: number) => void;
  deleteSavingsGoal: (id: string) => void;
  addBusinessIdea: (idea: Omit<BusinessIdea, 'id' | 'createdAt'>) => void;
  updateBusinessIdeaStatus: (id: string, status: BusinessIdea['status']) => void;
  deleteBusinessIdea: (id: string) => void;
  // Mental & Social
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  deleteJournalEntry: (id: string) => void;
  addPersonalChallenge: (challenge: Omit<PersonalChallenge, 'id' | 'createdAt' | 'completedDays' | 'completed'>) => void;
  incrementChallengeDay: (id: string) => void;
  deletePersonalChallenge: (id: string) => void;
  // Backup & Reset
  exportSnapshotJson: () => string;
  importSnapshotJson: (jsonText: string) => Promise<void>;
  resetAllData: () => Promise<void>;
}

const EvolveContext = createContext<EvolveContextValue | null>(null);

export const EvolveProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<EvolveDatabaseSnapshot>(() => createEmptySnapshot());
  const [isLoading, setIsLoading] = useState(true);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    let active = true;
    loadSnapshotFromIndexedDB().then((loaded) => {
      if (!active) return;
      setData(loaded);
      hasLoadedRef.current = true;
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hasLoadedRef.current) return;
    saveSnapshotToIndexedDB(data).catch(() => {
      // Ignore transient IDB write errors
    });
  }, [data]);

  const mutate = useCallback((updater: (prev: EvolveDatabaseSnapshot) => EvolveDatabaseSnapshot) => {
    setData((prev) => updater(prev));
  }, []);

  const applyXpToSnapshot = (
    prev: EvolveDatabaseSnapshot,
    params: {
      sourceId: string;
      sourceType: XpEvent['sourceType'];
      amount: number;
      reason: string;
      attributeKey?: AttributeKey;
      attributeDelta?: number;
    }
  ): { next: EvolveDatabaseSnapshot; awarded: boolean } => {
    if (params.amount <= 0) return { next: prev, awarded: false };
    if (prev.xpEvents.some((e) => e.sourceId === params.sourceId)) {
      return { next: prev, awarded: false };
    }

    const now = new Date().toISOString();
    const event: XpEvent = {
      id: uid('xp'),
      sourceId: params.sourceId,
      sourceType: params.sourceType,
      amount: params.amount,
      reason: params.reason,
      attributeKey: params.attributeKey,
      timestamp: now,
    };

    let nextAttributes = prev.attributes;
    let nextAttrHistory = prev.attributeHistory;

    if (params.attributeKey) {
      const delta = params.attributeDelta ?? Math.max(5, Math.round(params.amount / 2));
      nextAttributes = prev.attributes.map((a) =>
        a.key === params.attributeKey ? { ...a, score: a.score + delta, updatedAt: now } : a
      );
      nextAttrHistory = [
        {
          id: uid('ah'),
          attributeKey: params.attributeKey,
          delta,
          reason: params.reason,
          source: 'activity',
          timestamp: now,
        },
        ...prev.attributeHistory,
      ];
    }

    return {
      awarded: true,
      next: {
        ...prev,
        xpEvents: [event, ...prev.xpEvents],
        attributes: nextAttributes,
        attributeHistory: nextAttrHistory,
      },
    };
  };

  const awardXp = useCallback(
    (params: {
      sourceId: string;
      sourceType: XpEvent['sourceType'];
      amount: number;
      reason: string;
      attributeKey?: AttributeKey;
      attributeDelta?: number;
    }) => {
      let didAward = false;
      mutate((prev) => {
        const res = applyXpToSnapshot(prev, params);
        didAward = res.awarded;
        return res.next;
      });
      return didAward;
    },
    [mutate]
  );

  const adjustAttributeManually = useCallback(
    (key: AttributeKey, delta: number, reason: string) => {
      if (!reason.trim() || delta === 0) return;
      const now = new Date().toISOString();
      mutate((prev) => ({
        ...prev,
        attributes: prev.attributes.map((a) =>
          a.key === key ? { ...a, score: Math.max(0, a.score + delta), updatedAt: now } : a
        ),
        attributeHistory: [
          {
            id: uid('ah'),
            attributeKey: key,
            delta,
            reason: reason.trim(),
            source: 'manual',
            timestamp: now,
          },
          ...prev.attributeHistory,
        ],
      }));
    },
    [mutate]
  );

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      mutate((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...patch },
      }));
    },
    [mutate]
  );

  // Goals
  const addGoal = useCallback(
    (goal: Omit<Goal, 'id' | 'createdAt' | 'completed'>) => {
      mutate((prev) => ({
        ...prev,
        goals: [
          {
            ...goal,
            id: uid('goal'),
            completed: goal.progress >= 100,
            createdAt: new Date().toISOString(),
          },
          ...prev.goals,
        ],
      }));
    },
    [mutate]
  );

  const updateGoal = useCallback(
    (id: string, patch: Partial<Goal>) => {
      mutate((prev) => ({
        ...prev,
        goals: prev.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)),
      }));
    },
    [mutate]
  );

  const toggleGoalComplete = useCallback(
    (id: string) => {
      mutate((prev) => {
        const target = prev.goals.find((g) => g.id === id);
        if (!target) return prev;
        const nextCompleted = !target.completed;
        const now = new Date().toISOString();
        let nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          goals: prev.goals.map((g) =>
            g.id === id
              ? {
                  ...g,
                  completed: nextCompleted,
                  progress: nextCompleted ? 100 : g.progress === 100 ? 80 : g.progress,
                  completedAt: nextCompleted ? now : undefined,
                }
              : g
          ),
        };
        if (nextCompleted) {
          nextSnap = applyXpToSnapshot(nextSnap, {
            sourceId: `goal:${id}`,
            sourceType: 'goal',
            amount: 120,
            reason: `Completed goal: ${target.title}`,
            attributeKey: 'productivity',
            attributeDelta: 30,
          }).next;
        }
        return nextSnap;
      });
    },
    [mutate]
  );

  const toggleGoalMilestone = useCallback(
    (goalId: string, milestoneId: string) => {
      mutate((prev) => {
        const goal = prev.goals.find((g) => g.id === goalId);
        if (!goal) return prev;
        const updatedMilestones = goal.milestones.map((m) =>
          m.id === milestoneId ? { ...m, completed: !m.completed } : m
        );
        const completedCount = updatedMilestones.filter((m) => m.completed).length;
        const progress =
          updatedMilestones.length > 0
            ? Math.round((completedCount / updatedMilestones.length) * 100)
            : goal.progress;
        const toggled = updatedMilestones.find((m) => m.id === milestoneId);

        let nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          goals: prev.goals.map((g) =>
            g.id === goalId
              ? {
                  ...g,
                  milestones: updatedMilestones,
                  progress,
                }
              : g
          ),
        };

        if (toggled?.completed) {
          nextSnap = applyXpToSnapshot(nextSnap, {
            sourceId: `milestone:${goalId}:${milestoneId}`,
            sourceType: 'milestone',
            amount: 35,
            reason: `Milestone achieved: ${toggled.title}`,
            attributeKey: 'discipline',
            attributeDelta: 12,
          }).next;
        }
        return nextSnap;
      });
    },
    [mutate]
  );

  const deleteGoal = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        goals: prev.goals.filter((g) => g.id !== id),
      }));
    },
    [mutate]
  );

  // Daily Plan Tasks
  const addDailyTask = useCallback(
    (task: Omit<DailyPlanTask, 'id' | 'createdAt' | 'completed'>) => {
      mutate((prev) => ({
        ...prev,
        dailyPlanTasks: [
          ...prev.dailyPlanTasks,
          { ...task, id: uid('task'), completed: false, createdAt: new Date().toISOString() },
        ],
      }));
    },
    [mutate]
  );

  const toggleDailyTask = useCallback(
    (id: string) => {
      mutate((prev) => {
        const task = prev.dailyPlanTasks.find((t) => t.id === id);
        if (!task) return prev;
        const nextCompleted = !task.completed;
        let nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          dailyPlanTasks: prev.dailyPlanTasks.map((t) =>
            t.id === id ? { ...t, completed: nextCompleted } : t
          ),
        };
        if (nextCompleted) {
          nextSnap = applyXpToSnapshot(nextSnap, {
            sourceId: `plan_task:${id}`,
            sourceType: 'manual',
            amount: 15,
            reason: `Planned task completed: ${task.title}`,
            attributeKey: 'productivity',
            attributeDelta: 6,
          }).next;
        }
        return nextSnap;
      });
    },
    [mutate]
  );

  const deleteDailyTask = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        dailyPlanTasks: prev.dailyPlanTasks.filter((t) => t.id !== id),
      }));
    },
    [mutate]
  );

  const addWeeklyReview = useCallback(
    (review: Omit<WeeklyReview, 'id' | 'createdAt'>) => {
      mutate((prev) => {
        const id = uid('rev');
        const nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          weeklyReviews: [{ ...review, id, createdAt: new Date().toISOString() }, ...prev.weeklyReviews],
        };
        return applyXpToSnapshot(nextSnap, {
          sourceId: `weekly_review:${review.weekStartDate}`,
          sourceType: 'journal',
          amount: 50,
          reason: `Completed weekly review (${review.weekStartDate})`,
          attributeKey: 'mental_strength',
          attributeDelta: 15,
        }).next;
      });
    },
    [mutate]
  );

  // Habits
  const addHabit = useCallback(
    (habit: Omit<Habit, 'id' | 'createdAt' | 'archived'>) => {
      mutate((prev) => ({
        ...prev,
        habits: [
          ...prev.habits,
          { ...habit, id: uid('hab'), createdAt: new Date().toISOString(), archived: false },
        ],
      }));
    },
    [mutate]
  );

  const toggleHabitForDate = useCallback(
    (habitId: string, date = getTodayDateString()) => {
      mutate((prev) => {
        const habit = prev.habits.find((h) => h.id === habitId);
        if (!habit) return prev;
        const logId = `${habitId}_${date}`;
        const existing = prev.habitLogs.find((l) => l.id === logId);

        let nextLogs = prev.habitLogs;
        let newlyCompleted = false;

        if (existing) {
          nextLogs = prev.habitLogs.filter((l) => l.id !== logId);
        } else {
          newlyCompleted = true;
          nextLogs = [
            {
              id: logId,
              habitId,
              date,
              completed: true,
              completedAt: new Date().toISOString(),
            },
            ...prev.habitLogs,
          ];
        }

        let nextSnap: EvolveDatabaseSnapshot = { ...prev, habitLogs: nextLogs };
        if (newlyCompleted) {
          nextSnap = applyXpToSnapshot(nextSnap, {
            sourceId: `habit:${habitId}:${date}`,
            sourceType: 'habit',
            amount: habit.xpReward,
            reason: `Habit completed: ${habit.title} (${date})`,
            attributeKey: habit.attributeKey,
            attributeDelta: Math.max(5, Math.round(habit.xpReward / 2)),
          }).next;
        }
        return nextSnap;
      });
    },
    [mutate]
  );

  const deleteHabit = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        habits: prev.habits.filter((h) => h.id !== id),
        habitLogs: prev.habitLogs.filter((l) => l.habitId !== id),
      }));
    },
    [mutate]
  );

  // Missions
  const addMission = useCallback(
    (mission: Omit<Mission, 'id' | 'createdAt' | 'completed'>) => {
      mutate((prev) => ({
        ...prev,
        missions: [
          { ...mission, id: uid('mis'), completed: false, createdAt: new Date().toISOString() },
          ...prev.missions,
        ],
      }));
    },
    [mutate]
  );

  const updateMission = useCallback(
    (id: string, patch: Partial<Mission>) => {
      mutate((prev) => ({
        ...prev,
        missions: prev.missions.map((m) => (m.id === id ? { ...m, ...patch } : m)),
      }));
    },
    [mutate]
  );

  const toggleMissionComplete = useCallback(
    (id: string) => {
      mutate((prev) => {
        const mission = prev.missions.find((m) => m.id === id);
        if (!mission) return prev;
        const nextCompleted = !mission.completed;
        const now = new Date().toISOString();
        let nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          missions: prev.missions.map((m) =>
            m.id === id ? { ...m, completed: nextCompleted, completedAt: nextCompleted ? now : undefined } : m
          ),
        };
        if (nextCompleted) {
          nextSnap = applyXpToSnapshot(nextSnap, {
            sourceId: `mission:${id}`,
            sourceType: 'mission',
            amount: mission.xpReward,
            reason: `Mission cleared: ${mission.title}`,
            attributeKey: mission.attributeKey,
            attributeDelta: Math.max(8, Math.round(mission.xpReward / 2)),
          }).next;
        }
        return nextSnap;
      });
    },
    [mutate]
  );

  const deleteMission = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        missions: prev.missions.filter((m) => m.id !== id),
      }));
    },
    [mutate]
  );

  // Learning
  const addStudySession = useCallback(
    (session: Omit<StudySession, 'id' | 'createdAt'>) => {
      const id = uid('sty');
      const xp = Math.min(120, Math.max(15, Math.round(session.durationMinutes * 0.8)));
      mutate((prev) => {
        const nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          studySessions: [{ ...session, id, createdAt: new Date().toISOString() }, ...prev.studySessions],
        };
        return applyXpToSnapshot(nextSnap, {
          sourceId: `study:${id}`,
          sourceType: 'study',
          amount: xp,
          reason: `Study session: ${session.subject} (${session.durationMinutes}m)`,
          attributeKey: 'intelligence',
          attributeDelta: Math.max(6, Math.round(xp / 2)),
        }).next;
      });
    },
    [mutate]
  );

  const deleteStudySession = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        studySessions: prev.studySessions.filter((s) => s.id !== id),
      }));
    },
    [mutate]
  );

  const addReadingItem = useCallback(
    (item: Omit<ReadingItem, 'id' | 'updatedAt'>) => {
      mutate((prev) => ({
        ...prev,
        readingItems: [{ ...item, id: uid('book'), updatedAt: new Date().toISOString() }, ...prev.readingItems],
      }));
    },
    [mutate]
  );

  const updateReadingItem = useCallback(
    (id: string, patch: Partial<ReadingItem>) => {
      mutate((prev) => {
        const existing = prev.readingItems.find((b) => b.id === id);
        if (!existing) return prev;
        const updated: ReadingItem = { ...existing, ...patch, updatedAt: new Date().toISOString() };
        let nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          readingItems: prev.readingItems.map((b) => (b.id === id ? updated : b)),
        };
        if (updated.status === 'completed') {
          nextSnap = applyXpToSnapshot(nextSnap, {
            sourceId: `reading_complete:${id}`,
            sourceType: 'reading',
            amount: 80,
            reason: `Finished reading: ${updated.title}`,
            attributeKey: 'knowledge',
            attributeDelta: 25,
          }).next;
        }
        return nextSnap;
      });
    },
    [mutate]
  );

  const deleteReadingItem = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        readingItems: prev.readingItems.filter((b) => b.id !== id),
      }));
    },
    [mutate]
  );

  const addKnowledgeNote = useCallback(
    (note: Omit<KnowledgeNote, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString();
      const id = uid('note');
      mutate((prev) => {
        const nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          knowledgeNotes: [{ ...note, id, createdAt: now, updatedAt: now }, ...prev.knowledgeNotes],
        };
        return applyXpToSnapshot(nextSnap, {
          sourceId: `note:${id}`,
          sourceType: 'study',
          amount: 15,
          reason: `Knowledge note created: ${note.title}`,
          attributeKey: 'knowledge',
          attributeDelta: 8,
        }).next;
      });
    },
    [mutate]
  );

  const deleteKnowledgeNote = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        knowledgeNotes: prev.knowledgeNotes.filter((n) => n.id !== id),
      }));
    },
    [mutate]
  );

  // Fitness
  const addWorkout = useCallback(
    (workout: Omit<WorkoutLog, 'id' | 'createdAt'>) => {
      const id = uid('wrk');
      const mult = workout.intensity === 'high' ? 1.4 : workout.intensity === 'moderate' ? 1 : 0.7;
      const xp = Math.min(140, Math.max(20, Math.round(workout.durationMinutes * mult)));
      mutate((prev) => {
        const nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          workouts: [{ ...workout, id, createdAt: new Date().toISOString() }, ...prev.workouts],
        };
        return applyXpToSnapshot(nextSnap, {
          sourceId: `workout:${id}`,
          sourceType: 'workout',
          amount: xp,
          reason: `Workout logged: ${workout.title} (${workout.durationMinutes}m)`,
          attributeKey: 'physical_fitness',
          attributeDelta: Math.max(8, Math.round(xp / 2)),
        }).next;
      });
    },
    [mutate]
  );

  const deleteWorkout = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        workouts: prev.workouts.filter((w) => w.id !== id),
      }));
    },
    [mutate]
  );

  const upsertPhysicalDailyLog = useCallback(
    (log: Omit<PhysicalDailyLog, 'id'>) => {
      mutate((prev) => {
        const exists = prev.physicalLogs.some((p) => p.date === log.date);
        const updatedLogs = exists
          ? prev.physicalLogs.map((p) => (p.date === log.date ? { ...log, id: log.date } : p))
          : [{ ...log, id: log.date }, ...prev.physicalLogs];
        let nextSnap: EvolveDatabaseSnapshot = { ...prev, physicalLogs: updatedLogs };
        if (log.steps >= 7000) {
          nextSnap = applyXpToSnapshot(nextSnap, {
            sourceId: `steps:${log.date}`,
            sourceType: 'workout',
            amount: 25,
            reason: `Daily movement target (${log.steps.toLocaleString()} steps)`,
            attributeKey: 'physical_fitness',
            attributeDelta: 10,
          }).next;
        }
        return nextSnap;
      });
    },
    [mutate]
  );

  // Skills
  const addSkill = useCallback(
    (skill: Omit<SkillItem, 'id' | 'createdAt'>) => {
      mutate((prev) => ({
        ...prev,
        skills: [{ ...skill, id: uid('skl'), createdAt: new Date().toISOString() }, ...prev.skills],
      }));
    },
    [mutate]
  );

  const logSkillPractice = useCallback(
    (id: string, minutes: number) => {
      if (minutes <= 0) return;
      const practiceId = uid('pr');
      const xp = Math.min(100, Math.max(15, Math.round(minutes * 0.75)));
      mutate((prev) => {
        const skill = prev.skills.find((s) => s.id === id);
        if (!skill) return prev;
        const nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          skills: prev.skills.map((s) =>
            s.id === id ? { ...s, practiceMinutes: s.practiceMinutes + minutes } : s
          ),
        };
        return applyXpToSnapshot(nextSnap, {
          sourceId: `skill_practice:${practiceId}`,
          sourceType: 'skill',
          amount: xp,
          reason: `Practiced ${skill.name} (${minutes}m)`,
          attributeKey: 'skills',
          attributeDelta: Math.max(6, Math.round(xp / 2)),
        }).next;
      });
    },
    [mutate]
  );

  const toggleSkillRoadmapStep = useCallback(
    (skillId: string, stepId: string) => {
      mutate((prev) => {
        const skill = prev.skills.find((s) => s.id === skillId);
        if (!skill) return prev;
        const nextRoadmap = skill.roadmap.map((r) =>
          r.id === stepId ? { ...r, completed: !r.completed } : r
        );
        const step = nextRoadmap.find((r) => r.id === stepId);
        let nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          skills: prev.skills.map((s) => (s.id === skillId ? { ...s, roadmap: nextRoadmap } : s)),
        };
        if (step?.completed) {
          nextSnap = applyXpToSnapshot(nextSnap, {
            sourceId: `skill_step:${skillId}:${stepId}`,
            sourceType: 'skill',
            amount: 30,
            reason: `${skill.name} milestone: ${step.title}`,
            attributeKey: 'skills',
            attributeDelta: 12,
          }).next;
        }
        return nextSnap;
      });
    },
    [mutate]
  );

  const addSkillProject = useCallback(
    (skillId: string, projectName: string) => {
      if (!projectName.trim()) return;
      mutate((prev) => ({
        ...prev,
        skills: prev.skills.map((s) =>
          s.id === skillId ? { ...s, projects: [...s.projects, projectName.trim()] } : s
        ),
      }));
    },
    [mutate]
  );

  const deleteSkill = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        skills: prev.skills.filter((s) => s.id !== id),
      }));
    },
    [mutate]
  );

  // Finance
  const addFinanceEntry = useCallback(
    (entry: Omit<FinanceEntry, 'id' | 'createdAt'>) => {
      const id = uid('fin');
      mutate((prev) => {
        const nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          financeEntries: [{ ...entry, id, createdAt: new Date().toISOString() }, ...prev.financeEntries],
        };
        return applyXpToSnapshot(nextSnap, {
          sourceId: `finance:${id}`,
          sourceType: 'manual',
          amount: 10,
          reason: `Logged ${entry.type}: ${entry.category}`,
          attributeKey: 'financial_intelligence',
          attributeDelta: 5,
        }).next;
      });
    },
    [mutate]
  );

  const deleteFinanceEntry = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        financeEntries: prev.financeEntries.filter((f) => f.id !== id),
      }));
    },
    [mutate]
  );

  const addSavingsGoal = useCallback(
    (goal: Omit<SavingsGoal, 'id' | 'createdAt'>) => {
      mutate((prev) => ({
        ...prev,
        savingsGoals: [{ ...goal, id: uid('sav'), createdAt: new Date().toISOString() }, ...prev.savingsGoals],
      }));
    },
    [mutate]
  );

  const updateSavingsGoalAmount = useCallback(
    (id: string, currentAmount: number) => {
      mutate((prev) => ({
        ...prev,
        savingsGoals: prev.savingsGoals.map((g) => (g.id === id ? { ...g, currentAmount } : g)),
      }));
    },
    [mutate]
  );

  const deleteSavingsGoal = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        savingsGoals: prev.savingsGoals.filter((g) => g.id !== id),
      }));
    },
    [mutate]
  );

  const addBusinessIdea = useCallback(
    (idea: Omit<BusinessIdea, 'id' | 'createdAt'>) => {
      const id = uid('biz');
      mutate((prev) => {
        const nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          businessIdeas: [{ ...idea, id, createdAt: new Date().toISOString() }, ...prev.businessIdeas],
        };
        return applyXpToSnapshot(nextSnap, {
          sourceId: `idea:${id}`,
          sourceType: 'manual',
          amount: 20,
          reason: `Documented business idea: ${idea.title}`,
          attributeKey: 'creativity',
          attributeDelta: 8,
        }).next;
      });
    },
    [mutate]
  );

  const updateBusinessIdeaStatus = useCallback(
    (id: string, status: BusinessIdea['status']) => {
      mutate((prev) => ({
        ...prev,
        businessIdeas: prev.businessIdeas.map((b) => (b.id === id ? { ...b, status } : b)),
      }));
    },
    [mutate]
  );

  const deleteBusinessIdea = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        businessIdeas: prev.businessIdeas.filter((b) => b.id !== id),
      }));
    },
    [mutate]
  );

  // Mental & Social
  const addJournalEntry = useCallback(
    (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => {
      const id = uid('jrn');
      mutate((prev) => {
        const nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          journalEntries: [{ ...entry, id, createdAt: new Date().toISOString() }, ...prev.journalEntries],
        };
        return applyXpToSnapshot(nextSnap, {
          sourceId: `journal:${entry.date}:${id}`,
          sourceType: 'journal',
          amount: 30,
          reason: `Daily reflection journal (${entry.date})`,
          attributeKey: 'mental_strength',
          attributeDelta: 12,
        }).next;
      });
    },
    [mutate]
  );

  const deleteJournalEntry = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        journalEntries: prev.journalEntries.filter((j) => j.id !== id),
      }));
    },
    [mutate]
  );

  const addPersonalChallenge = useCallback(
    (challenge: Omit<PersonalChallenge, 'id' | 'createdAt' | 'completedDays' | 'completed'>) => {
      mutate((prev) => ({
        ...prev,
        personalChallenges: [
          {
            ...challenge,
            id: uid('chl'),
            completedDays: 0,
            completed: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.personalChallenges,
        ],
      }));
    },
    [mutate]
  );

  const incrementChallengeDay = useCallback(
    (id: string) => {
      mutate((prev) => {
        const ch = prev.personalChallenges.find((c) => c.id === id);
        if (!ch || ch.completed) return prev;
        const nextDays = Math.min(ch.durationDays, ch.completedDays + 1);
        const nowCompleted = nextDays >= ch.durationDays;
        let nextSnap: EvolveDatabaseSnapshot = {
          ...prev,
          personalChallenges: prev.personalChallenges.map((c) =>
            c.id === id ? { ...c, completedDays: nextDays, completed: nowCompleted } : c
          ),
        };
        nextSnap = applyXpToSnapshot(nextSnap, {
          sourceId: `challenge_day:${id}:${nextDays}`,
          sourceType: 'challenge',
          amount: nowCompleted ? 60 : 20,
          reason: nowCompleted
            ? `Completed challenge: ${ch.title}`
            : `Challenge day ${nextDays}/${ch.durationDays}: ${ch.title}`,
          attributeKey: ch.area === 'communication' ? 'social_intelligence' : 'mental_strength',
          attributeDelta: nowCompleted ? 20 : 8,
        }).next;
        return nextSnap;
      });
    },
    [mutate]
  );

  const deletePersonalChallenge = useCallback(
    (id: string) => {
      mutate((prev) => ({
        ...prev,
        personalChallenges: prev.personalChallenges.filter((c) => c.id !== id),
      }));
    },
    [mutate]
  );

  // Export / Import / Reset
  const exportSnapshotJson = useCallback(() => {
    return JSON.stringify({ ...data, exportedAt: new Date().toISOString() }, null, 2);
  }, [data]);

  const importSnapshotJson = useCallback(async (jsonText: string) => {
    const parsed = JSON.parse(jsonText) as Partial<EvolveDatabaseSnapshot>;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.attributes)) {
      throw new Error('Invalid EVOLVE backup file format.');
    }
    const empty = createEmptySnapshot();
    const merged: EvolveDatabaseSnapshot = {
      ...empty,
      ...parsed,
      preferences: { ...empty.preferences, ...(parsed.preferences || {}) },
    };
    await saveSnapshotToIndexedDB(merged);
    setData(merged);
  }, []);

  const resetAllData = useCallback(async () => {
    const fresh = await resetIndexedDB();
    setData(fresh);
  }, []);

  const totalXp = useMemo(
    () => data.xpEvents.reduce((sum, e) => sum + e.amount, 0),
    [data.xpEvents]
  );

  const levelInfo = useMemo(() => getLevelInfo(totalXp), [totalXp]);

  const streak = useMemo(() => {
    const dates = new Set<string>();
    data.xpEvents.forEach((e) => dates.add(e.timestamp.slice(0, 10)));
    data.habitLogs.forEach((l) => {
      if (l.completed) dates.add(l.date);
    });
    return computeStreak(Array.from(dates));
  }, [data.xpEvents, data.habitLogs]);

  const todayCompletionPercent = useMemo(() => {
    const today = getTodayDateString();
    const activeHabits = data.habits.filter((h) => !h.archived);
    const completedHabitsToday = activeHabits.filter((h) =>
      data.habitLogs.some((l) => l.habitId === h.id && l.date === today && l.completed)
    ).length;

    const todayMissions = data.missions.filter((m) => m.type === 'daily' || m.deadline === today);
    const completedMissionsToday = todayMissions.filter((m) => m.completed).length;

    const todayTasks = data.dailyPlanTasks.filter((t) => t.date === today);
    const completedTasksToday = todayTasks.filter((t) => t.completed).length;

    const totalItems = activeHabits.length + todayMissions.length + todayTasks.length;
    if (totalItems === 0) return 0;
    const doneItems = completedHabitsToday + completedMissionsToday + completedTasksToday;
    return Math.round((doneItems / totalItems) * 100);
  }, [data.habits, data.habitLogs, data.missions, data.dailyPlanTasks]);

  const achievements = useMemo(
    () =>
      evaluateAchievements({
        totalXp,
        level: levelInfo.level,
        streak,
        completedMissions: data.missions.filter((m) => m.completed).length,
        completedGoals: data.goals.filter((g) => g.completed).length,
        habitLogsCount: data.habitLogs.filter((l) => l.completed).length,
        journalCount: data.journalEntries.length,
      }),
    [totalXp, levelInfo.level, streak, data.missions, data.goals, data.habitLogs, data.journalEntries]
  );

  const value: EvolveContextValue = {
    data,
    isLoading,
    levelInfo,
    totalXp,
    streak,
    todayCompletionPercent,
    achievements,
    updatePreferences,
    awardXp,
    adjustAttributeManually,
    addGoal,
    updateGoal,
    toggleGoalComplete,
    toggleGoalMilestone,
    deleteGoal,
    addDailyTask,
    toggleDailyTask,
    deleteDailyTask,
    addWeeklyReview,
    addHabit,
    toggleHabitForDate,
    deleteHabit,
    addMission,
    updateMission,
    toggleMissionComplete,
    deleteMission,
    addStudySession,
    deleteStudySession,
    addReadingItem,
    updateReadingItem,
    deleteReadingItem,
    addKnowledgeNote,
    deleteKnowledgeNote,
    addWorkout,
    deleteWorkout,
    upsertPhysicalDailyLog,
    addSkill,
    logSkillPractice,
    toggleSkillRoadmapStep,
    addSkillProject,
    deleteSkill,
    addFinanceEntry,
    deleteFinanceEntry,
    addSavingsGoal,
    updateSavingsGoalAmount,
    deleteSavingsGoal,
    addBusinessIdea,
    updateBusinessIdeaStatus,
    deleteBusinessIdea,
    addJournalEntry,
    deleteJournalEntry,
    addPersonalChallenge,
    incrementChallengeDay,
    deletePersonalChallenge,
    exportSnapshotJson,
    importSnapshotJson,
    resetAllData,
  };

  return <EvolveContext.Provider value={value}>{children}</EvolveContext.Provider>;
};

export function useEvolve(): EvolveContextValue {
  const ctx = useContext(EvolveContext);
  if (!ctx) throw new Error('useEvolve must be used within EvolveProvider');
  return ctx;
}
