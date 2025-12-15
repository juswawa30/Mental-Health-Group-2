function isUrgent(text) {
  return /(suicide|kill myself|end my life|self[- ]?harm|want to die|can't go on)/i.test(text);
}

const RESPONSES = {
  greeting: [
    "Hello. How are you feeling today?",
    "Hi. What would you like to talk about?",
    "Hello. I’m glad you reached out."
  ],
  neutral: [
    "Thank you for sharing that with me.",
    "I’m listening. Please tell me more.",
    "That sounds important. Would you like to continue?",
    "I understand. What’s been on your mind lately?"
  ],
  followup: [
    "Can you tell me a bit more about that?",
    "How long have you been feeling this way?",
    "What do you think might help right now?"
  ],
  stress: [
    "It sounds like you're dealing with a lot of pressure.",
    "Stress can be overwhelming. You're not alone."
  ],
  sad: [
    "I'm sorry you're feeling this way.",
    "That sounds really heavy. I’m here with you."
  ],
  anxiety: [
    "Anxiety can make things feel intense.",
    "That feeling can be difficult to manage."
  ],
  encourage: [
    "Speaking with a counselor may help provide guidance.",
    "You may consider booking a counseling session for additional support."
  ]
};

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

let greeted = false; // 👈 IMPORTANT

async function askAI(message) {
  const text = message.toLowerCase().trim();

  if (isUrgent(text)) {
    return {
      reply:
        "I'm really glad you told me how you're feeling. You deserve care and support. Please consider reaching out to a trusted person or professional immediately.",
      urgent: true
    };
  }

  // Greeting ONLY ONCE
  if (!greeted && (text === 'hello' || text === 'hi' || text.length < 5)) {
    greeted = true;
    return { reply: pick(RESPONSES.greeting), urgent: false };
  }

  if (text.includes('stress') || text.includes('pressure')) {
    return { reply: pick(RESPONSES.stress) + " " + pick(RESPONSES.followup), urgent: false };
  }

  if (text.includes('sad') || text.includes('down') || text.includes('depress')) {
    return { reply: pick(RESPONSES.sad) + " " + pick(RESPONSES.followup), urgent: false };
  }

  if (text.includes('anxiety') || text.includes('anxious') || text.includes('panic')) {
    return { reply: pick(RESPONSES.anxiety) + " " + pick(RESPONSES.followup), urgent: false };
  }

  if (text.includes('help') || text.includes('support')) {
    return { reply: pick(RESPONSES.encourage), urgent: false };
  }

  // DEFAULT = ALWAYS VARIED
  return {
    reply: pick(RESPONSES.neutral) + " " + pick(RESPONSES.followup),
    urgent: false
  };
}

module.exports = { askAI };
