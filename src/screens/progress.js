// ============================================
// LingoMitra — Progress Dashboard Screen
// ============================================

import { getState, getOverallAccuracy, xpProgress } from '../store/state.js';
import { getAllLessons } from '../data/lessons.js';
import { t } from '../main.js';

export function renderProgress(container) {
  const state = getState();
  const accuracy = getOverallAccuracy();
  const allLessons = getAllLessons();
  const completedCount = state.completedLessons.length;
  const totalCount = allLessons.length;
  const lessonProgress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  
  // Calculate weekly streak calendar
  const today = new Date();
  const dayOfWeek = today.getDay();
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  
  // Get weak areas
  const weakAreas = allLessons
    .filter(l => state.lessonScores[l.id] && state.lessonScores[l.id].accuracy < 80)
    .sort((a, b) => (state.lessonScores[a.id]?.accuracy || 0) - (state.lessonScores[b.id]?.accuracy || 0))
    .slice(0, 5);
  
  // Accuracy ring chart
  const circumference = 2 * Math.PI * 48;
  const offset = circumference - (accuracy / 100) * circumference;
  const ringColor = accuracy >= 80 ? '#58cc02' : accuracy >= 50 ? '#ff9600' : '#ff4b4b';
  
  container.innerHTML = `
    <div class="screen">
      <div class="section-header mb-lg">
        <span class="section-title">📊 ${t('Progress Dashboard', 'प्रगति डैशबोर्ड', 'ଉନ୍ନତି ଡ୍ୟାସବୋର୍ଡ')}</span>
      </div>
      
      <!-- Overall Accuracy -->
      <div class="card mb-lg text-center" style="padding: var(--space-2xl);">
        <div class="ring-chart mb-md">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="48" fill="none" stroke="var(--color-surface)" stroke-width="10" />
            <circle cx="60" cy="60" r="48" fill="none" stroke="${ringColor}" stroke-width="10" 
              stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" 
              style="transform: rotate(-90deg); transform-origin: center; transition: stroke-dashoffset 1.5s ease;" />
          </svg>
          <div class="ring-chart-value" style="color: ${ringColor};">${accuracy}%</div>
        </div>
        <div style="font-weight: 800; font-size: var(--font-size-sm);">${t('Overall Accuracy', 'कुल सटीकता', 'ସାମଗ୍ରିକ ସଠିକତା')}</div>
        <div style="font-size: var(--font-size-xs); color: var(--color-text-muted); margin-top: 4px;">${state.totalCorrect}/${state.totalAnswered} ${t('correct answers', 'सही उत्तर', 'ସଠିକ ଉତ୍ତର')}</div>
      </div>
      
      <!-- Lesson Progress -->
      <div class="card mb-lg" style="padding: var(--space-xl);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-md);">
          <span style="font-weight: 800; font-size: var(--font-size-sm);">📚 ${t('Lesson Progress', 'पाठ प्रगति', 'ପାଠ ଉନ୍ନତି')}</span>
          <span style="font-size: var(--font-size-sm); color: var(--color-primary); font-weight: 700;">${completedCount}/${totalCount}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-bar-fill" style="width: ${lessonProgress}%;"></div>
        </div>
        <div style="font-size: var(--font-size-xs); color: var(--color-text-muted); margin-top: var(--space-sm);">${Math.round(lessonProgress)}% ${t('complete', 'पूर्ण', 'ସମ୍ପୂର୍ଣ୍ଣ')}</div>
      </div>
      
      <!-- Stats Grid -->
      <div class="stats-grid mb-xl">
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-accent-gold);">⚡ ${state.xp}</div>
          <div class="stat-card-label">${t('Total XP', 'कुल XP', 'ମୋଟ XP')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-accent-orange);">🔥 ${state.streak}</div>
          <div class="stat-card-label">${t('Day Streak', 'दिन लय', 'ଦିନ ଧାରା')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-secondary);">📖 ${state.level}</div>
          <div class="stat-card-label">${t('Level', 'स्तर', 'ସ୍ତର')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-accent-purple);">🏆 ${state.badges.length}</div>
          <div class="stat-card-label">${t('Badges', 'बैज', 'ବ୍ୟାଜ')}</div>
        </div>
      </div>
      
      <!-- Streak Calendar -->
      <div class="card mb-lg" style="padding: var(--space-xl);">
        <div style="font-weight: 800; font-size: var(--font-size-sm); margin-bottom: var(--space-md);">🔥 ${t('This Week', 'इस हफ्ते', 'ଏହି ସପ୍ତାହ')}</div>
        <div class="streak-calendar">
          ${weekDays.map((day, i) => {
            const isToday = i === dayOfWeek;
            const isActive = (i <= dayOfWeek && state.streak >= (dayOfWeek - i + 1)) || (isToday && state.lastActiveDate === today.toDateString());
            return `<div class="streak-day ${isActive ? 'active' : ''} ${isToday ? 'today' : ''}">${day}</div>`;
          }).join('')}
        </div>
      </div>
      
      <!-- Weak Areas -->
      ${weakAreas.length > 0 ? `
        <div class="section-header mb-md">
          <span class="section-title">⚠️ ${t('Areas to Improve', 'सुधार के क्षेत्र', 'ଉନ୍ନତି କ୍ଷେତ୍ର')}</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: var(--space-sm); margin-bottom: var(--space-xl);">
          ${weakAreas.map(l => {
            const sc = state.lessonScores[l.id];
            const accColor = sc.accuracy >= 50 ? 'var(--color-accent-orange)' : 'var(--color-accent-red)';
            return `
              <div class="card" style="padding: var(--space-md) var(--space-lg); display: flex; align-items: center; justify-content: space-between;">
                <div>
                  <div style="font-weight: 700; font-size: var(--font-size-sm);">${l.unitIcon} ${t(l.title, l.titleHi, l.titleOd)}</div>
                  <div style="font-size: var(--font-size-xs); color: var(--color-text-muted);">${l.levelTitle}</div>
                </div>
                <div style="font-weight: 800; color: ${accColor};">${sc.accuracy}%</div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="card text-center mb-lg" style="padding: var(--space-xl);">
          <div style="font-size: 36px; margin-bottom: var(--space-sm);">🌟</div>
          <p style="font-weight: 700; font-size: var(--font-size-sm);">${t('No weak areas! Great job!', 'कोई कमज़ोर क्षेत्र नहीं!', 'କୌଣସି ଦୁର୍ବଳ କ୍ଷେତ୍ର ନାହିଁ!')}</p>
        </div>
      `}
      
      <!-- Completed Lessons List -->
      ${completedCount > 0 ? `
        <div class="section-header mb-md">
          <span class="section-title">✅ ${t('Completed Lessons', 'पूर्ण पाठ', 'ସମ୍ପୂର୍ଣ୍ଣ ପାଠ')}</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
          ${state.completedLessons.slice(-8).reverse().map(lid => {
            const lesson = allLessons.find(l => l.id === lid);
            const sc = state.lessonScores[lid];
            if (!lesson) return '';
            return `
              <div class="card" style="padding: var(--space-md) var(--space-lg); display: flex; align-items: center; gap: var(--space-md);">
                <div style="font-size: 20px;">${lesson.unitIcon}</div>
                <div style="flex: 1;">
                  <div style="font-weight: 700; font-size: var(--font-size-sm);">${t(lesson.title, lesson.titleHi, lesson.titleOd)}</div>
                  <div style="font-size: var(--font-size-xs); color: var(--color-text-muted);">${lesson.levelTitle}</div>
                </div>
                <div style="font-weight: 800; color: var(--color-primary); font-size: var(--font-size-sm);">${sc?.accuracy || 0}%</div>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}
    </div>
  `;
}
