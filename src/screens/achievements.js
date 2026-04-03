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
        <span class="section-title">🏆 ${t('Achievements', 'उपलब्धियाँ', 'ସଫଳତା')}</span>
        <span class="section-action">${state.badges.length}/${badges.length}</span>
      </div>
      
      <div class="card mb-lg text-center" style="padding: var(--space-xl); background: var(--gradient-glass);">
        <div style="font-size: 48px; margin-bottom: var(--space-sm);">🏆</div>
        <div style="font-weight: 900; font-size: var(--font-size-xl);">${state.badges.length}</div>
        <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">${t('Badges Unlocked', 'बैज अनलॉक', 'ବ୍ୟାଜ ଅନଲକ')}</div>
        <div class="progress-bar progress-bar-sm mt-md">
          <div class="progress-bar-fill" style="width: ${(state.badges.length / badges.length) * 100}%; background: var(--gradient-gold);"></div>
        </div>
      </div>
      
      ${unlockedBadges.length > 0 ? `
        <h3 style="font-size: var(--font-size-sm); font-weight: 800; color: var(--color-accent-gold); margin-bottom: var(--space-md);">
          ✨ ${t('Unlocked', 'अनलॉक', 'ଅନଲକ')}
        </h3>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-lg); margin-bottom: var(--space-2xl);">
          ${unlockedBadges.map(b => `
            <div style="text-align: center; animation: fadeInUp 0.3s ease;">
              <div class="badge unlocked">${b.icon}</div>
              <div class="badge-name" style="color: var(--color-text);">${t(b.name, b.nameHi, b.nameOd)}</div>
              <div style="font-size: 10px; color: var(--color-text-muted);">${b.description}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${lockedBadges.length > 0 ? `
        <h3 style="font-size: var(--font-size-sm); font-weight: 800; color: var(--color-text-muted); margin-bottom: var(--space-md);">
          🔒 ${t('Locked', 'लॉक', 'ଲକ')}
        </h3>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-lg);">
          ${lockedBadges.map(b => `
            <div style="text-align: center;">
              <div class="badge locked">${b.icon}</div>
              <div class="badge-name">${t(b.name, b.nameHi, b.nameOd)}</div>
              <div style="font-size: 10px; color: var(--color-text-dim);">${b.description}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}
