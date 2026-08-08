import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Award,
  Activity,
  Zap,
  Brain,
  Moon,
  Heart,
  Users,
  Flame,
  BarChart2,
  Calendar,
  ChevronRight,
  Info,
} from 'lucide-react';

// ── Sample weekly data (would come from localStorage in production) ──
const WEEKLY_DATA = [
  { day: 'Mon', stress: 45, mood: 75, sleep: 7.5 },
  { day: 'Tue', stress: 62, mood: 60, sleep: 6.5 },
  { day: 'Wed', stress: 82, mood: 42, sleep: 5.0 },
  { day: 'Thu', stress: 78, mood: 48, sleep: 5.5 },
  { day: 'Fri', stress: 55, mood: 68, sleep: 7.0 },
  { day: 'Sat', stress: 35, mood: 85, sleep: 8.5 },
  { day: 'Sun', stress: 40, mood: 80, sleep: 8.0 },
];

const SLEEP_DATA = [
  { day: 'Mon', hours: 7.5 },
  { day: 'Tue', hours: 6.5 },
  { day: 'Wed', hours: 5.0 },
  { day: 'Thu', hours: 5.5 },
  { day: 'Fri', hours: 7.0 },
  { day: 'Sat', hours: 8.5 },
  { day: 'Sun', hours: 8.0 },
];

const TRIGGER_DATA = [
  { name: 'Exams & Deadlines', value: 45, color: '#ff6038' },
  { name: 'Sleep Deprivation', value: 28, color: '#a855f7' },
  { name: 'Social Isolation', value: 16, color: '#06b6d4' },
  { name: 'Tech/System Changes', value: 11, color: '#f43f5e' },
];

const RADAR_DATA = [
  { subject: 'Sleep', score: 72 },
  { subject: 'Workload', score: 38 },
  { subject: 'Social', score: 65 },
  { subject: 'Burnout', score: 42 },
  { subject: 'Focus', score: 60 },
  { subject: 'Mood', score: 70 },
];

const MOOD_HISTORY = [
  { date: 'Aug 1', state: 'Manageable Stress', confidence: 78, color: '#facc15' },
  { date: 'Aug 3', state: 'Academic Pressure', confidence: 82, color: '#fb923c' },
  { date: 'Aug 5', state: 'High Stress', confidence: 91, color: '#f87171' },
  { date: 'Aug 7', state: 'Recovery Mode', confidence: 74, color: '#4ade80' },
];

