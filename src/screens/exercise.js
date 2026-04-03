// ============================================
// LingoMitra — Exercise Runner Screen
// ============================================

import { getState, loseHeart, addXP, completeLesson } from '../store/state.js';
import { getLessonById } from '../data/lessons.js';
import { navigate, t, goBack } from '../main.js';
import { playCorrect, playIncorrect, playHeartLost, playClick } from '../modules/sounds.js';
import { speak } from '../modules/speech.js';
import { checkAnswer, checkGrammar, checkWriting } from '../modules/grammar.js';
import { checkBadges, showToast, showConfetti } from '../modules/gamification.js';
import { startListening, stopListening, isSpeechRecognitionSupported, scorePronunciation } from '../modules/speech.js';

export function renderExercise(container, params) {
  const lesson = getLessonById(params.lessonId);
  if (!lesson) {
    container.innerHTML = `<div class="screen text-center"><p>Lesson not found.</p></div>`;
    return;
  }
  
  const state = getState();
  const exercises = [...lesson.exercises];
  let currentIdx = 0;
  let score = 0;
  let hearts = state.hearts;
  let answered = false;
  let selectedOption = null;
  
  function renderCurrentExercise() {
    if (currentIdx >= exercises.length) {
      finishLesson();
      return;
    }
    
    if (hearts <= 0) {
      showOutOfHearts();
      return;
    }
    
    const ex = exercises[currentIdx];
    answered = false;
    selectedOption = null;
    
    const progress = ((currentIdx) / exercises.length) * 100;
    
    let exerciseHTML = '';
    
    switch (ex.type) {
      case 'mcq':
        exerciseHTML = renderMCQ(ex);
        break;
      case 'fillblank':
        exerciseHTML = renderFillBlank(ex);
        break;
      case 'translation':
        exerciseHTML = renderTranslation(ex);
        break;
      case 'listening':
        exerciseHTML = renderListening(ex);
        break;
      case 'speaking':
        exerciseHTML = renderSpeaking(ex);
        break;
      case 'writing':
        exerciseHTML = renderWritingExercise(ex);
        break;
      default:
        exerciseHTML = renderMCQ(ex);
    }
    
    container.innerHTML = `
      <div class="screen-exercise">
        <div class="exercise-header">
          <button class="icon-btn exercise-close" id="ex-close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 18L18 6M6 6l12 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
          </button>
          <div class="exercise-progress" style="flex:1;">
            <div class="progress-bar progress-bar-sm">
              <div class="progress-bar-fill" style="width: ${progress}%; background: ${lesson.levelColor || 'var(--gradient-primary)'};"></div>
            </div>
          </div>
          <div class="exercise-hearts">
            <span>❤️</span>
            <span>${hearts}</span>
          </div>
        </div>
        
        <div class="exercise-body">
          ${exerciseHTML}
        </div>
        
        <div class="exercise-footer" id="exercise-footer">
          <button class="btn btn-primary btn-block" id="btn-check" disabled>
            ${t('CHECK', 'जाँचें', 'ଯାଞ୍ଚ କରନ୍ତୁ')}
          </button>
        </div>
      </div>
    `;
    
    // Close button
    document.getElementById('ex-close')?.addEventListener('click', () => {
      goBack();
    });
    
    // Attach type-specific handlers
    switch (ex.type) {
      case 'mcq':
        attachMCQHandlers(ex);
        break;
      case 'fillblank':
        attachFillBlankHandlers(ex);
        break;
      case 'translation':
        attachTranslationHandlers(ex);
        break;
      case 'listening':
        attachListeningHandlers(ex);
        break;
      case 'speaking':
        attachSpeakingHandlers(ex);
        break;
      case 'writing':
        attachWritingHandlers(ex);
        break;
    }
  }
  
  // --- MCQ ---
  function renderMCQ(ex) {
    const prompt = t(ex.prompt, ex.promptHi, ex.promptOd);
    return `
      <div class="exercise-instruction">${t('Choose the correct answer', 'सही उत्तर चुनें', 'ସଠିକ ଉତ୍ତର ବାଛନ୍ତୁ')}</div>
      <div class="exercise-prompt">${prompt}</div>
      <div class="exercise-options" id="mcq-options">
        ${ex.options.map((opt, i) => `
          <button class="option-card" data-idx="${i}">${opt}</button>
        `).join('')}
      </div>
    `;
  }
  
  function attachMCQHandlers(ex) {
    const options = container.querySelectorAll('.option-card');
    const checkBtn = document.getElementById('btn-check');
    
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        if (answered) return;
        playClick();
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedOption = parseInt(opt.dataset.idx);
        checkBtn.disabled = false;
      });
    });
    
    checkBtn?.addEventListener('click', () => {
      if (answered || selectedOption === null) return;
      answered = true;
      const correct = selectedOption === ex.correct;
      handleAnswer(correct, ex, options);
    });
  }
  
  // --- Fill in the Blank ---
  function renderFillBlank(ex) {
    const prompt = t(ex.prompt, ex.promptHi, ex.promptOd);
    return `
      <div class="exercise-instruction">${t('Fill in the blank', 'रिक्त स्थान भरें', 'ଖାଲି ସ୍ଥାନ ପୂରଣ କରନ୍ତୁ')}</div>
      <div class="exercise-prompt">${prompt.replace('_____', '<span style="border-bottom: 3px solid var(--color-secondary); padding: 0 20px; color: var(--color-secondary);" id="blank-display">_____</span>')}</div>
      <div class="exercise-options" id="fill-options" style="margin-top: var(--space-xl);">
        ${ex.options.map((opt, i) => `
          <button class="option-card" data-idx="${i}" data-value="${opt}">${opt}</button>
        `).join('')}
      </div>
    `;
  }
  
  function attachFillBlankHandlers(ex) {
    const options = container.querySelectorAll('.option-card');
    const checkBtn = document.getElementById('btn-check');
    const blankDisplay = document.getElementById('blank-display');
    
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        if (answered) return;
        playClick();
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedOption = opt.dataset.value;
        if (blankDisplay) blankDisplay.textContent = selectedOption;
        checkBtn.disabled = false;
      });
    });
    
    checkBtn?.addEventListener('click', () => {
      if (answered || selectedOption === null) return;
      answered = true;
      const correct = selectedOption.toLowerCase() === ex.answer.toLowerCase();
      handleAnswer(correct, ex, options);
    });
  }
  
  // --- Translation ---
  function renderTranslation(ex) {
    const prompt = t(ex.prompt, ex.promptHi, ex.promptOd);
    return `
      <div class="exercise-instruction">${t('Translate this sentence', 'इस वाक्य का अनुवाद करें', 'ଏହି ବାକ୍ୟ ଅନୁବାଦ କରନ୍ତୁ')}</div>
      <div class="exercise-prompt">${prompt}</div>
      <input type="text" class="input-field" id="translation-input" placeholder="${t('Type your answer...', 'अपना उत्तर टाइप करें...', 'ଆପଣଙ୍କ ଉତ୍ତର ଲେଖନ୍ତୁ...')}" autocomplete="off" autocapitalize="off" />
    `;
  }
  
  function attachTranslationHandlers(ex) {
    const input = document.getElementById('translation-input');
    const checkBtn = document.getElementById('btn-check');
    
    input?.addEventListener('input', () => {
      checkBtn.disabled = input.value.trim().length === 0;
    });
    
    input?.focus();
    
    checkBtn?.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const userAnswer = input.value.trim();
      const result = checkAnswer(userAnswer, ex.answer, ex.acceptableAnswers || []);
      handleAnswer(result.correct, ex);
    });
  }
  
  // --- Listening ---
  function renderListening(ex) {
    return `
      <div class="exercise-instruction">${t('Listen and type what you hear', 'सुनें और जो सुनें वह लिखें', 'ଶୁଣନ୍ତୁ ଏବଂ ଯାହା ଶୁଣିଲେ ତାହା ଲେଖନ୍ତୁ')}</div>
      <div style="text-align: center; margin: var(--space-2xl) 0;">
        <button class="mic-btn" id="listen-btn" style="background: var(--gradient-secondary);">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><path d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M6 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h2l4-4v14l-4-4z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div id="listen-status" style="color: var(--color-text-muted); font-size: var(--font-size-sm); margin-top: var(--space-md); font-weight: 600;">${t('Tap to listen', 'सुनने के लिए टैप करें', 'ଶୁଣିବା ପାଇଁ ଟ୍ୟାପ୍ କରନ୍ତୁ')}</div>
      </div>
      <input type="text" class="input-field" id="listen-input" placeholder="${t('Type what you hear...', 'जो सुनें वह लिखें...', 'ଯାହା ଶୁଣିଲେ ଲେଖନ୍ତୁ...')}" autocomplete="off" autocapitalize="off" />
    `;
  }
  
  function attachListeningHandlers(ex) {
    const listenBtn = document.getElementById('listen-btn');
    const input = document.getElementById('listen-input');
    const checkBtn = document.getElementById('btn-check');
    const status = document.getElementById('listen-status');
    
    listenBtn?.addEventListener('click', () => {
      playClick();
      if (status) status.textContent = t('Playing...', 'बज रहा है...', 'ଚାଲୁଛି...');
      speak(ex.text, 0.8).then(() => {
        if (status) status.textContent = t('Tap to listen again', 'फिर से सुनने के लिए टैप करें', 'ପୁଣି ଶୁଣିବା ପାଇଁ ଟ୍ୟାପ୍ କରନ୍ତୁ');
      });
    });
    
    // Auto-play
    setTimeout(() => speak(ex.text, 0.8), 300);
    
    input?.addEventListener('input', () => {
      checkBtn.disabled = input.value.trim().length === 0;
    });
    
    checkBtn?.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const result = checkAnswer(input.value.trim(), ex.answer || ex.text, []);
      handleAnswer(result.correct, ex);
    });
  }
  
  // --- Speaking ---
  function renderSpeaking(ex) {
    const supported = isSpeechRecognitionSupported();
    return `
      <div class="exercise-instruction">${t(ex.prompt || 'Say this sentence', ex.promptHi, ex.promptOd)}</div>
      <div class="exercise-prompt" id="speak-text">${ex.text}</div>
      <div style="text-align: center; margin-top: var(--space-sm);">
        <button class="btn btn-sm btn-outline" id="speak-listen" style="margin-bottom: var(--space-xl);">
          🔊 ${t('Listen', 'सुनें', 'ଶୁଣନ୍ତୁ')}
        </button>
      </div>
      ${supported ? `
        <div style="text-align: center;">
          <button class="mic-btn" id="speak-mic">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" stroke="white" stroke-width="2"/><path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
          <div id="speak-status" style="color: var(--color-text-muted); font-size: var(--font-size-sm); margin-top: var(--space-md); font-weight: 600;">${t('Tap to speak', 'बोलने के लिए टैप करें', 'କହିବା ପାଇଁ ଟ୍ୟାପ୍ କରନ୍ତୁ')}</div>
          <div id="speak-result" style="font-size: var(--font-size-md); font-weight: 700; margin-top: var(--space-md); min-height: 30px;"></div>
        </div>
      ` : `
        <div class="card text-center" style="padding: var(--space-xl);">
          <p style="color: var(--color-text-muted);">🎙️ ${t('Speech recognition not supported in this browser. Tap Skip.', 'इस ब्राउज़र में स्पीच रिकग्निशन सपोर्ट नहीं है।', 'ଏହି ବ୍ରାଉଜରରେ ସ୍ପିଚ ରିକଗ୍ନିସନ ସପୋର୍ଟ ନାହିଁ।')}</p>
        </div>
      `}
    `;
  }
  
  function attachSpeakingHandlers(ex) {
    const listenBtn = document.getElementById('speak-listen');
    const micBtn = document.getElementById('speak-mic');
    const statusEl = document.getElementById('speak-status');
    const resultEl = document.getElementById('speak-result');
    const checkBtn = document.getElementById('btn-check');
    let recording = false;
    
    listenBtn?.addEventListener('click', () => {
      playClick();
      speak(ex.text, 0.8);
    });
    
    if (!isSpeechRecognitionSupported()) {
      // Allow skipping
      checkBtn.disabled = false;
      checkBtn.textContent = t('SKIP', 'छोड़ें', 'ଛାଡ଼ନ୍ତୁ');
      checkBtn?.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        score++;
        showFeedback(true, ex);
      });
      return;
    }
    
    micBtn?.addEventListener('click', () => {
      if (recording) {
        stopListening();
        recording = false;
        micBtn.classList.remove('recording');
        if (statusEl) statusEl.textContent = t('Tap to speak again', 'फिर से बोलने के लिए टैप करें', 'ପୁଣି କହିବା ପାଇଁ ଟ୍ୟାପ୍');
        return;
      }
      
      recording = true;
      micBtn.classList.add('recording');
      if (statusEl) statusEl.textContent = t('Listening... 🎤', 'सुन रहा है... 🎤', 'ଶୁଣୁଛି... 🎤');
      
      startListening(
        ({ transcript, isFinal, confidence }) => {
          if (resultEl) resultEl.textContent = `"${transcript}"`;
          if (isFinal) {
            recording = false;
            micBtn.classList.remove('recording');
            const pronunciationScore = scorePronunciation(transcript, ex.text);
            if (statusEl) statusEl.textContent = `${t('Score', 'स्कोर', 'ସ୍କୋର')}: ${pronunciationScore}%`;
            selectedOption = { transcript, pronunciationScore };
            checkBtn.disabled = false;
          }
        },
        (error) => {
          recording = false;
          micBtn.classList.remove('recording');
          if (error && error !== 'no-speech') {
            if (statusEl) statusEl.textContent = t('Error. Tap to try again.', 'त्रुटि। फिर से प्रयास करें।', 'ତ୍ରୁଟି। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।');
          }
        }
      );
    });
    
    checkBtn?.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const correct = selectedOption?.pronunciationScore >= 50;
      handleAnswer(correct, ex);
    });
  }
  
  // --- Writing ---
  function renderWritingExercise(ex) {
    const prompt = t(ex.prompt, ex.promptHi, ex.promptOd);
    return `
      <div class="exercise-instruction">${t('Write a sentence', 'एक वाक्य लिखें', 'ଗୋଟିଏ ବାକ୍ୟ ଲେଖନ୍ତୁ')}</div>
      <div class="exercise-prompt">${prompt}</div>
      ${ex.sampleAnswer ? `<div style="font-size: var(--font-size-xs); color: var(--color-text-dim); margin-bottom: var(--space-lg);">${t('Example', 'उदाहरण', 'ଉଦାହରଣ')}: "${ex.sampleAnswer}"</div>` : ''}
      <textarea class="input-field" id="writing-input" rows="4" placeholder="${t('Write here...', 'यहाँ लिखें...', 'ଏଠାରେ ଲେଖନ୍ତୁ...')}" style="resize: none;"></textarea>
      <div id="writing-feedback" style="margin-top: var(--space-md);"></div>
    `;
  }
  
  function attachWritingHandlers(ex) {
    const input = document.getElementById('writing-input');
    const checkBtn = document.getElementById('btn-check');
    
    input?.addEventListener('input', () => {
      checkBtn.disabled = input.value.trim().length < 3;
    });
    
    input?.focus();
    
    checkBtn?.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      
      const text = input.value.trim();
      const result = checkWriting(text, ex.keywords || []);
      const grammarResult = checkGrammar(text);
      
      // Show feedback inline
      const feedbackEl = document.getElementById('writing-feedback');
      if (feedbackEl) {
        let feedbackHTML = '';
        
        if (grammarResult.hasErrors) {
          feedbackHTML += `<div class="card" style="padding: var(--space-md); margin-bottom: var(--space-sm); border-left: 4px solid var(--color-accent-orange);">`;
          feedbackHTML += `<div style="font-weight: 800; font-size: var(--font-size-sm); margin-bottom: var(--space-xs);">📝 ${t('Grammar suggestions:', 'व्याकरण सुझाव:', 'ବ୍ୟାକରଣ ସୁଝାବ:')}</div>`;
          for (const err of grammarResult.errors) {
            const explanation = t(err.explanation, err.explanationHi, err.explanationOd);
            feedbackHTML += `<div style="font-size: var(--font-size-xs); margin-bottom: 4px;">
              <span style="color: var(--color-accent-red); text-decoration: line-through;">${err.found}</span> → 
              <span style="color: var(--color-primary);">${err.suggestion}</span>
              <br/><span style="color: var(--color-text-muted);">${explanation}</span>
            </div>`;
          }
          feedbackHTML += `</div>`;
        }
        
        if (grammarResult.corrected !== text) {
          feedbackHTML += `<div class="card" style="padding: var(--space-md); border-left: 4px solid var(--color-primary);">
            <div style="font-weight: 800; font-size: var(--font-size-sm); margin-bottom: var(--space-xs);">✨ ${t('Corrected:', 'सही:', 'ସଂଶୋଧିତ:')}</div>
            <div style="font-size: var(--font-size-sm); color: var(--color-primary);">${grammarResult.corrected}</div>
          </div>`;
        }
        
        feedbackEl.innerHTML = feedbackHTML;
      }
      
      // Writing is always accepted (learning tool) but score based on keywords
      const correct = result.allKeywordsPresent;
      handleAnswer(correct, ex);
    });
  }
  
  // --- Handle Answer ---
  function handleAnswer(correct, ex, optionElements) {
    if (correct) {
      score++;
      playCorrect();
      
      // Highlight correct option in MCQ
      if (optionElements && ex.type === 'mcq') {
        optionElements[ex.correct]?.classList.add('correct');
      }
    } else {
      hearts = loseHeart();
      playIncorrect();
      if (hearts < state.hearts) playHeartLost();
      
      // Highlight correct/incorrect in MCQ
      if (optionElements && ex.type === 'mcq') {
        if (selectedOption !== null) optionElements[selectedOption]?.classList.add('incorrect');
        optionElements[ex.correct]?.classList.add('correct');
      }
    }
    
    showFeedback(correct, ex);
  }
  
  function showFeedback(correct, ex) {
    const footer = document.getElementById('exercise-footer');
    if (!footer) return;
    
    const explanation = ex.explanation ? t(ex.explanation, ex.explanationHi, ex.explanationOd) : '';
    const correctAnswer = ex.answer || (ex.options ? ex.options[ex.correct] : '');
    
    footer.innerHTML = `
      <div class="feedback-banner ${correct ? 'feedback-correct' : 'feedback-incorrect'}" style="position: relative; border-radius: var(--radius-xl); padding: var(--space-lg);">
        <h3>${correct ? t('Correct! 🎉', 'सही! 🎉', 'ସଠିକ! 🎉') : t('Incorrect ❌', 'गलत ❌', 'ଭୁଲ ❌')}</h3>
        ${!correct && correctAnswer ? `<p>${t('Answer:', 'उत्तर:', 'ଉତ୍ତର:')} <strong>${correctAnswer}</strong></p>` : ''}
        ${explanation ? `<p style="font-size: var(--font-size-xs); opacity: 0.8; margin-top: 4px;">${explanation}</p>` : ''}
        <button class="btn ${correct ? 'btn-primary' : 'btn-danger'} btn-block" id="btn-continue" style="margin-top: var(--space-md);">
          ${t('CONTINUE', 'आगे बढ़ें', 'ଆଗକୁ ବଢ଼ନ୍ତୁ')}
        </button>
      </div>
    `;
    
    document.getElementById('btn-continue')?.addEventListener('click', () => {
      playClick();
      currentIdx++;
      renderCurrentExercise();
    });
  }
  
  function finishLesson() {
    const total = exercises.length;
    const xpEarned = lesson.xpReward || 10;
    const result = addXP(xpEarned);
    completeLesson(lesson.id, score, total);
    
    // Check badges
    const newBadges = checkBadges();
    if (newBadges.length > 0) {
      showConfetti();
      setTimeout(() => {
        for (const badge of newBadges) {
          showToast(`🏆 ${t('Badge unlocked:', 'बैज अनलॉक:', 'ବ୍ୟାଜ ଅନଲକ:')} ${badge.name}!`, 'success', 4000);
        }
      }, 500);
    }
    
    navigate('results', {
      lessonId: lesson.id,
      score,
      total,
      xpEarned,
      leveledUp: result.leveledUp,
    });
  }
  
  function showOutOfHearts() {
    container.innerHTML = `
      <div class="screen text-center" style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <div style="font-size: 80px; animation: heartBreak 0.6s ease;">💔</div>
        <h2 style="margin-top: var(--space-lg);">${t('Out of Hearts!', 'दिल खत्म!', 'ହୃଦୟ ଶେଷ!')}</h2>
        <p class="text-muted mt-sm">${t('Hearts refill over time. Come back later!', 'दिल समय के साथ भरेंगे।', 'ହୃଦୟ ସମୟ ସହ ଭରିବ।')}</p>
        <button class="btn btn-primary btn-block mt-xl" id="btn-go-home">${t('Go Home', 'होम जाएं', 'ହୋମ ଯାଆନ୍ତୁ')}</button>
      </div>
    `;
    
    document.getElementById('btn-go-home')?.addEventListener('click', () => {
      navigate('home');
    });
  }
  
  renderCurrentExercise();
}
