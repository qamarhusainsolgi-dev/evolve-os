import type { AttributeDefinition, AttributeKey, MissionDifficulty } from '../types/evolve';

export const ATTRIBUTE_DEFINITIONS: AttributeDefinition[] = [
  {
    key: 'intelligence',
    name: 'Intelligence',
    shortName: 'INT',
    description: 'Analytical reasoning, problem solving, and cognitive sharpness.',
  },
  {
    key: 'knowledge',
    name: 'Knowledge',
    shortName: 'KNW',
    description: 'Breadth and depth of studied concepts, reading, and retained notes.',
  },
  {
    key: 'physical_fitness',
    name: 'Physical Fitness',
    shortName: 'PHY',
    description: 'Strength, endurance, mobility, daily movement, and recovery.',
  },
  {
    key: 'discipline',
    name: 'Discipline',
    shortName: 'DSC',
    description: 'Consistency in daily habits, commitments, and self-command.',
  },
  {
    key: 'skills',
    name: 'Skills',
    shortName: 'SKL',
    description: 'Practical mastery built through deliberate practice and projects.',
  },
  {
    key: 'financial_intelligence',
    name: 'Financial Intelligence',
    shortName: 'FIN',
    description: 'Cashflow awareness, saving discipline, and business literacy.',
  },
  {
    key: 'social_intelligence',
    name: 'Social Intelligence',
    shortName: 'SOC',
    description: 'Communication clarity, presence, empathy, and persuasion.',
  },
  {
    key: 'mental_strength',
    name: 'Mental Strength',
    shortName: 'MNT',
    description: 'Emotional regulation, resilience under pressure, and self-awareness.',
  },
  {
    key: 'creativity',
    name: 'Creativity',
    shortName: 'CRT',
    description: 'Original thinking, synthesis of ideas, and creative output.',
  },
  {
    key: 'productivity',
    name: 'Productivity',
    shortName: 'PRD',
    description: 'Focused execution, planning, and high-leverage output.',
  },
];

export const DIFFICULTY_XP: Record<MissionDifficulty, number> = {
  easy: 25,
  medium: 50,
  hard: 100,
  elite: 200,
};

/**
 * Character Level progression:
 * Level 1 starts at 0 XP.
 * Each subsequent level N requires 100 * N XP (e.g., L1->L2: 100, L2->L3: 200, L3->L4: 300).
 * Total XP to reach Level L = 50 * L * (L - 1).
 */
export function getLevelInfo(totalXp: number) {
  const safeXp = Math.max(0, Math.floor(totalXp));
  let level = 1;
  while (50 * (level + 1) * level <= safeXp) {
    level++;
  }
  const currentLevelFloor = 50 * level * (level - 1);
  const nextLevelCeiling = 50 * (level + 1) * level;
  const xpIntoLevel = safeXp - currentLevelFloor;
  const xpForNextLevel = nextLevelCeiling - currentLevelFloor;
  const progressPercent = Math.min(100, Math.round((xpIntoLevel / xpForNextLevel) * 100));

  return {
    level,
    totalXp: safeXp,
    xpIntoLevel,
    xpForNextLevel,
    progressPercent,
    rankTitle: getRankTitle(level),
  };
}

export function getRankTitle(level: number): string {
  if (level >= 50) return 'Sovereign';
  if (level >= 35) return 'Architect';
  if (level >= 25) return 'Vanguard';
  if (level >= 15) return 'Adept';
  if (level >= 10) return 'Practitioner';
  if (level >= 5) return 'Apprentice';
  return 'Initiate';
}

/**
 * Attribute Level progression:
 * Each attribute level requires 50 * level points.
 */
export function getAttributeLevelInfo(score: number) {
  const safeScore = Math.max(0, Math.floor(score));
  let level = 1;
  while (25 * (level + 1) * level <= safeScore) {
    level++;
  }
  const floor = 25 * level * (level - 1);
  const ceiling = 25 * (level + 1) * level;
  const intoLevel = safeScore - floor;
  const needed = ceiling - floor;
  const progressPercent = Math.min(100, Math.round((intoLevel / needed) * 100));

  return {
    level,
    score: safeScore,
    intoLevel,
    needed,
    progressPercent,
  };
}

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPastDateString(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function computeStreak(activeDates: string[]): number {
  const dateSet = new Set(activeDates);
  const today = getTodayDateString();
  const yesterday = getPastDateString(1);

  let startOffset = 0;
  if (dateSet.has(today)) {
    startOffset = 0;
  } else if (dateSet.has(yesterday)) {
    startOffset = 1;
  } else {
    return 0;
  }

  let streak = 0;
  while (dateSet.has(getPastDateString(startOffset + streak))) {
    streak++;
  }
  return streak;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export function evaluateAchievements(params: {
  totalXp: number;
  level: number;
  streak: number;
  completedMissions: number;
  completedGoals: number;
  habitLogsCount: number;
  journalCount: number;
}): Achievement[] {
  return [
    {
      id: 'first_xp',
      title: 'First Step',
      description: 'Earn your first XP through a completed activity.',
      unlocked: params.totalXp > 0,
    },
    {
      id: 'streak_3',
      title: 'Momentum',
      description: 'Maintain a 3-day active streak.',
      unlocked: params.streak >= 3,
    },
    {
      id: 'streak_7',
      title: 'Iron Week',
      description: 'Maintain a 7-day active streak.',
      unlocked: params.streak >= 7,
    },
    {
      id: 'level_5',
      title: 'Apprentice Rank',
      description: 'Reach Character Level 5.',
      unlocked: params.level >= 5,
    },
    {
      id: 'level_10',
      title: 'Practitioner Rank',
      description: 'Reach Character Level 10.',
      unlocked: params.level >= 10,
    },
    {
      id: 'missions_10',
      title: 'Executor',
      description: 'Complete 10 missions.',
      unlocked: params.completedMissions >= 10,
    },
    {
      id: 'goals_3',
      title: 'Target Locked',
      description: 'Complete 3 personal goals.',
      unlocked: params.completedGoals >= 3,
    },
    {
      id: 'habits_25',
      title: 'Disciplined',
      description: 'Log 25 daily habit completions.',
      unlocked: params.habitLogsCount >= 25,
    },
    {
      id: 'journal_7',
      title: 'Self-Aware',
      description: 'Write 7 reflection journal entries.',
      unlocked: params.journalCount >= 7,
    },
  ];
}

export function getAttributeName(key: AttributeKey): string {
  return ATTRIBUTE_DEFINITIONS.find((a) => a.key === key)?.name ?? key;
}
