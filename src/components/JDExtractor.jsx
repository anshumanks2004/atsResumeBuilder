import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { extractJDKeywords } from '../utils/bulletEnhancer';

export default function JDExtractor() {
  const {
    resumeData,
    showJD,
    setShowJD,
    jdKeywords,
    setJdKeywords,
    updateSkills,
  } = useResume();

  const [localText, setLocalText] = useState('');

  if (!showJD) return null;

  const skills = resumeData.skills || {};
  const technical = skills.technical || [];

  const handleExtract = () => {
    const result = extractJDKeywords(localText);
    setJdKeywords(result);
  };

  const handleAdd = (keyword) => {
    if (technical.some((s) => s.toLowerCase() === keyword.toLowerCase())) {
      return;
    }
    updateSkills('technical', [...technical, keyword]);
  };

  // Split the extracted keywords against what's already in the resume.
  const resumeText = JSON.stringify(resumeData).toLowerCase();
  const inResume = jdKeywords.filter((k) => resumeText.includes(k));
  const missing = jdKeywords.filter((k) => !resumeText.includes(k));

  return (
    <div
      style={{
        position: 'fixed',
        top: 80,
        right: 400,
        width: 360,
        maxHeight: '80vh',
        overflowY: 'auto',
        background: '#161b22',
        border: '1px solid rgba(0,212,255,0.3)',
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
          🔍 Job Description Scanner
        </h3>
        <button
          type="button"
          onClick={() => setShowJD(false)}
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

      {/* JD input */}
      <textarea
        value={localText}
        onChange={(e) => setLocalText(e.target.value)}
        rows={8}
        placeholder="Paste job description here..."
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: '#0d1117',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 6,
          padding: '10px 12px',
          color: '#e6edf3',
          fontFamily: 'inherit',
          fontSize: 14,
          outline: 'none',
          resize: 'vertical',
          marginBottom: 12,
        }}
      />

      {/* Extract button */}
      <button
        type="button"
        onClick={handleExtract}
        style={{
          width: '100%',
          background: 'rgba(0,212,255,0.12)',
          border: '1px solid rgba(0,212,255,0.4)',
          borderRadius: 6,
          padding: '10px 12px',
          color: '#00d4ff',
          fontFamily: 'inherit',
          fontSize: 14,
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Extract Keywords
      </button>

      {jdKeywords.length > 0 && (
        <>
          {/* In resume */}
          <div
            style={{
              fontSize: 11,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#3fb950',
              marginTop: 18,
              marginBottom: 8,
            }}
          >
            ✅ In Your Resume
          </div>
          {inResume.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {inResume.map((kw) => (
                <span
                  key={`in-${kw}`}
                  style={{
                    background: 'rgba(63,185,80,0.15)',
                    border: '1px solid #3fb950',
                    borderRadius: 12,
                    padding: '2px 8px',
                    fontSize: 11,
                    color: '#3fb950',
                  }}
                >
                  {kw}
                </span>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 12, color: '#8b949e' }}>
              None matched yet.
            </div>
          )}

          {/* Missing */}
          <div
            style={{
              fontSize: 11,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#f85149',
              marginTop: 16,
              marginBottom: 8,
            }}
          >
            ❌ Missing from Resume
          </div>
          {missing.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {missing.map((kw) => (
                <span
                  key={`miss-${kw}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'rgba(248,81,73,0.15)',
                    border: '1px solid #f85149',
                    borderRadius: 12,
                    padding: '2px 8px',
                    fontSize: 11,
                    color: '#f85149',
                  }}
                >
                  {kw}
                  <button
                    type="button"
                    onClick={() => handleAdd(kw)}
                    aria-label={`Add ${kw} to skills`}
                    style={{
                      background: 'rgba(0,212,255,0.12)',
                      border: '1px solid rgba(0,212,255,0.4)',
                      borderRadius: 8,
                      padding: '0 6px',
                      color: '#00d4ff',
                      fontFamily: 'inherit',
                      fontSize: 11,
                      lineHeight: 1.6,
                      cursor: 'pointer',
                    }}
                  >
                    ＋ Add
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 12, color: '#8b949e' }}>
              Nothing missing — great coverage!
            </div>
          )}
        </>
      )}
    </div>
  );
}
