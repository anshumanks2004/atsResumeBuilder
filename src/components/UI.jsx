import React, { useState } from 'react';

// ───────────────────────── Design tokens ─────────────────────────
const tokens = {
  bgCard: '#161b22',
  bgInput: '#0d1117',
  accent: '#00d4ff',
  border: 'rgba(255,255,255,0.08)',
  borderAccent: 'rgba(0,212,255,0.4)',
  textPrimary: '#e6edf3',
  textSecondary: '#8b949e',
  radius: '8px',
  matched: '#3fb950',
  danger: '#f85149',
};

// ───────────────────────── 1. Input ─────────────────────────
export function Input({ label, value, onChange, placeholder, type = 'text', hint }) {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label
          style={{
            display: 'block',
            textTransform: 'uppercase',
            fontSize: 11,
            letterSpacing: '0.08em',
            color: tokens.textSecondary,
            marginBottom: 6,
          }}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: tokens.bgInput,
          border: `1px solid ${focused ? 'rgba(0,212,255,0.6)' : tokens.border}`,
          borderRadius: 6,
          padding: '10px 12px',
          color: tokens.textPrimary,
          fontFamily: 'inherit',
          fontSize: 14,
          outline: 'none',
          boxShadow: focused ? '0 0 0 3px rgba(0,212,255,0.1)' : 'none',
          transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
        }}
      />
      {hint && (
        <div
          style={{
            marginTop: 4,
            fontSize: 12,
            fontStyle: 'italic',
            color: tokens.textSecondary,
          }}
        >
          {hint}
        </div>
      )}
    </div>
  );
}

// ───────────────────────── 2. Textarea ─────────────────────────
export function Textarea({
  label,
  value,
  onChange,
  rows = 4,
  placeholder,
  showCount = false,
}) {
  const [focused, setFocused] = useState(false);

  const wordCount = (value || '')
    .split(/\s+/)
    .filter((w) => w.length > 0).length;

  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label
          style={{
            display: 'block',
            textTransform: 'uppercase',
            fontSize: 11,
            letterSpacing: '0.08em',
            color: tokens.textSecondary,
            marginBottom: 6,
          }}
        >
          {label}
        </label>
      )}
      <textarea
        value={value}
        onChange={onChange}
        rows={rows}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: tokens.bgInput,
          border: `1px solid ${focused ? 'rgba(0,212,255,0.6)' : tokens.border}`,
          borderRadius: 6,
          padding: '10px 12px',
          color: tokens.textPrimary,
          fontFamily: 'inherit',
          fontSize: 14,
          outline: 'none',
          boxShadow: focused ? '0 0 0 3px rgba(0,212,255,0.1)' : 'none',
          resize: 'vertical',
          transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
        }}
      />
      {showCount && (
        <div
          style={{
            marginTop: 4,
            fontSize: 12,
            textAlign: 'right',
            color: tokens.textSecondary,
          }}
        >
          {wordCount} {wordCount === 1 ? 'word' : 'words'}
        </div>
      )}
    </div>
  );
}

// ───────────────────────── 3. Select ─────────────────────────
const caretSvg =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none'><path d='M2 4l4 4 4-4' stroke='%238b949e' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/></svg>\")";

export function Select({ label, value, onChange, options = [] }) {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label
          style={{
            display: 'block',
            textTransform: 'uppercase',
            fontSize: 11,
            letterSpacing: '0.08em',
            color: tokens.textSecondary,
            marginBottom: 6,
          }}
        >
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: tokens.bgInput,
          border: `1px solid ${focused ? 'rgba(0,212,255,0.6)' : tokens.border}`,
          borderRadius: 6,
          padding: '10px 12px',
          paddingRight: 34,
          color: tokens.textPrimary,
          fontFamily: 'inherit',
          fontSize: 14,
          outline: 'none',
          boxShadow: focused ? '0 0 0 3px rgba(0,212,255,0.1)' : 'none',
          appearance: 'none',
          WebkitAppearance: 'none',
          MozAppearance: 'none',
          backgroundImage: caretSvg,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 12px center',
          cursor: 'pointer',
          transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
        }}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// ───────────────────────── 4. ChipInput ─────────────────────────
