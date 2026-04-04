// ============================================
// LingoMitra — Onboarding Screen
// ============================================

import { setUser } from '../store/state.js';
import { navigate } from '../main.js';
import { playLevelUp } from '../modules/sounds.js';

export function renderOnboarding(container) {
  let userName = '';
  
  function renderStep() {
    container.innerHTML = `
      <div class="onboarding">
        <div class="onboarding-icon">✏️</div>
        <h1>What's your name?</h1>
        <p>Enter your name to start learning English.</p>
        <div style="width: 100%; max-width: 300px; margin-bottom: var(--space-2xl);">
          <input type="text" class="input-field" id="name-input" placeholder="Enter your name" maxlength="20" autocomplete="off" style="text-align: center; font-size: var(--font-size-lg);" />
        </div>
        <button class="btn btn-primary btn-block btn-lg" id="btn-start" disabled>Let's go! 🚀</button>
      </div>
    `;
    
    const nameInput = document.getElementById('name-input');
    const startBtn = document.getElementById('btn-start');
    
    nameInput?.addEventListener('input', () => {
      userName = nameInput.value.trim();
      startBtn.disabled = userName.length < 2;
    });
    
    nameInput?.focus();
    
    startBtn?.addEventListener('click', () => {
      if (userName.length >= 2) {
        playLevelUp();
        setUser(userName, 'en');
        navigate('home');
      }
    });
  }
  
  renderStep();
}
