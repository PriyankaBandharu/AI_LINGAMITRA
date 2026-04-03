// ============================================
// LingoMitra — Gamification System
// ============================================

import { getState, unlockBadge } from '../store/state.js';

// Badge definitions
export const badges = [
  { id: 'first_lesson', name: 'First Step', nameHi: 'पहला कदम', nameOd: 'ପ୍ରଥମ ପାଦ', icon: '🌟', description: 'Complete your first lesson', condition: (s) => s.completedLessons.length >= 1 },
  { id: 'five_lessons', name: 'Quick Learner', nameHi: 'तेज सीखने वाला', nameOd: 'ଦ୍ରୁତ ଶିକ୍ଷାର୍ଥୀ', icon: '📚', description: 'Complete 5 lessons', condition: (s) => s.completedLessons.length >= 5 },
  { id: 'ten_lessons', name: 'Bookworm', nameHi: 'किताबी कीड़ा', nameOd: 'ପୁସ୍ତକ ପ୍ରେମୀ', icon: '🐛', description: 'Complete 10 lessons', condition: (s) => s.completedLessons.length >= 10 },
  { id: 'streak_3', name: 'On Fire!', nameHi: 'आग पर!', nameOd: 'ଜ୍ୱଳନ୍ତ!', icon: '🔥', description: '3 day streak', condition: (s) => s.streak >= 3 },
  { id: 'streak_7', name: 'Week Warrior', nameHi: 'हफ्ते का योद्धा', nameOd: 'ସପ୍ତାହ ଯୋଦ୍ଧା', icon: '⚔️', description: '7 day streak', condition: (s) => s.streak >= 7 },
  { id: 'streak_30', name: 'Monthly Master', nameHi: 'मासिक मास्टर', nameOd: 'ମାସିକ ମାଷ୍ଟର', icon: '👑', description: '30 day streak', condition: (s) => s.streak >= 30 },
  { id: 'xp_100', name: 'Century', nameHi: 'सैकड़ा', nameOd: 'ଶତକ', icon: '💯', description: 'Earn 100 XP', condition: (s) => s.xp >= 100 },
  { id: 'xp_500', name: 'XP Hunter', nameHi: 'XP शिकारी', nameOd: 'XP ଶିକାରୀ', icon: '🏹', description: 'Earn 500 XP', condition: (s) => s.xp >= 500 },
  { id: 'xp_1000', name: 'XP Legend', nameHi: 'XP किंवदंती', nameOd: 'XP କିମ୍ବଦନ୍ତୀ', icon: '🏆', description: 'Earn 1000 XP', condition: (s) => s.xp >= 1000 },
  { id: 'perfect_lesson', name: 'Perfectionist', nameHi: 'परफेक्शनिस्ट', nameOd: 'ସମ୍ପୂର୍ଣ୍ଣବାଦୀ', icon: '💎', description: 'Get 100% in a lesson', condition: (s) => Object.values(s.lessonScores).some(sc => sc.accuracy === 100) },
  { id: 'accuracy_90', name: 'Sharpshooter', nameHi: 'निशानेबाज़', nameOd: 'ନିଶାନେବାଜ', icon: '🎯', description: '90%+ overall accuracy', condition: (s) => s.totalAnswered >= 10 && (s.totalCorrect / s.totalAnswered) >= 0.9 },
  { id: 'level_2', name: 'Level Up!', nameHi: 'लेवल अप!', nameOd: 'ଲେଭଲ ଅପ!', icon: '⬆️', description: 'Reach Level 2', condition: (s) => s.level >= 2 },
];

// Check and unlock badges
export function checkBadges() {
  const state = getState();
  const newBadges = [];
  
  for (const badge of badges) {
    if (!state.badges.includes(badge.id) && badge.condition(state)) {
      const unlocked = unlockBadge(badge.id);
      if (unlocked) newBadges.push(badge);
    }
  }
  
  return newBadges;
}

// Get badge by id
export function getBadge(badgeId) {
  return badges.find(b => b.id === badgeId);
}

