// ============================================
// LingoMitra — Real-Life Learning Modules
// ============================================

export const realLifeModules = [
  {
    id: 'rl_daily',
    title: 'Daily Conversations',
    titleHi: 'रोज़मर्रा की बातचीत',
    titleOd: 'ଦୈନନ୍ଦିନ କଥୋପକଥନ',
    icon: '💬',
    color: '#58cc02',
    description: 'Practice everyday English conversations',
    scenarios: [
      {
        id: 'rl_daily_1',
        title: 'At a Shop',
        titleHi: 'दुकान पर',
        titleOd: 'ଦୋକାନରେ',
        icon: '🛒',
        conversation: [
          { speaker: 'shopkeeper', text: 'Hello! How can I help you?', textHi: 'नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ?', textOd: 'ନମସ୍କାର! ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?' },
          { speaker: 'you', text: 'I want to buy some rice.', textHi: 'मुझे कुछ चावल खरीदना है।', textOd: 'ମୁଁ କିଛି ଚାଉଳ କିଣିବାକୁ ଚାହେଁ।' },
          { speaker: 'shopkeeper', text: 'How much do you need?', textHi: 'आपको कितना चाहिए?', textOd: 'ଆପଣଙ୍କୁ କେତେ ଦରକାର?' },
          { speaker: 'you', text: 'Two kilograms, please.', textHi: 'दो किलोग्राम, कृपया।', textOd: 'ଦୁଇ କିଲୋଗ୍ରାମ, ଦୟାକରି।' },
          { speaker: 'shopkeeper', text: 'That will be 80 rupees.', textHi: 'वह 80 रुपये होंगे।', textOd: 'ତାହା ୮୦ ଟଙ୍କା ହେବ।' },
          { speaker: 'you', text: 'Here you go. Thank you!', textHi: 'यह लीजिए। धन्यवाद!', textOd: 'ଏଇଯେ ନିଅନ୍ତୁ। ଧନ୍ୟବାଦ!' },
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
        titleHi: 'रास्ता पूछना',
        titleOd: 'ବାଟ ପଚାରିବା',
        icon: '🗺️',
        conversation: [
          { speaker: 'you', text: 'Excuse me, where is the bus stop?', textHi: 'माफ करें, बस स्टॉप कहाँ है?', textOd: 'କ୍ଷମା କରନ୍ତୁ, ବସ୍ ଷ୍ଟପ୍ କେଉଁଠି?' },
          { speaker: 'stranger', text: 'Go straight and turn left at the traffic light.', textHi: 'सीधे जाइये और ट्रैफिक लाइट पर बाएँ मुड़ जाइये।', textOd: 'ସିଧା ଯାଆନ୍ତୁ ଏବଂ ଟ୍ରାଫିକ ଲାଇଟରେ ବାମକୁ ମୋଡ଼ନ୍ତୁ।' },
          { speaker: 'you', text: 'How far is it from here?', textHi: 'यहाँ से कितनी दूर है?', textOd: 'ଏଠାରୁ କେତେ ଦୂର?' },
          { speaker: 'stranger', text: 'About 5 minutes walk.', textHi: 'लगभग 5 मिनट पैदल।', textOd: 'ପ୍ରାୟ ୫ ମିନିଟ ପାଦରେ।' },
          { speaker: 'you', text: 'Thank you very much!', textHi: 'बहुत बहुत धन्यवाद!', textOd: 'ବହୁତ ବହୁତ ଧନ୍ୟବାଦ!' },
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
    titleHi: 'नौकरी का इंटरव्यू',
    titleOd: 'ଚାକିରି ସାକ୍ଷାତକାର',
    icon: '💼',
    color: '#1cb0f6',
    description: 'Practice English for job interviews',
    scenarios: [
      {
        id: 'rl_job_1',
        title: 'Tell Me About Yourself',
        titleHi: 'अपने बारे में बताइए',
        titleOd: 'ନିଜ ବିଷୟରେ କୁହନ୍ତୁ',
        icon: '🎤',
        conversation: [
          { speaker: 'interviewer', text: 'Please tell me about yourself.', textHi: 'कृपया अपने बारे में बताइए।', textOd: 'ଦୟାକରି ନିଜ ବିଷୟରେ କୁହନ୍ତୁ।' },
          { speaker: 'you', text: 'My name is Rahul. I am from Bhubaneswar.', textHi: 'मेरा नाम राहुल है। मैं भुवनेश्वर से हूँ।', textOd: 'ମୋ ନାମ ରାହୁଲ। ମୁଁ ଭୁବନେଶ୍ୱରରୁ।' },
          { speaker: 'you', text: 'I completed my graduation last year.', textHi: 'मैंने पिछले साल अपना स्नातक पूरा किया।', textOd: 'ମୁଁ ଗତ ବର୍ଷ ମୋ ସ୍ନାତକ ଶେଷ କରିଛି।' },
          { speaker: 'interviewer', text: 'What are your strengths?', textHi: 'आपकी ताकत क्या हैं?', textOd: 'ଆପଣଙ୍କ ଶକ୍ତି କ\'ଣ?' },
          { speaker: 'you', text: 'I am hardworking and I learn things quickly.', textHi: 'मैं मेहनती हूँ और मैं चीजें जल्दी सीखता हूँ।', textOd: 'ମୁଁ ପରିଶ୍ରମୀ ଏବଂ ମୁଁ ଜିନିଷ ଶୀଘ୍ର ଶିଖେ।' },
        ],
        exercises: [
          {
            type: 'mcq',
            prompt: 'What does "strengths" mean?',
            promptHi: '"strengths" का क्या मतलब है?',
            options: ['कमजोरी / ଦୁର୍ବଳତା', 'ताकत / ଶକ୍ତି', 'खाना / ଖାଦ୍ୟ', 'पानी / ପାଣି'],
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
    titleHi: 'यात्रा अंग्रेजी',
    titleOd: 'ଭ୍ରମଣ ଇଂରାଜୀ',
    icon: '✈️',
    color: '#ce82ff',
    description: 'English for traveling and tourism',
    scenarios: [
      {
        id: 'rl_travel_1',
        title: 'At the Train Station',
        titleHi: 'रेलवे स्टेशन पर',
        titleOd: 'ରେଳ ଷ୍ଟେସନରେ',
        icon: '🚂',
        conversation: [
          { speaker: 'you', text: 'One ticket to Delhi, please.', textHi: 'दिल्ली का एक टिकट दीजिए।', textOd: 'ଦିଲ୍ଲୀ ପାଇଁ ଗୋଟିଏ ଟିକଟ ଦିଅନ୍ତୁ।' },
          { speaker: 'clerk', text: 'Which class do you want?', textHi: 'आप कौन सी क्लास चाहते हैं?', textOd: 'ଆପଣ କେଉଁ ଶ୍ରେଣୀ ଚାହାନ୍ତି?' },
          { speaker: 'you', text: 'Second class, please. What time does the train leave?', textHi: 'दूसरी क्लास। ट्रेन कितने बजे जाती है?', textOd: 'ଦ୍ୱିତୀୟ ଶ୍ରେଣୀ। ଟ୍ରେନ୍ କେତେ ବେଳେ ଛାଡ଼େ?' },
          { speaker: 'clerk', text: 'The train leaves at 3 PM from platform 2.', textHi: 'ट्रेन दोपहर 3 बजे प्लेटफॉर्म 2 से जाती है।', textOd: 'ଟ୍ରେନ୍ ଅପରାହ୍ଣ ୩ଟାରେ ପ୍ଲାଟଫର୍ମ ୨ ରୁ ଛାଡ଼େ।' },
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
    titleHi: 'फोन पर बातचीत',
    titleOd: 'ଫୋନ୍ କଥୋପକଥନ',
    icon: '📱',
    color: '#ff9600',
    description: 'Practice speaking on the phone in English',
    scenarios: [
      {
        id: 'rl_phone_1',
        title: 'Making a Phone Call',
        titleHi: 'फोन कॉल करना',
        titleOd: 'ଫୋନ୍ କଲ୍ କରିବା',
        icon: '📞',
        conversation: [
          { speaker: 'you', text: 'Hello, may I speak to Mr. Sharma?', textHi: 'हैलो, क्या मैं श्री शर्मा से बात कर सकता हूँ?', textOd: 'ହେଲୋ, ମୁଁ ଶ୍ରୀ ଶର୍ମାଙ୍କ ସହ କଥା ହୋଇପାରିବି କି?' },
          { speaker: 'receptionist', text: 'May I know who is calling?', textHi: 'क्या मैं जान सकता हूँ कौन बोल रहा है?', textOd: 'ମୁଁ ଜାଣିପାରିବି କିଏ କଥା କହୁଛନ୍ତି?' },
          { speaker: 'you', text: 'This is Ravi from XYZ company.', textHi: 'यह XYZ कंपनी से रवि बोल रहा है।', textOd: 'ଏହା XYZ କମ୍ପାନୀରୁ ରବି କହୁଛି।' },
          { speaker: 'receptionist', text: 'Please hold for a moment.', textHi: 'कृपया एक पल रुकें।', textOd: 'ଦୟାକରି ଏକ ମୁହୂର୍ତ୍ତ ଅପେକ୍ଷା କରନ୍ତୁ।' },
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
