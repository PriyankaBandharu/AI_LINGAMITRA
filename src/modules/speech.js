// ============================================
// LingoMitra — Speech Module (Web Speech API)
// ============================================

// Text-to-Speech
export function speak(text, rate = 0.9) {
  return new Promise((resolve) => {
    if (!window.speechSynthesis) {
      resolve();
      return;
    }
    
    // Cancel any current speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Try to find an English voice
    const voices = window.speechSynthesis.getVoices();
    const engVoice = voices.find(v => v.lang.startsWith('en-'));
    if (engVoice) utterance.voice = engVoice;
    
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    
    window.speechSynthesis.speak(utterance);
  });
}

// Load voices (takes time on some browsers)
export function loadVoices() {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis?.getVoices();
    if (voices && voices.length > 0) {
      resolve(voices);
      return;
    }
    window.speechSynthesis?.addEventListener('voiceschanged', () => {
      resolve(window.speechSynthesis.getVoices());
    }, { once: true });
    // Timeout fallback
    setTimeout(() => resolve([]), 2000);
  });
}

// Speech-to-Text (Speech Recognition)
let recognition = null;

export function isSpeechRecognitionSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function startListening(onResult, onEnd) {
  if (!isSpeechRecognitionSupported()) {
    onEnd?.('Speech recognition not supported');
    return null;
  }
  
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;
  recognition.continuous = false;
  
  recognition.onresult = (event) => {
    const results = event.results[0];
    const transcript = results[0].transcript;
    const isFinal = results.isFinal;
    const confidence = results[0].confidence;
    onResult?.({ transcript, isFinal, confidence });
  };
  
  recognition.onerror = (event) => {
    onEnd?.(event.error);
  };
  
  recognition.onend = () => {
    onEnd?.();
  };
  
  recognition.start();
  return recognition;
}

export function stopListening() {
  if (recognition) {
    recognition.stop();
    recognition = null;
  }
}

// Compare spoken text with expected text (pronunciation scoring)
export function scorePronunciation(spoken, expected) {
  const spokenWords = spoken.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
  const expectedWords = expected.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
  
  if (expectedWords.length === 0) return 0;
  
  let matches = 0;
  for (const word of expectedWords) {
    if (spokenWords.includes(word)) matches++;
  }
  
  return Math.round((matches / expectedWords.length) * 100);
}
