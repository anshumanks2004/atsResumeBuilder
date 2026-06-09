import React from 'react';
import { useResume } from '../../context/ResumeContext';

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

const fontSizeMap = { small: '10pt', medium: '11pt', large: '12pt' };

// Returns the date string, or 'Present' when empty.
function formatDate(str) {
  return str && String(str).trim() !== '' ? str : 'Present';
}

// Renders a <ul> containing only the non-empty bullet strings.
function BulletList({ bullets }) {
  const items = (bullets || []).filter(
    (b) => typeof b === 'string' && b.trim() !== ''
  );
  if (items.length === 0) return null;
  return (
    <ul style={{ paddingLeft: '18px', margin: '4px 0' }}>
      {items.map((b, i) => (
        <li key={i} style={{ marginBottom: '4px' }}>
          {b}
        </li>
      ))}
    </ul>
  );
}

// Builds the ordered list of non-empty contact fields from `personal`.
function contactValues(personal = {}) {
  return [
    personal.email,
    personal.phone,
    personal.location,
    personal.linkedin,
    personal.github,
  ].filter((v) => typeof v === 'string' && v.trim() !== '');
}

// Joins a category's chips into a comma-separated string (empty -> '').
function joinChips(arr) {
  return (arr || [])
    .filter((v) => typeof v === 'string' && v.trim() !== '')
    .join(', ');
}

/* ------------------------------------------------------------------ */
/* Template 1 — Classic                                               */
/* ------------------------------------------------------------------ */

