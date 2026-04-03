// ============================================
// LingoMitra — Results Screen
// ============================================

import { getState } from '../store/state.js';
import { getLessonById, getNextLesson } from '../data/lessons.js';
import { navigate, t } from '../main.js';
import { playXP, playLevelUp, playClick } from '../modules/sounds.js';
import { showConfetti } from '../modules/gamification.js';

export function renderResults(container, params) {
  const { lessonId, score, total, xpEarned, leveledUp } = params;
  const state = getState();
  const lesson = getLessonById(lessonId);
  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
  const nextLesson = getNextLesson(lessonId);
  
  // Determine emoji & message based on accuracy
  let emoji = '🌟';
  let title = t('Lesson Complete!', 'पाठ पूरा!', 'ପାଠ ସମ୍ପୂର୍ଣ୍ଣ!');
  let subtitle = t('Good effort!', 'अच्छा प्रयास!', 'ଭଲ ଚେଷ୍ଟା!');
  
  if (accuracy === 100) {
    emoji = '🏆';
    title = t('Perfect! 🎉', 'परफेक्ट! 🎉', 'ସମ୍ପୂର୍ଣ୍ଣ! 🎉');
    subtitle = t('You got everything right!', 'आपने सब सही किया!', 'ଆପଣ ସବୁ ଠିକ୍ କଲେ!');
    setTimeout(() => showConfetti(), 300);
  } else if (accuracy >= 80) {
    emoji = '🌟';
    title = t('Great Job!', 'शानदार!', 'ଅଦ୍ଭୁତ!');
    subtitle = t('Almost perfect!', 'लगभग परफेक्ट!', 'ପ୍ରାୟ ସମ୍ପୂର୍ଣ୍ଣ!');
    setTimeout(() => showConfetti(), 300);
  } else if (accuracy >= 50) {
    emoji = '👍';
    subtitle = t('Keep practicing!', 'अभ्यास जारी रखें!', 'ଅଭ୍ୟାସ ଜାରି ରଖନ୍ତୁ!');
  } else {
    emoji = '💪';
    subtitle = t("Don't give up! Try again!", 'हार मत मानो! फिर से प्रयास करो!', 'ହାର ମାନନ୍ତୁ ନାହିଁ! ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ!');
  }
  
  // Play sounds
  setTimeout(() => playXP(), 500);
  if (leveledUp) setTimeout(() => playLevelUp(), 1000);
  
  // Ring chart SVG
  const circumference = 2 * Math.PI * 48;
  const offset = circumference - (accuracy / 100) * circumference;
  const ringColor = accuracy >= 80 ? '#58cc02' : accuracy >= 50 ? '#ff9600' : '#ff4b4b';
  
  container.innerHTML = `
    <div class="results-container screen">
      <div class="results-icon">${emoji}</div>
      <h1 class="results-title">${title}</h1>
      <p class="results-subtitle">${subtitle}</p>
      
      ${leveledUp ? `
        <div class="card mb-lg" style="padding: var(--space-lg); background: var(--gradient-gold); text-align: center;">
          <div style="font-size: 32px;">🎊</div>
          <div style="font-weight: 900; font-size: var(--font-size-lg);">${t('Level Up!', 'लेवल अप!', 'ଲେଭଲ ଅପ!')}</div>
          <div style="font-size: var(--font-size-sm);">${t('You reached Level', 'आप पहुँचे लेवल', 'ଆପଣ ପହଞ୍ଚିଲେ ଲେଭଲ')} ${state.level}!</div>
        </div>
      ` : ''}
      
      <!-- Accuracy Ring Chart -->
      <div class="ring-chart mb-xl">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="48" fill="none" stroke="var(--color-surface)" stroke-width="10" />
          <circle cx="60" cy="60" r="48" fill="none" stroke="${ringColor}" stroke-width="10" 
            stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"
            style="transition: stroke-dashoffset 1.5s ease;" />
        </svg>
        <div class="ring-chart-value" style="color: ${ringColor};">${accuracy}%</div>
      </div>
      
      <!-- Stats -->
      <div class="results-stats">
        <div class="results-stat">
          <div class="results-stat-value" style="color: var(--color-accent-gold);">+${xpEarned}</div>
          <div class="results-stat-label">XP</div>
        </div>
        <div class="results-stat">
          <div class="results-stat-value" style="color: var(--color-primary);">${score}/${total}</div>
          <div class="results-stat-label">${t('Correct', 'सही', 'ସଠିକ')}</div>
        </div>
        <div class="results-stat">
          <div class="results-stat-value" style="color: var(--color-accent-orange);">🔥 ${state.streak}</div>
          <div class="results-stat-label">${t('Streak', 'लय', 'ଧାରା')}</div>
        </div>
      </div>
      
      <!-- Actions -->
      <div style="margin-top: var(--space-2xl);">
        ${nextLesson ? `
          <button class="btn btn-primary btn-block btn-lg mb-md" id="btn-next-lesson">
            ${t('NEXT LESSON', 'अगला पाठ', 'ପରବର୍ତ୍ତୀ ପାଠ')} →
          </button>
        ` : ''}
        ${accuracy < 100 ? `
          <button class="btn btn-outline btn-block mb-md" id="btn-retry">
            🔄 ${t('PRACTICE AGAIN', 'फिर से अभ्यास', 'ପୁଣି ଅଭ୍ୟାସ')}
          </button>
        ` : ''}
        <button class="btn btn-outline btn-block" id="btn-home">
          🏠 ${t('HOME', 'होम', 'ହୋମ')}
        </button>
      </div>
    </div>
  `;
  
  document.getElementById('btn-next-lesson')?.addEventListener('click', () => {
    playClick();
    navigate('exercise', { lessonId: nextLesson.id });
  });
  
  document.getElementById('btn-retry')?.addEventListener('click', () => {
    playClick();
    navigate('exercise', { lessonId });
  });
  
  document.getElementById('btn-home')?.addEventListener('click', () => {
    playClick();
    navigate('home');
  });
}
