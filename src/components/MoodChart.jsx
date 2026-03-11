/**
 * MoodChart.jsx — Luxury analytics with Recharts
 */
import React, { useState } from 'react';
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { MOODS, getMoodById, CHART_COLORS } from '../utils/moodData';

const PieTip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  const mood = getMoodById(d.payload.mood);
  return (
    <div className="chart-tooltip">
      <p style={{ fontSize: '0.875rem', fontWeight: 600, color: mood?.textColor }}>{mood?.emoji} {d.name}</p>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
        {d.value} {d.value === 1 ? 'entry' : 'entries'} · {((d.value / d.payload.total) * 100).toFixed(0)}%
      </p>
    </div>
  );
};

const BarTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const filtered = payload.filter(p => p.value > 0);
  if (!filtered.length) return null;
  return (
    <div className="chart-tooltip">
      <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>{label}</p>
      {filtered.map(p => {
        const m = getMoodById(p.dataKey);
        return <p key={p.dataKey} style={{ fontSize: '0.75rem', color: m?.textColor }}>{m?.emoji} {m?.label}: {p.value}</p>;
      })}
    </div>
  );
};

const PieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.08) return null;
  const R = Math.PI / 180;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * R);
  const y = cy + r * Math.sin(-midAngle * R);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="700">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const MoodChart = ({ pieChartData, weeklyData, mostFrequentMood, totalEntries }) => {
  const [view, setView] = useState('pie');
  const topMood = getMoodById(mostFrequentMood);
  const enriched = pieChartData.map(d => ({ ...d, total: totalEntries }));
  const barData = weeklyData.map(d => ({ day: d.day, ...d.moods }));

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <p className="section-label" style={{ marginBottom: '3px' }}>Analytics</p>
        <p className="section-title">Your Emotional Patterns</p>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
        <div className="stat-card">
          <p className="section-label" style={{ marginBottom: '10px' }}>Total Entries</p>
          <p className="stat-number">{totalEntries}</p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>mood logs</p>
        </div>
        <div className="stat-card">
          <p className="section-label" style={{ marginBottom: '10px' }}>Top Mood</p>
          {topMood ? (
            <>
              <p style={{ fontSize: '2.25rem', lineHeight: 1 }}>{topMood.emoji}</p>
              <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: topMood.textColor, marginTop: '6px' }}>{topMood.label}</p>
            </>
          ) : (
            <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>—</p>
          )}
        </div>
      </div>

      {/* Chart toggle */}
      <div style={{
        display: 'flex', gap: '4px', padding: '4px',
        background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
        borderRadius: '10px', marginBottom: '20px',
      }}>
        {[{ id: 'pie', label: '◉ Distribution' }, { id: 'bar', label: '▦ Weekly' }].map(t => (
          <button key={t.id} onClick={() => setView(t.id)}
            style={{
              flex: 1, padding: '8px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 500,
              background: view === t.id ? 'var(--bg-hover)' : 'transparent',
              color: view === t.id ? 'var(--text-primary)' : 'var(--text-muted)',
              border: view === t.id ? '1px solid var(--border-default)' : '1px solid transparent',
              transition: 'all 0.15s ease',
            }}
          >{t.label}</button>
        ))}
      </div>

      {totalEntries === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <p style={{ fontSize: '3rem', marginBottom: '12px' }}>◈</p>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', fontWeight: 500 }}>No data yet</p>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '6px' }}>Log some moods to see analytics</p>
        </div>
      ) : (
        <>
          {view === 'pie' && (
            <div className="fade-in">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={enriched} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
                    paddingAngle={3} dataKey="value" labelLine={false} label={PieLabel}>
                    {enriched.map(e => (
                      <Cell key={e.mood} fill={CHART_COLORS[e.mood] || '#64748b'}
                        stroke="var(--bg-surface)" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTip />} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 16px', marginTop: '12px' }}>
                {enriched.map(e => {
                  const m = getMoodById(e.mood);
                  return (
                    <div key={e.mood} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: CHART_COLORS[e.mood], display: 'inline-block' }} />
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{m?.emoji} {e.name} ({e.value})</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {view === 'bar' && (
            <div className="fade-in">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={barData} barSize={8} barGap={1}>
                  <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} width={20} />
                  <Tooltip content={<BarTip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                  {MOODS.map((m, i) => (
                    <Bar key={m.id} dataKey={m.id} stackId="a" fill={m.color}
                      radius={i === MOODS.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 16px', marginTop: '12px' }}>
                {MOODS.map(m => (
                  <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: m.color, display: 'inline-block' }} />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{m.emoji} {m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MoodChart;
