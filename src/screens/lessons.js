// ============================================
// LingoMitra — Lessons / Skill Tree Screen
// ============================================

import { getState, isLessonCompleted } from '../store/state.js';
import { levels, getAllLessons } from '../data/lessons.js';
import { navigate, t } from '../main.js';
import { playClick } from '../modules/sounds.js';

export function renderLessons(container) {
  const state = getState();
  const allLessons = getAllLessons();
  
  // Find first uncompleted lesson index
  const firstUncompletedIdx = allLessons.findIndex(l => !state.completedLessons.includes(l.id));
  
  let html = `<div class="screen" style="padding-bottom: 100px;">`;
  
  // Render each level
  let lessonGlobalIdx = 0;
  
  for (const level of levels) {
    const levelLessons = allLessons.filter(l => l.levelId === level.id);
    const completedInLevel = levelLessons.filter(l => state.completedLessons.includes(l.id)).length;
    const levelProgress = levelLessons.length > 0 ? completedInLevel / levelLessons.length : 0;
    
    html += `
      <div class="level-header" style="border-left: 4px solid ${level.color};">
        <h2>${level.icon} ${t(level.title, level.titleHi, level.titleOd)}</h2>
        <p>${t(level.description, level.descHi, level.descOd)}</p>
        <div class="progress-bar progress-bar-sm mt-md">
          <div class="progress-bar-fill" style="width: ${levelProgress * 100}%; background: ${level.color};"></div>
        </div>
        <div style="font-size: var(--font-size-xs); color: var(--color-text-muted); margin-top: 4px;">${completedInLevel}/${levelLessons.length} ${t('completed', 'पूर्ण', 'ସମ୍ପୂର୍ଣ୍ଣ')}</div>
      </div>
    `;
    
    for (const unit of level.units) {
      html += `
        <div style="text-align: center; margin-bottom: var(--space-sm);">
          <span style="font-size: var(--font-size-sm); font-weight: 800; color: var(--color-text-secondary);">
            ${unit.icon} ${t(unit.title, unit.titleHi, unit.titleOd)}
          </span>
        </div>
      `;
      
      html += `<div class="skill-tree">`;
      
      for (let i = 0; i < unit.lessons.length; i++) {
        const lesson = unit.lessons[i];
        const completed = state.completedLessons.includes(lesson.id);
        const isCurrent = lessonGlobalIdx === firstUncompletedIdx;
        const locked = lessonGlobalIdx > firstUncompletedIdx && firstUncompletedIdx >= 0;
        
        let nodeClass = 'locked';
        if (completed) nodeClass = 'completed';
        else if (isCurrent) nodeClass = 'current';
        
        // Score display
        const score = state.lessonScores[lesson.id];
        let scoreHTML = '';
        if (score) {
          scoreHTML = `<div style="font-size: var(--font-size-xs); color: ${score.accuracy >= 80 ? 'var(--color-primary)' : 'var(--color-accent-orange)'}; font-weight: 700; margin-top: 2px;">${score.accuracy}%</div>`;
        }
        
        html += `
          <div class="skill-row">
            ${i > 0 ? `<div class="skill-connector ${completed ? 'completed' : ''}"></div>` : ''}
            <div class="skill-node ${nodeClass}" data-lesson-id="${lesson.id}" data-locked="${locked}" title="${t(lesson.title, lesson.titleHi, lesson.titleOd)}">
              ${completed ? '✓' : (isCurrent ? unit.icon : '🔒')}
            </div>
            <div class="skill-node-label">${t(lesson.title, lesson.titleHi, lesson.titleOd)}</div>
            ${scoreHTML}
          </div>
        `;
        
        lessonGlobalIdx++;
      }
      
      html += `</div>`;
    }
  }
  
  html += `</div>`;
  container.innerHTML = html;
  
  // Click handlers
  container.querySelectorAll('.skill-node').forEach(node => {
    node.addEventListener('click', () => {
      if (node.dataset.locked === 'true') {
        import('../modules/gamification.js').then(({ showToast }) => {
          showToast(t('Complete previous lessons first!', 'पहले पिछले पाठ पूरे करें!', 'ପ୍ରଥମେ ପୂର୍ବ ପାଠ ସମାପ୍ତ କରନ୍ତୁ!'), 'warning');
        });
        return;
      }
      playClick();
      navigate('exercise', { lessonId: node.dataset.lessonId });
    });
  });
  
  // Auto scroll to current lesson
  setTimeout(() => {
    const current = container.querySelector('.skill-node.current');
    if (current) {
      current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 300);
}
