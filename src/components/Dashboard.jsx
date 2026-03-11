/**
 * Dashboard.jsx — Luxury today's status card
 */
import React from 'react';
import { getMoodById } from '../utils/moodData';
import { format } from 'date-fns';

const Dashboard = ({ todaysMood, selectedMood, moodMessage }) => {
  const today = new Date();
  const currentMood = getMoodById(todaysMood?.mood || selectedMood);
  const isSaved = !!todaysMood;
  const isSelected = !!selectedMood && !isSaved;

  return (
    <div className="status-card">
      {/* Ambient glow from mood color */}
      {currentMood && (
        <div style={{
          position: 'absolute', top: '-40px', right: '-40px',
          width: '180px', height: '180px', borderRadius: '50%',
          background: `radial-gradient(circle, ${currentMood.bgColor} 0%, transparent 70%)`,
          pointerEvents: 'none', opacity: 0.9,
        }} />
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', position: 'relative' }}>
        <div>
          <p className="section-label" style={{ marginBottom: '4px' }}>Today's Mood</p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            {format(today, 'EEEE, MMM d')}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums' }}>
            {format(today, 'h:mm a')}
          </p>
          {isSaved && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '4px',
              fontSize: '0.7rem', fontWeight: 600, marginTop: '4px',
              padding: '2px 8px', borderRadius: '100px',
              background: 'rgba(16,185,129,0.1)', color: '#34d399',
              border: '1px solid rgba(16,185,129,0.2)',
            }}>
              ● Logged
            </span>
          )}
        </div>
      </div>

      {/* Mood display */}
      <div style={{ position: 'relative' }}>
        {isSaved || isSelected ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              className={isSelected ? '' : ''}
              style={{
                width: '64px', height: '64px', borderRadius: '18px', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2rem',
                background: currentMood?.bgColor,
                border: `1px solid ${isSaved ? currentMood?.borderColor : currentMood?.borderColor}`,
                borderStyle: isSelected ? 'dashed' : 'solid',
                boxShadow: isSaved ? `0 4px 20px ${currentMood?.bgColor}` : 'none',
              }}
            >
              {currentMood?.emoji}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{
                fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800,
                letterSpacing: '-0.02em', lineHeight: 1.1,
                color: currentMood?.textColor,
              }}>
                {currentMood?.label}
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                {currentMood?.description}
              </p>
              {isSelected && (
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Add a note below and save ↓
                </p>
              )}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '18px', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.5rem', background: 'var(--bg-elevated)',
              border: '1px dashed var(--border-strong)',
            }}>
              ✦
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                How are you feeling?
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                You haven't logged your mood today yet.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gold)', display: 'inline-block', animation: 'pulseGold 2s infinite' }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--gold-light)', fontWeight: 500 }}>Daily reminder</span>
              </div>
            </div>
          </div>
        )}

        {/* Note preview */}
        {isSaved && todaysMood?.note && (
          <div style={{
            marginTop: '16px', padding: '12px 14px', borderRadius: '10px',
            background: 'var(--bg-elevated)', border: '1px solid var(--border-faint)',
          }}>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>Your note</p>
            <p className="line-clamp-2" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.5 }}>
              "{todaysMood.note}"
            </p>
          </div>
        )}

        {/* Mood message */}
        {moodMessage && (isSaved || isSelected) && (
          <p style={{ marginTop: '12px', fontSize: '0.8125rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            {moodMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
