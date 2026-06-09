import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import {
  Input,
  Textarea,
  Select,
  ChipInput,
  SectionCard,
  EntryCard,
  Toggle,
  Divider,
} from '../UI';
import { enhanceBullet, generateSummary } from '../../utils/bulletEnhancer';

// ───────────────────────── Shared style helpers ─────────────────────────
const twoCol = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 16,
};

const textBtn = {
  background: 'none',
  border: 'none',
  padding: 0,
  color: '#00d4ff',
  fontFamily: 'inherit',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

const accentBtn = {
  background: 'rgba(0,212,255,0.12)',
  border: '1px solid rgba(0,212,255,0.4)',
  borderRadius: 6,
  padding: '8px 14px',
  color: '#00d4ff',
  fontFamily: 'inherit',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

const iconBtn = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 6,
  width: 34,
  height: 38,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#e6edf3',
  fontFamily: 'inherit',
  fontSize: 15,
  cursor: 'pointer',
  flexShrink: 0,
};

const dangerBtn = {
  background: 'rgba(248,81,73,0.15)',
  border: '1px solid rgba(248,81,73,0.5)',
  borderRadius: 6,
  padding: '8px 14px',
  color: '#f85149',
  fontFamily: 'inherit',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

const subtleBtn = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 6,
  padding: '8px 14px',
  color: '#e6edf3',
  fontFamily: 'inherit',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

// ───────────────────────── 1. PersonalSection ─────────────────────────
function PersonalSection() {
  const { resumeData, updatePersonal } = useResume();
  const p = resumeData.personal;

  const handleAutoGenerate = () => {
    const summary = generateSummary(resumeData);
    updatePersonal('summary', summary);
  };

  return (
    <SectionCard title="Personal Information" icon="👤">
      <div style={twoCol}>
        <Input
          label="Name"
          value={p.name}
          onChange={(e) => updatePersonal('name', e.target.value)}
          placeholder="Jane Doe"
        />
        <Input
          label="Email"
          type="email"
          value={p.email}
          onChange={(e) => updatePersonal('email', e.target.value)}
          placeholder="jane@example.com"
        />
        <Input
          label="Phone"
          value={p.phone}
          onChange={(e) => updatePersonal('phone', e.target.value)}
          placeholder="(555) 123-4567"
        />
        <Input
          label="Location"
          value={p.location}
          onChange={(e) => updatePersonal('location', e.target.value)}
          placeholder="San Francisco, CA"
        />
        <Input
          label="LinkedIn"
          value={p.linkedin}
          onChange={(e) => updatePersonal('linkedin', e.target.value)}
          placeholder="linkedin.com/in/janedoe"
        />
        <Input
          label="GitHub"
          value={p.github}
          onChange={(e) => updatePersonal('github', e.target.value)}
          placeholder="github.com/janedoe"
        />
      </div>

      <Input
        label="Portfolio URL"
        value={p.portfolio}
        onChange={(e) => updatePersonal('portfolio', e.target.value)}
        placeholder="janedoe.dev"
      />

      <Textarea
        label="Summary"
        value={p.summary}
        onChange={(e) => updatePersonal('summary', e.target.value)}
        rows={5}
        showCount
        placeholder="A concise professional summary tailored to your target role."
      />

      <button type="button" onClick={handleAutoGenerate} style={accentBtn}>
        ✨ Auto-Generate Summary
      </button>
    </SectionCard>
  );
}

// ───────────────────────── 2. EducationSection ─────────────────────────
function EducationSection() {
  const { resumeData, addEducation, updateEducation, removeEducation } =
    useResume();

  return (
    <SectionCard title="Education" icon="🎓" onAdd={addEducation}>
      {resumeData.education.length === 0 && <EmptyHint label="education" />}
      {resumeData.education.map((edu) => (
        <EntryCard key={edu.id} onRemove={() => removeEducation(edu.id)}>
          <div style={twoCol}>
            <Input
              label="Degree"
              value={edu.degree}
              onChange={(e) =>
                updateEducation(edu.id, 'degree', e.target.value)
              }
              placeholder="B.S."
            />
            <Input
              label="Major"
              value={edu.major}
              onChange={(e) => updateEducation(edu.id, 'major', e.target.value)}
              placeholder="Computer Science"
            />
          </div>

          <div style={twoCol}>
            <Input
              label="Institution"
              value={edu.institution}
              onChange={(e) =>
                updateEducation(edu.id, 'institution', e.target.value)
              }
              placeholder="State University"
            />
            <Input
              label="GPA"
              value={edu.gpa}
              onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
              placeholder="3.8 / 4.0"
            />
          </div>

          <div style={twoCol}>
            <Input
              label="Start Year"
              type="number"
              value={edu.startYear}
              onChange={(e) =>
                updateEducation(edu.id, 'startYear', e.target.value)
              }
              placeholder="2018"
            />
            {!edu.isCurrent && (
              <Input
                label="End Year"
                type="number"
                value={edu.endYear}
                onChange={(e) =>
                  updateEducation(edu.id, 'endYear', e.target.value)
                }
                placeholder="2022"
              />
            )}
          </div>

          <Toggle
            label="Currently Enrolled"
            checked={edu.isCurrent}
            onChange={(val) => updateEducation(edu.id, 'isCurrent', val)}
          />

          <ChipInput
            label="Coursework"
            chips={edu.coursework}
            onAdd={(chip) =>
              updateEducation(edu.id, 'coursework', [...edu.coursework, chip])
            }
            onRemove={(chip, i) =>
              updateEducation(
                edu.id,
                'coursework',
                edu.coursework.filter((_, idx) => idx !== i)
              )
            }
            placeholder="Add a course and press Enter"
          />
        </EntryCard>
      ))}
    </SectionCard>
  );
}

// ───────────────────────── 3. ExperienceSection ─────────────────────────
const EXPERIENCE_TYPES = [
  { value: 'Full-time', label: 'Full-time' },
  { value: 'Part-time', label: 'Part-time' },
  { value: 'Internship', label: 'Internship' },
  { value: 'Contract', label: 'Contract' },
  { value: 'Freelance', label: 'Freelance' },
];

function ExperienceSection() {
  const {
    resumeData,
    addExperience,
    updateExperience,
    removeExperience,
    updateBullet,
    addBullet,
    removeBullet,
  } = useResume();

  return (
    <SectionCard title="Experience" icon="💼" onAdd={addExperience}>
      {resumeData.experience.length === 0 && <EmptyHint label="experience" />}
      {resumeData.experience.map((exp) => {
        const bulletCount = exp.bullets.length;
        const enough = bulletCount >= 3;
        return (
          <EntryCard key={exp.id} onRemove={() => removeExperience(exp.id)}>
            <div style={twoCol}>
              <Input
                label="Title"
                value={exp.title}
                onChange={(e) =>
                  updateExperience(exp.id, 'title', e.target.value)
                }
                placeholder="Software Engineer"
              />
              <Input
                label="Company"
                value={exp.company}
                onChange={(e) =>
                  updateExperience(exp.id, 'company', e.target.value)
                }
                placeholder="Acme Corp"
              />
            </div>

            <div style={twoCol}>
              <Input
                label="Location"
                value={exp.location}
                onChange={(e) =>
                  updateExperience(exp.id, 'location', e.target.value)
                }
                placeholder="Remote"
              />
              <Select
                label="Type"
                value={exp.type}
                onChange={(e) =>
                  updateExperience(exp.id, 'type', e.target.value)
                }
                options={EXPERIENCE_TYPES}
              />
            </div>

            <div style={twoCol}>
              <Input
                label="Start Date"
                value={exp.startDate}
                onChange={(e) =>
                  updateExperience(exp.id, 'startDate', e.target.value)
                }
                placeholder="Jan 2022"
              />
              {!exp.isCurrent && (
                <Input
                  label="End Date"
                  value={exp.endDate}
                  onChange={(e) =>
                    updateExperience(exp.id, 'endDate', e.target.value)
                  }
                  placeholder="Mar 2024"
                />
              )}
            </div>

            <Toggle
              label="Currently Working Here"
              checked={exp.isCurrent}
              onChange={(val) => updateExperience(exp.id, 'isCurrent', val)}
            />

            <Divider />

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  textTransform: 'uppercase',
                  fontSize: 11,
                  letterSpacing: '0.08em',
                  color: '#8b949e',
                }}
              >
                Bullet Points
              </span>
              <span
                style={{
                  background: enough
                    ? 'rgba(63,185,80,0.18)'
                    : 'rgba(240,165,0,0.18)',
                  color: enough ? '#3fb950' : '#f0a500',
                  border: `1px solid ${enough ? '#3fb950' : '#f0a500'}`,
                  borderRadius: 12,
                  padding: '1px 9px',
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {bulletCount}
              </span>
            </div>

            {exp.bullets.map((bullet, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: 22,
                    height: 38,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#8b949e',
                    fontSize: 13,
                  }}
                >
                  {idx + 1}.
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ marginBottom: 0 }}>
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) =>
                        updateBullet(exp.id, idx, e.target.value)
                      }
                      placeholder="Describe an accomplishment with impact"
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
                        height: 38,
                      }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateBullet(exp.id, idx, enhanceBullet(bullet))
                  }
                  title="Enhance bullet"
                  aria-label="Enhance bullet"
                  style={iconBtn}
                >
                  ⚡
                </button>
                <button
                  type="button"
                  onClick={() => removeBullet(exp.id, idx)}
                  disabled={bulletCount <= 1}
                  title="Remove bullet"
                  aria-label="Remove bullet"
                  style={{
                    ...iconBtn,
                    background:
                      bulletCount <= 1
                        ? 'rgba(255,255,255,0.03)'
                        : 'rgba(248,81,73,0.15)',
                    border: `1px solid ${
                      bulletCount <= 1
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(248,81,73,0.4)'
                    }`,
                    color: bulletCount <= 1 ? '#484f58' : '#f85149',
                    cursor: bulletCount <= 1 ? 'not-allowed' : 'pointer',
                  }}
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => addBullet(exp.id)}
              style={{ ...textBtn, marginTop: 4 }}
            >
              + Add Bullet
            </button>
          </EntryCard>
        );
      })}
    </SectionCard>
  );
}

