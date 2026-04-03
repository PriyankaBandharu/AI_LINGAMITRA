// ============================================
// LingoMitra — Main Application
// ============================================

import './styles/index.css';
import './styles/animations.css';
import { getState, subscribe, checkHeartRefill, updateStreak } from './store/state.js';
import { resumeAudio } from './modules/sounds.js';
import { loadVoices } from './modules/speech.js';
import { renderHome } from './screens/home.js';
import { renderLessons } from './screens/lessons.js';
import { renderExercise } from './screens/exercise.js';
import { renderResults } from './screens/results.js';
import { renderPractice } from './screens/practice.js';
import { renderChatbot } from './screens/chatbot.js';
import { renderProfile } from './screens/profile.js';
import { renderProgress } from './screens/progress.js';
import { renderAchievements } from './screens/achievements.js';
import { renderLeaderboard } from './screens/leaderboard.js';
import { renderOnboarding } from './screens/onboarding.js';
import { renderRealLife } from './screens/reallife.js';

// Current screen state
let currentScreen = 'home';
let screenParams = {};
let screenHistory = [];

// Navigate to a screen
export function navigate(screen, params = {}) {
  if (currentScreen !== screen || JSON.stringify(screenParams) !== JSON.stringify(params)) {
    screenHistory.push({ screen: currentScreen, params: screenParams });
    currentScreen = screen;
    screenParams = params;
    render();
  }
}

// Go back
export function goBack() {
  const prev = screenHistory.pop();
  if (prev) {
    currentScreen = prev.screen;
    screenParams = prev.params;
    render();
  }
}

// Get localized text
export function t(enText, hiText, odText) {
  const lang = getState().user.nativeLang;
  if (lang === 'hi' && hiText) return hiText;
  if (lang === 'od' && odText) return odText;
  return enText;
}

// Render the current screen
function render() {
  const state = getState();
  const main = document.getElementById('main-content');
  const backBtn = document.getElementById('btn-back');
  const topTitle = document.getElementById('top-bar-title');
  const bottomNav = document.getElementById('bottom-nav');
  
  if (!main) return;

  // Show/hide back button based on screen
  const screensWithBack = ['exercise', 'results', 'achievements', 'leaderboard', 'progress', 'reallife'];
  if (backBtn) {
    backBtn.classList.toggle('hidden', !screensWithBack.includes(currentScreen));
  }
  
  // Show/hide bottom nav during exercises
  const hideNavScreens = ['exercise', 'results', 'onboarding'];
  if (bottomNav) {
    bottomNav.style.display = hideNavScreens.includes(currentScreen) ? 'none' : 'flex';
  }
  
  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.screen === currentScreen);
  });
  
  // Update top bar stats
  updateTopBar(state);
  
  // Update title
  const titles = {
    home: 'LingoMitra',
    lessons: t('Learn', 'सीखें', 'ଶିଖନ୍ତୁ'),
    practice: t('Practice', 'अभ्यास', 'ଅଭ୍ୟାସ'),
    chatbot: t('AI Chat', 'AI चैट', 'AI ଚାଟ'),
    profile: t('Profile', 'प्रोफ़ाइल', 'ପ୍ରୋଫାଇଲ'),
    exercise: t('Lesson', 'पाठ', 'ପାଠ'),
    results: t('Results', 'परिणाम', 'ଫଳାଫଳ'),
    achievements: t('Achievements', 'उपलब्धियाँ', 'ସଫଳତା'),
    leaderboard: t('Leaderboard', 'लीडरबोर्ड', 'ଲିଡରବୋର୍ଡ'),
    progress: t('Progress', 'प्रगति', 'ଉନ୍ନତି'),
    reallife: t('Real Life', 'असल ज़िंदगी', 'ବାସ୍ତବ ଜୀବନ'),
  };
  
  if (topTitle) {
    topTitle.textContent = titles[currentScreen] || 'LingoMitra';
  }
  
  // Render screen
  switch (currentScreen) {
    case 'home':
      renderHome(main);
      break;
    case 'lessons':
      renderLessons(main);
      break;
    case 'exercise':
      renderExercise(main, screenParams);
      break;
    case 'results':
      renderResults(main, screenParams);
      break;
    case 'practice':
      renderPractice(main);
      break;
    case 'chatbot':
      renderChatbot(main);
      break;
    case 'profile':
      renderProfile(main);
      break;
    case 'progress':
      renderProgress(main);
      break;
    case 'achievements':
      renderAchievements(main);
      break;
    case 'leaderboard':
      renderLeaderboard(main);
      break;
    case 'onboarding':
      renderOnboarding(main);
      break;
    case 'reallife':
      renderRealLife(main, screenParams);
      break;
    default:
      renderHome(main);
  }
}

function updateTopBar(state) {
  const streakEl = document.getElementById('streak-count');
  const xpEl = document.getElementById('xp-count');
  const heartsEl = document.getElementById('hearts-count');
  
  if (streakEl) streakEl.textContent = state.streak;
  if (xpEl) xpEl.textContent = state.xp;
  if (heartsEl) heartsEl.textContent = state.hearts;
}

// Initialize app
function init() {
  const state = getState();
  
  // Check hearts refill
  checkHeartRefill();
  
  // Check streak
  if (state.user.onboarded) {
    updateStreak();
  }
  
  // Load speech voices
  loadVoices();
  
  // Set up navigation
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      resumeAudio();
      navigate(btn.dataset.screen);
    });
  });
  
  // Back button
  document.getElementById('btn-back')?.addEventListener('click', () => {
    goBack();
  });
  
  // Resume audio on any interaction
  document.addEventListener('click', () => resumeAudio(), { once: true });
  
  // Subscribe to state changes to update top bar
  subscribe((state) => {
    updateTopBar(state);
  });
  
  // Splash screen
  const splash = document.getElementById('splash-screen');
  const app = document.getElementById('app');
  
  setTimeout(() => {
    if (splash) splash.classList.add('fade-out');
    if (app) app.style.display = 'flex';
    
    setTimeout(() => {
      if (splash) splash.remove();
      
      // Show onboarding if not done
      if (!state.user.onboarded) {
        currentScreen = 'onboarding';
      }
      
      render();
    }, 500);
  }, 1800);
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
