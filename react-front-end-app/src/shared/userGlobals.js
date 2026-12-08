export const CREATE_USER_FIELDS = [
  { label: "First name:", name: "userFirst", type: "text" },
  { label: "Last name:", name: "userLast", type: "text" },
  { label: "Email:", name: "userEmail", type: "email" },
  { label: "Password:", name: "userPassword", type: "password" },
];

export const MOOD_OPTIONS = [
  { value: "1", moodLabel: "Depleted & Overwhelmed", description: "My bandwidth is wiped out, heavy, or stuck right now." },
  { value: "2", moodLabel: "Low & Stretched Thin", description: "I feel tense, drained, or carrying a lot beneath the surface." },
  { value: "3", moodLabel: "Steady & Neutral", description: "I feel even, grounded, or just taking things as they come." },
  { value: "4", moodLabel: "Clear & Balanced", description: "I feel settled, focused, and at ease today." },
  { value: "5", moodLabel: "Energized & Strong", description: "I feel sharp, grateful, and in a really good headspace." }
];

export const DEPTH_OPTIONS = [
  { value: "1", choiceText: "Blank Canvas", depthLabel: "I want an open, unguided space to write freely at my own pace." },
  { value: "2", choiceText: "Gentle Prompts", depthLabel: "I’d like a few low-pressure questions to help guide my thoughts." },
  { value: "3", choiceText: "Mood Check-In Only", depthLabel: "I don’t have the bandwidth to write today—just log my check-in." },
];

export const MOOD_PROMPTS = {
  "1": [
    "Where are you noticing this heaviness or fatigue in your body right now?",
    "What is one expectation or task you can give yourself permission to drop today?",
    "If you didn't have to fix anything right now, what is the most helpful thing you could remind yourself?",
    "What is one small physical reset—like water, stepping outside, or resting your eyes—you can take right now?"
  ],
  "2": [
    "If this tension or stress didn't have to be solved right now, what would it say is draining you most?",
    "What is a familiar place, routine, or person that helps you feel steady right now?",
    "If a close friend were dealing with this exact same load today, what would you tell them?",
    "What is one practical way you can protect your energy over the next hour?"
  ],
  "3": [
    "What feels steady or unhurried in your life right now?",
    "Look around your space—what are three ordinary details you appreciate noticing today?",
    "What is one everyday thing you showed up for today, even if it felt routine?",
    "What is one straightforward priority you want to focus on for the rest of your day?"
  ],
  "4": [
    "What went well today that helped you feel clear and balanced?",
    "Who or what has been a solid source of support in your corner lately?",
    "What does feeling settled and at ease actually feel like in your body right now?",
    "What boundaries or habits helped protect your focus and peace today?"
  ],
  "5": [
    "What is giving you momentum, clarity, or strong energy right now?",
    "What part of your day felt most aligned with what matters to you?",
    "What choices or mindset helped create space for this good headspace today?",
    "What is an honest note you want to leave for yourself to read on a tougher, low-bandwidth day?"
  ]
};
