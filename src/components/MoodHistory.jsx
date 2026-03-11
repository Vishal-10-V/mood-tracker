/**
 * MoodHistory.jsx — Luxury history list
 */
import React, { useState } from 'react';
import { getMoodById } from '../utils/moodData';
import { format, isToday, isYesterday, parseISO } from 'date-fns';

const fmtTime = (ts) => {
  try {
    const d = parseISO(ts);
    if (isToday(d)) return `Today · ${format(d, 'h:mm a')}`;
    if (isYesterday(d)) return `Yesterday · ${format(d, 'h:mm a')}`;
    return format(d, 'MMM d, yyyy · h:mm a');
  } catch { return ts; }
};

const Entry = ({ entry, onDelete }) => {
  const mood = getMoodById(entry.mood);
  const [confirm, setConfirm] = useState(false);
  if (!mood) return null;
  return (
    <div className="history-entry slide-in" style={{ position: 'relative' }}>
      <div style={{
        width: '40px', height: '40px', borderRadius: '12px', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem',
        background: mood.bgColor, border: `1px solid ${mood.borderColor}`,
      }}>
        {mood.emoji}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: mood.textColor }}>{mood.label}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{fmtTime(entry.timestamp)}</span>
        </div>
        {entry.note && (
          <p className="line-clamp-2" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '3px', lineHeight: 1.5 }}>
            {entry.note}
          </p>
        )}
      </div>
      <div style={{ flexShrink: 0 }}>
        {!confirm ? (
          <button onClick={() => setConfirm(true)} className="btn-danger" style={{ padding: '4px 8px', fontSize: '0.7rem', opacity: 0.6 }}
            onMouseEnter={e => e.currentTarget.style.opacity = '1'}
            onMouseLeave={e => e.currentTarget.style.opacity = '0.6'}
          >✕</button>
        ) : (
          <div style={{ display: 'flex', gap: '4px' }}>
            <button onClick={() => onDelete(entry.id)} className="btn-danger" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Delete</button>
            <button onClick={() => setConfirm(false)} className="btn-ghost" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
};

const MoodHistory = ({ entries, filteredEntries, filterDate, onFilterChange, onDelete, onClearAll }) => {
  const [clearConfirm, setClearConfirm] = useState(false);
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <p className="section-label" style={{ marginBottom: '3px' }}>Mood History</p>
          <p className="section-title">{entries.length} {entries.length === 1 ? 'Entry' : 'Entries'}</p>
        </div>
        {entries.length > 0 && (
          !clearConfirm ? (
            <button onClick={() => setClearConfirm(true)} className="btn-danger">Clear all</button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Are you sure?</span>
              <button onClick={() => { onClearAll(); setClearConfirm(false); }} className="btn-danger">Yes</button>
              <button onClick={() => setClearConfirm(false)} className="btn-ghost" style={{ padding: '5px 10px', fontSize: '0.75rem' }}>No</button>
            </div>
          )
        )}
      </div>

      {/* Date filter */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input type="date" value={filterDate} onChange={e => onFilterChange(e.target.value)}
          className="input-field" style={{ flex: 1, padding: '8px 12px' }} />
        {filterDate && (
          <button onClick={() => onFilterChange('')} className="btn-ghost" style={{ padding: '8px 12px', whiteSpace: 'nowrap' }}>
            Clear
          </button>
        )}
      </div>

      {filterDate && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px',
          borderRadius: '8px', marginBottom: '12px', fontSize: '0.8rem',
          background: 'var(--accent-glow)', border: '1px solid var(--accent-border)', color: 'var(--text-accent)',
        }}>
          <span>◈</span>
          <span>{filteredEntries.length} entries for {format(parseISO(filterDate + 'T00:00:00'), 'MMMM d, yyyy')}</span>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '520px', overflowY: 'auto', paddingRight: '2px' }}>
        {filteredEntries.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>{filterDate ? '🔍' : '📭'}</p>
            <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              {filterDate ? 'No entries for this date' : 'No mood entries yet'}
            </p>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '6px' }}>
              {filterDate ? 'Try a different date' : 'Start by selecting a mood above'}
            </p>
          </div>
        ) : (
          filteredEntries.map(e => <Entry key={e.id} entry={e} onDelete={onDelete} />)
        )}
      </div>
    </div>
  );
};

export default MoodHistory;