export function ChipInput({
  label,
  chips = [],
  onAdd,
  onRemove,
  placeholder,
  matchedKeywords = [],
}) {
  const [text, setText] = useState('');

  const matchedSet = new Set(
    matchedKeywords.map((k) => String(k).toLowerCase())
  );

  const commit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const exists = chips.some(
      (c) => c.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      setText('');
      return;
    }
    onAdd && onAdd(trimmed);
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      commit();
    }
  };

  const handleChange = (e) => {
    const v = e.target.value;
    // Treat a typed comma as a commit trigger
    if (v.includes(',')) {
      const parts = v.split(',');
      const head = parts[0].trim();
      if (head) {
        const exists = chips.some(
          (c) => c.toLowerCase() === head.toLowerCase()
        );
        if (!exists) onAdd && onAdd(head);
      }
      setText(parts.slice(1).join(',').trimStart());
      return;
    }
    setText(v);
  };

  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label
          style={{
            display: 'block',
            textTransform: 'uppercase',
            fontSize: 11,
            letterSpacing: '0.08em',
            color: tokens.textSecondary,
            marginBottom: 6,
          }}
        >
          {label}
        </label>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          style={{
            flex: 1,
            boxSizing: 'border-box',
            background: tokens.bgInput,
            border: `1px solid ${tokens.border}`,
            borderRadius: 6,
            padding: '10px 12px',
            color: tokens.textPrimary,
            fontFamily: 'inherit',
            fontSize: 14,
            outline: 'none',
          }}
        />
        <button
          type="button"
          onClick={commit}
          style={{
            background: 'rgba(0,212,255,0.12)',
            border: `1px solid ${tokens.borderAccent}`,
            borderRadius: 6,
            padding: '0 16px',
            color: tokens.accent,
            fontFamily: 'inherit',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Add
        </button>
      </div>

      {chips.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
            marginTop: 10,
          }}
        >
          {chips.map((chip, i) => {
            const isMatched = matchedSet.has(String(chip).toLowerCase());
            return (
              <span
                key={`${chip}-${i}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: isMatched
                    ? 'rgba(63,185,80,0.15)'
                    : 'rgba(255,255,255,0.06)',
                  border: `1px solid ${
                    isMatched ? tokens.matched : 'rgba(255,255,255,0.12)'
                  }`,
                  borderRadius: 20,
                  padding: '3px 10px',
                  fontSize: 13,
                  color: isMatched ? tokens.matched : tokens.textPrimary,
                }}
              >
                {chip}
                <button
                  type="button"
                  onClick={() => onRemove && onRemove(chip, i)}
                  aria-label={`Remove ${chip}`}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    margin: 0,
                    lineHeight: 1,
                    fontSize: 14,
                    cursor: 'pointer',
                    color: 'inherit',
                    opacity: 0.7,
                  }}
                >
                  ×
                </button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ───────────────────────── 5. SectionCard ─────────────────────────
export function SectionCard({ title, icon, children, onAdd, addLabel = '+ Add' }) {
  return (
    <section
      style={{
        background: tokens.bgCard,
        border: `1px solid ${tokens.border}`,
        borderRadius: 8,
        padding: 20,
        marginBottom: 20,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          {icon && <span style={{ fontSize: 18, lineHeight: 1 }}>{icon}</span>}
          <h2
            style={{
              margin: 0,
              fontSize: 16,
              fontWeight: 600,
              color: tokens.textPrimary,
            }}
          >
            {title}
          </h2>
        </div>
        {onAdd && (
          <button
            type="button"
            onClick={onAdd}
            style={{
              background: 'rgba(0,212,255,0.12)',
              border: `1px solid ${tokens.borderAccent}`,
              borderRadius: 6,
              padding: '6px 12px',
              color: tokens.accent,
              fontFamily: 'inherit',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {addLabel}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

// ───────────────────────── 6. EntryCard ─────────────────────────
export function EntryCard({ children, onRemove, canRemove = true }) {
  return (
    <div
      style={{
        border: '1px dashed rgba(255,255,255,0.15)',
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
        position: 'relative',
      }}
    >
      {canRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove entry"
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            background: 'rgba(248,81,73,0.15)',
            color: tokens.danger,
            border: 'none',
            cursor: 'pointer',
            borderRadius: 4,
            padding: '2px 7px',
            fontSize: 13,
            lineHeight: 1.2,
          }}
        >
          ✕
        </button>
      )}
      {children}
    </div>
  );
}

// ───────────────────────── 7. Toggle ─────────────────────────
export function Toggle({ label, checked, onChange }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
      }}
    >
      {label && (
        <span style={{ fontSize: 14, color: tokens.textPrimary }}>{label}</span>
      )}
      <div
        role="switch"
        aria-checked={checked}
        tabIndex={0}
        onClick={() => onChange && onChange(!checked)}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            onChange && onChange(!checked);
          }
        }}
        style={{
          width: 40,
          height: 22,
          borderRadius: 11,
          background: checked ? 'rgba(0,212,255,0.3)' : 'rgba(255,255,255,0.1)',
          border: checked
            ? `1px solid ${tokens.accent}`
            : '1px solid rgba(255,255,255,0.2)',
          cursor: 'pointer',
          position: 'relative',
          transition: '0.2s ease',
          boxSizing: 'border-box',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: checked ? tokens.accent : tokens.textSecondary,
            position: 'absolute',
            top: 2,
            left: checked ? 20 : 2,
            transition: '0.2s ease',
          }}
        />
      </div>
    </div>
  );
}

// ───────────────────────── 8. Divider ─────────────────────────
export function Divider() {
  return (
    <hr
      style={{
        border: 'none',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        margin: '16px 0',
      }}
    />
  );
}