function ClassicTemplate() {
  const { resumeData } = useResume();
  const { personal = {}, experience = [], education = [], projects = [], skills = {}, certifications = [], settings = {} } =
    resumeData || {};

  const accent = settings.accentColor || '#00d4ff';
  const fontSize = fontSizeMap[settings.fontSize] || fontSizeMap.medium;

  const sectionTitleStyle = {
    fontSize: '11pt',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    borderBottom: `2px solid ${accent}`,
    paddingBottom: '4px',
    margin: '20px 0 10px',
  };

  const contacts = contactValues(personal);

  const skillCategories = [
    { label: 'Technical', values: skills.technical },
    { label: 'Tools', values: skills.tools },
    { label: 'Soft Skills', values: skills.soft },
    { label: 'Languages', values: skills.languages },
  ].filter((c) => joinChips(c.values) !== '');

  return (
    <div
      style={{
        background: '#fff',
        minHeight: '1056px',
        padding: '40px 48px',
        fontFamily: 'Georgia, serif',
        fontSize,
        color: '#111',
        lineHeight: 1.5,
      }}
    >
      {/* Header */}
      <header style={{ textAlign: 'center' }}>
        <div
          style={{
            fontSize: '28pt',
            fontWeight: 'bold',
            color: accent,
            textAlign: 'center',
          }}
        >
          {personal.name || 'Your Name'}
        </div>
        {contacts.length > 0 && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              fontSize: '9pt',
              marginTop: '8px',
            }}
          >
            {contacts.map((c, i) => (
              <span key={i}>
                {c}
                {i < contacts.length - 1 ? ' ·' : ''}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {personal.summary && personal.summary.trim() !== '' && (
        <section>
          <div style={sectionTitleStyle}>Summary</div>
          <p style={{ margin: 0 }}>{personal.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section>
          <div style={sectionTitleStyle}>Experience</div>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span style={{ fontWeight: 'bold' }}>
                  {[exp.title, exp.company].filter(Boolean).join(' at ')}
                </span>
                <span style={{ whiteSpace: 'nowrap', marginLeft: '12px' }}>
                  {formatDate(exp.startDate)} –{' '}
                  {exp.isCurrent ? 'Present' : formatDate(exp.endDate)}
                </span>
              </div>
              {exp.location && exp.location.trim() !== '' && (
                <div style={{ color: '#666', fontSize: '9pt' }}>
                  {exp.location}
                </div>
              )}
              <BulletList bullets={exp.bullets} />
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <div style={sectionTitleStyle}>Education</div>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: '10px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span style={{ fontWeight: 'bold' }}>
                  {[edu.degree, edu.major].filter(Boolean).join(' in ')}
                </span>
                <span style={{ whiteSpace: 'nowrap', marginLeft: '12px' }}>
                  {[edu.startYear, edu.isCurrent ? 'Present' : edu.endYear]
                    .filter(Boolean)
                    .join(' – ')}
                </span>
              </div>
              <div style={{ color: '#444' }}>
                {edu.institution}
                {edu.gpa && edu.gpa.trim() !== '' ? ` · GPA: ${edu.gpa}` : ''}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section>
          <div style={sectionTitleStyle}>Projects</div>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: '12px' }}>
              <div>
                <span style={{ fontWeight: 'bold' }}>
                  {proj.isCapstone ? '⭐ ' : ''}
                  {proj.name}
                </span>
                {(proj.techStack || []).filter(Boolean).map((t, i) => (
                  <span
                    key={i}
                    style={{
                      display: 'inline-block',
                      background: '#f0f0f0',
                      borderRadius: '4px',
                      padding: '1px 6px',
                      fontSize: '8pt',
                      margin: '0 2px',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              {(proj.github || proj.demo) && (
                <div style={{ fontSize: '9pt', color: '#555' }}>
                  {[
                    proj.github ? `GitHub: ${proj.github}` : '',
                    proj.demo ? `Demo: ${proj.demo}` : '',
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </div>
              )}
              {proj.description && proj.description.trim() !== '' && (
                <div style={{ margin: '2px 0' }}>{proj.description}</div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skillCategories.length > 0 && (
        <section>
          <div style={sectionTitleStyle}>Skills</div>
          {skillCategories.map((cat) => (
            <div key={cat.label} style={{ marginBottom: '4px' }}>
              <span style={{ fontWeight: 'bold' }}>{cat.label}:</span>{' '}
              {joinChips(cat.values)}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section>
          <div style={sectionTitleStyle}>Certifications</div>
          {certifications.map((cert) => (
            <div key={cert.id} style={{ marginBottom: '4px' }}>
              <span style={{ fontWeight: 'bold' }}>{cert.name}</span>
              {[cert.issuer, cert.year].filter(Boolean).length > 0 && (
                <span style={{ color: '#555' }}>
                  {' '}
                  — {[cert.issuer, cert.year].filter(Boolean).join(', ')}
                </span>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Template 2 — Modern                                                */
/* ------------------------------------------------------------------ */

function ModernTemplate() {
  const { resumeData } = useResume();
  const { personal = {}, experience = [], education = [], projects = [], skills = {}, certifications = [], settings = {} } =
    resumeData || {};

  const accent = settings.accentColor || '#00d4ff';
  const fontSize = fontSizeMap[settings.fontSize] || fontSizeMap.medium;

  const contacts = contactValues(personal);

  const sidebarHeaderStyle = {
    fontSize: '8pt',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: accent,
    margin: '16px 0 8px',
  };

  const sectionHeadingStyle = {
    fontSize: '11pt',
    fontWeight: 700,
    textTransform: 'uppercase',
    color: accent,
    borderLeft: `3px solid ${accent}`,
    paddingLeft: '8px',
    margin: '20px 0 10px',
  };

  const tagStyle = {
    background: 'rgba(255,255,255,0.08)',
    borderRadius: '4px',
    padding: '2px 8px',
    fontSize: '9pt',
    margin: '2px',
    display: 'inline-block',
  };

  const sidebarSkills = [
    ...(skills.technical || []),
    ...(skills.tools || []),
  ].filter((v) => typeof v === 'string' && v.trim() !== '');

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '1056px',
        fontSize,
        fontFamily: "'DM Sans', sans-serif",
        color: '#1a1a2e',
      }}
    >
      {/* Left sidebar */}
      <aside
        style={{
          width: '220px',
          flexShrink: 0,
          background: '#1a2332',
          padding: '32px 20px',
          color: '#e6edf3',
        }}
      >
        <div
          style={{
            fontSize: '18pt',
            fontWeight: 700,
            color: accent,
            marginBottom: '4px',
          }}
        >
          {personal.name || 'Your Name'}
        </div>
        {settings.targetRole && (
          <div style={{ color: '#8b949e', marginBottom: '20px' }}>
            {settings.targetRole}
          </div>
        )}

        {contacts.length > 0 && (
          <>
            <div style={sidebarHeaderStyle}>Contact</div>
            {contacts.map((c, i) => (
              <div
                key={i}
                style={{
                  fontSize: '9pt',
                  marginBottom: '6px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {c}
              </div>
            ))}
          </>
        )}

        {sidebarSkills.length > 0 && (
          <>
            <div style={sidebarHeaderStyle}>Skills</div>
            <div style={{ margin: '0 -2px' }}>
              {sidebarSkills.map((s, i) => (
                <span key={i} style={tagStyle}>
                  {s}
                </span>
              ))}
            </div>
          </>
        )}
      </aside>

      {/* Right content */}
      <main
        style={{
          flex: 1,
          background: '#fff',
          padding: '32px 28px',
          color: '#1a1a2e',
        }}
      >
        {/* Summary */}
        {personal.summary && personal.summary.trim() !== '' && (
          <section>
            <div style={sectionHeadingStyle}>Summary</div>
            <p style={{ margin: 0 }}>{personal.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <div style={sectionHeadingStyle}>Experience</div>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '12px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                  }}
                >
                  <span>
                    <span style={{ fontWeight: 700 }}>{exp.title}</span>
                    {exp.company && (
                      <span style={{ color: accent }}> · {exp.company}</span>
                    )}
                  </span>
                  <span
                    style={{
                      color: '#666',
                      whiteSpace: 'nowrap',
                      marginLeft: '12px',
                    }}
                  >
                    {formatDate(exp.startDate)} –{' '}
                    {exp.isCurrent ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.location && exp.location.trim() !== '' && (
                  <div style={{ color: '#666', fontSize: '9pt' }}>
                    {exp.location}
                  </div>
                )}
                <BulletList bullets={exp.bullets} />
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <div style={sectionHeadingStyle}>Education</div>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '10px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                  }}
                >
                  <span style={{ fontWeight: 700 }}>
                    {[edu.degree, edu.major].filter(Boolean).join(' in ')}
                  </span>
                  <span
                    style={{
                      color: '#666',
                      whiteSpace: 'nowrap',
                      marginLeft: '12px',
                    }}
                  >
                    {[edu.startYear, edu.isCurrent ? 'Present' : edu.endYear]
                      .filter(Boolean)
                      .join(' – ')}
                  </span>
                </div>
                <div style={{ color: '#444' }}>
                  {edu.institution}
                  {edu.gpa && edu.gpa.trim() !== '' ? ` · GPA: ${edu.gpa}` : ''}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <div style={sectionHeadingStyle}>Projects</div>
            {projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: '12px' }}>
                <div style={{ fontWeight: 700 }}>
                  {proj.isCapstone ? '⭐ ' : ''}
                  {proj.name}
                </div>
                {joinChips(proj.techStack) !== '' && (
                  <div style={{ color: accent, fontSize: '9pt' }}>
                    {joinChips(proj.techStack)}
                  </div>
                )}
                {(proj.github || proj.demo) && (
                  <div style={{ fontSize: '9pt', color: '#555' }}>
                    {[
                      proj.github ? `GitHub: ${proj.github}` : '',
                      proj.demo ? `Demo: ${proj.demo}` : '',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                )}
                {proj.description && proj.description.trim() !== '' && (
                  <div style={{ margin: '2px 0' }}>{proj.description}</div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <section>
            <div style={sectionHeadingStyle}>Certifications</div>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: '4px' }}>
                <span style={{ fontWeight: 700 }}>{cert.name}</span>
                {[cert.issuer, cert.year].filter(Boolean).length > 0 && (
                  <span style={{ color: '#555' }}>
                    {' '}
                    — {[cert.issuer, cert.year].filter(Boolean).join(', ')}
                  </span>
                )}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Template 3 — Minimal                                               */
/* ------------------------------------------------------------------ */

function MinimalTemplate() {
  const { resumeData } = useResume();
  const { personal = {}, experience = [], education = [], projects = [], skills = {}, certifications = [], settings = {} } =
    resumeData || {};

  const fontSize = fontSizeMap[settings.fontSize] || fontSizeMap.medium;

  const contacts = contactValues(personal);

  const labelStyle = {
    fontSize: '8pt',
    textTransform: 'uppercase',
    letterSpacing: '0.15em',
    color: '#999',
    fontWeight: 600,
    borderBottom: '1px solid #ddd',
    paddingBottom: '4px',
    margin: '28px 0 12px',
  };

  const skillCategories = [
    { label: 'Technical', values: skills.technical },
    { label: 'Tools', values: skills.tools },
    { label: 'Soft Skills', values: skills.soft },
    { label: 'Languages', values: skills.languages },
  ];

  return (
    <div
      style={{
        background: '#fff',
        minHeight: '1056px',
        padding: '48px 56px',
        fontFamily: 'Georgia, serif',
        fontSize,
        color: '#2d2d2d',
        lineHeight: 1.7,
      }}
    >
      {/* Header */}
      <header>
        <div
          style={{
            fontSize: '26pt',
            fontWeight: 300,
            letterSpacing: '2px',
            color: '#1a1a1a',
            marginBottom: '6px',
          }}
        >
          {personal.name || 'Your Name'}
        </div>
        {contacts.length > 0 && (
          <div style={{ fontSize: '9pt', color: '#666' }}>
            {contacts.join(' · ')}
          </div>
        )}
      </header>

      {/* Summary */}
      {personal.summary && personal.summary.trim() !== '' && (
        <section>
          <div style={labelStyle}>Summary</div>
          <p style={{ margin: 0 }}>{personal.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section>
          <div style={labelStyle}>Experience</div>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span style={{ fontWeight: 'bold' }}>
                  {[exp.title, exp.company].filter(Boolean).join(' · ')}
                </span>
                <span
                  style={{
                    color: '#888',
                    whiteSpace: 'nowrap',
                    marginLeft: '12px',
                  }}
                >
                  {formatDate(exp.startDate)} –{' '}
                  {exp.isCurrent ? 'Present' : formatDate(exp.endDate)}
                </span>
              </div>
              <ul
                style={{
                  listStyle: 'disc',
                  paddingLeft: '18px',
                  margin: '4px 0',
                }}
              >
                {(exp.bullets || [])
                  .filter((b) => typeof b === 'string' && b.trim() !== '')
                  .map((b, i) => (
                    <li key={i} style={{ marginBottom: '4px' }}>
                      {b}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <div style={labelStyle}>Education</div>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span style={{ fontWeight: 'bold' }}>
                  {[edu.degree, edu.major].filter(Boolean).join(' in ')}
                </span>
                <span
                  style={{
                    color: '#888',
                    whiteSpace: 'nowrap',
                    marginLeft: '12px',
                  }}
                >
                  {[edu.startYear, edu.isCurrent ? 'Present' : edu.endYear]
                    .filter(Boolean)
                    .join(' – ')}
                </span>
              </div>
              <div style={{ color: '#555' }}>
                {edu.institution}
                {edu.gpa && edu.gpa.trim() !== '' ? ` · GPA: ${edu.gpa}` : ''}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section>
          <div style={labelStyle}>Projects</div>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: '16px' }}>
              <span style={{ fontWeight: 'bold' }}>
                {proj.isCapstone ? '⭐ ' : ''}
                {proj.name}
              </span>
              {joinChips(proj.techStack) !== '' && (
                <span style={{ color: '#666' }}>
                  {' '}
                  ({joinChips(proj.techStack)})
                </span>
              )}
              {proj.description && proj.description.trim() !== '' && (
                <div style={{ color: '#777', fontStyle: 'italic' }}>
                  {proj.description}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skillCategories.some((c) => joinChips(c.values) !== '') && (
        <section>
          <div style={labelStyle}>Skills</div>
          {skillCategories.map((cat) =>
            joinChips(cat.values) !== '' ? (
              <div key={cat.label} style={{ marginBottom: '2px' }}>
                <span style={{ fontWeight: 'bold' }}>{cat.label}:</span>{' '}
                {joinChips(cat.values)}
              </div>
            ) : null
          )}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section>
          <div style={labelStyle}>Certifications</div>
          {certifications.map((cert) => (
            <div key={cert.id} style={{ marginBottom: '2px' }}>
              <span style={{ fontWeight: 'bold' }}>{cert.name}</span>
              {[cert.issuer, cert.year].filter(Boolean).length > 0 && (
                <span style={{ color: '#777' }}>
                  {' '}
                  — {[cert.issuer, cert.year].filter(Boolean).join(', ')}
                </span>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Default export — ResumePreview                                     */
/* ------------------------------------------------------------------ */

export default function ResumePreview() {
  const { activeTemplate, zoom } = useResume();

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <div
        id="resume-preview-print"
        style={{
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'top center',
          transition: 'transform 0.2s ease',
        }}
      >
        {activeTemplate === 'classic' && <ClassicTemplate />}
        {activeTemplate === 'modern' && <ModernTemplate />}
        {activeTemplate === 'minimal' && <MinimalTemplate />}
      </div>
    </div>
  );
}
