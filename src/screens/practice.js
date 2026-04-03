// ============================================
// LingoMitra — Practice Screen
// ============================================

import { navigate, t } from '../main.js';
import { getAllLessons } from '../data/lessons.js';
import { realLifeModules } from '../data/reallife.js';
import { getState } from '../store/state.js';
import { playClick } from '../modules/sounds.js';

export function renderPractice(container) {
  const state = getState();
  const completedLessons = state.completedLessons;
  const allLessons = getAllLessons();
  
  // Get weak lessons (accuracy < 80%)
  const weakLessons = allLessons.filter(l => {
    const score = state.lessonScores[l.id];
    return score && score.accuracy < 80;
  });
  
  container.innerHTML = `
    <div class="screen">
      <div class="section-header mb-lg">
        <span class="section-title">🎯 ${t('Practice', 'अभ्यास', 'ଅଭ୍ୟାସ')}</span>
      </div>
      
      <!-- Weak Areas -->
      ${weakLessons.length > 0 ? `
        <div class="mb-xl">
          <h3 style="font-size: var(--font-size-sm); font-weight: 800; color: var(--color-accent-orange); margin-bottom: var(--space-md);">
            ⚡ ${t('Weak Areas — Practice More!', 'कमज़ोर क्षेत्र — और अभ्यास करें!', 'ଦୁର୍ବଳ କ୍ଷେତ୍ର — ଅଧିକ ଅଭ୍ୟାସ କରନ୍ତୁ!')}
          </h3>
          ${weakLessons.slice(0, 3).map(l => {
            const sc = state.lessonScores[l.id];
            return `
              <div class="continue-card mb-sm" data-lesson="${l.id}">
                <div class="continue-icon" style="background: var(--gradient-fire);">${l.unitIcon}</div>
                <div class="continue-info" style="flex:1;">
                  <h3>${t(l.title, l.titleHi, l.titleOd)}</h3>
                  <p>${t('Accuracy:', 'सटीकता:', 'ସଠିକତା:')} ${sc?.accuracy || 0}%</p>
                </div>
                <div style="color: var(--color-accent-orange); font-weight: 800;">▶</div>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}
      
      <!-- Practice Categories -->
      <div class="section-header mb-md">
        <span class="section-title">${t('Exercise Types', 'अभ्यास प्रकार', 'ଅଭ୍ୟାସ ପ୍ରକାର')}</span>
      </div>
      <div class="practice-grid mb-xl">
        <div class="practice-card" data-type="vocabulary" style="border-color: var(--color-primary);">
          <div class="practice-card-icon">📝</div>
          <div class="practice-card-title">${t('Vocabulary', 'शब्दावली', 'ଶବ୍ଦାବଳୀ')}</div>
          <div class="practice-card-desc">${t('Learn new words', 'नए शब्द सीखें', 'ନୂତନ ଶବ୍ଦ ଶିଖନ୍ତୁ')}</div>
        </div>
        <div class="practice-card" data-type="grammar" style="border-color: var(--color-secondary);">
          <div class="practice-card-icon">📐</div>
          <div class="practice-card-title">${t('Grammar', 'व्याकरण', 'ବ୍ୟାକରଣ')}</div>
          <div class="practice-card-desc">${t('Practice rules', 'नियम अभ्यास', 'ନିୟମ ଅଭ୍ୟାସ')}</div>
        </div>
        <div class="practice-card" data-type="listening" style="border-color: var(--color-accent-purple);">
          <div class="practice-card-icon">🎧</div>
          <div class="practice-card-title">${t('Listening', 'सुनना', 'ଶୁଣିବା')}</div>
          <div class="practice-card-desc">${t('Train your ear', 'अपने कान को ट्रेन करें', 'ଆପଣଙ୍କ କାନ ତାଲିମ')}</div>
        </div>
        <div class="practice-card" data-type="speaking" style="border-color: var(--color-accent-orange);">
          <div class="practice-card-icon">🎤</div>
          <div class="practice-card-title">${t('Speaking', 'बोलना', 'କହିବା')}</div>
          <div class="practice-card-desc">${t('Pronunciation', 'उच्चारण', 'ଉଚ୍ଚାରଣ')}</div>
        </div>
      </div>
      
      <!-- Real Life Modules -->
      <div class="section-header mb-md">
        <span class="section-title">🌍 ${t('Real Life English', 'असल ज़िंदगी अंग्रेजी', 'ବାସ୍ତବ ଜୀବନ ଇଂରାଜୀ')}</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: var(--space-md);">
        ${realLifeModules.map(mod => `
          <div class="continue-card" data-module="${mod.id}">
            <div class="continue-icon" style="background: linear-gradient(135deg, ${mod.color}, ${mod.color}99);">${mod.icon}</div>
            <div class="continue-info" style="flex:1;">
              <h3>${t(mod.title, mod.titleHi, mod.titleOd)}</h3>
              <p style="font-size: var(--font-size-xs); color: var(--color-text-muted);">${mod.description}</p>
            </div>
            <div style="color: var(--color-text-muted); font-weight: 800;">→</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  // Event handlers for weak lessons
  container.querySelectorAll('[data-lesson]').forEach(card => {
    card.addEventListener('click', () => {
      playClick();
      navigate('exercise', { lessonId: card.dataset.lesson });
    });
  });
  
  // Event handlers for practice types
  container.querySelectorAll('.practice-card[data-type]').forEach(card => {
    card.addEventListener('click', () => {
      playClick();
      // Find a random completed or next lesson and start exercise
      const allL = getAllLessons();
      const nextL = allL.find(l => !state.completedLessons.includes(l.id)) || allL[0];
      if (nextL) navigate('exercise', { lessonId: nextL.id });
    });
  });
  
  // Event handlers for real life modules
  container.querySelectorAll('[data-module]').forEach(card => {
    card.addEventListener('click', () => {
      playClick();
      navigate('reallife', { moduleId: card.dataset.module });
    });
  });
}
