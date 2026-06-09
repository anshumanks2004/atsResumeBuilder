// ATS Resume Scorer
// Provides keyword sets per role, an ATS scoring function, and a completion checklist.

export const KEYWORD_SETS = {
  "Data Analyst": [
    "sql",
    "tableau",
    "python",
    "excel",
    "power bi",
    "data visualization",
    "pandas",
    "statistics",
    "data cleaning",
    "etl",
    "dashboards",
    "reporting",
    "regression",
    "a/b testing",
    "numpy",
    "data modeling",
    "kpi",
    "google analytics",
    "spreadsheets",
    "data wrangling",
    "bigquery",
    "snowflake",
    "looker",
    "forecasting",
    "stakeholder communication",
  ],
  "Software Engineer": [
    "javascript",
    "algorithms",
    "system design",
    "rest api",
    "git",
    "docker",
    "unit testing",
    "data structures",
    "typescript",
    "ci/cd",
    "microservices",
    "kubernetes",
    "design patterns",
    "object oriented",
    "agile",
    "debugging",
    "code review",
    "sql",
    "node.js",
    "react",
    "aws",
    "scalability",
    "version control",
    "api design",
    "concurrency",
  ],
  "Data Scientist": [
    "machine learning",
    "python",
    "deep learning",
    "tensorflow",
    "pytorch",
    "scikit-learn",
    "statistics",
    "nlp",
    "feature engineering",
    "model deployment",
    "pandas",
    "numpy",
    "data visualization",
    "sql",
    "neural networks",
    "regression",
    "classification",
    "clustering",
    "hyperparameter tuning",
    "computer vision",
    "big data",
    "spark",
    "experimentation",
    "data pipelines",
    "mlops",
  ],
  "Full Stack Developer": [
    "react",
    "node.js",
    "javascript",
    "typescript",
    "html",
    "css",
    "rest api",
    "graphql",
    "mongodb",
    "postgresql",
    "express",
    "redux",
    "docker",
    "aws",
    "git",
    "ci/cd",
    "responsive design",
    "authentication",
    "websockets",
    "tailwind",
    "next.js",
    "microservices",
    "testing",
    "redis",
    "api integration",
  ],
  "Business Analyst": [
    "requirements gathering",
    "stakeholder management",
    "business process",
    "sql",
    "data analysis",
    "documentation",
    "agile",
    "scrum",
    "user stories",
    "process improvement",
    "gap analysis",
    "uml",
    "jira",
    "wireframing",
    "kpi",
    "reporting",
    "excel",
    "power bi",
    "roadmap",
    "use cases",
    "workflow",
    "stakeholder communication",
    "cost benefit analysis",
    "risk analysis",
    "change management",
  ],
};

