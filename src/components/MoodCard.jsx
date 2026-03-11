/**
 * MoodCard.jsx — Luxury mood option card
 */
import React from 'react';

const MoodCard = ({ mood, isSelected, onClick }) => (
  <button
    onClick={() => onClick(mood.id)}
    className={`mood-card${isSelected ? ' selected' : ''}`}
    style={isSelected ? {
      background: mood.bgColor,
      borderColor: mood.color,
      boxShadow: `0 0 0 1px ${mood.color}50, 0 8px 24px ${mood.bgColor}`,
    } : {}}
    aria-label={`Select ${mood.label}`}
    aria-pressed={isSelected}
  >
    <span
      style={{
        fontSize: '2rem', lineHeight: 1, marginBottom: '8px', display: 'block',
        transform: isSelected ? 'scale(1.15)' : 'scale(1)',
        transition: 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)',
        filter: isSelected ? 'drop-shadow(0 2px 6px rgba(0,0,0,0.3))' : 'none',
      }}
    >
      {mood.emoji}
    </span>
    <span style={{
      fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.02em',
      color: isSelected ? mood.textColor : 'var(--text-muted)',
      transition: 'color 0.2s ease',
    }}>
      {mood.label}
    </span>
    {isSelected && (
      <span style={{
        position: 'absolute', bottom: '6px', left: '50%', transform: 'translateX(-50%)',
        width: '4px', height: '4px', borderRadius: '50%', background: mood.color,
      }} />
    )}
  </button>
);

export default MoodCard;
