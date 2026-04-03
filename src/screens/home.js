// ============================================
// LingoMitra — Home Screen
// ============================================

import { getState, xpProgress, xpToNextLevel, getOverallAccuracy } from '../store/state.js';
import { navigate, t } from '../main.js';
import { getRandomMotivation } from '../modules/gamification.js';
import { getAllLessons } from '../data/lessons.js';
import { playClick } from '../modules/sounds.js';

export function renderHome(container) {
  const state = getState();
  const lang = state.user.nativeLang || 'en';
  const allLessons = getAllLessons();
  const progress = xpProgress();
  const xpNeeded = xpToNextLevel();
  const motivation = getRandomMotivation(lang);
  const accuracy = getOverallAccuracy();
  
  // Find next uncompleted lesson
  const nextLesson = allLessons.find(l => !state.completedLessons.includes(l.id));
  const completedCount = state.completedLessons.length;
  const totalCount = allLessons.length;
  
  // Daily goal progress
  const dailyProgress = Math.min(state.dailyXP / state.dailyGoal, 1);
  const dailyGoalMet = state.dailyXP >= state.dailyGoal && state.dailyGoalDate === new Date().toDateString();
  
  // Greetings based on time
  const hour = new Date().getHours();
  let greeting = 'Good evening';
  let greetingHi = 'शुभ संध्या';
  let greetingOd = 'ଶୁଭ ସନ୍ଧ୍ୟା';
  if (hour < 12) { greeting = 'Good morning'; greetingHi = 'सुप्रभात'; greetingOd = 'ସୁପ୍ରଭାତ'; }
  else if (hour < 17) { greeting = 'Good afternoon'; greetingHi = 'शुभ दोपहर'; greetingOd = 'ଶୁଭ ଅପରାହ୍ଣ'; }
  
  container.innerHTML = `
    <div class="screen">
      <!-- Hero Section -->
      <div class="home-hero">
        <div class="home-hero-emoji">🦉</div>
        <div class="home-greeting">${t(greeting, greetingHi, greetingOd)}, ${state.user.name || 'Learner'}!</div>
        <div class="home-motivation">${motivation}</div>
      </div>
      
      <!-- Daily Goal Card -->
      <div class="daily-goal-card">
        <div class="daily-goal-header">
          <span class="daily-goal-title">${dailyGoalMet ? '✅' : '🎯'} ${t('Daily Goal', 'दैनिक लक्ष्य', 'ଦୈନିକ ଲକ୍ଷ୍ୟ')}</span>
          <span class="daily-goal-value">${state.dailyXP || 0} / ${state.dailyGoal} XP</span>
        </div>
        <div class="progress-bar progress-bar-sm">
          <div class="progress-bar-fill" style="width: ${dailyProgress * 100}%; background: ${dailyGoalMet ? 'var(--gradient-gold)' : 'var(--gradient-primary)'}"></div>
        </div>
      </div>
      
      <!-- Level Progress -->
      <div class="card mb-lg" style="padding: var(--space-lg);">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-sm);">
          <span style="font-weight: 800; font-size: var(--font-size-sm);">⚡ ${t('Level', 'स्तर', 'ସ୍ତର')} ${state.level}</span>
          <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);">${xpNeeded} XP ${t('to next', 'अगले तक', 'ପରବର୍ତ୍ତୀ ପାଇଁ')}</span>
        </div>
        <div class="progress-bar progress-bar-sm">
          <div class="progress-bar-fill" style="width: ${progress * 100}%"></div>
        </div>
      </div>
      
      <!-- Continue Lesson Card -->
      ${nextLesson ? `
        <div class="continue-card" id="continue-card">
          <div class="continue-icon">${nextLesson.unitIcon || '📖'}</div>
          <div class="continue-info" style="flex: 1;">
            <h3>${t(nextLesson.title, nextLesson.titleHi, nextLesson.titleOd)}</h3>
            <p>${nextLesson.levelTitle} · ${t(nextLesson.unitTitle, '', '')}</p>
          </div>
          <div style="color: var(--color-primary); font-weight: 800; font-size: var(--font-size-lg);">▶</div>
        </div>
      ` : `
        <div class="card text-center mb-lg" style="padding: var(--space-2xl);">
          <div style="font-size: 48px; margin-bottom: var(--space-md);">🎉</div>
          <h3>${t('All Lessons Complete!', 'सभी पाठ पूर्ण!', 'ସମସ୍ତ ପାଠ ସମ୍ପୂର୍ଣ୍ଣ!')}</h3>
          <p class="text-muted mt-sm" style="font-size: var(--font-size-sm);">${t('Keep practicing to improve!', 'बेहतर होने के लिए अभ्यास जारी रखें!', 'ଉନ୍ନତି ପାଇଁ ଅଭ୍ୟାସ ଜାରି ରଖନ୍ତୁ!')}</p>
        </div>
      `}
      
      <!-- Quick Stats -->
      <div class="stats-grid mb-xl">
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-accent-orange);">🔥 ${state.streak}</div>
          <div class="stat-card-label">${t('Day Streak', 'दिन की लय', 'ଦିନ ଧାରା')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-primary);">${completedCount}</div>
          <div class="stat-card-label">${t('Lessons Done', 'पाठ पूर्ण', 'ପାଠ ସମାପ୍ତ')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-secondary);">${accuracy}%</div>
          <div class="stat-card-label">${t('Accuracy', 'सटीकता', 'ସଠିକତା')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-accent-gold);">⚡ ${state.xp}</div>
          <div class="stat-card-label">${t('Total XP', 'कुल XP', 'ମୋଟ XP')}</div>
        </div>
      </div>
      
      <!-- Quick Actions -->
      <div class="section-header">
        <span class="section-title">${t('Quick Actions', 'त्वरित कार्य', 'ଶୀଘ୍ର କାର୍ଯ୍ୟ')}</span>
      </div>
      <div class="practice-grid mb-xl">
        <div class="practice-card" data-action="achievements" style="border-color: var(--color-accent-gold);">
          <div class="practice-card-icon">🏆</div>
          <div class="practice-card-title">${t('Badges', 'बैज', 'ବ୍ୟାଜ')}</div>
        </div>
        <div class="practice-card" data-action="leaderboard" style="border-color: var(--color-accent-purple);">
          <div class="practice-card-icon">📊</div>
          <div class="practice-card-title">${t('Leaderboard', 'लीडरबोर्ड', 'ଲିଡରବୋର୍ଡ')}</div>
        </div>
        <div class="practice-card" data-action="progress" style="border-color: var(--color-secondary);">
          <div class="practice-card-icon">📈</div>
          <div class="practice-card-title">${t('Progress', 'प्रगति', 'ଉନ୍ନତି')}</div>
        </div>
        <div class="practice-card" data-action="reallife" style="border-color: var(--color-primary);">
          <div class="practice-card-icon">🌍</div>
          <div class="practice-card-title">${t('Real Life', 'असल ज़िंदगी', 'ବାସ୍ତବ')}</div>
        </div>
      </div>
    </div>
  `;
  
  // Event listeners
  document.getElementById('continue-card')?.addEventListener('click', () => {
    playClick();
    if (nextLesson) {
      navigate('exercise', { lessonId: nextLesson.id });
    }
  });
  
  container.querySelectorAll('.practice-card[data-action]').forEach(card => {
    card.addEventListener('click', () => {
      playClick();
      navigate(card.dataset.action);
    });
  });
}
