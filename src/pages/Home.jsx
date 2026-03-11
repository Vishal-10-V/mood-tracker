/**
 * Home.jsx — Full-screen luxury two-column layout
 * Left: Status + Mood Selector + Notes
 * Right: Tabs → History / Analytics
 */

import React, { useState } from 'react';
import Dashboard from '../components/Dashboard';
import MoodSelector from '../components/MoodSelector';
import MoodNotes from '../components/MoodNotes';
import MoodHistory from '../components/MoodHistory';
import MoodChart from '../components/MoodChart';
import useMoodTracker from '../hooks/useMoodTracker';
import useTheme from '../hooks/useTheme';

const TABS = [
  { id: 'history',   label: 'History',   icon: '◷' },
  { id: 'analytics', label: 'Analytics', icon: '◈' },
];

export default function Home() {
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('history');

  const {
    entries, selectedMood, note, todaysMood,
    moodMessage, filterDate, saveMessage,
    filteredEntries, mostFrequentMood, weeklyData,
    totalEntries, pieChartData,
    handleMoodSelect, handleSaveMood, handleDeleteEntry,
    handleClearAll, setNote, setFilterDate,
  } = useMoodTracker();

  return (
    <div className="app-shell">

      {/* ══════════════════════════════════════
          HEADER
      ══════════════════════════════════════ */}
      <header className="app-header">
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Mood face logo mark */}
          <div className="logo-mark" style={{ padding: 0, overflow: 'hidden' }}>
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" width="34" height="34">
              <defs>
                <linearGradient id="lgbg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#6366f1"/>
                  <stop offset="55%" stopColor="#8b5cf6"/>
                  <stop offset="100%" stopColor="#d4a843"/>
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="16" fill="url(#lgbg)"/>
              {/* Face */}
              <circle cx="32" cy="31" r="17" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
              {/* Eyes */}
              <circle cx="25.5" cy="27" r="2.5" fill="white"/>
              <circle cx="38.5" cy="27" r="2.5" fill="white"/>
              {/* Smile */}
              <path d="M23 34 Q32 42 41 34" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              {/* Heart */}
              <path d="M47 11 C47 9.3 44.8 8 43.5 9.5 C42.2 8 40 9.3 40 11 C40 13.2 43.5 16 43.5 16 C43.5 16 47 13.2 47 11Z" fill="#f87171"/>
            </svg>
          </div>
          <div>
            <span className="logo-text">MoodTracker</span>
            <span
              className="badge-gold"
              style={{ marginLeft: '10px', verticalAlign: 'middle' }}
            >
              Premium
            </span>
          </div>
        </div>

        {/* Right side: date + theme toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span
            className="hide-mobile"
            style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}
          >
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
          <button
            onClick={toggleTheme}
            className="btn-ghost"
            style={{ padding: '7px 14px', fontSize: '0.8rem' }}
          >
            <span>{isDark ? '☀' : '☾'}</span>
            <span className="hide-mobile">{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </header>

      {/* ══════════════════════════════════════
          MAIN GRID
      ══════════════════════════════════════ */}
      <main className="main-grid">

        {/* ── LEFT COLUMN ── */}
        <div className="left-col">

          {/* Today's Status */}
          <div className="fade-up">
            <Dashboard
              todaysMood={todaysMood}
              selectedMood={selectedMood}
              moodMessage={moodMessage}
              isDark={isDark}
            />
          </div>

          {/* Mood Selector */}
          <div className="panel panel-accent fade-up delay-1">
            <MoodSelector
              selectedMood={selectedMood}
              onMoodSelect={handleMoodSelect}
            />
          </div>

          {/* Notes + Save */}
          <div className="panel fade-up delay-2">
            <MoodNotes
              note={note}
              onNoteChange={setNote}
              selectedMood={selectedMood}
              onSave={handleSaveMood}
              saveMessage={saveMessage}
            />
          </div>

          {/* Quick stats strip — mobile only */}
          <div
            className="hide-desktop fade-up delay-3"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
            }}
          >
            <div className="stat-card">
              <p className="section-label" style={{ marginBottom: '8px' }}>Total</p>
              <p className="stat-number">{totalEntries}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>entries</p>
            </div>
            <div className="stat-card">
              <p className="section-label" style={{ marginBottom: '8px' }}>Streak</p>
              <p className="stat-number">{todaysMood ? '🔥' : '—'}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                {todaysMood ? 'logged today' : 'not yet'}
              </p>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="right-col">

          {/* Tab bar */}
          <div className="tab-bar fade-up">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
              >
                <span style={{ fontSize: '1rem', lineHeight: 1 }}>{t.icon}</span>
                <span>{t.label}</span>
                {t.id === 'history' && entries.length > 0 && (
                  <span
                    style={{
                      background: 'var(--accent-glow)',
                      color: 'var(--text-accent)',
                      border: '1px solid var(--accent-border)',
                      borderRadius: '100px',
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      padding: '1px 7px',
                    }}
                  >
                    {entries.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="panel panel-gold fade-up delay-1" style={{ minHeight: '500px' }}>
            {activeTab === 'history' && (
              <MoodHistory
                entries={entries}
                filteredEntries={filteredEntries}
                filterDate={filterDate}
                onFilterChange={setFilterDate}
                onDelete={handleDeleteEntry}
                onClearAll={handleClearAll}
              />
            )}
            {activeTab === 'analytics' && (
              <MoodChart
                pieChartData={pieChartData}
                weeklyData={weeklyData}
                mostFrequentMood={mostFrequentMood}
                totalEntries={totalEntries}
              />
            )}
          </div>

          {/* Desktop quick stats */}
          <div
            className="hide-mobile fade-up delay-2"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}
          >
            <div className="stat-card">
              <p className="section-label" style={{ marginBottom: '10px' }}>Total Entries</p>
              <p className="stat-number">{totalEntries}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>mood logs</p>
            </div>
            <div className="stat-card">
              <p className="section-label" style={{ marginBottom: '10px' }}>Today</p>
              <p className="stat-number" style={{ fontSize: '2rem' }}>
                {todaysMood ? '✓' : '—'}
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                {todaysMood ? 'mood logged' : 'not logged yet'}
              </p>
            </div>
            <div className="stat-card">
              <p className="section-label" style={{ marginBottom: '10px' }}>This Week</p>
              <p className="stat-number">
                {weeklyData.reduce((s, d) => s + d.count, 0)}
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>entries</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          textAlign: 'center',
          padding: '1.5rem',
          borderTop: '1px solid var(--border-faint)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          MoodTracker — Your emotions matter 💙 &nbsp;·&nbsp; Data stored locally in your browser
        </p>
      </footer>
    </div>
  );
}
