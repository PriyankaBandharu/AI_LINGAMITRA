// ============================================
// LingoMitra — State Management
// ============================================

const STORAGE_KEY = 'lingomitra_state';

const defaultState = {
  // User profile
  user: {
    name: '',
    nativeLang: '', // 'hi' or 'od'
    onboarded: false,
    createdAt: null,
  },
  
  // Gamification
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: null,
  hearts: 5,
  heartsLastRefill: null,
  
  // Progress
  completedLessons: [],     // lesson IDs
  lessonScores: {},         // { lessonId: { score, total, accuracy, date } }
  totalCorrect: 0,
  totalAnswered: 0,
  
  // Achievements
  badges: [],               // unlocked badge IDs
  
  // Settings
  settings: {
    soundEnabled: true,
    speechEnabled: true,
    darkMode: true,
  },
  
  // Daily goal
  dailyXP: 0,
  dailyGoal: 30,
  dailyGoalDate: null,
};

// Load state from localStorage
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...defaultState, ...parsed, user: { ...defaultState.user, ...parsed.user }, settings: { ...defaultState.settings, ...parsed.settings } };
    }
  } catch (e) {
    console.warn('Failed to load state:', e);
  }
  return { ...defaultState };
}

// The global state
let state = loadState();

// Listeners
const listeners = new Set();

// Save state to localStorage
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save state:', e);
  }
}

// Notify all listeners
function notify() {
  saveState();
  listeners.forEach(fn => fn(state));
}

// Subscribe to state changes
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// Get current state (read-only copy)
export function getState() {
  return state;
}

// Update state
export function setState(updater) {
  if (typeof updater === 'function') {
    state = { ...state, ...updater(state) };
  } else {
    state = { ...state, ...updater };
  }
  notify();
}

// ============================================
// State Actions
// ============================================

export function setUser(name, nativeLang) {
  setState({
    user: { ...state.user, name, nativeLang, onboarded: true, createdAt: new Date().toISOString() },
  });
}

export function addXP(amount) {
  const today = new Date().toDateString();
  const newXP = state.xp + amount;
  const newDailyXP = (state.dailyGoalDate === today ? state.dailyXP : 0) + amount;
  const newLevel = Math.floor(newXP / 100) + 1;
  
  setState({
    xp: newXP,
    level: newLevel,
    dailyXP: newDailyXP,
    dailyGoalDate: today,
  });
  
  return { totalXP: newXP, dailyXP: newDailyXP, level: newLevel, leveledUp: newLevel > state.level };
}

export function updateStreak() {
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  
  if (state.lastActiveDate === today) return state.streak;
  
  const newStreak = state.lastActiveDate === yesterday ? state.streak + 1 : 1;
  setState({ streak: newStreak, lastActiveDate: today });
  return newStreak;
}

export function loseHeart() {
  const hearts = Math.max(0, state.hearts - 1);
  setState({ hearts });
  return hearts;
}

export function refillHearts() {
  setState({ hearts: 5, heartsLastRefill: new Date().toISOString() });
}

// Check & auto-refill hearts (every 30 min per heart)
export function checkHeartRefill() {
  if (state.hearts >= 5) return;
  const lastRefill = state.heartsLastRefill ? new Date(state.heartsLastRefill).getTime() : 0;
  const now = Date.now();
  const minutesPassed = (now - lastRefill) / 60000;
  const heartsToAdd = Math.min(Math.floor(minutesPassed / 30), 5 - state.hearts);
  if (heartsToAdd > 0) {
    setState({ hearts: state.hearts + heartsToAdd, heartsLastRefill: new Date().toISOString() });
  }
}

export function completeLesson(lessonId, score, total) {
  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
  const completedLessons = state.completedLessons.includes(lessonId)
    ? state.completedLessons
    : [...state.completedLessons, lessonId];
  
  setState({
    completedLessons,
    lessonScores: { ...state.lessonScores, [lessonId]: { score, total, accuracy, date: new Date().toISOString() } },
    totalCorrect: state.totalCorrect + score,
    totalAnswered: state.totalAnswered + total,
  });
}

export function isLessonCompleted(lessonId) {
  return state.completedLessons.includes(lessonId);
}

export function unlockBadge(badgeId) {
  if (state.badges.includes(badgeId)) return false;
  setState({ badges: [...state.badges, badgeId] });
  return true;
}

export function updateSettings(key, value) {
  setState({ settings: { ...state.settings, [key]: value } });
}

export function resetProgress() {
  state = { ...defaultState };
  notify();
}

// XP to next level
export function xpToNextLevel() {
  return 100 - (state.xp % 100);
}

export function xpProgress() {
  return (state.xp % 100) / 100;
}

export function getOverallAccuracy() {
  return state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
}
