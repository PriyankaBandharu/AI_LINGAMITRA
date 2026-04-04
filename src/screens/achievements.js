// ============================================
// LingoMitra — Achievements Screen
// ============================================

import { getState } from '../store/state.js';
import { badges } from '../modules/gamification.js';
import { t } from '../main.js';

export function renderAchievements(container) {
  const state = getState();
  
  const unlockedBadges = badges.filter(b => state.badges.includes(b.id));
  const lockedBadges = badges.filter(b => !state.badges.includes(b.id));
  
  container.innerHTML = `
    <div class="screen">
      <div class="section-header mb-lg">
        <span class="section-title">🏆 Achievements</span>
        <span class="section-action">${state.badges.length}/${badges.length}</span>
      </div>
      
      <div class="card mb-lg text-center" style="padding: var(--space-xl); background: var(--gradient-glass);">
        <div style="font-size: 48px; margin-bottom: var(--space-sm);">🏆</div>
        <div style="font-weight: 900; font-size: var(--font-size-xl);">${state.badges.length}</div>
        <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">Badges Unlocked</div>
        <div class="progress-bar progress-bar-sm mt-md">
          <div class="progress-bar-fill" style="width: ${(state.badges.length / badges.length) * 100}%; background: var(--gradient-gold);"></div>
        </div>
      </div>
      
      ${unlockedBadges.length > 0 ? `
        <h3 style="font-size: var(--font-size-sm); font-weight: 800; color: var(--color-accent-gold); margin-bottom: var(--space-md);">
          ✨ Unlocked
        </h3>
        <div class="badges-grid">
          ${unlockedBadges.map(b => `
            <div class="badge-item">
              <div class="badge unlocked">${b.icon}</div>
              <div class="badge-name" style="color: var(--color-text);">${b.name}</div>
              <div class="badge-desc">${b.description}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${lockedBadges.length > 0 ? `
        <h3 style="font-size: var(--font-size-sm); font-weight: 800; color: var(--color-text-muted); margin-bottom: var(--space-md); margin-top: var(--space-2xl);">
          🔒 Locked
        </h3>
        <div class="badges-grid">
          ${lockedBadges.map(b => `
            <div class="badge-item">
              <div class="badge locked">${b.icon}</div>
              <div class="badge-name">${b.name}</div>
              <div class="badge-desc">${b.description}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}
