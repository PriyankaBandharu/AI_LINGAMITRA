// ============================================
// LingoMitra — Real Life Learning Screen
// ============================================

import { realLifeModules, getModuleById, getScenarioById } from '../data/reallife.js';
import { navigate, t, goBack } from '../main.js';
import { speak } from '../modules/speech.js';
import { playClick } from '../modules/sounds.js';

export function renderRealLife(container, params = {}) {
  const { moduleId, scenarioId } = params;
  
  if (scenarioId && moduleId) {
    renderScenario(container, moduleId, scenarioId);
  } else if (moduleId) {
    renderModuleDetail(container, moduleId);
  } else {
    renderModuleList(container);
  }
}

function renderModuleList(container) {
  container.innerHTML = `
    <div class="screen">
      <div class="section-header mb-lg">
        <span class="section-title">🌍 ${t('Real Life English', 'असल ज़िंदगी अंग्रेजी', 'ବାସ୍ତବ ଜୀବନ ଇଂରାଜୀ')}</span>
      </div>
      <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-xl);">
        ${t('Practice English for real-world situations', 'वास्तविक परिस्थितियों के लिए अंग्रेजी अभ्यास', 'ବାସ୍ତବ ପରିସ୍ଥିତି ପାଇଁ ଇଂରାଜୀ ଅଭ୍ୟାସ')}
      </p>
      
      ${realLifeModules.map(mod => `
        <div class="continue-card mb-md" data-module="${mod.id}" style="cursor: pointer;">
          <div class="continue-icon" style="background: linear-gradient(135deg, ${mod.color}, ${mod.color}99);">${mod.icon}</div>
          <div class="continue-info" style="flex:1;">
            <h3>${t(mod.title, mod.titleHi, mod.titleOd)}</h3>
            <p style="font-size: var(--font-size-xs); color: var(--color-text-muted);">${mod.scenarios.length} ${t('scenarios', 'परिदृश्य', 'ପରିଦୃଶ୍ୟ')}</p>
          </div>
          <div style="color: var(--color-text-muted); font-weight: 800;">→</div>
        </div>
      `).join('')}
    </div>
  `;
  
  container.querySelectorAll('[data-module]').forEach(card => {
    card.addEventListener('click', () => {
      playClick();
      navigate('reallife', { moduleId: card.dataset.module });
    });
  });
}

function renderModuleDetail(container, moduleId) {
  const mod = getModuleById(moduleId);
  if (!mod) return;
  
  container.innerHTML = `
    <div class="screen">
      <div class="text-center mb-xl">
        <div style="font-size: 48px; margin-bottom: var(--space-md);">${mod.icon}</div>
        <h2 style="font-weight: 900;">${t(mod.title, mod.titleHi, mod.titleOd)}</h2>
        <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-top: var(--space-xs);">${mod.description}</p>
      </div>
      
      ${mod.scenarios.map(sc => `
        <div class="continue-card mb-md" data-scenario="${sc.id}" style="cursor: pointer;">
          <div class="continue-icon" style="background: linear-gradient(135deg, ${mod.color}, ${mod.color}99);">${sc.icon}</div>
          <div class="continue-info" style="flex:1;">
            <h3>${t(sc.title, sc.titleHi, sc.titleOd)}</h3>
            <p style="font-size: var(--font-size-xs); color: var(--color-text-muted);">${sc.conversation.length} ${t('dialogues', 'संवाद', 'ସଂବାଦ')}</p>
          </div>
          <div style="color: var(--color-text-muted); font-weight: 800;">▶</div>
        </div>
      `).join('')}
    </div>
  `;
  
  container.querySelectorAll('[data-scenario]').forEach(card => {
    card.addEventListener('click', () => {
      playClick();
      navigate('reallife', { moduleId, scenarioId: card.dataset.scenario });
    });
  });
}

