import React from 'react';
import { useResume } from '../context/ResumeContext';
import { getCompletionChecklist } from '../utils/atsScorer';

// Pick the headline color for the completion percentage.
function pctColor(pct) {
  if (pct >= 80) return '#00d4ff';
  if (pct >= 60) return '#3fb950';
  if (pct >= 40) return '#d29922';
  return '#f85149';
}

export default function ChecklistPanel() {
  const { resumeData, showChecklist, setShowChecklist } = useResume();

  if (!showChecklist) return null;

  const checklist = getCompletionChecklist(resumeData);
  const done = checklist.filter((c) => c.done).length;
  const pct = Math.round((done / checklist.length) * 100);

  return (
    <div
      style={{
        position: 'fixed',
        top: 80,
        right: 400,
        width: 320,
        background: '#161b22',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 12,
        padding: 20,
        zIndex: 1000,
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <h3 style={{ margin: 0, fontSize: 16, color: '#e6edf3' }}>
          📋 Resume Checklist
        </h3>
        <button
          type="button"
          onClick={() => setShowChecklist(false)}
          aria-label="Close"
          style={{
            background: 'none',
            border: 'none',
            color: '#8b949e',
            fontSize: 16,
            cursor: 'pointer',
            lineHeight: 1,
            padding: 0,
          }}
        >
          ✕
        </button>
      </div>

      {/* Large completion display */}
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: pctColor(pct),
            lineHeight: 1.1,
          }}
        >
          {pct}%
        </div>
        <div style={{ fontSize: 13, color: '#8b949e', marginTop: 4 }}>
          {done} of {checklist.length} completed
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          height: 6,
          background: '#1e2a3a',
          borderRadius: 3,
          overflow: 'hidden',
          marginBottom: 16,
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

      {/* Checklist items */}
      <div>
        {checklist.map((item, i) => (
          <div
            key={item.label || i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 0',
              borderBottom: '1px solid rgba(255,255,255,0.04)',
              fontSize: 13,
              color: item.done ? '#3fb950' : '#8b949e',
            }}
          >
            <span>{item.done ? '✅' : '⭕'}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
