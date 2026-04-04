// ============================================
// LingoMitra — Real-Life Learning Modules
// ============================================

export const realLifeModules = [
  {
    id: 'rl_daily',
    title: 'Daily Conversations',
    icon: '💬',
    color: '#58cc02',
    description: 'Practice everyday English conversations',
    scenarios: [
      {
        id: 'rl_daily_1',
        title: 'At a Shop',
        icon: '🛒',
        conversation: [
          { speaker: 'shopkeeper', text: 'Hello! How can I help you?' },
          { speaker: 'you', text: 'I want to buy some rice.' },
          { speaker: 'shopkeeper', text: 'How much do you need?' },
          { speaker: 'you', text: 'Two kilograms, please.' },
          { speaker: 'shopkeeper', text: 'That will be 80 rupees.' },
          { speaker: 'you', text: 'Here you go. Thank you!' },
        ],
        exercises: [
          {
            type: 'mcq',
            prompt: 'How do you ask the price of something?',
            options: ['How much does it cost?', 'Where is it?', 'What is your name?', 'How are you?'],
            correct: 0,
          },
          {
            type: 'fillblank',
            prompt: 'I want to _____ some vegetables.',
            answer: 'buy',
            options: ['buy', 'fly', 'cry', 'try'],
          },
          {
            type: 'speaking',
            prompt: 'Practice saying:',
            text: 'How much does this cost?',
          },
        ],
      },
      {
        id: 'rl_daily_2',
        title: 'Asking for Directions',
        icon: '🗺️',
        conversation: [
          { speaker: 'you', text: 'Excuse me, where is the bus stop?' },
          { speaker: 'stranger', text: 'Go straight and turn left at the traffic light.' },
          { speaker: 'you', text: 'How far is it from here?' },
          { speaker: 'stranger', text: 'About 5 minutes walk.' },
          { speaker: 'you', text: 'Thank you very much!' },
        ],
        exercises: [
          {
            type: 'mcq',
            prompt: 'How do you politely stop someone to ask directions?',
            options: ['Hey you!', 'Excuse me', 'Come here', 'Listen'],
            correct: 1,
          },
          {
            type: 'fillblank',
            prompt: 'Go _____ and turn right.',
            answer: 'straight',
            options: ['straight', 'back', 'up', 'down'],
          },
        ],
      },
    ],
  },
  {
    id: 'rl_job',
    title: 'Job Interview',
    icon: '💼',
    color: '#1cb0f6',
    description: 'Practice English for job interviews',
    scenarios: [
      {
        id: 'rl_job_1',
        title: 'Tell Me About Yourself',
        icon: '🎤',
        conversation: [
          { speaker: 'interviewer', text: 'Please tell me about yourself.' },
          { speaker: 'you', text: 'My name is Rahul. I am from Bhubaneswar.' },
          { speaker: 'you', text: 'I completed my graduation last year.' },
          { speaker: 'interviewer', text: 'What are your strengths?' },
          { speaker: 'you', text: 'I am hardworking and I learn things quickly.' },
        ],
        exercises: [
          {
            type: 'mcq',
            prompt: 'What does "strengths" mean?',
            options: ['Weakness', 'Strong qualities', 'Food', 'Water'],
            correct: 1,
          },
          {
            type: 'speaking',
            prompt: 'Practice saying:',
            text: 'I am hardworking and I learn quickly.',
          },
          {
            type: 'writing',
            prompt: 'Write about yourself for a job interview',
            keywords: ['my', 'name', 'from', 'hardworking'],
            sampleAnswer: 'My name is Priya. I am from Cuttack. I am hardworking and honest.',
          },
        ],
      },
    ],
  },
  {
    id: 'rl_travel',
    title: 'Travel English',
    icon: '✈️',
    color: '#ce82ff',
    description: 'English for traveling and tourism',
    scenarios: [
      {
        id: 'rl_travel_1',
        title: 'At the Train Station',
        icon: '🚂',
        conversation: [
          { speaker: 'you', text: 'One ticket to Delhi, please.' },
          { speaker: 'clerk', text: 'Which class do you want?' },
          { speaker: 'you', text: 'Second class, please. What time does the train leave?' },
          { speaker: 'clerk', text: 'The train leaves at 3 PM from platform 2.' },
        ],
        exercises: [
          {
            type: 'fillblank',
            prompt: 'One _____ to Mumbai, please.',
            answer: 'ticket',
            options: ['ticket', 'table', 'chair', 'plate'],
          },
          {
            type: 'mcq',
            prompt: 'How do you ask about departure time?',
            options: ['What time does it leave?', 'Where is it?', 'How much?', 'What is it?'],
            correct: 0,
          },
        ],
      },
    ],
  },
  {
    id: 'rl_phone',
    title: 'Phone Conversations',
    icon: '📱',
    color: '#ff9600',
    description: 'Practice speaking on the phone in English',
    scenarios: [
      {
        id: 'rl_phone_1',
        title: 'Making a Phone Call',
        icon: '📞',
        conversation: [
          { speaker: 'you', text: 'Hello, may I speak to Mr. Sharma?' },
          { speaker: 'receptionist', text: 'May I know who is calling?' },
          { speaker: 'you', text: 'This is Ravi from XYZ company.' },
          { speaker: 'receptionist', text: 'Please hold for a moment.' },
        ],
        exercises: [
          {
            type: 'mcq',
            prompt: 'How do you politely ask to speak to someone on the phone?',
            options: ['Give me the phone!', 'May I speak to...?', 'Call him now', 'Where is he?'],
            correct: 1,
          },
          {
            type: 'speaking',
            prompt: 'Practice saying:',
            text: 'Hello, may I speak to the manager please?',
          },
        ],
      },
    ],
  },
];

export function getModuleById(moduleId) {
  return realLifeModules.find(m => m.id === moduleId);
}

export function getScenarioById(moduleId, scenarioId) {
  const mod = getModuleById(moduleId);
  return mod?.scenarios.find(s => s.id === scenarioId);
}
