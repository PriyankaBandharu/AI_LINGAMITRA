// ============================================
// LingoMitra — Leaderboard Screen
// ============================================

import { getLeaderboard } from '../modules/gamification.js';
import { t } from '../main.js';

export function renderLeaderboard(container) {
  const users = getLeaderboard();
  
  // Top 3
  const top3 = users.slice(0, 3);
  const rest = users.slice(3);
  
  container.innerHTML = `
    <div class="screen">
      <div class="section-header mb-lg">
        <span class="section-title">📊 ${t('Leaderboard', 'लीडरबोर्ड', 'ଲିଡରବୋର୍ଡ')}</span>
        <span class="section-action">${t('This Week', 'इस हफ्ते', 'ଏହି ସପ୍ତାହ')}</span>
      </div>
      
      <!-- Top 3 Podium -->
      <div style="display: flex; align-items: flex-end; justify-content: center; gap: var(--space-md); margin-bottom: var(--space-2xl); padding: var(--space-lg) 0;">
        ${top3.length >= 2 ? `
          <!-- 2nd Place -->
          <div style="text-align: center; animation: fadeInUp 0.4s ease 0.1s both;">
            <div style="font-size: 28px; margin-bottom: 4px;">${top3[1].avatar}</div>
            <div style="font-weight: 800; font-size: var(--font-size-xs); ${top3[1].isCurrentUser ? 'color: var(--color-primary);' : ''}">${top3[1].name}</div>
            <div style="font-size: var(--font-size-xs); color: var(--color-text-muted);">${top3[1].xp} XP</div>
            <div style="width: 70px; height: 60px; background: linear-gradient(to top, #c0c0c0, #d8d8d8); border-radius: var(--radius-md) var(--radius-md) 0 0; margin-top: var(--space-sm); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: var(--font-size-lg); color: #666;">2</div>
          </div>
        ` : ''}
        
        ${top3.length >= 1 ? `
          <!-- 1st Place -->
          <div style="text-align: center; animation: fadeInUp 0.4s ease both;">
            <div style="font-size: 20px; margin-bottom: 4px;">👑</div>
            <div style="font-size: 32px; margin-bottom: 4px;">${top3[0].avatar}</div>
            <div style="font-weight: 900; font-size: var(--font-size-sm); ${top3[0].isCurrentUser ? 'color: var(--color-primary);' : ''}">${top3[0].name}</div>
            <div style="font-size: var(--font-size-xs); color: var(--color-accent-gold); font-weight: 700;">${top3[0].xp} XP</div>
            <div style="width: 80px; height: 80px; background: linear-gradient(to top, #ffc800, #ffe066); border-radius: var(--radius-md) var(--radius-md) 0 0; margin-top: var(--space-sm); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: var(--font-size-xl); color: #8B6914;">1</div>
          </div>
        ` : ''}
        
        ${top3.length >= 3 ? `
          <!-- 3rd Place -->
          <div style="text-align: center; animation: fadeInUp 0.4s ease 0.2s both;">
            <div style="font-size: 28px; margin-bottom: 4px;">${top3[2].avatar}</div>
            <div style="font-weight: 800; font-size: var(--font-size-xs); ${top3[2].isCurrentUser ? 'color: var(--color-primary);' : ''}">${top3[2].name}</div>
            <div style="font-size: var(--font-size-xs); color: var(--color-text-muted);">${top3[2].xp} XP</div>
            <div style="width: 70px; height: 45px; background: linear-gradient(to top, #cd7f32, #daa06d); border-radius: var(--radius-md) var(--radius-md) 0 0; margin-top: var(--space-sm); display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: var(--font-size-lg); color: #6B3E10;">3</div>
          </div>
        ` : ''}
      </div>
      
      <!-- Rest of Leaderboard -->
      ${rest.map((user, idx) => `
        <div class="leaderboard-item ${user.isCurrentUser ? 'current-user' : ''}" style="animation: fadeInUp 0.3s ease ${0.05 * idx}s both;">
          <div class="leaderboard-rank">${user.rank}</div>
          <div class="leaderboard-avatar">${user.avatar}</div>
          <div class="leaderboard-info">
            <div class="leaderboard-name" style="${user.isCurrentUser ? 'color: var(--color-primary);' : ''}">${user.name} ${user.isCurrentUser ? `(${t('You', 'आप', 'ଆପଣ')})` : ''}</div>
            <div class="leaderboard-xp">${user.xp} XP</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
