/**
 * MoodSelector.jsx — Luxury mood grid
 */
import React from 'react';
import MoodCard from './MoodCard';
import { MOODS } from '../utils/moodData';

const MoodSelector = ({ selectedMood, onMoodSelect }) => (
  <div>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
      <div>
        <p className="section-label" style={{ marginBottom: '3px' }}>Select Mood</p>
        <p className="section-title">How are you feeling?</p>
      </div>
      {selectedMood && (
        <span className="badge-accent">Selected ✓</span>
      )}
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
      {MOODS.map((mood, i) => (
        <div key={mood.id} className={`fade-up delay-${Math.min(i + 1, 4)}`}>
          <MoodCard mood={mood} isSelected={selectedMood === mood.id} onClick={onMoodSelect} />
        </div>
      ))}
    </div>
    {!selectedMood && (
      <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '12px' }}>
        Tap a mood card to begin
      </p>
    )}
  </div>
);

export default MoodSelector;
