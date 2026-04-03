// ============================================
// LingoMitra — Lesson & Exercise Data
// ============================================

export const LANGUAGES = {
  hi: { name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  od: { name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
};

// ============================================
// LEVELS & LESSONS
// ============================================
export const levels = [
  {
    id: 1,
    title: 'Beginner',
    titleHi: 'शुरुआत',
    titleOd: 'ଆରମ୍ଭ',
    description: 'Learn basic English words and greetings',
    descHi: 'बुनियादी अंग्रेजी शब्द और अभिवादन सीखें',
    descOd: 'ମୌଳିକ ଇଂରାଜୀ ଶବ୍ଦ ଏବଂ ଅଭିବାଦନ ଶିଖନ୍ତୁ',
    color: '#58cc02',
    icon: '🌱',
    units: [
      {
        id: 'u1_1',
        title: 'Greetings',
        titleHi: 'अभिवादन',
        titleOd: 'ଅଭିବାଦନ',
        icon: '👋',
        lessons: [
          {
            id: 'l1_1_1',
            title: 'Hello & Goodbye',
            titleHi: 'नमस्ते और अलविदा',
            titleOd: 'ନମସ୍କାର ଓ ବିଦାୟ',
            type: 'vocabulary',
            xpReward: 10,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What does "Hello" mean?',
                promptHi: '"Hello" का क्या मतलब है?',
                promptOd: '"Hello" ର ଅର୍ଥ କ\'ଣ?',
                options: ['नमस्ते / ନମସ୍କାର', 'अलविदा / ବିଦାୟ', 'धन्यवाद / ଧନ୍ୟବାଦ', 'कृपया / ଦୟାକରି'],
                correct: 0,
                explanation: '"Hello" means greeting someone. In Hindi: नमस्ते, In Odia: ନମସ୍କାର',
                explanationHi: '"Hello" का मतलब किसी का अभिवादन करना है।',
                explanationOd: '"Hello" ର ଅର୍ଥ ହେଉଛି କାହାକୁ ଅଭିବାଦନ କରିବା।',
              },
              {
                type: 'mcq',
                prompt: 'How do you say "Good Morning"?',
                promptHi: '"Good Morning" कैसे कहते हैं?',
                promptOd: '"Good Morning" କିପରି କହିବେ?',
                options: ['Good Night', 'Good Morning', 'Good Bye', 'Good Day'],
                correct: 1,
                explanation: '"Good Morning" is a greeting used in the morning.',
              },
              {
                type: 'translation',
                prompt: 'Translate to English: "नमस्ते" / "ନମସ୍କାର"',
                promptHi: 'अंग्रेजी में अनुवाद करें: "नमस्ते"',
                promptOd: 'ଇଂରାଜୀରେ ଅନୁବାଦ କରନ୍ତୁ: "ନମସ୍କାର"',
                answer: 'hello',
                acceptableAnswers: ['hello', 'hi', 'hey'],
                explanation: '"नमस्ते" / "ନମସ୍କାର" = Hello / Hi in English',
              },
              {
                type: 'fillblank',
                prompt: 'Good _____, how are you?',
                promptHi: 'रिक्त स्थान भरें: Good _____, how are you?',
                promptOd: 'ଖାଲି ସ୍ଥାନ ପୂରଣ କରନ୍ତୁ: Good _____, how are you?',
                answer: 'morning',
                options: ['morning', 'night', 'food', 'water'],
                explanation: '"Good morning" is a common greeting used before noon.',
              },
              {
                type: 'listening',
                prompt: 'Listen and type what you hear',
                promptHi: 'सुनें और जो सुनें वह लिखें',
                promptOd: 'ଶୁଣନ୍ତୁ ଏବଂ ଯାହା ଶୁଣିଲେ ତାହା ଲେଖନ୍ତୁ',
                text: 'Hello, how are you?',
                answer: 'hello how are you',
              },
              {
                type: 'speaking',
                prompt: 'Say this sentence:',
                text: 'Hello, good morning!',
                promptHi: 'यह वाक्य बोलें:',
                promptOd: 'ଏହି ବାକ୍ୟ କୁହନ୍ତୁ:',
              },
            ],
          },
          {
            id: 'l1_1_2',
            title: 'Please & Thank You',
            titleHi: 'कृपया और धन्यवाद',
            titleOd: 'ଦୟାକରି ଓ ଧନ୍ୟବାଦ',
            type: 'vocabulary',
            xpReward: 10,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What does "Thank you" mean?',
                promptHi: '"Thank you" का क्या मतलब है?',
                promptOd: '"Thank you" ର ଅର୍ଥ କ\'ଣ?',
                options: ['कृपया / ଦୟାକରି', 'धन्यवाद / ଧନ୍ୟବାଦ', 'माफ करें / କ୍ଷମା କରନ୍ତୁ', 'नमस्ते / ନମସ୍କାର'],
                correct: 1,
              },
              {
                type: 'translation',
                prompt: 'Translate: "कृपया" / "ଦୟାକରି"',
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
                prompt: 'Which word means "Sorry"?',
                promptHi: '"Sorry" का कौन सा मतलब है?',
                options: ['Thank you', 'Please', 'Sorry', 'Hello'],
                correct: 2,
                explanation: '"Sorry" means "माफ करें" (Hindi) / "କ୍ଷମା କରନ୍ତୁ" (Odia)',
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
                promptHi: '"please" और "thank you" का उपयोग करके एक वाक्य लिखें',
                promptOd: '"please" ଏବଂ "thank you" ବ୍ୟବହାର କରି ଗୋଟିଏ ବାକ୍ୟ ଲେଖନ୍ତୁ',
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
        titleHi: 'गिनती',
        titleOd: 'ସଂଖ୍ୟା',
        icon: '🔢',
        lessons: [
          {
            id: 'l1_2_1',
            title: 'Numbers 1-10',
            titleHi: 'गिनती 1-10',
            titleOd: 'ସଂଖ୍ୟା ୧-୧୦',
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
                promptHi: '3 का अंग्रेजी शब्द कौन सा है?',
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
            titleHi: 'गिनती 11-20',
            titleOd: 'ସଂଖ୍ୟା ୧୧-୨୦',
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
                prompt: 'Write "बीस" / "କୋଡ଼ିଏ" in English',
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
        titleHi: 'रंग और आकार',
        titleOd: 'ରଙ୍ଗ ଓ ଆକୃତି',
        icon: '🎨',
        lessons: [
          {
            id: 'l1_3_1',
            title: 'Basic Colors',
            titleHi: 'बुनियादी रंग',
            titleOd: 'ମୌଳିକ ରଙ୍ଗ',
            type: 'vocabulary',
            xpReward: 10,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What color is the sky?',
                promptHi: 'आसमान किस रंग का है?',
                promptOd: 'ଆକାଶ କେଉଁ ରଙ୍ଗର?',
                options: ['Red / लाल', 'Blue / नीला', 'Green / हरा', 'Yellow / पीला'],
                correct: 1,
              },
              {
                type: 'mcq',
                prompt: 'Which color means "हरा" / "ସବୁଜ"?',
                options: ['Red', 'Blue', 'Green', 'White'],
                correct: 2,
              },
              {
                type: 'translation',
                prompt: 'Translate: "लाल" / "ଲାଲ"',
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
    titleHi: 'प्राथमिक',
    titleOd: 'ପ୍ରାଥମିକ',
    description: 'Build simple sentences and conversations',
    descHi: 'सरल वाक्य और बातचीत बनाना सीखें',
    descOd: 'ସରଳ ବାକ୍ୟ ଏବଂ କଥୋପକଥନ ତିଆରି କରନ୍ତୁ',
    color: '#1cb0f6',
    icon: '📘',
    units: [
      {
        id: 'u2_1',
        title: 'About Me',
        titleHi: 'मेरे बारे में',
        titleOd: 'ମୋ ବିଷୟରେ',
        icon: '🧑',
        lessons: [
          {
            id: 'l2_1_1',
            title: 'My Name Is...',
            titleHi: 'मेरा नाम है...',
            titleOd: 'ମୋ ନାମ ହେଉଛି...',
            type: 'sentences',
            xpReward: 15,
            exercises: [
              {
                type: 'mcq',
                prompt: 'How do you introduce yourself?',
                promptHi: 'आप अपना परिचय कैसे देते हैं?',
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
                prompt: 'Translate: "मेरा नाम राहुल है" / "ମୋ ନାମ ରାହୁଲ"',
                answer: 'my name is rahul',
                acceptableAnswers: ['my name is rahul', 'i am rahul'],
              },
              {
                type: 'writing',
                prompt: 'Write a sentence introducing yourself',
                promptHi: 'अपना परिचय देते हुए एक वाक्य लिखें',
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
            titleHi: 'मैं कहाँ रहता हूँ',
            titleOd: 'ମୁଁ କେଉଁଠି ରହେ',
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
                prompt: 'Translate: "मैं भारत में रहता हूँ"',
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
        titleHi: 'दैनिक गतिविधियाँ',
        titleOd: 'ଦୈନନ୍ଦିନ କାର୍ଯ୍ୟ',
        icon: '☀️',
        lessons: [
          {
            id: 'l2_2_1',
            title: 'My Daily Routine',
            titleHi: 'मेरी दिनचर्या',
            titleOd: 'ମୋ ଦୈନିକ ଚର୍ଚ୍ଚା',
            type: 'sentences',
            xpReward: 15,
            exercises: [
              {
                type: 'mcq',
                prompt: 'What do you do in the morning?',
                promptHi: 'सुबह आप क्या करते हैं?',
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
                prompt: 'Translate: "मैं स्कूल जाता हूँ"',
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
    titleHi: 'मध्यवर्ती',
    titleOd: 'ମଧ୍ୟବର୍ତ୍ତୀ',
    description: 'Learn grammar and complex sentences',
    descHi: 'व्याकरण और जटिल वाक्य सीखें',
    descOd: 'ବ୍ୟାକରଣ ଏବଂ ଜଟିଳ ବାକ୍ୟ ଶିଖନ୍ତୁ',
    color: '#ce82ff',
    icon: '📗',
    units: [
      {
        id: 'u3_1',
        title: 'Present Tense',
        titleHi: 'वर्तमान काल',
        titleOd: 'ବର୍ତ୍ତମାନ କାଳ',
        icon: '⏰',
        lessons: [
          {
            id: 'l3_1_1',
            title: 'I am / You are / He is',
            titleHi: 'मैं हूँ / तुम हो / वह है',
            titleOd: 'ମୁଁ ଅଛି / ତୁମେ ଅଛ / ସେ ଅଛି',
            type: 'grammar',
            xpReward: 20,
            exercises: [
              {
                type: 'mcq',
                prompt: 'Which is correct?',
                options: ['I am a student', 'I is a student', 'I are a student', 'I be a student'],
                correct: 0,
                explanation: 'We use "am" with "I". I am = मैं हूँ / ମୁଁ ଅଛି',
                explanationHi: '"I" के साथ "am" का उपयोग करते हैं।',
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
        titleHi: 'सामान्य क्रियाएँ',
        titleOd: 'ସାଧାରଣ କ୍ରିୟା',
        icon: '🏃',
        lessons: [
          {
            id: 'l3_2_1',
            title: 'Eat, Drink, Sleep',
            titleHi: 'खाओ, पीओ, सोओ',
            titleOd: 'ଖାଅ, ପିଅ, ଶୋଅ',
            type: 'vocabulary',
            xpReward: 15,
            exercises: [
              {
                type: 'mcq',
                prompt: '"खाना / ଖାଇବା" in English is:',
                options: ['Eat', 'Drink', 'Sleep', 'Walk'],
                correct: 0,
              },
              {
                type: 'translation',
                prompt: 'Translate: "मैं पानी पीता हूँ"',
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
    titleHi: 'उच्च मध्यवर्ती',
    titleOd: 'ଉଚ୍ଚ ମଧ୍ୟବର୍ତ୍ତୀ',
    description: 'Master complex grammar and expressions',
    descHi: 'जटिल व्याकरण और अभिव्यक्तियाँ सीखें',
    descOd: 'ଜଟିଳ ବ୍ୟାକରଣ ଏବଂ ଅଭିବ୍ୟକ୍ତି ଶିଖନ୍ତୁ',
    color: '#ff9600',
    icon: '📙',
    units: [
      {
        id: 'u4_1',
        title: 'Past Tense',
        titleHi: 'भूतकाल',
        titleOd: 'ଅତୀତ କାଳ',
        icon: '⏪',
        lessons: [
          {
            id: 'l4_1_1',
            title: 'Was / Were',
            titleHi: 'था / थे',
            titleOd: 'ଥିଲା / ଥିଲେ',
            type: 'grammar',
            xpReward: 20,
            exercises: [
              {
                type: 'mcq',
                prompt: 'Which is correct?',
                options: ['I were happy', 'I was happy', 'I been happy', 'I is happy'],
                correct: 1,
                explanation: '"Was" is the past tense of "am". I was = मैं था / ମୁଁ ଥିଲି',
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
    titleHi: 'उन्नत',
    titleOd: 'ଉନ୍ନତ',
    description: 'Fluent conversations and advanced grammar',
    descHi: 'धाराप्रवाह बातचीत और उन्नत व्याकरण',
    descOd: 'ସରଳ କଥୋପକଥନ ଏବଂ ଉନ୍ନତ ବ୍ୟାକରଣ',
    color: '#ff4b4b',
    icon: '🎓',
    units: [
      {
        id: 'u5_1',
        title: 'Formal English',
        titleHi: 'औपचारिक अंग्रेजी',
        titleOd: 'ଆନୁଷ୍ଠାନିକ ଇଂରାଜୀ',
        icon: '🎩',
        lessons: [
          {
            id: 'l5_1_1',
            title: 'Polite Requests',
            titleHi: 'विनम्र अनुरोध',
            titleOd: 'ବିନମ୍ର ଅନୁରୋଧ',
            type: 'sentences',
            xpReward: 25,
            exercises: [
              {
                type: 'mcq',
                prompt: 'Which is the most polite way to ask?',
                options: ['Give me water', 'I want water', 'Could you please give me some water?', 'Water now'],
                correct: 2,
                explanation: '"Could you please..." is a very polite way to request something.',
                explanationHi: '"Could you please..." बहुत विनम्र तरीका है कुछ माँगने का।',
              },
              {
                type: 'fillblank',
                prompt: '_____ you please help me?',
                answer: 'could',
                options: ['could', 'want', 'give', 'must'],
              },
              {
                type: 'translation',
                prompt: 'Translate politely: "कृपया मेरी मदद करें"',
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
