// ============================================
// LingoMitra — Lesson & Exercise Data
// ============================================

export const LANGUAGES = {
  en: { name: 'English', flag: '🇬🇧' },
};

// ============================================
// LEVELS & LESSONS
// ============================================
export const levels = [
  {
    id: 1,
    title: 'Beginner',
    description: 'Learn basic English words and greetings',
    color: '#58cc02',
    icon: '🌱',
    units: [
      {
        id: 'u1_1',
        title: 'Greetings',
        icon: '👋',
        lessons: [
          {
            id: 'l1_1_1',
            title: 'Hello & Goodbye',
            type: 'vocabulary',
            xpReward: 10,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What does "Hello" mean?',
                options: ['A greeting', 'A farewell', 'A thank you', 'A request'],
                correct: 0,
                explanation: '"Hello" is a greeting used when you meet someone.',
              },
              {
                type: 'mcq',
                prompt: 'How do you say a morning greeting?',
                options: ['Good Night', 'Good Morning', 'Good Bye', 'Good Day'],
                correct: 1,
                explanation: '"Good Morning" is a greeting used in the morning.',
              },
              {
                type: 'translation',
                prompt: 'Write a common greeting word in English',
                answer: 'hello',
                acceptableAnswers: ['hello', 'hi', 'hey'],
                explanation: '"Hello" / "Hi" are common English greetings.',
              },
              {
                type: 'fillblank',
                prompt: 'Good _____, how are you?',
                answer: 'morning',
                options: ['morning', 'night', 'food', 'water'],
                explanation: '"Good morning" is a common greeting used before noon.',
              },
              {
                type: 'listening',
                prompt: 'Listen and type what you hear',
                text: 'Hello, how are you?',
                answer: 'hello how are you',
              },
              {
                type: 'speaking',
                prompt: 'Say this sentence:',
                text: 'Hello, good morning!',
              },
            ],
          },
          {
            id: 'l1_1_2',
            title: 'Please & Thank You',
            type: 'vocabulary',
            xpReward: 10,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What does "Thank you" mean?',
                options: ['A request', 'An expression of gratitude', 'An apology', 'A greeting'],
                correct: 1,
              },
              {
                type: 'translation',
                prompt: 'Write the polite word for making a request',
                answer: 'please',
                acceptableAnswers: ['please'],
              },
              {
                type: 'fillblank',
                prompt: '_____ give me some water.',
                answer: 'please',
                options: ['please', 'sorry', 'hello', 'goodbye'],
              },
              {
                type: 'mcq',
                prompt: 'Which word is used to apologize?',
                options: ['Thank you', 'Please', 'Sorry', 'Hello'],
                correct: 2,
                explanation: '"Sorry" is used to express an apology.',
              },
              {
                type: 'listening',
                prompt: 'Listen and type what you hear',
                text: 'Thank you very much',
                answer: 'thank you very much',
              },
              {
                type: 'writing',
                prompt: 'Write a sentence using "please" and "thank you"',
                keywords: ['please', 'thank'],
                sampleAnswer: 'Please help me. Thank you!',
              },
            ],
          },
        ],
      },
      {
        id: 'u1_2',
        title: 'Numbers',
        icon: '🔢',
        lessons: [
          {
            id: 'l1_2_1',
            title: 'Numbers 1-10',
            type: 'vocabulary',
            xpReward: 10,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What is "Five" in number?',
                options: ['3', '5', '7', '9'],
                correct: 1,
              },
              {
                type: 'mcq',
                prompt: 'Which is the English word for 3?',
                options: ['One', 'Two', 'Three', 'Four'],
                correct: 2,
              },
              {
                type: 'translation',
                prompt: 'Write "Seven" in number',
                answer: '7',
                acceptableAnswers: ['7', 'seven'],
              },
              {
                type: 'fillblank',
                prompt: 'One, Two, _____, Four, Five',
                answer: 'three',
                options: ['three', 'six', 'eight', 'ten'],
              },
              {
                type: 'listening',
                prompt: 'Listen and type the number you hear',
                text: 'Eight',
                answer: 'eight',
              },
              {
                type: 'speaking',
                prompt: 'Say this number:',
                text: 'Ten',
              },
            ],
          },
          {
            id: 'l1_2_2',
            title: 'Numbers 11-20',
            type: 'vocabulary',
            xpReward: 12,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What is 15 in English?',
                options: ['Thirteen', 'Fourteen', 'Fifteen', 'Sixteen'],
                correct: 2,
              },
              {
                type: 'fillblank',
                prompt: 'Eleven, _____, Thirteen',
                answer: 'twelve',
                options: ['twelve', 'fourteen', 'ten', 'twenty'],
              },
              {
                type: 'translation',
                prompt: 'Write the number 20 in words',
                answer: 'twenty',
                acceptableAnswers: ['twenty', '20'],
              },
              {
                type: 'mcq',
                prompt: 'Which number is "Seventeen"?',
                options: ['15', '16', '17', '18'],
                correct: 2,
              },
              {
                type: 'listening',
                prompt: 'Listen and type what you hear',
                text: 'Nineteen',
                answer: 'nineteen',
              },
            ],
          },
        ],
      },
      {
        id: 'u1_3',
        title: 'Colors & Shapes',
        icon: '🎨',
        lessons: [
          {
            id: 'l1_3_1',
            title: 'Basic Colors',
            type: 'vocabulary',
            xpReward: 10,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What color is the sky?',
                options: ['Red', 'Blue', 'Green', 'Yellow'],
                correct: 1,
              },
              {
                type: 'mcq',
                prompt: 'What color is grass?',
                options: ['Red', 'Blue', 'Green', 'White'],
                correct: 2,
              },
              {
                type: 'translation',
                prompt: 'What color is an apple usually?',
                answer: 'red',
                acceptableAnswers: ['red'],
              },
              {
                type: 'fillblank',
                prompt: 'The sun is _____.',
                answer: 'yellow',
                options: ['yellow', 'blue', 'green', 'black'],
                explanation: 'The sun appears yellow in color.',
              },
              {
                type: 'listening',
                prompt: 'Listen and type the color',
                text: 'Orange',
                answer: 'orange',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Elementary',
    description: 'Build simple sentences and conversations',
    color: '#1cb0f6',
    icon: '📘',
    units: [
      {
        id: 'u2_1',
        title: 'About Me',
        icon: '🧑',
        lessons: [
          {
            id: 'l2_1_1',
            title: 'My Name Is...',
            type: 'sentences',
            xpReward: 15,
            exercises: [
              {
                type: 'mcq',
                prompt: 'How do you introduce yourself?',
                options: ['My name is...', 'I eat...', 'I go to...', 'I like...'],
                correct: 0,
                explanation: 'We say "My name is..." to tell our name.',
              },
              {
                type: 'fillblank',
                prompt: 'My _____ is Ravi.',
                answer: 'name',
                options: ['name', 'house', 'food', 'book'],
              },
              {
                type: 'translation',
                prompt: 'Introduce yourself as Rahul',
                answer: 'my name is rahul',
                acceptableAnswers: ['my name is rahul', 'i am rahul'],
              },
              {
                type: 'writing',
                prompt: 'Write a sentence introducing yourself',
                keywords: ['my', 'name', 'is'],
                sampleAnswer: 'My name is Ravi. I am from India.',
              },
              {
                type: 'speaking',
                prompt: 'Say this:',
                text: 'My name is Ravi. Nice to meet you!',
              },
              {
                type: 'listening',
                prompt: 'Listen and type what you hear',
                text: 'My name is Priya',
                answer: 'my name is priya',
              },
            ],
          },
          {
            id: 'l2_1_2',
            title: 'Where I Live',
            type: 'sentences',
            xpReward: 15,
            exercises: [
              {
                type: 'mcq',
                prompt: 'How do you tell where you live?',
                options: ['I live in...', 'I eat in...', 'I sleep in...', 'I run in...'],
                correct: 0,
              },
              {
                type: 'fillblank',
                prompt: 'I _____ in Delhi.',
                answer: 'live',
                options: ['live', 'eat', 'fly', 'run'],
              },
              {
                type: 'translation',
                prompt: 'Say that you live in India',
                answer: 'i live in india',
                acceptableAnswers: ['i live in india', 'i stay in india'],
              },
              {
                type: 'writing',
                prompt: 'Write about where you live',
                keywords: ['live', 'in'],
                sampleAnswer: 'I live in Bhubaneswar. It is a beautiful city.',
              },
            ],
          },
        ],
      },
      {
        id: 'u2_2',
        title: 'Daily Activities',
        icon: '☀️',
        lessons: [
          {
            id: 'l2_2_1',
            title: 'My Daily Routine',
            type: 'sentences',
            xpReward: 15,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What do you do in the morning?',
                options: ['I wake up', 'I sleep', 'I dance', 'I fly'],
                correct: 0,
              },
              {
                type: 'fillblank',
                prompt: 'I _____ up at 6 AM.',
                answer: 'wake',
                options: ['wake', 'sleep', 'eat', 'run'],
              },
              {
                type: 'fillblank',
                prompt: 'I brush my _____ every morning.',
                answer: 'teeth',
                options: ['teeth', 'hair', 'shoes', 'books'],
              },
              {
                type: 'translation',
                prompt: 'Write a sentence about going to school',
                answer: 'i go to school',
                acceptableAnswers: ['i go to school', 'i go to the school'],
              },
              {
                type: 'listening',
                prompt: 'Listen and type what you hear',
                text: 'I eat breakfast at seven',
                answer: 'i eat breakfast at seven',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Intermediate',
    description: 'Learn grammar and complex sentences',
    color: '#ce82ff',
    icon: '📗',
    units: [
      {
        id: 'u3_1',
        title: 'Present Tense',
        icon: '⏰',
        lessons: [
          {
            id: 'l3_1_1',
            title: 'I am / You are / He is',
            type: 'grammar',
            xpReward: 20,
            exercises: [
              {
                type: 'mcq',
                prompt: 'Which is correct?',
                options: ['I am a student', 'I is a student', 'I are a student', 'I be a student'],
                correct: 0,
                explanation: 'We use "am" with "I".',
              },
              {
                type: 'fillblank',
                prompt: 'She _____ a teacher.',
                answer: 'is',
                options: ['is', 'am', 'are', 'be'],
                explanation: 'We use "is" with he/she/it.',
              },
              {
                type: 'fillblank',
                prompt: 'They _____ my friends.',
                answer: 'are',
                options: ['is', 'am', 'are', 'was'],
              },
              {
                type: 'mcq',
                prompt: 'Which sentence is correct?',
                options: ['He are tall', 'He is tall', 'He am tall', 'He be tall'],
                correct: 1,
              },
              {
                type: 'writing',
                prompt: 'Write 3 sentences using "am", "is", and "are"',
                keywords: ['am', 'is', 'are'],
                sampleAnswer: 'I am happy. She is kind. They are students.',
              },
            ],
          },
        ],
      },
      {
        id: 'u3_2',
        title: 'Common Verbs',
        icon: '🏃',
        lessons: [
          {
            id: 'l3_2_1',
            title: 'Eat, Drink, Sleep',
            type: 'vocabulary',
            xpReward: 15,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What is the word for consuming food?',
                options: ['Eat', 'Drink', 'Sleep', 'Walk'],
                correct: 0,
              },
              {
                type: 'translation',
                prompt: 'Say that you drink water',
                answer: 'i drink water',
                acceptableAnswers: ['i drink water'],
              },
              {
                type: 'fillblank',
                prompt: 'I _____ rice for lunch.',
                answer: 'eat',
                options: ['eat', 'drink', 'sleep', 'read'],
              },
              {
                type: 'speaking',
                prompt: 'Say this:',
                text: 'I eat rice and drink water',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Upper Intermediate',
    description: 'Master complex grammar and expressions',
    color: '#ff9600',
    icon: '📙',
    units: [
      {
        id: 'u4_1',
        title: 'Past Tense',
        icon: '⏪',
        lessons: [
          {
            id: 'l4_1_1',
            title: 'Was / Were',
            type: 'grammar',
            xpReward: 20,
            exercises: [
              {
                type: 'mcq',
                prompt: 'Which is correct?',
                options: ['I were happy', 'I was happy', 'I been happy', 'I is happy'],
                correct: 1,
                explanation: '"Was" is the past tense of "am".',
              },
              {
                type: 'fillblank',
                prompt: 'They _____ at the park yesterday.',
                answer: 'were',
                options: ['was', 'were', 'is', 'are'],
              },
              {
                type: 'fillblank',
                prompt: 'She _____ a doctor before.',
                answer: 'was',
                options: ['was', 'were', 'is', 'be'],
              },
              {
                type: 'writing',
                prompt: 'Write about what you did yesterday using "was" and "were"',
                keywords: ['was', 'were', 'yesterday'],
                sampleAnswer: 'Yesterday I was at home. My friends were there too.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'Advanced',
    description: 'Fluent conversations and advanced grammar',
    color: '#ff4b4b',
    icon: '🎓',
    units: [
      {
        id: 'u5_1',
        title: 'Formal English',
        icon: '🎩',
        lessons: [
          {
            id: 'l5_1_1',
            title: 'Polite Requests',
            type: 'sentences',
            xpReward: 25,
            exercises: [
              {
                type: 'mcq',
                prompt: 'Which is the most polite way to ask?',
                options: ['Give me water', 'I want water', 'Could you please give me some water?', 'Water now'],
                correct: 2,
                explanation: '"Could you please..." is a very polite way to request something.',
              },
              {
                type: 'fillblank',
                prompt: '_____ you please help me?',
                answer: 'could',
                options: ['could', 'want', 'give', 'must'],
              },
              {
                type: 'translation',
                prompt: 'Politely ask someone for help',
                answer: 'could you please help me',
                acceptableAnswers: ['could you please help me', 'please help me', 'would you please help me'],
              },
              {
                type: 'writing',
                prompt: 'Write a polite request to your teacher',
                keywords: ['please', 'could', 'would'],
                sampleAnswer: 'Dear teacher, could you please explain this question again? Thank you.',
              },
            ],
          },
        ],
      },
    ],
  },
];

// Helper to get all lessons flattened
export function getAllLessons() {
  const allLessons = [];
  for (const level of levels) {
    for (const unit of level.units) {
      for (const lesson of unit.lessons) {
        allLessons.push({
          ...lesson,
          levelId: level.id,
          unitId: unit.id,
          levelTitle: level.title,
          unitTitle: unit.title,
          levelColor: level.color,
          levelIcon: level.icon,
          unitIcon: unit.icon,
        });
      }
    }
  }
  return allLessons;
}

export function getLessonById(lessonId) {
  return getAllLessons().find(l => l.id === lessonId);
}

export function getNextLesson(currentLessonId) {
  const all = getAllLessons();
  const idx = all.findIndex(l => l.id === currentLessonId);
  return idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
}
