# 🌟 Mood Tracker

A modern, responsive Mood Tracker web application built with React, Tailwind CSS, and Recharts. Track your daily emotions, view your mood history, and analyze your emotional patterns over time.

![Mood Tracker](https://img.shields.io/badge/React-19-blue?logo=react) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss) ![Recharts](https://img.shields.io/badge/Recharts-3-green) ![Vite](https://img.shields.io/badge/Vite-7-purple?logo=vite)

---

## ✨ Features

### 🎭 Core Mood Tracking
- Select from 6 moods: **Happy 😊, Excited 😄, Calm 😌, Neutral 😐, Sad 😔, Angry 😡**
- Dynamic background gradient changes based on selected mood
- Mood saved to **LocalStorage** with timestamp

### 📝 Notes Feature
- Write a short note explaining your mood
- Notes saved alongside mood entries
- Character counter (280 max)
- Save with `Ctrl+Enter` shortcut

### 📅 Mood History
- View all past mood entries with timestamps
- **Filter by date** to view specific days
- **Delete individual entries** with confirmation
- **Clear all history** with confirmation dialog

### 📊 Mood Analytics
- **Pie chart** showing mood distribution
- **Bar chart** showing weekly mood trends
- Most frequent mood display
- Total entries count

### 🌅 Daily Reminder
- Shows today's logged mood status
- Reminder message if no mood logged today
- Motivational messages for each mood

### 🌙 Dark / Light Mode
- Toggle between dark and light themes
- Theme preference saved to LocalStorage

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework with hooks |
| Tailwind CSS | v4 | Utility-first styling |
| Recharts | 3 | Mood analytics charts |
| date-fns | 4 | Date formatting |
| Vite | 7 | Build tool |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx      # Today's mood status & daily reminder
│   ├── MoodCard.jsx       # Individual mood option card
│   ├── MoodSelector.jsx   # Grid of mood cards
│   ├── MoodNotes.jsx      # Note input & save button
│   ├── MoodHistory.jsx    # Past entries list with filter
│   └── MoodChart.jsx      # Pie & bar chart analytics
├── pages/
│   └── Home.jsx           # Main page assembling all components
├── hooks/
│   ├── useMoodTracker.js  # Mood state management hook
│   └── useTheme.js        # Dark/light mode hook
├── utils/
│   ├── moodData.js        # Mood constants & helpers
│   └── localStorage.js    # LocalStorage read/write utilities
├── styles/
│   └── index.css          # Custom CSS (glassmorphism, animations)
├── index.css              # Tailwind CSS entry + global resets
├── App.jsx                # Root component
└── main.jsx               # Entry point
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone or navigate to the project
cd "Mood Tracker"

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎨 UI Design

- **Glassmorphism** style with frosted glass panels
- **Dynamic gradients** that change with mood selection
- **Smooth animations**: fade-in, slide-in, pulse effects
- **Fully responsive**: mobile, tablet, and desktop layouts
- **Accessible**: ARIA labels, keyboard navigation support

---

## 💾 Data Storage

All mood data is stored in the browser's **LocalStorage**:
- `moodTracker_entries` — Array of mood entry objects
- `moodTracker_theme` — User's theme preference

Each entry contains:
```json
{
  "id": "1234567890",
  "mood": "happy",
  "note": "Had a great day!",
  "timestamp": "2026-03-11T07:00:00.000Z",
  "date": "2026-03-11"
}
```

---

## 📱 Responsive Design

| Breakpoint | Layout |
|---|---|
| Mobile (< 640px) | Single column, 3-column mood grid |
| Tablet (640px+) | Single column, 6-column mood grid |
| Desktop (768px+) | Centered max-width container |

---

## 🧩 Component Architecture

```
App
└── Home (page)
    ├── useTheme (hook)
    ├── useMoodTracker (hook)
    ├── Dashboard
    ├── NavTabs
    └── Tab Content
        ├── Track Tab
        │   ├── MoodSelector
        │   │   └── MoodCard (×6)
        │   └── MoodNotes
        ├── History Tab
        │   └── MoodHistory
        │       └── HistoryEntry (×n)
        └── Analytics Tab
            └── MoodChart
```

---

## 📄 License

MIT License — feel free to use and modify for your projects.