// Custom tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#18181b', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '0.6rem 0.9rem', fontSize: '0.7rem' }}>
        <p style={{ color: '#a1a1aa', fontWeight: 600, marginBottom: 4 }}>{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color, fontWeight: 700 }}>{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsDashboard({ currentPrediction }) {
  const [activeChart, setActiveChart] = useState('mood'); // 'mood' | 'sleep'

  // Derive stats from prediction if available
  const stressLevel = currentPrediction ? Math.round((currentPrediction.probabilities?.STRESSED || 40)) : 55;
  const wellbeingScore = currentPrediction ? Math.round(100 - stressLevel) : 78;
  const streakDays = 5; // would track in localStorage

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 0.25rem' }}>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', fontFamily: 'Playfair Display, Georgia, serif' }}>Your Trends</h2>
          <p style={{ fontSize: '0.65rem', color: '#71717a', marginTop: 2 }}>7-Day ML-powered mental health analysis</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0.35rem 0.75rem', borderRadius: 20, background: 'rgba(255,96,56,0.12)', border: '1px solid rgba(255,96,56,0.2)' }}>
          <Flame style={{ width: 14, height: 14, color: '#ff6038' }} />
          <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#ff6038' }}>{streakDays} Day Streak</span>
        </div>
      </div>

      {/* ── Stat Cards Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        {/* Wellbeing Score */}
        <div style={{ padding: '1rem', borderRadius: 20, background: '#1c1c1e', border: '1px solid rgba(99,102,241,0.25)', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: '#71717a', fontWeight: 600 }}>Weekly Resilience</span>
            <TrendingUp style={{ width: 14, height: 14, color: '#4ade80' }} />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
            {wellbeingScore}<span style={{ fontSize: '0.65rem', fontWeight: 400, color: '#71717a' }}>/100</span>
          </div>
          <div style={{ fontSize: '0.65rem', color: '#4ade80', fontWeight: 700 }}>+5% vs last week</div>
        </div>

        {/* Check-in Streak */}
        <div style={{ padding: '1rem', borderRadius: 20, background: '#1c1c1e', border: '1px solid rgba(168,85,247,0.25)', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: '#71717a', fontWeight: 600 }}>Check-in Streak</span>
            <Award style={{ width: 14, height: 14, color: '#fbbf24' }} />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
            {streakDays}<span style={{ fontSize: '0.65rem', fontWeight: 400, color: '#71717a' }}> days</span>
          </div>
          <div style={{ fontSize: '0.65rem', color: '#fbbf24', fontWeight: 700 }}>🔥 Keep it up! 7-Day ML Tracking</div>
        </div>

        {/* Avg Sleep */}
        <div style={{ padding: '1rem', borderRadius: 20, background: '#1c1c1e', border: '1px solid rgba(6,182,212,0.2)', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: '#71717a', fontWeight: 600 }}>Avg Sleep</span>
            <Moon style={{ width: 14, height: 14, color: '#38bdf8' }} />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
            6.9<span style={{ fontSize: '0.65rem', fontWeight: 400, color: '#71717a' }}> hrs</span>
          </div>
          <div style={{ fontSize: '0.65rem', color: '#f87171', fontWeight: 700 }}>↓ Below 7hr target</div>
        </div>

        {/* Stress Index */}
        <div style={{ padding: '1rem', borderRadius: 20, background: '#1c1c1e', border: '1px solid rgba(248,113,113,0.2)', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: '#71717a', fontWeight: 600 }}>Stress Index</span>
            <Activity style={{ width: 14, height: 14, color: '#f87171' }} />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
            {stressLevel}<span style={{ fontSize: '0.65rem', fontWeight: 400, color: '#71717a' }}>/100</span>
          </div>
          <div style={{ fontSize: '0.65rem', color: stressLevel > 60 ? '#f87171' : '#4ade80', fontWeight: 700 }}>
            {stressLevel > 60 ? '⚠ Elevated this week' : '✓ Manageable level'}
          </div>
        </div>
      </div>

      {/* ── Weekly Mood & Stress Chart ── */}
      <div style={{ padding: '1rem 1rem 0.75rem', borderRadius: 22, background: '#1c1c1e', border: '1px solid rgba(255,255,255,0.08)' }}>
        {/* Chart toggle */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
          <h3 style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Activity style={{ width: 14, height: 14, color: '#818cf8' }} />
            Weekly Mood vs Stress
          </h3>
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            <button onClick={() => setActiveChart('mood')}
              style={{ padding: '0.25rem 0.65rem', borderRadius: 20, fontSize: '0.6rem', fontWeight: 700, cursor: 'pointer', background: activeChart === 'mood' ? '#6366f1' : 'rgba(255,255,255,0.06)', color: activeChart === 'mood' ? '#fff' : '#71717a', border: 'none' }}>
              Mood/Stress
            </button>
            <button onClick={() => setActiveChart('sleep')}
              style={{ padding: '0.25rem 0.65rem', borderRadius: 20, fontSize: '0.6rem', fontWeight: 700, cursor: 'pointer', background: activeChart === 'sleep' ? '#06b6d4' : 'rgba(255,255,255,0.06)', color: activeChart === 'sleep' ? '#fff' : '#71717a', border: 'none' }}>
              Sleep
            </button>
          </div>
        </div>

        <div style={{ height: 160 }}>
          <ResponsiveContainer width="100%" height="100%">
            {activeChart === 'mood' ? (
              <AreaChart data={WEEKLY_DATA} margin={{ top: 8, right: 8, left: -28, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradStress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#3f3f46" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#3f3f46" fontSize={9} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="mood" stroke="#818cf8" strokeWidth={2.5} fillOpacity={1} fill="url(#gradMood)" name="Wellbeing" dot={{ fill: '#818cf8', r: 3 }} />
                <Area type="monotone" dataKey="stress" stroke="#fb7185" strokeWidth={2.5} fillOpacity={1} fill="url(#gradStress)" name="Stress" dot={{ fill: '#fb7185', r: 3 }} />
              </AreaChart>
            ) : (
              <AreaChart data={SLEEP_DATA} margin={{ top: 8, right: 8, left: -28, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradSleep" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#3f3f46" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#3f3f46" fontSize={9} tickLine={false} axisLine={false} domain={[4, 10]} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="hours" stroke="#38bdf8" strokeWidth={2.5} fillOpacity={1} fill="url(#gradSleep)" name="Sleep (hrs)" dot={{ fill: '#38bdf8', r: 3 }} />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        {activeChart === 'mood' && (
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', paddingTop: '0.6rem', borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.6rem', color: '#a1a1aa' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#818cf8' }} /> Wellbeing Score
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.6rem', color: '#a1a1aa' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fb7185' }} /> Stress Index
            </div>
          </div>
        )}
        {activeChart === 'sleep' && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, paddingTop: '0.6rem', borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: '0.5rem', fontSize: '0.6rem', color: '#a1a1aa' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#38bdf8' }} /> Hours of Sleep per Night
          </div>
        )}
      </div>

      {/* ── Primary Stress Drivers (Horizontal Bar) ── */}
      <div style={{ padding: '1rem', borderRadius: 22, background: '#1c1c1e', border: '1px solid rgba(255,255,255,0.08)' }}>
        <h3 style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 6, marginBottom: '0.85rem' }}>
          <Zap style={{ width: 14, height: 14, color: '#a855f7' }} />
          Primary Stress Drivers (ML Analysis)
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {TRIGGER_DATA.map((item) => (
            <div key={item.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', marginBottom: '0.3rem' }}>
                <span style={{ color: '#e4e4e7', fontWeight: 500 }}>{item.name}</span>
                <span style={{ color: item.color, fontWeight: 700 }}>{item.value}%</span>
              </div>
              <div style={{ width: '100%', height: 7, borderRadius: 99, background: '#27272a', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${item.value}%`, background: item.color, borderRadius: 99, transition: 'width 0.6s ease' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Mental Health Radar ── */}
      <div style={{ padding: '1rem', borderRadius: 22, background: '#1c1c1e', border: '1px solid rgba(255,255,255,0.08)' }}>
        <h3 style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 6, marginBottom: '0.75rem' }}>
          <Brain style={{ width: 14, height: 14, color: '#ff6038' }} />
          Mental Wellness Radar
        </h3>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={RADAR_DATA} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 10, fontWeight: 600 }} />
              <Radar name="Your Score" dataKey="score" stroke="#ff6038" fill="#ff6038" fillOpacity={0.2} strokeWidth={2} dot={{ fill: '#ff6038', r: 3 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <p style={{ fontSize: '0.65rem', color: '#71717a', textAlign: 'center', lineHeight: 1.5 }}>
          Based on your last check-in responses. Higher score = healthier.
        </p>
      </div>

      {/* ── Mood History Log ── */}
      <div style={{ padding: '1rem', borderRadius: 22, background: '#1c1c1e', border: '1px solid rgba(255,255,255,0.08)' }}>
        <h3 style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 6, marginBottom: '0.85rem' }}>
          <Calendar style={{ width: 14, height: 14, color: '#fbbf24' }} />
          Recent Check-in History
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {/* Show current prediction at top if available */}
          {currentPrediction && (
            <div style={{ padding: '0.75rem', borderRadius: 14, background: 'rgba(255,96,56,0.08)', border: '1px solid rgba(255,96,56,0.25)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.6rem', color: '#ff6038', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Today (Latest)</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff', marginTop: 2 }}>{currentPrediction.details?.label || currentPrediction.predictedState}</div>
              </div>
              <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#ff6038', background: 'rgba(255,96,56,0.12)', padding: '0.25rem 0.6rem', borderRadius: 20, border: '1px solid rgba(255,96,56,0.25)' }}>
                {currentPrediction.confidence}% confidence
              </span>
            </div>
          )}
          {MOOD_HISTORY.map((entry) => (
            <div key={entry.date} style={{ padding: '0.7rem 0.85rem', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.6rem', color: '#71717a', fontWeight: 600 }}>{entry.date}</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#e4e4e7', marginTop: 2 }}>{entry.state}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color }} />
                <span style={{ fontSize: '0.65rem', color: '#71717a', fontWeight: 600 }}>{entry.confidence}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Weekly Insight Card ── */}
      <div style={{ padding: '1rem', borderRadius: 22, background: 'linear-gradient(135deg, rgba(255,96,56,0.15) 0%, rgba(168,85,247,0.1) 100%)', border: '1px solid rgba(255,96,56,0.25)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
          <div style={{ padding: '0.6rem', borderRadius: 14, background: 'rgba(255,96,56,0.2)', color: '#ff6038', flexShrink: 0 }}>
            <Brain style={{ width: 18, height: 18 }} />
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', fontWeight: 800, color: '#ff6038', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
              Weekly AI Insight
            </div>
            <p style={{ fontSize: '0.75rem', color: '#e4e4e7', lineHeight: 1.6, fontWeight: 500 }}>
              Your stress peaked mid-week (Wednesday) aligning with heavy workload. Sleep improved significantly on weekends (+3.5 hrs). 
              <span style={{ color: '#ff6038', fontWeight: 700 }}> Prioritize sleep Sunday–Tuesday</span> to pre-empt your typical mid-week stress spike.
            </p>
            <div style={{ marginTop: '0.6rem', display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.65rem', color: '#a855f7', fontWeight: 700 }}>
              <Zap style={{ width: 12, height: 12 }} /> Generated by Aura ML Engine
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
