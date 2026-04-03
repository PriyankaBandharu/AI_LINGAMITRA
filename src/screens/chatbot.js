// ============================================
// LingoMitra — AI Chatbot Screen
// ============================================

import { t } from '../main.js';
import { speak } from '../modules/speech.js';
import { checkGrammar } from '../modules/grammar.js';
import { playClick } from '../modules/sounds.js';
import { getState } from '../store/state.js';

const chatScenarios = [
  { id: 'greet', label: '👋 Greetings', labelHi: '👋 अभिवादन', labelOd: '👋 ଅଭିବାଦନ' },
  { id: 'intro', label: '🧑 Introduction', labelHi: '🧑 परिचय', labelOd: '🧑 ପରିଚୟ' },
  { id: 'shop', label: '🛒 Shopping', labelHi: '🛒 खरीदारी', labelOd: '🛒 କିଣିବା' },
  { id: 'travel', label: '✈️ Travel', labelHi: '✈️ यात्रा', labelOd: '✈️ ଭ୍ରମଣ' },
  { id: 'job', label: '💼 Job Interview', labelHi: '💼 इंटरव्यू', labelOd: '💼 ସାକ୍ଷାତକାର' },
  { id: 'free', label: '💬 Free Chat', labelHi: '💬 फ्री चैट', labelOd: '💬 ଫ୍ରି ଚାଟ' },
];

const botResponses = {
  greet: [
    { bot: "Hello! How are you today? 😊", suggestions: ["I am fine, thank you!", "I am doing great!", "Not so good.", "I am happy!"] },
    { bot: "That's nice! What is your name?", suggestions: ["My name is...", "I am...", "You can call me..."] },
    { bot: "Nice name! Where are you from?", suggestions: ["I am from India.", "I am from Delhi.", "I live in..."] },
    { bot: "Wonderful! Do you like learning English? 📚", suggestions: ["Yes, I love it!", "Yes, it's fun!", "I am trying my best."] },
    { bot: "You're doing great! Keep practicing every day! 🌟", suggestions: [] },
  ],
  intro: [
    { bot: "Let's practice self-introduction! Tell me about yourself. 🎤", suggestions: ["My name is...", "I am a student.", "I am from..."] },
    { bot: "Great! What do you do? (student/working/other)", suggestions: ["I am a student.", "I work at...", "I am learning English."] },
    { bot: "Interesting! What are your hobbies?", suggestions: ["I like reading.", "I play cricket.", "I like to cook.", "I enjoy music."] },
    { bot: "That's wonderful! You introduced yourself very well! 👏", suggestions: [] },
  ],
  shop: [
    { bot: "Welcome to the English Shop! 🛒 What would you like to buy?", suggestions: ["I want to buy...", "How much is this?", "Do you have...?"] },
    { bot: "Here you go! Would you like anything else?", suggestions: ["No, thank you.", "Yes, I also need...", "How much is the total?"] },
    { bot: "The total is 200 rupees. How would you like to pay?", suggestions: ["I will pay by cash.", "Here is the money.", "Do you accept UPI?"] },
    { bot: "Thank you for shopping! Have a nice day! 😊", suggestions: [] },
  ],
  travel: [
    { bot: "Welcome, traveler! ✈️ Where would you like to go?", suggestions: ["I want to go to...", "How do I get to...?", "Where is the station?"] },
    { bot: "That's a great destination! Do you have your ticket?", suggestions: ["Yes, I have my ticket.", "Where can I buy a ticket?", "How much is the ticket?"] },
    { bot: "Great! What time does your train/bus leave?", suggestions: ["It leaves at...", "I'm not sure.", "Can you help me check?"] },
    { bot: "Have a safe journey! Don't forget your luggage! 🧳", suggestions: [] },
  ],
  job: [
    { bot: "Welcome to the mock interview! 💼 Please tell me about yourself.", suggestions: ["My name is...", "I am a graduate.", "I have experience in..."] },
    { bot: "Why do you want this job?", suggestions: ["I am passionate about...", "I want to grow.", "I am interested in this field."] },
    { bot: "What are your strengths?", suggestions: ["I am hardworking.", "I learn quickly.", "I am a team player.", "I am honest."] },
    { bot: "Where do you see yourself in 5 years?", suggestions: ["I want to be a manager.", "I want to grow in this company.", "I want to learn more."] },
    { bot: "Great interview! You did well! Here are some tips: speak clearly, make eye contact, and be confident! 🌟", suggestions: [] },
  ],
  free: [
    { bot: "Hi there! Type anything in English and I'll help you practice! 💬", suggestions: ["Hello!", "How are you?", "What is your name?"] },
  ],
};

