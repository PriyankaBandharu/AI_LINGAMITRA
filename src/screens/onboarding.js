// ============================================
// LingoMitra — Onboarding Screen
// ============================================

import { setUser } from '../store/state.js';
import { navigate, t } from '../main.js';
import { playClick, playLevelUp } from '../modules/sounds.js';

export function renderOnboarding(container) {
  let selectedLang = '';
  let step = 1;
  let userName = '';
  
  function renderStep() {
    if (step === 1) {
      container.innerHTML = `
        <div class="onboarding">
          <div class="onboarding-icon">🦉</div>
          <h1>Welcome to LingoMitra!</h1>
          <p>Let's start your English learning journey. First, choose your language:</p>
          <p style="color: var(--color-text-muted); font-size: var(--font-size-sm);">अपनी भाषा चुनें / ଆପଣଙ୍କ ଭାଷା ବାଛନ୍ତୁ</p>
          <div class="lang-selector" id="lang-selector">
            <button class="lang-option" data-lang="hi">
              <span class="lang-flag">🇮🇳</span>
              <div>
                <div>हिन्दी</div>
                <div style="font-size: var(--font-size-xs); color: var(--color-text-muted);">Hindi</div>
              </div>
            </button>
            <button class="lang-option" data-lang="od">
              <span class="lang-flag">🇮🇳</span>
              <div>
                <div>ଓଡ଼ିଆ</div>
                <div style="font-size: var(--font-size-xs); color: var(--color-text-muted);">Odia</div>
              </div>
            </button>
          </div>
          <button class="btn btn-primary btn-block btn-lg" id="btn-next-1" disabled>
            ${t('Continue', 'आगे बढ़ें', 'ଆଗକୁ ବଢ଼ନ୍ତୁ')} →
          </button>
        </div>
      `;
      
      container.querySelectorAll('.lang-option').forEach(btn => {
        btn.addEventListener('click', () => {
          playClick();
          selectedLang = btn.dataset.lang;
          container.querySelectorAll('.lang-option').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('btn-next-1').disabled = false;
        });
      });
      
      document.getElementById('btn-next-1')?.addEventListener('click', () => {
        playClick();
        step = 2;
        renderStep();
      });
    } else if (step === 2) {
      const texts = {
        hi: { title: 'आपका नाम क्या है?', placeholder: 'अपना नाम लिखें', btn: 'शुरू करें! 🚀' },
        od: { title: 'ଆପଣଙ୍କ ନାମ କ\'ଣ?', placeholder: 'ଆପଣଙ୍କ ନାମ ଲେଖନ୍ତୁ', btn: 'ଆରମ୍ଭ କରନ୍ତୁ! 🚀' },
      };
      const txt = texts[selectedLang] || { title: "What's your name?", placeholder: 'Enter your name', btn: "Let's go! 🚀" };
      
      container.innerHTML = `
        <div class="onboarding">
          <div class="onboarding-icon">✏️</div>
          <h1>${txt.title}</h1>
          <p>What's your name?</p>
          <div style="width: 100%; max-width: 300px; margin-bottom: var(--space-2xl);">
            <input type="text" class="input-field" id="name-input" placeholder="${txt.placeholder}" maxlength="20" autocomplete="off" style="text-align: center; font-size: var(--font-size-lg);" />
          </div>
          <button class="btn btn-primary btn-block btn-lg" id="btn-start" disabled>${txt.btn}</button>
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
          setUser(userName, selectedLang);
          navigate('home');
        }
      });
    }
  }
  
  renderStep();
}
