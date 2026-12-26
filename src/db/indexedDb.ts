import { ATTRIBUTE_DEFINITIONS } from '../engine/progression';
import type { EvolveDatabaseSnapshot, UserPreferences } from '../types/evolve';

const DB_NAME = 'evolve_personal_os_db';
const DB_VERSION = 1;
const STORE_NAME = 'app_state';
const STATE_KEY = 'snapshot_v1';
const PREFS_STORAGE_KEY = 'evolve_preferences_v1';

export const DEFAULT_PREFERENCES: UserPreferences = {
  displayName: 'Operator',
  motto: 'Build yourself. Track your progress. Evolve every day.',
  dailyXpTarget: 150,
  currencySymbol: '$',
  aiApiEndpoint: '',
  aiModel: '',
  aiApiKeyConfigured: false,
};

export function loadPreferences(): UserPreferences {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: UserPreferences): void {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export function createEmptySnapshot(): EvolveDatabaseSnapshot {
  const now = new Date().toISOString();
  return {
    version: 1,
    exportedAt: now,
    preferences: loadPreferences(),
    attributes: ATTRIBUTE_DEFINITIONS.map((def) => ({
      key: def.key,
      score: 0,
      updatedAt: now,
    })),
    attributeHistory: [],
    xpEvents: [],
    goals: [],
    dailyPlanTasks: [],
    weeklyReviews: [],
    habits: [],
    habitLogs: [],
    missions: [],
    studySessions: [],
    readingItems: [],
    knowledgeNotes: [],
    workouts: [],
    physicalLogs: [],
    skills: [],
    financeEntries: [],
    savingsGoals: [],
    businessIdeas: [],
    journalEntries: [],
    personalChallenges: [],
  };
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadSnapshotFromIndexedDB(): Promise<EvolveDatabaseSnapshot> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => {
        if (req.result) {
          const empty = createEmptySnapshot();
          resolve({
            ...empty,
            ...req.result,
            preferences: loadPreferences(),
          });
        } else {
          resolve(createEmptySnapshot());
        }
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return createEmptySnapshot();
  }
}

export async function saveSnapshotToIndexedDB(snapshot: EvolveDatabaseSnapshot): Promise<void> {
  savePreferences(snapshot.preferences);
  const db = await openDatabase();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(
      {
        ...snapshot,
        exportedAt: new Date().toISOString(),
      },
      STATE_KEY
    );
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function resetIndexedDB(): Promise<EvolveDatabaseSnapshot> {
  localStorage.removeItem(PREFS_STORAGE_KEY);
  const fresh = createEmptySnapshot();
  await saveSnapshotToIndexedDB(fresh);
  return fresh;
}
