import React, { useMemo } from 'react';
import { useResume } from '../context/ResumeContext';
import {
  scoreATS,
  getCompletionChecklist,
  KEYWORD_SETS,
} from '../utils/atsScorer';

// Human-readable "time since" helper for the save indicator.
function timeSince(date) {
  if (!date) return '';
  const then = date instanceof Date ? date.getTime() : new Date(date).getTime();
  if (Number.isNaN(then)) return '';

  const seconds = Math.max(0, Math.floor((Date.now() - then) / 1000));
  if (seconds < 60) return `${seconds}s ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}

// Tab definitions, in display order.
const TABS = [
  { id: 'personal', emoji: '👤', label: 'Personal' },
  { id: 'education', emoji: '🎓', label: 'Education' },
  { id: 'experience', emoji: '💼', label: 'Experience' },
  { id: 'projects', emoji: '🚀', label: 'Projects' },
  { id: 'skills', emoji: '⚡', label: 'Skills' },
  { id: 'certifications', emoji: '📜', label: 'Certifications' },
  { id: 'extras', emoji: '➕', label: 'Extras' },
  { id: 'settings', emoji: '⚙️', label: 'Settings' },
];

const CIRCUMFERENCE = 226; // 2πr with r = 36 (≈ 226.19)

export default function ATSPanel() {
  const {
    resumeData,
    activeTab,
    setActiveTab,
    lastSaved,
    showChecklist,
    setShowChecklist,
    showJD,
    setShowJD,
  } = useResume();

  const targetRole =
    (resumeData &&
      resumeData.settings &&
      resumeData.settings.targetRole) ||
    'Software Engineer';

  // Memoize the (relatively expensive) ATS scoring pass.
  const scoreData = useMemo(
    () => scoreATS(resumeData, targetRole),
    [resumeData, targetRole]
  );
  const { score, matched, missing, label, emoji } = scoreData;

  // Completion checklist + percentage (11 items).
  const checklist = useMemo(
    () => getCompletionChecklist(resumeData),
    [resumeData]
  );
  const pct = Math.round(
    (checklist.filter((c) => c.done).length / 11) * 100
  );

  // Which sections currently hold data (drives the ✓ markers).
  const personal = resumeData.personal || {};
  const skills = resumeData.skills || {};
  const extras = resumeData.extras || {};
  const hasData = {
    personal: !!(personal.name && personal.name.trim()),
    education: (resumeData.education || []).length > 0,
    experience: (resumeData.experience || []).length > 0,
    projects: (resumeData.projects || []).length > 0,
    skills: (skills.technical || []).length > 0,
    certifications: (resumeData.certifications || []).length > 0,
    extras: !!(
      (extras.volunteer && extras.volunteer.trim()) ||
      (extras.hobbies && extras.hobbies.trim())
    ),
    settings: true,
  };

  return (
    <aside
      style={{
        width: 240,
        minWidth: 240,
        height: '100vh',
        background: '#0d1117',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* ── 1. LOGO ───────────────────────────────────────────── */}
      <div
        style={{
          padding: '20px 16px 12px',
          fontSize: 16,
          fontWeight: 700,
          color: '#ffffff',
        }}
      >
        <span style={{ color: '#00d4ff' }}>◈</span> ResumeATS
      </div>

      {/* ── 2. ATS SCORE RING ─────────────────────────────────── */}
      <div
        style={{
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <svg width={100} height={100} viewBox="0 0 100 100">
          {/* Track */}
          <circle
            cx={50}
            cy={50}
            r={36}
            fill="none"
            stroke="#1e2a3a"
            strokeWidth={8}
          />
          {/* Progress */}
          <circle
            cx={50}
            cy={50}
            r={36}
            fill="none"
            stroke={scoreData.color}
            strokeWidth={8}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            strokeDasharray={`${(score / 100) * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
            style={{ transition: 'stroke-dasharray 0.8s ease' }}
          />
          {/* Center score */}
          <text
            x={50}
            y={50}
            dy={7}
            textAnchor="middle"
            fill="#ffffff"
            fontSize={22}
            fontFamily="monospace"
          >
            {score}
          </text>
        </svg>

        <div
          style={{
            marginTop: 8,
            fontSize: 13,
            fontWeight: 600,
            color: scoreData.color,
          }}
        >
          {label} {emoji}
        </div>
      </div>

      {/* ── 3. KEYWORD CHIPS ──────────────────────────────────── */}
      <div style={{ padding: '0 12px' }}>
        <div
          style={{
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#3fb950',
            marginBottom: 4,
          }}
        >
          ✅ Matched Keywords
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {matched.slice(0, 8).map((kw) => (
            <span
              key={`m-${kw}`}
              style={{
                background: 'rgba(63,185,80,0.15)',
                border: '1px solid #3fb950',
                borderRadius: 12,
                padding: '2px 8px',
                fontSize: 11,
                color: '#3fb950',
                margin: 2,
              }}
            >
              {kw}
            </span>
          ))}
        </div>

        <div
          style={{
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#f85149',
            marginTop: 12,
            marginBottom: 4,
          }}
        >
          ❌ Missing Keywords
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {missing.slice(0, 8).map((kw) => (
            <span
              key={`x-${kw}`}
              style={{
                background: 'rgba(248,81,73,0.15)',
                border: '1px solid #f85149',
                borderRadius: 12,
                padding: '2px 8px',
                fontSize: 11,
                color: '#f85149',
                margin: 2,
              }}
            >
              {kw}
            </span>
          ))}
        </div>
      </div>

      {/* ── 4. PROFILE COMPLETION BAR ─────────────────────────── */}
      <div style={{ padding: 12 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 12,
            color: '#e6edf3',
            marginBottom: 6,
          }}
        >
          <span>Profile Completion</span>
          <span style={{ color: '#8b949e' }}>{pct}%</span>
        </div>
        <div
          style={{
            height: 6,
            background: '#1e2a3a',
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #a78bfa, #00d4ff)',
              borderRadius: 3,
              transition: 'width 0.5s',
            }}
          />
        </div>
      </div>

      {/* ── 5. NAVIGATION TABS ────────────────────────────────── */}
      <nav
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: 8,
          gap: 2,
        }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '8px 12px',
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 14,
                transition: '0.2s ease',
                fontFamily: 'inherit',
                background: isActive ? 'rgba(0,212,255,0.12)' : 'transparent',
                color: isActive ? '#00d4ff' : '#8b949e',
                borderLeft: isActive
                  ? '2px solid #00d4ff'
                  : '2px solid transparent',
              }}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
              {hasData[tab.id] && (
                <span style={{ marginLeft: 'auto', color: '#3fb950' }}>✓</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* ── 6. QUICK ACTIONS ──────────────────────────────────── */}
      <div style={{ padding: '8px 12px', marginTop: 'auto' }}>
        <button
          type="button"
          onClick={() => setShowChecklist(!showChecklist)}
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 13,
            marginBottom: 6,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#e6edf3',
            fontFamily: 'inherit',
          }}
        >
          📋 Resume Checklist
        </button>
        <button
          type="button"
          onClick={() => setShowJD(!showJD)}
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 13,
            marginBottom: 6,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#e6edf3',
            fontFamily: 'inherit',
          }}
        >
          🔍 JD Scanner
        </button>
      </div>

      {/* ── 7. FOOTER ─────────────────────────────────────────── */}
      <div
        style={{
          padding: '12px 16px',
          fontSize: 11,
          color: '#484f58',
        }}
      >
        💾 {lastSaved ? `Saved ${timeSince(lastSaved)}` : 'Not saved yet'}
      </div>
    </aside>
  );
}
