/**
 * MoodNotes.jsx — Luxury note input + save
 */
import React from 'react';
import { getMoodById } from '../utils/moodData';

const MoodNotes = ({ note, onNoteChange, selectedMood, onSave, saveMessage }) => {
  const mood = getMoodById(selectedMood);
  const max = 280;
  const left = max - note.length;
  const handleKey = (e) => { if (e.ctrlKey && e.key === 'Enter') onSave(); };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
        <div>
          <p className="section-label" style={{ marginBottom: '3px' }}>Add a Note</p>
          <p className="section-title">What's on your mind?</p>
        </div>
        <span style={{ fontSize: '0.75rem', color: left < 50 ? '#f87171' : 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
          {left}
        </span>
      </div>

      <textarea
        value={note}
        onChange={(e) => onNoteChange(e.target.value)}
        onKeyDown={handleKey}
        placeholder={mood ? `Why are you feeling ${mood.label.toLowerCase()}? ${mood.emoji}` : 'Select a mood first…'}
        disabled={!selectedMood}
        maxLength={max}
        rows={4}
        className="input-field"
        style={{ opacity: !selectedMood ? 0.4 : 1, cursor: !selectedMood ? 'not-allowed' : 'text' }}
      />

      <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '6px', marginBottom: '16px' }}>
        Press <kbd style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: '4px', padding: '1px 5px', fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Ctrl</kbd>
        {' + '}
        <kbd style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: '4px', padding: '1px 5px', fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Enter</kbd>
        {' to save quickly'}
      </p>

      <button onClick={onSave} disabled={!selectedMood} className="btn-primary" style={{ width: '100%' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
          <polyline points="17 21 17 13 7 13 7 21"/>
          <polyline points="7 3 7 8 15 8"/>
        </svg>
        Save Mood Entry
      </button>

      {saveMessage && (
        <div className="slide-in" style={{
          marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px',
          padding: '10px 14px', borderRadius: '10px', fontSize: '0.875rem',
          background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', color: '#34d399',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          {saveMessage}
        </div>
      )}
    </div>
  );
};

export default MoodNotes;
