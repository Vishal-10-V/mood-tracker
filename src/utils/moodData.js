/**
 * moodData.js
 * Mood definitions with a refined, sophisticated color palette
 * Colors inspired by premium design systems (Linear, Vercel, Stripe)
 */

export const MOODS = [
  {
    id: 'happy',
    label: 'Happy',
    emoji: '😊',
    color: '#f59e0b',          // Amber — warm, not garish
    bgColor: 'rgba(245, 158, 11, 0.10)',
    borderColor: 'rgba(245, 158, 11, 0.25)',
    textColor: '#fbbf24',
    description: 'Joyful & content',
  },
  {
    id: 'excited',
    label: 'Excited',
    emoji: '😄',
    color: '#f97316',          // Orange — energetic
    bgColor: 'rgba(249, 115, 22, 0.10)',
    borderColor: 'rgba(249, 115, 22, 0.25)',
    textColor: '#fb923c',
    description: 'Full of energy',
  },
  {
    id: 'calm',
    label: 'Calm',
    emoji: '😌',
    color: '#10b981',          // Emerald — serene
    bgColor: 'rgba(16, 185, 129, 0.10)',
    borderColor: 'rgba(16, 185, 129, 0.25)',
    textColor: '#34d399',
    description: 'Peaceful & relaxed',
  },
  {
    id: 'neutral',
    label: 'Neutral',
    emoji: '😐',
    color: '#64748b',          // Slate — balanced
    bgColor: 'rgba(100, 116, 139, 0.10)',
    borderColor: 'rgba(100, 116, 139, 0.25)',
    textColor: '#94a3b8',
    description: 'Neither good nor bad',
  },
  {
    id: 'sad',
    label: 'Sad',
    emoji: '😔',
    color: '#6366f1',          // Indigo — melancholic
    bgColor: 'rgba(99, 102, 241, 0.10)',
    borderColor: 'rgba(99, 102, 241, 0.25)',
    textColor: '#818cf8',
    description: 'Feeling down',
  },
  {
    id: 'angry',
    label: 'Angry',
    emoji: '😡',
    color: '#ef4444',          // Red — intense
    bgColor: 'rgba(239, 68, 68, 0.10)',
    borderColor: 'rgba(239, 68, 68, 0.25)',
    textColor: '#f87171',
    description: 'Frustrated or upset',
  },
];

// Default — no mood selected
export const DEFAULT_BG = '#0a0e1a';

// Get mood by ID
export const getMoodById = (id) => MOODS.find((m) => m.id === id) || null;

// Get mood color
export const getMoodColor = (id) => getMoodById(id)?.color || '#64748b';

// Motivational messages per mood
export const MOOD_MESSAGES = {
  happy: [
    "You're radiating good energy today ✨",
    "Happiness looks great on you 🌟",
    "Keep that smile going all day 😊",
  ],
  excited: [
    "Channel that energy into something great ⚡",
    "Your enthusiasm is contagious 🚀",
    "Big things happen on days like this 🔥",
  ],
  calm: [
    "Stillness is a superpower 🌿",
    "Your peace is your strength today 🧘",
    "Serenity is rare — cherish it 🌊",
  ],
  neutral: [
    "A steady day is a productive day ⚖️",
    "Balance is underrated 🌤️",
    "Not every day needs to be extraordinary 😌",
  ],
  sad: [
    "It's okay to feel this way — be gentle with yourself 💙",
    "This feeling is temporary. You've got this 🤗",
    "Rainy days make the sunshine sweeter 🌦️",
  ],
  angry: [
    "Take a breath — you're stronger than this feeling 💪",
    "Your feelings are valid. Find a healthy outlet 🌬️",
    "This too shall pass. Stay grounded 🛡️",
  ],
};

export const getMoodMessage = (moodId) => {
  const msgs = MOOD_MESSAGES[moodId];
  if (!msgs) return "How are you feeling today? 🌟";
  return msgs[Math.floor(Math.random() * msgs.length)];
};

// Chart colors — consistent with mood colors
export const CHART_COLORS = {
  happy: '#f59e0b',
  excited: '#f97316',
  calm: '#10b981',
  neutral: '#64748b',
  sad: '#6366f1',
  angry: '#ef4444',
};
