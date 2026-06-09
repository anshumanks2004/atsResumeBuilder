import React, { useMemo } from 'react';
import { useResume } from './context/ResumeContext';
import { scoreATS } from './utils/atsScorer';
import ATSPanel from './components/ATSPanel';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import JDExtractor from './components/JDExtractor';
import ChecklistPanel from './components/ChecklistPanel';

const TAB_LABELS = {
  personal: '👤 Personal Information',
  education: '🎓 Education',
  experience: '💼 Work Experience',
  projects: '🚀 Projects',
  skills: '⚡ Skills',
  certifications: '📜 Certifications',
  extras: '➕ Additional Info',
  settings: '⚙️ Settings',
};

const TEMPLATES = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimal', label: 'Minimal' },
];

const ZOOM_MIN = 60;
const ZOOM_MAX = 130;
const ZOOM_STEP = 10;

const styles = {
  root: {
    display: 'flex',
    height: '100vh',
    overflow: 'hidden',
    background: '#06090f',
    fontFamily: "'DM Sans', sans-serif",
  },

  centerPanel: {
    flex: 1,
    minWidth: 0,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
  },
  headerBar: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    background: 'rgba(13,17,23,0.95)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    padding: '0 24px',
    height: 56,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: '#e6edf3',
  },
  actionRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  pillButton: {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#8b949e',
    padding: '6px 14px',
    borderRadius: 20,
    cursor: 'pointer',
    fontSize: 13,
    fontFamily: 'inherit',
    transition: 'border-color 0.15s ease, color 0.15s ease',
  },
  formArea: {
    padding: 0,
  },

  previewPanel: {
    width: 380,
    flexShrink: 0,
    background: '#0d1117',
    borderLeft: '1px solid rgba(255,255,255,0.06)',
    display: 'flex',
    flexDirection: 'column',
  },
  previewHeader: {
    padding: '12px 16px',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    flexShrink: 0,
  },
  previewLabel: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#484f58',
    fontWeight: 600,
  },
  templateTabsRow: {
    display: 'flex',
    alignItems: 'center',
    marginTop: 10,
  },
  controlsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  zoomControls: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  zoomButton: {
    width: 24,
    height: 24,
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.06)',
    color: '#e6edf3',
    borderRadius: 4,
    cursor: 'pointer',
    fontSize: 14,
    lineHeight: 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    fontFamily: 'inherit',
  },
  zoomValue: {
    fontSize: 12,
    minWidth: 36,
    textAlign: 'center',
    color: '#8b949e',
  },
  printButton: {
    background: '#00d4ff',
    color: '#000',
    fontWeight: 600,
    padding: '6px 14px',
    borderRadius: 6,
    border: 'none',
    cursor: 'pointer',
    fontSize: 12,
    fontFamily: 'inherit',
  },
  warningBanner: {
    background: 'rgba(248,81,73,0.1)',
    border: '1px solid rgba(248,81,73,0.3)',
    padding: '8px 16px',
    fontSize: 12,
    color: '#f85149',
    textAlign: 'center',
    flexShrink: 0,
  },
  previewArea: {
    flex: 1,
    overflowY: 'auto',
    padding: 16,
    background: '#06090f',
  },
};

function templateTabStyle(isActive) {
  return {
    padding: '4px 12px',
    borderRadius: 4,
    fontSize: 12,
    cursor: 'pointer',
    marginRight: 4,
    fontFamily: 'inherit',
    transition: 'background 0.15s ease, color 0.15s ease, border-color 0.15s ease',
    background: isActive ? 'rgba(0,212,255,0.1)' : 'transparent',
    color: isActive ? '#00d4ff' : '#8b949e',
    border: isActive
      ? '1px solid rgba(0,212,255,0.3)'
      : '1px solid rgba(255,255,255,0.06)',
  };
}

function PillButton({ onClick, children }) {
  const handleEnter = (e) => {
    e.currentTarget.style.borderColor = '#00d4ff';
    e.currentTarget.style.color = '#00d4ff';
  };
  const handleLeave = (e) => {
    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
    e.currentTarget.style.color = '#8b949e';
  };

  return (
    <button
      type="button"
      onClick={onClick}
      style={styles.pillButton}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {children}
    </button>
  );
}

export default function App() {
  const {
    resumeData,
    activeTab,
    activeTemplate,
    setActiveTemplate,
    zoom,
    setZoom,
    showJD,
    setShowJD,
    showChecklist,
    setShowChecklist,
  } = useResume();

  const targetRole = resumeData?.settings?.targetRole;

  const { score } = useMemo(
    () => scoreATS(resumeData, targetRole),
    [resumeData, targetRole]
  );

  const sectionTitle = TAB_LABELS[activeTab] || TAB_LABELS.personal;

  return (
    <div style={styles.root}>
      {/* LEFT — navigation / ATS sidebar */}
      <ATSPanel />

      {/* CENTER — editing surface */}
      <main style={styles.centerPanel}>
        <header style={styles.headerBar}>
          <span style={styles.headerTitle}>{sectionTitle}</span>

          <div style={styles.actionRow}>
            <PillButton onClick={() => setShowChecklist(!showChecklist)}>
              📋 Checklist
            </PillButton>
            <PillButton onClick={() => setShowJD(!showJD)}>
              🔍 JD Scan
            </PillButton>
          </div>
        </header>

        <div style={styles.formArea}>
          <ResumeForm />
        </div>
      </main>

      {/* RIGHT — live preview */}
      <aside style={styles.previewPanel}>
        <div style={styles.previewHeader}>
          <div style={styles.previewLabel}>Preview</div>

          <div style={styles.templateTabsRow}>
            {TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setActiveTemplate(tpl.id)}
                style={templateTabStyle(activeTemplate === tpl.id)}
              >
                {tpl.label}
              </button>
            ))}
          </div>

          <div style={styles.controlsRow}>
            <div style={styles.zoomControls}>
              <button
                type="button"
                onClick={() => setZoom(Math.max(ZOOM_MIN, zoom - ZOOM_STEP))}
                style={styles.zoomButton}
                aria-label="Zoom out"
              >
                −
              </button>
              <span style={styles.zoomValue}>{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom(Math.min(ZOOM_MAX, zoom + ZOOM_STEP))}
                style={styles.zoomButton}
                aria-label="Zoom in"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              style={styles.printButton}
            >
              🖨 Print PDF
            </button>
          </div>
        </div>

        {score < 40 && (
          <div style={styles.warningBanner}>
            ❌ Low ATS score ({score}). Add more keywords and complete all
            sections.
          </div>
        )}

        <div style={styles.previewArea}>
          <ResumePreview />
        </div>

        {/* Floating overlays — each renders only when its flag is on */}
        <JDExtractor />
        <ChecklistPanel />
      </aside>
    </div>
  );
}