// ───────────────────────── 4. ProjectsSection ─────────────────────────
function ProjectsSection() {
  const { resumeData, jdKeywords, addProject, updateProject, removeProject } =
    useResume();

  return (
    <SectionCard title="Projects" icon="🚀" onAdd={addProject}>
      {resumeData.projects.length === 0 && <EmptyHint label="projects" />}
      {resumeData.projects.map((proj) => (
        <EntryCard key={proj.id} onRemove={() => removeProject(proj.id)}>
          <Input
            label="Project Name"
            value={proj.name}
            onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
            placeholder="ATS Resume Builder"
          />

          <div style={twoCol}>
            <Input
              label="GitHub URL"
              value={proj.github}
              onChange={(e) =>
                updateProject(proj.id, 'github', e.target.value)
              }
              placeholder="github.com/you/project"
            />
            <Input
              label="Demo URL"
              value={proj.demo}
              onChange={(e) => updateProject(proj.id, 'demo', e.target.value)}
              placeholder="project.demo.app"
            />
          </div>

          <ChipInput
            label="Tech Stack"
            chips={proj.techStack}
            matchedKeywords={jdKeywords}
            onAdd={(chip) =>
              updateProject(proj.id, 'techStack', [...proj.techStack, chip])
            }
            onRemove={(chip, i) =>
              updateProject(
                proj.id,
                'techStack',
                proj.techStack.filter((_, idx) => idx !== i)
              )
            }
            placeholder="React, Node.js, PostgreSQL"
          />

          <Textarea
            label="Description"
            value={proj.description}
            onChange={(e) =>
              updateProject(proj.id, 'description', e.target.value)
            }
            rows={3}
            placeholder="What the project does and your role in it."
          />

          <Toggle
            label="⭐ Mark as Capstone Project"
            checked={proj.isCapstone}
            onChange={(val) => updateProject(proj.id, 'isCapstone', val)}
          />
        </EntryCard>
      ))}
    </SectionCard>
  );
}

