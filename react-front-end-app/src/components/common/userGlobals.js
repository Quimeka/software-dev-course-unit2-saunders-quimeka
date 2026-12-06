export const CREATE_USER_FIELDS = [
  { label: "First name:", name: "userFirst", type: "text" },
  { label: "Last name:", name: "userLast", type: "text" },
  { label: "Email:", name: "userEmail", type: "email" },
  { label: "Password:", name: "userPassword", type: "password" },
];

export const MOOD_OPTIONS = [
  { value: "1", moodLabel: "Severely Distressed", description: "I feel completely overwhelmed, exhausted, or stuck." },
  { value: "2", moodLabel: "Mildly Distressed", description: "I feel anxious, stressed, or emotionally heavy." },
  { value: "3", moodLabel: "Neutral / Grounded", description: "I feel steady, indifferent, or flat." },
  { value: "4", moodLabel: "Mildly Pleasant", description: "I feel safe, comfortable, or relatively light." },
  { value: "5", moodLabel: "Very Flourishing", description: "I feel vibrant, motivated, or deeply joyful." }
];


export const DEPTH_OPTIONS = [
  { value: "1", choiceText: "Open-Ended Space", depthLabel: "I just want to write freely without any structure." },
  { value: "2", choiceText: "Structured Reflection", depthLabel: "I would prefer some specific questions to answer." },
  { value: "3", choiceText: "Not Interested", depthLabel: "I just want to track my mood for today." },
];


export const MOOD_PROMPTS = {
  "1": [
    "Where do you feel this heavy feeling in your body right now?",
    "What is one worry or task you can give yourself permission to drop today?",
    "What is something gentle you need to hear right now?",
    "What is one tiny thing you can control in this exact moment?"
  ],
  "2": [
    "What does this low energy want to say if it could speak?",
    "What is a small thing, place, or memory that makes you feel safe?",
    "Can you tell yourself that it is completely okay to not feel okay today?",
    "What is one small way you can be kind to yourself over the next hour?"
  ],
  "3": [
    "How does it feel to simply rest and exist right now without any pressure?",
    "Look around you. What are 3 ordinary things you can see right now?",
    "What is a simple task you did today, no matter how small it seems?",
    "What is one thing you want to choose to focus on for the rest of the day?"
  ],
  "4": [
    "What went well today that made you feel balanced or peaceful?",
    "Who is someone you are glad to have in your life right now?",
    "What helped you feel so steady and grounded today?",
    "How can you protect and maintain this good energy moving forward?"
  ],
  "5": [
    "What is bringing you so much joy, excitement, or bright energy right now?",
    "What is a fun idea or goal you feel inspired to jump into today?",
    "How can you use this bright energy to lift up your own day or someone else's?",
    "What is a small reminder you can write down to look back on when times get tough?"
  ]
};
