export type AttributeKey =
  | 'intelligence'
  | 'knowledge'
  | 'physical_fitness'
  | 'discipline'
  | 'skills'
  | 'financial_intelligence'
  | 'social_intelligence'
  | 'mental_strength'
  | 'creativity'
  | 'productivity';

export interface AttributeDefinition {
  key: AttributeKey;
  name: string;
  shortName: string;
  description: string;
}

export interface AttributeHistoryEntry {
  id: string;
  attributeKey: AttributeKey;
  delta: number;
  reason: string;
  source: 'activity' | 'manual';
  timestamp: string;
}

export interface AttributeState {
  key: AttributeKey;
  score: number;
  updatedAt: string;
}

export interface XpEvent {
  id: string;
  sourceId: string; // Used to prevent duplicate rewards for the same activity
  sourceType:
    | 'habit'
    | 'mission'
    | 'goal'
    | 'milestone'
    | 'study'
    | 'reading'
    | 'workout'
    | 'skill'
    | 'journal'
    | 'challenge'
    | 'streak'
    | 'manual';
  amount: number;
  reason: string;
  attributeKey?: AttributeKey;
  timestamp: string;
}

export type GoalTimeframe = 'long_term' | 'monthly' | 'weekly' | 'daily';

export interface GoalMilestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  timeframe: GoalTimeframe;
  category: string;
  targetDate: string;
  progress: number; // 0-100
  milestones: GoalMilestone[];
  completed: boolean;
  createdAt: string;
  completedAt?: string;
}

export interface DailyPlanTask {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  timeBlock: string;
  completed: boolean;
  goalId?: string;
  createdAt: string;
}

export interface WeeklyReview {
  id: string;
  weekStartDate: string; // YYYY-MM-DD
  wins: string;
  challenges: string;
  nextWeekFocus: string;
  rating: number; // 1-10
  createdAt: string;
}

export interface Habit {
  id: string;
  title: string;
  category: string;
  attributeKey: AttributeKey;
  xpReward: number;
  targetDaysPerWeek: number;
  createdAt: string;
  archived: boolean;
}

export interface HabitLog {
  id: string; // `${habitId}_${date}`
  habitId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  completedAt: string;
}

export type MissionType =
  | 'daily'
  | 'weekly'
  | 'personal'
  | 'learning'
  | 'fitness'
  | 'discipline';

export type MissionDifficulty = 'easy' | 'medium' | 'hard' | 'elite';

export interface Mission {
  id: string;
  title: string;
  description: string;
  type: MissionType;
  category: string;
  difficulty: MissionDifficulty;
  xpReward: number;
  attributeKey: AttributeKey;
  deadline: string;
  completed: boolean;
  createdAt: string;
  completedAt?: string;
}

export interface StudySession {
  id: string;
  subject: string;
  durationMinutes: number;
  notes: string;
  date: string;
  createdAt: string;
}

export interface ReadingItem {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  currentPage: number;
  status: 'queued' | 'reading' | 'completed';
  notes: string;
  updatedAt: string;
}

export interface KnowledgeNote {
  id: string;
  title: string;
  tag: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutLog {
  id: string;
  title: string;
  type: 'strength' | 'cardio' | 'mobility' | 'sport' | 'other';
  durationMinutes: number;
  intensity: 'low' | 'moderate' | 'high';
  notes: string;
  date: string;
  createdAt: string;
}

export interface PhysicalDailyLog {
  id: string; // date YYYY-MM-DD
  date: string;
  steps: number;
  sleepHours: number;
  weightKg?: number;
  energyLevel: number; // 1-5
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  practiceMinutes: number;
  roadmap: { id: string; title: string; completed: boolean }[];
  projects: string[];
  createdAt: string;
}

export interface FinanceEntry {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  note: string;
  date: string;
  createdAt: string;
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  createdAt: string;
}

export interface BusinessIdea {
  id: string;
  title: string;
  problem: string;
  solution: string;
  status: 'concept' | 'validating' | 'building' | 'launched';
  notes: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: number; // 1-5
  reflection: string;
  gratitude: string;
  communicationPractice: string;
  confidenceExercise: string;
  createdAt: string;
}

export interface PersonalChallenge {
  id: string;
  title: string;
  area: 'confidence' | 'communication' | 'emotional' | 'mindset';
  durationDays: number;
  completedDays: number;
  completed: boolean;
  createdAt: string;
}

export interface UserPreferences {
  displayName: string;
  motto: string;
  dailyXpTarget: number;
  currencySymbol: string;
  aiApiEndpoint: string;
  aiModel: string;
  aiApiKeyConfigured: boolean;
}

export interface EvolveDatabaseSnapshot {
  version: number;
  exportedAt: string;
  preferences: UserPreferences;
  attributes: AttributeState[];
  attributeHistory: AttributeHistoryEntry[];
  xpEvents: XpEvent[];
  goals: Goal[];
  dailyPlanTasks: DailyPlanTask[];
  weeklyReviews: WeeklyReview[];
  habits: Habit[];
  habitLogs: HabitLog[];
  missions: Mission[];
  studySessions: StudySession[];
  readingItems: ReadingItem[];
  knowledgeNotes: KnowledgeNote[];
  workouts: WorkoutLog[];
  physicalLogs: PhysicalDailyLog[];
  skills: SkillItem[];
  financeEntries: FinanceEntry[];
  savingsGoals: SavingsGoal[];
  businessIdeas: BusinessIdea[];
  journalEntries: JournalEntry[];
  personalChallenges: PersonalChallenge[];
}

export type NavTab = 'home' | 'growth' | 'missions' | 'planner' | 'profile';

export type SubView =
  | 'dashboard'
  | 'attributes'
  | 'learning'
  | 'fitness'
  | 'skills'
  | 'habits'
  | 'finance'
  | 'mental'
  | 'missions'
  | 'goals'
  | 'planner'
  | 'analytics'
  | 'mentor'
  | 'profile';