const TIERS = [
  { min: 80, emoji: "🏆", label: "ATS Ready!", color: "#00d4ff" },
  { min: 60, emoji: "✅", label: "Strong", color: "#3fb950" },
  { min: 40, emoji: "⚠️", label: "Needs Work", color: "#d29922" },
  { min: 0, emoji: "❌", label: "Weak", color: "#f85149" },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ACTION_VERB_REGEX = /^[A-Z]/;

// Build a single lowercase string from every meaningful piece of resume data.
function flattenResumeText(resumeData) {
  const parts = [];

  const walk = (value) => {
    if (value === null || value === undefined) return;
    if (typeof value === "string" || typeof value === "number") {
      parts.push(String(value));
    } else if (Array.isArray(value)) {
      value.forEach(walk);
    } else if (typeof value === "object") {
      Object.values(value).forEach(walk);
    }
  };

  walk(resumeData);
  return parts.join(" ").toLowerCase();
}

function getPersonal(resumeData) {
  return (resumeData && resumeData.personal) || {};
}

function getExperience(resumeData) {
  return (resumeData && Array.isArray(resumeData.experience) && resumeData.experience) || [];
}

function getProjects(resumeData) {
  return (resumeData && Array.isArray(resumeData.projects) && resumeData.projects) || [];
}

function getCertifications(resumeData) {
  return (resumeData && Array.isArray(resumeData.certifications) && resumeData.certifications) || [];
}

function getTechnicalSkills(resumeData) {
  const skills = (resumeData && resumeData.skills) || {};
  return (Array.isArray(skills.technical) && skills.technical) || [];
}

function getSummary(resumeData) {
  return (resumeData && typeof resumeData.summary === "string" && resumeData.summary) || "";
}

function wordCount(text) {
  if (!text || typeof text !== "string") return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// Collect every non-empty bullet across all experience entries.
function collectBullets(experience) {
  const bullets = [];
  experience.forEach((exp) => {
    const expBullets = (exp && Array.isArray(exp.bullets) && exp.bullets) || [];
    expBullets.forEach((b) => {
      if (typeof b === "string" && b.trim().length > 0) {
        bullets.push(b.trim());
      }
    });
  });
  return bullets;
}

/**
 * Score a resume against a target role.
 * @returns {{ score:number, matched:string[], missing:string[], label:string, color:string, emoji:string }}
 */
export function scoreATS(resumeData, targetRole) {
  const data = resumeData || {};
  const personal = getPersonal(data);
  const experience = getExperience(data);
  const projects = getProjects(data);
  const technical = getTechnicalSkills(data);
  const summary = getSummary(data);

  const text = flattenResumeText(data);
  const keywords = KEYWORD_SETS[targetRole] || [];

  // ── A) KEYWORDS — max 50 pts ──────────────────────────────────────────
  const matched = [];
  const missing = [];
  let keywordPoints = 0;

  keywords.forEach((keyword) => {
    if (text.includes(keyword.toLowerCase())) {
      matched.push(keyword);
      if (keywordPoints < 50) {
        keywordPoints = Math.min(50, keywordPoints + 2);
      }
    } else {
      missing.push(keyword);
    }
  });

  // ── B) SECTION COMPLETENESS — max 30 pts ──────────────────────────────
  let sectionPoints = 0;

  const personalFields = ["name", "email", "phone", "location", "linkedin", "github"];
  const allPersonalFilled = personalFields.every(
    (f) => typeof personal[f] === "string" && personal[f].trim().length > 0
  );
  if (allPersonalFilled) sectionPoints += 6;

  if (wordCount(summary) >= 40) sectionPoints += 7;

  const hasExpWith3Bullets = experience.some((exp) => {
    const expBullets = (exp && Array.isArray(exp.bullets) && exp.bullets) || [];
    const nonEmpty = expBullets.filter((b) => typeof b === "string" && b.trim().length > 0);
    return nonEmpty.length >= 3;
  });
  if (hasExpWith3Bullets) sectionPoints += 8;

  if (technical.length >= 5) sectionPoints += 5;

  const hasRichProject = projects.some(
    (p) => p && typeof p.description === "string" && p.description.length > 20
  );
  if (hasRichProject) sectionPoints += 4;

  // ── C) FORMAT QUALITY — max 20 pts ────────────────────────────────────
  let formatPoints = 0;

  if (typeof personal.email === "string" && EMAIL_REGEX.test(personal.email)) {
    formatPoints += 3;
  }

  if (typeof personal.phone === "string" && /\d{10}/.test(personal.phone.replace(/\D/g, ""))) {
    formatPoints += 2;
  }

  if (typeof personal.linkedin === "string" && personal.linkedin.trim().length > 0) {
    formatPoints += 4;
  }

  if (typeof personal.github === "string" && personal.github.trim().length > 0) {
    formatPoints += 4;
  }

  if (summary.trim().length > 0 && !summary.trimStart().startsWith("I ")) {
    formatPoints += 2;
  }

  // At least 3 bullets start with a capitalized action verb (not "I"/"the").
  const allBullets = collectBullets(experience);
  const actionBulletCount = allBullets.filter((b) => {
    const firstWord = b.split(/\s+/)[0] || "";
    const lower = firstWord.toLowerCase();
    if (lower === "i" || lower === "the") return false;
    return ACTION_VERB_REGEX.test(firstWord);
  }).length;
  if (actionBulletCount >= 3) formatPoints += 5;

  // ── Total ─────────────────────────────────────────────────────────────
  const score = Math.min(100, Math.round(keywordPoints + sectionPoints + formatPoints));
  const tier = TIERS.find((t) => score >= t.min) || TIERS[TIERS.length - 1];

  return {
    score,
    matched,
    missing,
    label: tier.label,
    color: tier.color,
    emoji: tier.emoji,
  };
}

/**
 * Build an 11-item completion checklist for the resume.
 * @returns {{ label:string, done:boolean }[]}
 */
export function getCompletionChecklist(resumeData) {
  const data = resumeData || {};
  const personal = getPersonal(data);
  const experience = getExperience(data);
  const projects = getProjects(data);
  const certifications = getCertifications(data);
  const technical = getTechnicalSkills(data);
  const summary = getSummary(data);

  const filled = (field) =>
    typeof personal[field] === "string" && personal[field].trim().length > 0;

  const totalBullets = collectBullets(experience).length;

  return [
    { label: "Full name entered", done: filled("name") },
    { label: "Email address added", done: filled("email") },
    { label: "Phone number added", done: filled("phone") },
    { label: "LinkedIn URL added", done: filled("linkedin") },
    { label: "GitHub URL added", done: filled("github") },
    { label: "Summary is 40+ words", done: wordCount(summary) >= 40 },
    { label: "At least 1 experience entry", done: experience.length >= 1 },
    { label: "Experience has 3+ bullet points total", done: totalBullets >= 3 },
    { label: "5+ technical skills listed", done: technical.length >= 5 },
    { label: "At least 1 project added", done: projects.length >= 1 },
    { label: "At least 1 certification added", done: certifications.length >= 1 },
  ];
}