// ───────────────────────── 5. SkillsSection ─────────────────────────
function SkillsSection() {
  const { resumeData, jdKeywords, updateSkills } = useResume();
  const skills = resumeData.skills;
  const targetRole = resumeData.settings.targetRole;

  const addSkill = (cat) => (chip) =>
    updateSkills(cat, [...skills[cat], chip]);

  const removeSkill = (cat) => (chip, i) =>
    updateSkills(
      cat,
      skills[cat].filter((_, idx) => idx !== i)
    );

  return (
    <SectionCard title="Skills" icon="⚡">
      <div
        style={{
          fontSize: 13,
          color: '#8b949e',
          marginBottom: 16,
        }}
      >
        💡 Green chips match ATS keywords for {targetRole}
      </div>

      <ChipInput
        label="Technical Skills"
        chips={skills.technical}
        matchedKeywords={jdKeywords}
        onAdd={addSkill('technical')}
        onRemove={removeSkill('technical')}
        placeholder="Python, SQL, React"
      />

      <ChipInput
        label="Tools & Platforms"
        chips={skills.tools}
        matchedKeywords={jdKeywords}
        onAdd={addSkill('tools')}
        onRemove={removeSkill('tools')}
        placeholder="Git, Docker, AWS"
      />

      <ChipInput
        label="Soft Skills"
        chips={skills.soft}
        onAdd={addSkill('soft')}
        onRemove={removeSkill('soft')}
        placeholder="Communication, Leadership"
      />

      <ChipInput
        label="Languages"
        chips={skills.languages}
        onAdd={addSkill('languages')}
        onRemove={removeSkill('languages')}
        placeholder="English, Spanish"
      />
    </SectionCard>
  );
}

