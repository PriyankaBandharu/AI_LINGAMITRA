// ============================================
// LingoMitra — Grammar Checker Module
// ============================================

// Common grammar rules and patterns
const grammarRules = [
  {
    pattern: /\bi is\b/gi,
    fix: 'I am',
    explanation: 'Use "am" with "I", not "is".',
    explanationHi: '"I" के साथ "am" का उपयोग करें, "is" नहीं।',
    explanationOd: '"I" ସହ "am" ବ୍ୟବହାର କରନ୍ତୁ, "is" ନୁହେଁ।',
  },
  {
    pattern: /\bhe am\b/gi,
    fix: 'he is',
    explanation: 'Use "is" with "he", not "am".',
    explanationHi: '"he" के साथ "is" का उपयोग करें।',
  },
  {
    pattern: /\bshe am\b/gi,
    fix: 'she is',
    explanation: 'Use "is" with "she", not "am".',
  },
  {
    pattern: /\bthey is\b/gi,
    fix: 'they are',
    explanation: 'Use "are" with "they", not "is".',
    explanationHi: '"they" के साथ "are" का उपयोग करें।',
  },
  {
    pattern: /\bwe is\b/gi,
    fix: 'we are',
    explanation: 'Use "are" with "we", not "is".',
  },
  {
    pattern: /\byou is\b/gi,
    fix: 'you are',
    explanation: 'Use "are" with "you", not "is".',
  },
  {
    pattern: /\bhe have\b/gi,
    fix: 'he has',
    explanation: 'Use "has" with "he/she/it", not "have".',
    explanationHi: '"he/she/it" के साथ "has" का उपयोग करें।',
  },
  {
    pattern: /\bshe have\b/gi,
    fix: 'she has',
    explanation: 'Use "has" with "he/she/it", not "have".',
  },
  {
    pattern: /\bi has\b/gi,
    fix: 'I have',
    explanation: 'Use "have" with "I", not "has".',
  },
  {
    pattern: /\bhe don't\b/gi,
    fix: "he doesn't",
    explanation: 'Use "doesn\'t" with "he/she/it", not "don\'t".',
  },
  {
    pattern: /\bshe don't\b/gi,
    fix: "she doesn't",
    explanation: 'Use "doesn\'t" with "she", not "don\'t".',
  },
  {
    pattern: /\bhe go\b(?!es|ing|ne)/gi,
    fix: 'he goes',
    explanation: 'Add "es" to verbs with "he/she/it". "he goes" not "he go".',
    explanationHi: '"he/she/it" के साथ क्रिया में "es" जोड़ें।',
  },
  {
    pattern: /\bshe go\b(?!es|ing|ne)/gi,
    fix: 'she goes',
    explanation: 'Add "es" to verbs with "he/she/it".',
  },
  {
    pattern: /\ba apple\b/gi,
    fix: 'an apple',
    explanation: 'Use "an" before words starting with a vowel sound.',
    explanationHi: 'स्वर ध्वनि से शुरू होने वाले शब्दों से पहले "an" का उपयोग करें।',
  },
  {
    pattern: /\ba orange\b/gi,
    fix: 'an orange',
    explanation: 'Use "an" before words starting with a vowel sound.',
  },
  {
    pattern: /\ba umbrella\b/gi,
    fix: 'an umbrella',
    explanation: 'Use "an" before words starting with a vowel sound.',
  },
  {
    pattern: /\bmore better\b/gi,
    fix: 'better',
    explanation: '"better" already means "more good". Don\'t use "more" with it.',
    explanationHi: '"better" का मतलब पहले से "more good" है। इसके साथ "more" का उपयोग न करें।',
  },
  {
    pattern: /\bmore faster\b/gi,
    fix: 'faster',
    explanation: '"faster" already means "more fast". Don\'t use "more" with it.',
  },
  {
    pattern: /\bmyself name\b/gi,
    fix: 'my name',
    explanation: 'Say "my name" not "myself name".',
    explanationHi: '"myself name" नहीं, "my name" कहें।',
    explanationOd: '"myself name" ନୁହେଁ, "my name" କୁହନ୍ତୁ।',
  },
  {
    pattern: /\bi am go\b/gi,
    fix: 'I am going',
    explanation: 'After "am/is/are", use the "-ing" form. "I am going" not "I am go".',
    explanationHi: '"am/is/are" के बाद "-ing" रूप का उपयोग करें।',
  },
];

// Check grammar in a sentence
export function checkGrammar(text) {
  const errors = [];
  let correctedText = text;
  
  for (const rule of grammarRules) {
    if (rule.pattern.test(text)) {
      const match = text.match(rule.pattern);
      if (match) {
        errors.push({
          found: match[0],
          suggestion: rule.fix,
          explanation: rule.explanation,
          explanationHi: rule.explanationHi || rule.explanation,
          explanationOd: rule.explanationOd || rule.explanation,
        });
        correctedText = correctedText.replace(rule.pattern, rule.fix);
      }
    }
    // Reset regex lastIndex
    rule.pattern.lastIndex = 0;
  }
  
  return {
    hasErrors: errors.length > 0,
    errors,
    original: text,
    corrected: correctedText,
  };
}

// Check if user's answer matches expected answer
export function checkAnswer(userAnswer, expectedAnswer, acceptableAnswers = []) {
  const clean = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
  const userClean = clean(userAnswer);
  const expectedClean = clean(expectedAnswer);
  
  if (userClean === expectedClean) return { correct: true, exact: true };
  
  for (const alt of acceptableAnswers) {
    if (userClean === clean(alt)) return { correct: true, exact: false };
  }
  
  // Fuzzy match - allow minor typos
  const similarity = calculateSimilarity(userClean, expectedClean);
  if (similarity > 0.85) return { correct: true, exact: false, fuzzy: true };
  
  return { correct: false };
}

// Simple string similarity (Levenshtein-based)
function calculateSimilarity(a, b) {
  if (a === b) return 1;
  const longer = a.length > b.length ? a : b;
  const shorter = a.length > b.length ? b : a;
  if (longer.length === 0) return 1;
  
  const editDistance = levenshtein(longer, shorter);
  return (longer.length - editDistance) / longer.length;
}

function levenshtein(a, b) {
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

// Check if writing contains required keywords
export function checkWriting(text, keywords = []) {
  const lower = text.toLowerCase();
  const found = keywords.filter(k => lower.includes(k.toLowerCase()));
  const missing = keywords.filter(k => !lower.includes(k.toLowerCase()));
  
  const grammarResult = checkGrammar(text);
  
  return {
    keywordsFound: found,
    keywordsMissing: missing,
    allKeywordsPresent: missing.length === 0,
    grammarErrors: grammarResult.errors,
    correctedText: grammarResult.corrected,
    score: Math.round((found.length / Math.max(keywords.length, 1)) * 100),
  };
}