function renderScenario(container, moduleId, scenarioId) {
  const scenario = getScenarioById(moduleId, scenarioId);
  const mod = getModuleById(moduleId);
  if (!scenario || !mod) return;
  
  const state = { currentLine: 0, showExercises: false };
  
  function render() {
    const visibleLines = scenario.conversation.slice(0, state.currentLine + 1);
    const allShown = state.currentLine >= scenario.conversation.length - 1;
    const lang = 'hi'; // TODO: get from state
    
    container.innerHTML = `
      <div class="screen" style="padding-bottom: 100px;">
        <div class="text-center mb-xl">
          <div style="font-size: 36px;">${scenario.icon}</div>
          <h2 style="font-weight: 900; font-size: var(--font-size-lg);">${t(scenario.title, scenario.titleHi, scenario.titleOd)}</h2>
        </div>
        
        <div class="chat-messages">
          ${visibleLines.map((line, i) => {
            const isUser = line.speaker === 'you';
            const localText = t(line.text, line.textHi, line.textOd);
            return `
              <div style="animation: fadeInUp 0.3s ease ${i * 0.1}s both; display: flex; flex-direction: column; ${isUser ? 'align-items: flex-end;' : 'align-items: flex-start;'}">
                <div style="font-size: var(--font-size-xs); color: var(--color-text-dim); margin-bottom: 4px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">${line.speaker}</div>
                <div class="chat-bubble ${isUser ? 'user' : 'bot'}">
                  <div>${line.text}</div>
                  <div style="font-size: var(--font-size-xs); opacity: 0.7; margin-top: 4px; border-top: 1px solid rgba(255,255,255,0.15); padding-top: 4px;">${localText !== line.text ? localText : ''}</div>
                </div>
                <button class="btn btn-sm btn-outline" data-speak="${line.text}" style="margin-top: 4px; padding: 4px 12px; font-size: var(--font-size-xs);">🔊 ${t('Listen', 'सुनें', 'ଶୁଣନ୍ତୁ')}</button>
              </div>
            `;
          }).join('')}
        </div>
        
        <div style="text-align: center; margin-top: var(--space-xl); padding-bottom: var(--space-xl);">
          ${!allShown ? `
            <button class="btn btn-primary btn-block" id="btn-next-line">
              ${t('Next →', 'अगला →', 'ପରବର୍ତ୍ତୀ →')}
            </button>
          ` : !state.showExercises ? `
            ${scenario.exercises?.length > 0 ? `
              <button class="btn btn-primary btn-block mb-md" id="btn-practice">
                📝 ${t('Practice Exercises', 'अभ्यास करें', 'ଅଭ୍ୟାସ କରନ୍ତୁ')}
              </button>
            ` : ''}
            <button class="btn btn-outline btn-block" id="btn-back-modules">
              ← ${t('Back to Modules', 'मॉड्यूल पर वापस', 'ମଡ୍ୟୁଲ କୁ ଫେରନ୍ତୁ')}
            </button>
          ` : ''}
        </div>
      </div>
    `;
    
    // Speak buttons
    container.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => {
        playClick();
        speak(btn.dataset.speak, 0.85);
      });
    });
    
    // Next line
    document.getElementById('btn-next-line')?.addEventListener('click', () => {
      playClick();
      state.currentLine++;
      render();
      // Auto-speak the new line
      const newLine = scenario.conversation[state.currentLine];
      if (newLine) speak(newLine.text, 0.85);
    });
    
    // Practice exercises
    document.getElementById('btn-practice')?.addEventListener('click', () => {
      playClick();
      // Find corresponding lesson or start inline exercises
      goBack();
    });
    
    // Back
    document.getElementById('btn-back-modules')?.addEventListener('click', () => {
      playClick();
      navigate('reallife', { moduleId });
    });
  }
  
  render();
  
  // Auto-speak first line
  if (scenario.conversation[0]) {
    setTimeout(() => speak(scenario.conversation[0].text, 0.85), 300);
  }
}
