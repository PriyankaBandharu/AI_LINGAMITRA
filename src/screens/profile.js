// ============================================
// LingoMitra — Profile Screen
// ============================================

import { getState, updateSettings, resetProgress, getOverallAccuracy } from '../store/state.js';
import { navigate, t } from '../main.js';
import { playClick } from '../modules/sounds.js';
import { showModal, showToast } from '../modules/gamification.js';

export function renderProfile(container) {
  const state = getState();
  const accuracy = getOverallAccuracy();
  const langNames = { en: 'English', hi: 'Hindi', od: 'Odia' };
  
  container.innerHTML = `
    <div class="screen">
      <!-- Profile Header -->
      <div class="profile-header">
        <div class="profile-avatar">🦉</div>
        <div class="profile-name">${state.user.name || 'Learner'}</div>
        <div class="profile-level">
          ⚡ ${t('Level', 'स्तर', 'ସ୍ତର')} ${state.level} · ${state.xp} XP
        </div>
      </div>
      
      <!-- Stats -->
      <div class="stats-grid mb-xl">
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-accent-orange);">🔥 ${state.streak}</div>
          <div class="stat-card-label">${t('Day Streak', 'दिन लय', 'ଦିନ ଧାରା')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-primary);">${state.completedLessons.length}</div>
          <div class="stat-card-label">${t('Lessons', 'पाठ', 'ପାଠ')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-secondary);">${accuracy}%</div>
          <div class="stat-card-label">${t('Accuracy', 'सटीकता', 'ସଠିକତା')}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-value" style="color: var(--color-accent-gold);">🏆 ${state.badges.length}</div>
          <div class="stat-card-label">${t('Badges', 'बैज', 'ବ୍ୟାଜ')}</div>
        </div>
      </div>
      
      <!-- Quick Links -->
      <div class="section-header mb-md">
        <span class="section-title">${t('My Learning', 'मेरी पढ़ाई', 'ମୋ ଶିକ୍ଷା')}</span>
      </div>
      
      <div class="settings-group mb-xl">
        <div class="settings-item" id="go-progress">
          <div class="settings-item-left">
            <span class="settings-item-icon">📊</span>
            <span class="settings-item-label">${t('Detailed Progress', 'विस्तृत प्रगति', 'ବିସ୍ତୃତ ଉନ୍ନତି')}</span>
          </div>
          <span class="settings-item-value">→</span>
        </div>
        <div class="settings-item" id="go-achievements">
          <div class="settings-item-left">
            <span class="settings-item-icon">🏆</span>
            <span class="settings-item-label">${t('Achievements', 'उपलब्धियाँ', 'ସଫଳତା')}</span>
          </div>
          <span class="settings-item-value">${state.badges.length} →</span>
        </div>
        <div class="settings-item" id="go-leaderboard">
          <div class="settings-item-left">
            <span class="settings-item-icon">📈</span>
            <span class="settings-item-label">${t('Leaderboard', 'लीडरबोर्ड', 'ଲିଡରବୋର୍ଡ')}</span>
          </div>
          <span class="settings-item-value">→</span>
        </div>
      </div>
      
      <!-- Settings -->
      <div class="section-header mb-md">
        <span class="section-title">${t('Settings', 'सेटिंग्स', 'ସେଟିଂସ')}</span>
      </div>
      
      <div class="settings-group mb-xl">
        <div class="settings-item">
          <div class="settings-item-left">
            <span class="settings-item-icon">🌐</span>
            <span class="settings-item-label">${t('Language', 'भाषा', 'ଭାଷା')}</span>
          </div>
          <span class="settings-item-value">${langNames[state.user.nativeLang] || 'English'}</span>
        </div>
        <div class="settings-item" id="toggle-sound">
          <div class="settings-item-left">
            <span class="settings-item-icon">🔊</span>
            <span class="settings-item-label">${t('Sound Effects', 'ध्वनि प्रभाव', 'ଧ୍ୱନି ପ୍ରଭାବ')}</span>
          </div>
          <div class="toggle ${state.settings.soundEnabled ? 'active' : ''}" id="sound-toggle"></div>
        </div>
        <div class="settings-item" id="toggle-speech">
          <div class="settings-item-left">
            <span class="settings-item-icon">🎙️</span>
            <span class="settings-item-label">${t('Speech Features', 'स्पीच फीचर्स', 'ସ୍ପିଚ ଫିଚର')}</span>
          </div>
          <div class="toggle ${state.settings.speechEnabled ? 'active' : ''}" id="speech-toggle"></div>
        </div>
      </div>
      
      <!-- Account -->
      <div class="section-header mb-md">
        <span class="section-title">Account</span>
      </div>
      
      <div class="settings-group mb-xl">
        <div class="settings-item" id="btn-logout" style="cursor: pointer;">
          <div class="settings-item-left">
            <span class="settings-item-icon">🚪</span>
            <span class="settings-item-label">Log Out</span>
          </div>
          <span class="settings-item-value" style="color: var(--color-accent-orange);">→</span>
        </div>
        <div class="settings-item" id="btn-reset" style="cursor: pointer;">
          <div class="settings-item-left">
            <span class="settings-item-icon">🗑️</span>
            <span class="settings-item-label" style="color: var(--color-accent-red);">Reset All Progress</span>
          </div>
          <span class="settings-item-value" style="color: var(--color-accent-red);">→</span>
        </div>
      </div>
      
      <div style="text-align: center; margin-top: var(--space-3xl); color: var(--color-text-dim); font-size: var(--font-size-xs);">
        <p>LingoMitra v1.0.0</p>
        <p>Made with ❤️ for learners</p>
      </div>
    </div>
  `;
  
  // Navigation links
  document.getElementById('go-progress')?.addEventListener('click', () => { playClick(); navigate('progress'); });
  document.getElementById('go-achievements')?.addEventListener('click', () => { playClick(); navigate('achievements'); });
  document.getElementById('go-leaderboard')?.addEventListener('click', () => { playClick(); navigate('leaderboard'); });
  
  // Toggles
  document.getElementById('toggle-sound')?.addEventListener('click', () => {
    playClick();
    updateSettings('soundEnabled', !getState().settings.soundEnabled);
    document.getElementById('sound-toggle')?.classList.toggle('active');
  });
  
  document.getElementById('toggle-speech')?.addEventListener('click', () => {
    playClick();
    updateSettings('speechEnabled', !getState().settings.speechEnabled);
    document.getElementById('speech-toggle')?.classList.toggle('active');
  });
  
  // Logout
  document.getElementById('btn-logout')?.addEventListener('click', () => {
    showModal({
      icon: '🚪',
      title: 'Log Out?',
      text: 'Are you sure you want to log out? Your progress will be saved.',
      buttons: [
        { label: 'Cancel', class: 'btn-outline' },
        { label: 'Log Out', class: 'btn-danger', action: () => { resetProgress(); navigate('onboarding'); } },
      ],
    });
  });
  
  // Reset
  document.getElementById('btn-reset')?.addEventListener('click', () => {
    showModal({
      icon: '⚠️',
      title: 'Reset Progress?',
      text: 'This will delete all your progress, XP, streaks, and badges. This cannot be undone!',
      buttons: [
        { label: 'Cancel', class: 'btn-outline' },
        { label: 'Reset', class: 'btn-danger', action: () => { resetProgress(); navigate('onboarding'); } },
      ],
    });
  });
}