// ───────────────────────── 6. CertificationsSection ─────────────────────────
const BADGE_ICONS = ['📜', '🏆', '🎖', '✅', '⭐', '🥇'];

function CertificationsSection() {
  const {
    resumeData,
    addCertification,
    updateCertification,
    removeCertification,
  } = useResume();

  return (
    <SectionCard title="Certifications" icon="📜" onAdd={addCertification}>
      {resumeData.certifications.length === 0 && (
        <EmptyHint label="certifications" />
      )}
      {resumeData.certifications.map((cert) => (
        <EntryCard key={cert.id} onRemove={() => removeCertification(cert.id)}>
          <div style={twoCol}>
            <Input
              label="Certification Name"
              value={cert.name}
              onChange={(e) =>
                updateCertification(cert.id, 'name', e.target.value)
              }
              placeholder="AWS Certified Solutions Architect"
            />
            <Input
              label="Issuer"
              value={cert.issuer}
              onChange={(e) =>
                updateCertification(cert.id, 'issuer', e.target.value)
              }
              placeholder="Amazon Web Services"
            />
          </div>

          <div style={twoCol}>
            <Input
              label="Year"
              type="number"
              value={cert.year}
              onChange={(e) =>
                updateCertification(cert.id, 'year', e.target.value)
              }
              placeholder="2024"
            />
            <Input
              label="Link URL"
              value={cert.link}
              onChange={(e) =>
                updateCertification(cert.id, 'link', e.target.value)
              }
              placeholder="credly.com/badges/..."
            />
          </div>

          <div style={{ marginBottom: 8 }}>
            <label
              style={{
                display: 'block',
                textTransform: 'uppercase',
                fontSize: 11,
                letterSpacing: '0.08em',
                color: '#8b949e',
                marginBottom: 6,
              }}
            >
              Badge Icon:
            </label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {BADGE_ICONS.map((emoji) => {
                const selected = cert.icon === emoji;
                return (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() =>
                      updateCertification(cert.id, 'icon', emoji)
                    }
                    aria-pressed={selected}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      fontSize: 18,
                      cursor: 'pointer',
                      background: selected
                        ? 'rgba(0,212,255,0.15)'
                        : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${
                        selected ? '#00d4ff' : 'rgba(255,255,255,0.12)'
                      }`,
                      boxShadow: selected
                        ? '0 0 0 2px rgba(0,212,255,0.25)'
                        : 'none',
                    }}
                  >
                    {emoji}
                  </button>
                );
              })}
            </div>
          </div>
        </EntryCard>
      ))}
    </SectionCard>
  );
}

// ───────────────────────── 7. ExtrasSection ─────────────────────────
function ExtrasSection() {
  const { resumeData, updateExtras } = useResume();
  const extras = resumeData.extras;

  return (
    <SectionCard title="Additional Info" icon="➕">
      <Textarea
        label="Volunteer Experience"
        value={extras.volunteer}
        onChange={(e) => updateExtras('volunteer', e.target.value)}
        rows={3}
        placeholder="Organizations, roles, and contributions."
      />
      <Textarea
        label="Publications / Presentations"
        value={extras.publications}
        onChange={(e) => updateExtras('publications', e.target.value)}
        rows={3}
        placeholder="Papers, talks, and conferences."
      />
      <Textarea
        label="Languages Spoken"
        value={extras.spokenLanguages}
        onChange={(e) => updateExtras('spokenLanguages', e.target.value)}
        rows={2}
        placeholder="English (native), Spanish (fluent)"
      />
      <Textarea
        label="Hobbies & Interests"
        value={extras.hobbies}
        onChange={(e) => updateExtras('hobbies', e.target.value)}
        rows={2}
        placeholder="Open-source contributing, hiking, photography."
      />
    </SectionCard>
  );
}

// ───────────────────────── 8. SettingsSection ─────────────────────────
const TARGET_ROLES = [
  { value: 'Data Analyst', label: 'Data Analyst' },
  { value: 'Software Engineer', label: 'Software Engineer' },
  { value: 'Data Scientist', label: 'Data Scientist' },
  { value: 'Full Stack Developer', label: 'Full Stack Developer' },
  { value: 'Business Analyst', label: 'Business Analyst' },
];

const FONT_SIZES = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
];

const ACCENT_SWATCHES = [
  '#00d4ff',
  '#3fb950',
  '#ff6b6b',
  '#f0a500',
  '#a78bfa',
  '#ff8c42',
];

function SettingsSection() {
  const { resumeData, updateSettings, resetAll } = useResume();
  const settings = resumeData.settings;
  const [confirmReset, setConfirmReset] = useState(false);

  const handleConfirm = () => {
    resetAll();
    setConfirmReset(false);
  };

  return (
    <SectionCard title="Settings" icon="⚙️">
      <Select
        label="Target Role"
        value={settings.targetRole}
        onChange={(e) => updateSettings('targetRole', e.target.value)}
        options={TARGET_ROLES}
      />

      <Select
        label="Font Size"
        value={settings.fontSize}
        onChange={(e) => updateSettings('fontSize', e.target.value)}
        options={FONT_SIZES}
      />

      <div style={{ marginBottom: 16 }}>
        <label
          style={{
            display: 'block',
            textTransform: 'uppercase',
            fontSize: 11,
            letterSpacing: '0.08em',
            color: '#8b949e',
            marginBottom: 6,
          }}
        >
          Accent Color
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {ACCENT_SWATCHES.map((color) => {
            const selected = settings.accentColor === color;
            return (
              <div
                key={color}
                role="button"
                aria-label={`Accent color ${color}`}
                aria-pressed={selected}
                onClick={() => updateSettings('accentColor', color)}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: color,
                  cursor: 'pointer',
                  boxSizing: 'border-box',
                  border: selected
                    ? '2px solid #ffffff'
                    : '2px solid transparent',
                  boxShadow: selected
                    ? `0 0 0 2px ${color}`
                    : '0 0 0 1px rgba(255,255,255,0.15)',
                }}
              />
            );
          })}
          <input
            type="color"
            value={settings.accentColor}
            onChange={(e) => updateSettings('accentColor', e.target.value)}
            aria-label="Custom accent color"
            style={{
              width: 34,
              height: 28,
              padding: 0,
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 6,
              background: 'transparent',
              cursor: 'pointer',
            }}
          />
        </div>
      </div>

      <Divider />

      <div
        style={{
          textTransform: 'uppercase',
          fontSize: 11,
          letterSpacing: '0.08em',
          color: '#f85149',
          fontWeight: 600,
          marginBottom: 12,
        }}
      >
        Danger Zone
      </div>

      {!confirmReset ? (
        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          style={dangerBtn}
        >
          Reset All Data
        </button>
      ) : (
        <div
          style={{
            border: '1px solid rgba(248,81,73,0.5)',
            background: 'rgba(248,81,73,0.08)',
            borderRadius: 8,
            padding: 14,
          }}
        >
          <div
            style={{
              color: '#e6edf3',
              fontSize: 14,
              marginBottom: 12,
            }}
          >
            Are you sure? This cannot be undone.
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" onClick={handleConfirm} style={dangerBtn}>
              Confirm
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              style={subtleBtn}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </SectionCard>
  );
}

// ───────────────────────── Shared empty-state hint ─────────────────────────
function EmptyHint({ label }) {
  return (
    <div
      style={{
        color: '#8b949e',
        fontSize: 13,
        fontStyle: 'italic',
        padding: '4px 0 8px',
      }}
    >
      No {label} added yet. Use “+ Add” to create your first entry.
    </div>
  );
}

// ───────────────────────── Main export ─────────────────────────
export default function ResumeForm() {
  const { activeTab } = useResume();

  const renderSection = () => {
    switch (activeTab) {
      case 'personal':
        return <PersonalSection />;
      case 'education':
        return <EducationSection />;
      case 'experience':
        return <ExperienceSection />;
      case 'projects':
        return <ProjectsSection />;
      case 'skills':
        return <SkillsSection />;
      case 'certifications':
        return <CertificationsSection />;
      case 'extras':
        return <ExtrasSection />;
      case 'settings':
        return <SettingsSection />;
      default:
        return <PersonalSection />;
    }
  };

  return (
    <div
      style={{
        height: '100%',
        overflowY: 'auto',
        padding: 24,
        boxSizing: 'border-box',
      }}
    >
      {renderSection()}
    </div>
  );
}