// Leaderboard — simulated other users
export const leaderboardUsers = [
  { name: 'Priya', avatar: '👩', xp: 0 },
  { name: 'Arjun', avatar: '👦', xp: 0 },
  { name: 'Sneha', avatar: '👧', xp: 0 },
  { name: 'Rohit', avatar: '🧑', xp: 0 },
  { name: 'Anita', avatar: '👩‍🦱', xp: 0 },
  { name: 'Vikram', avatar: '🧔', xp: 0 },
  { name: 'Meera', avatar: '👩‍🦰', xp: 0 },
  { name: 'Suresh', avatar: '👨', xp: 0 },
  { name: 'Kavita', avatar: '👩‍🎓', xp: 0 },
];

// Generate dynamic leaderboard
export function getLeaderboard() {
  const state = getState();
  
  // Simulate other users' XP based on player's XP
  const others = leaderboardUsers.map(u => ({
    ...u,
    xp: Math.max(0, Math.floor(state.xp * (0.3 + Math.random() * 1.2))),
  }));
  
  // Add current user
  const allUsers = [
    ...others,
    { name: state.user.name || 'You', avatar: '🦉', xp: state.xp, isCurrentUser: true },
  ];
  
  // Sort by XP descending
  allUsers.sort((a, b) => b.xp - a.xp);
  
  return allUsers.map((u, i) => ({ ...u, rank: i + 1 }));
}

// Motivational messages
export const motivations = {
  en: [
    "You're doing great! Keep it up! 🎉",
    "Practice makes perfect! 💪",
    "Every word counts! Keep learning! 📚",
    "Amazing progress today! 🌟",
    "You're one step closer to fluency! 🚀",
    "Keep the streak alive! 🔥",
    "Learning is a superpower! ⚡",
    "Great effort! Don't stop now! 💎",
  ],
  hi: [
    "बहुत बढ़िया! मेहनत जारी रखो! 🎉",
    "अभ्यास से ही सीखते हैं! 💪",
    "हर शब्द मायने रखता है! 📚",
    "आज शानदार प्रगति! 🌟",
    "तुम हर दिन बेहतर हो रहे हो! 🚀",
  ],
  od: [
    "ବହୁତ ଭଲ! ଚେଷ୍ଟା ଜାରି ରଖନ୍ତୁ! 🎉",
    "ଅଭ୍ୟାସରୁ ଶିଖିବ! 💪",
    "ପ୍ରତି ଶବ୍ଦ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ! 📚",
    "ଆଜି ଅଦ୍ଭୁତ ଉନ୍ନତି! 🌟",
  ],
};

export function getRandomMotivation(lang = 'en') {
  const msgs = motivations[lang] || motivations.en;
  return msgs[Math.floor(Math.random() * msgs.length)];
}

// Confetti effect
export function showConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);
  
  const colors = ['#58cc02', '#1cb0f6', '#ff9600', '#ff4b4b', '#ce82ff', '#ffc800', '#ff86d0'];
  
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.left = Math.random() * 100 + '%';
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    piece.style.width = (5 + Math.random() * 10) + 'px';
    piece.style.height = (5 + Math.random() * 10) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    container.appendChild(piece);
  }
  
  setTimeout(() => container.remove(), 4000);
}

// Toast notification
export function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// Modal
export function showModal({ icon, title, text, buttons = [] }) {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  if (!overlay || !content) return;
  
  content.innerHTML = `
    ${icon ? `<div class="modal-icon">${icon}</div>` : ''}
    <h2 class="modal-title">${title}</h2>
    ${text ? `<p class="modal-text">${text}</p>` : ''}
    <div class="modal-actions">
      ${buttons.map((btn, i) => `
        <button class="btn ${btn.class || 'btn-primary'} btn-block" data-modal-btn="${i}">${btn.label}</button>
      `).join('')}
    </div>
  `;
  
  overlay.classList.remove('hidden');
  
  return new Promise((resolve) => {
    const handleClick = (e) => {
      const btnIdx = e.target.dataset?.modalBtn;
      if (btnIdx !== undefined) {
        overlay.classList.add('hidden');
        overlay.removeEventListener('click', handleClick);
        const btn = buttons[parseInt(btnIdx)];
        btn?.action?.();
        resolve(parseInt(btnIdx));
      }
    };
    overlay.addEventListener('click', handleClick);
  });
}