export function renderChatbot(container) {
  let selectedScenario = null;
  let messages = [];
  let responseIdx = 0;
  
  function renderScenarioList() {
    container.innerHTML = `
      <div class="screen">
        <div class="section-header mb-lg">
          <span class="section-title">🤖 ${t('AI Chat Practice', 'AI चैट अभ्यास', 'AI ଚାଟ ଅଭ୍ୟାସ')}</span>
        </div>
        <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-xl);">
          ${t('Practice English conversations with our AI chatbot! Choose a topic to start.', 'हमारे AI चैटबॉट के साथ अंग्रेजी बातचीत का अभ्यास करें!', 'ଆମ AI ଚାଟବଟ ସହ ଇଂରାଜୀ କଥୋପକଥନ ଅଭ୍ୟାସ କରନ୍ତୁ!')}
        </p>
        <div style="display: flex; flex-direction: column; gap: var(--space-md);">
          ${chatScenarios.map(sc => `
            <button class="continue-card" data-scenario="${sc.id}" style="cursor: pointer;">
              <div class="continue-info" style="flex:1;">
                <h3>${t(sc.label, sc.labelHi, sc.labelOd)}</h3>
              </div>
              <div style="color: var(--color-text-muted);">→</div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    
    container.querySelectorAll('[data-scenario]').forEach(btn => {
      btn.addEventListener('click', () => {
        playClick();
        selectedScenario = btn.dataset.scenario;
        messages = [];
        responseIdx = 0;
        startChat();
      });
    });
  }
  
  function startChat() {
    messages = [];
    responseIdx = 0;
    
    // Add first bot message
    const responses = botResponses[selectedScenario] || botResponses.free;
    if (responses[0]) {
      messages.push({ type: 'bot', text: responses[0].bot });
    }
    
    renderChat();
    
    // Speak the bot message
    setTimeout(() => speak(responses[0]?.bot || '', 0.85), 300);
  }
  
  function renderChat() {
    const responses = botResponses[selectedScenario] || botResponses.free;
    const currentResponse = responses[responseIdx];
    const suggestions = currentResponse?.suggestions || [];
    const isEnd = suggestions.length === 0;
    
    container.innerHTML = `
      <div class="screen" style="padding-bottom: 140px; display: flex; flex-direction: column;">
        <div style="flex: 1; overflow-y: auto;" id="chat-scroll">
          <div class="chat-messages" id="chat-messages">
            ${messages.map(m => `
              <div class="chat-bubble ${m.type}">
                ${m.type === 'bot' ? '🤖 ' : ''}${m.text}
                ${m.correction ? `<div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.2); font-size: var(--font-size-xs);">
                  📝 ${m.correction}
                </div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
        
        ${!isEnd ? `
          <!-- Suggestions -->
          <div style="padding: var(--space-sm) var(--space-lg);">
            <div style="display: flex; flex-wrap: wrap; gap: var(--space-sm); margin-bottom: var(--space-sm);">
              ${suggestions.map(s => `
                <button class="word-chip" data-suggestion="${s}" style="font-size: var(--font-size-xs);">${s}</button>
              `).join('')}
            </div>
          </div>
          
          <!-- Input Area -->
          <div class="chat-input-area">
            <input type="text" class="chat-input" id="chat-input" placeholder="${t('Type your message...', 'अपना संदेश लिखें...', 'ଆପଣଙ୍କ ବାର୍ତ୍ତା ଲେଖନ୍ତୁ...')}" autocomplete="off" />
            <button class="chat-send-btn" id="chat-send">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        ` : `
          <div style="padding: var(--space-lg); text-align: center;">
            <button class="btn btn-primary btn-block" id="chat-restart">
              🔄 ${t('Try Another Topic', 'दूसरा विषय आज़माएं', 'ଅନ୍ୟ ବିଷୟ ଚେଷ୍ଟା କରନ୍ତୁ')}
            </button>
          </div>
        `}
      </div>
    `;
    
    // Scroll to bottom
    const chatScroll = document.getElementById('chat-scroll');
    if (chatScroll) chatScroll.scrollTop = chatScroll.scrollHeight;
    
    // Suggestion handlers
    container.querySelectorAll('[data-suggestion]').forEach(btn => {
      btn.addEventListener('click', () => {
        playClick();
        sendMessage(btn.dataset.suggestion);
      });
    });
    
    // Input handlers
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');
    
    sendBtn?.addEventListener('click', () => {
      if (chatInput.value.trim()) {
        playClick();
        sendMessage(chatInput.value.trim());
      }
    });
    
    chatInput?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && chatInput.value.trim()) {
        playClick();
        sendMessage(chatInput.value.trim());
      }
    });
    
    chatInput?.focus();
    
    // Restart
    document.getElementById('chat-restart')?.addEventListener('click', () => {
      playClick();
      renderScenarioList();
    });
  }
  
  function sendMessage(text) {
    // Check grammar
    const grammarResult = checkGrammar(text);
    let correction = '';
    if (grammarResult.hasErrors) {
      correction = `${t('Suggestion:', 'सुझाव:', 'ସୁଝାବ:')} "${grammarResult.corrected}"`;
      for (const err of grammarResult.errors) {
        correction += `\n• ${t(err.explanation, err.explanationHi, err.explanationOd)}`;
      }
    }
    
    // Add user message
    messages.push({ type: 'user', text, correction });
    
    // Advance to next response
    const responses = botResponses[selectedScenario] || botResponses.free;
    responseIdx++;
    
    if (responseIdx < responses.length) {
      // Add typing delay then bot response
      messages.push({ type: 'bot', text: '...' });
      renderChat();
      
      setTimeout(() => {
        messages.pop(); // Remove typing indicator
        messages.push({ type: 'bot', text: responses[responseIdx].bot });
        renderChat();
        speak(responses[responseIdx].bot, 0.85);
      }, 1000 + Math.random() * 500);
    } else if (selectedScenario === 'free') {
      // Free chat — simple responses
      const freeResponses = [
        "That's great! Can you tell me more? 😊",
        "Very good English! Keep going! 📚",
        "Interesting! Try making a longer sentence. 💪",
        "Well done! You're improving! ⭐",
        "Nice! Try using the word 'because' in your next sentence. 🎯",
      ];
      
      messages.push({ type: 'bot', text: '...' });
      renderChat();
      
      setTimeout(() => {
        messages.pop();
        const resp = freeResponses[Math.floor(Math.random() * freeResponses.length)];
        messages.push({ type: 'bot', text: resp });
        responseIdx = 0; // Keep looping in free mode
        renderChat();
        speak(resp, 0.85);
      }, 1000);
    } else {
      renderChat();
    }
  }
  
  renderScenarioList();
}
