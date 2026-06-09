// Bullet Enhancer
// Strengthens resume bullets, generates a professional summary, and extracts
// keywords from a job description.

// Ordered so that longer / more specific prefixes are matched before shorter
// ones that could be substrings (e.g. "worked with" before "worked on").
const REPLACEMENTS = [
  ["was responsible for", "Managed"],
  ["did analysis", "Analyzed"],
  ["looked at", "Evaluated"],
  ["helped with", "Collaborated on"],
  ["worked with", "Utilized"],
  ["worked on", "Engineered"],
  ["made a", "Developed"],
  ["set up", "Configured"],
  ["used", "Leveraged"],
  ["fixed", "Resolved"],
  ["wrote", "Authored"],
  ["built", "Constructed"],
  ["tested", "Validated"],
  ["handled", "Oversaw"],
  ["created", "Architected"],
  ["improved", "Optimized"],
  ["ran", "Executed"],
];

const METRIC_SUFFIXES = [
  ", improving efficiency by ~25%",
  ", reducing processing time by ~30%",
  ", increasing team productivity by ~20%",
  ", cutting deployment time by ~40%",
  ", boosting accuracy by ~15%",
];

function capitalizeFirst(text) {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Enhance a single resume bullet: replace weak verb phrases with strong action
 * verbs, capitalize, and append a plausible metric when none is present.
 * @param {string} text
 * @returns {string}
 */
export function enhanceBullet(text) {
  if (!text || typeof text !== "string") return text || "";

  let result = text.trim();
  const lower = result.toLowerCase();

  for (const [key, replacement] of REPLACEMENTS) {
    if (lower.startsWith(key)) {
      result = replacement + result.slice(key.length);
      break;
    }
  }

  result = capitalizeFirst(result);

  if (!/\d/.test(result)) {
    const suffix = METRIC_SUFFIXES[Math.floor(Math.random() * METRIC_SUFFIXES.length)];
    // Avoid double punctuation if the bullet already ends with a period.
    const trimmed = result.replace(/[.\s]+$/, "");
    result = trimmed + suffix;
  }

  return result;
}

/**
 * Generate a professional summary paragraph from resume data, with graceful
 * fallbacks for any missing fields.
 * @param {object} resumeData
 * @returns {string}
 */
export function generateSummary(resumeData) {
  const data = resumeData || {};
  const personal = data.personal || {};
  const education = Array.isArray(data.education) ? data.education : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const settings = data.settings || {};
  const skills = data.skills || {};
  const technical = Array.isArray(skills.technical) ? skills.technical : [];

  const name = (personal.name && personal.name.trim()) || "Professional";
  const degree = (education[0] && education[0].degree && education[0].degree.trim()) || "";
  const targetRole = (settings.targetRole && settings.targetRole.trim()) || "the field";
  const company = (experience[0] && experience[0].company && experience[0].company.trim()) || "";
  const top3Skills = technical.slice(0, 3).join(", ");

  const degreePhrase = degree ? `${degree} ` : "";
  const experiencePhrase = company
    ? `With hands-on experience at ${company}, brings`
    : "Brings";
  const skillsPhrase = top3Skills || "a range of in-demand competencies";

  return (
    `${name} is a results-driven ${degreePhrase}professional specializing in ${targetRole}. ` +
    `${experiencePhrase} demonstrated expertise in ${skillsPhrase}. ` +
    `Passionate about delivering measurable business impact and continuously expanding technical skill sets.`
  );
}

const STOPWORDS = new Set([
  "the", "and", "or", "for", "with", "that", "this", "are",
  "will", "have", "you", "your", "our", "their", "from", "into", "about",
  "what", "which", "all", "any", "each", "both", "few", "more", "most",
  "other", "some", "such", "than", "then", "when", "where", "who", "how",
  "its", "not", "but", "can", "been", "would", "could", "should", "must",
  "may", "was", "were", "has", "had", "is", "in", "on", "at", "to", "of",
  "a", "an", "be", "by", "as", "if", "we", "it", "do", "so", "no", "up",
  "out", "use", "get", "set", "work", "team", "role", "job", "company",
  "experience", "years", "year", "strong", "good", "excellent", "ability",
  "skills", "knowledge", "understanding", "looking", "seeking", "join",
]);

const BIGRAMS = [
  "power bi", "machine learning", "rest api", "ci/cd",
  "data analysis", "version control", "agile methodology", "node js",
  "react js", "cloud computing", "deep learning", "natural language",
  "computer vision", "data pipeline", "test driven", "object oriented",
  "problem solving", "cross functional",
];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Extract the most relevant keywords/phrases from a job description.
 * Bigrams are detected first so multi-word terms survive tokenization.
 * @param {string} jdText
 * @returns {string[]} up to 18 unique terms, ordered by frequency desc
 */
export function extractJDKeywords(jdText) {
  if (!jdText || typeof jdText !== "string") return [];

  let text = jdText.toLowerCase();

  // Map an underscore placeholder back to its original bigram phrase.
  const placeholderToBigram = {};
  const counts = {};

  // 1–2) Scan for bigrams first; record counts and replace with placeholders.
  BIGRAMS.forEach((bigram, index) => {
    const placeholder = `__bigram${index}__`;
    const regex = new RegExp(escapeRegExp(bigram), "g");
    const matches = text.match(regex);
    if (matches && matches.length > 0) {
      placeholderToBigram[placeholder] = bigram;
      counts[placeholder] = (counts[placeholder] || 0) + matches.length;
      text = text.replace(regex, ` ${placeholder} `);
    }
  });

  // 3) Split remaining text into tokens.
  const tokens = text.split(/[^a-z0-9_]+/);

  // 4–5) Filter and count single-word tokens.
  tokens.forEach((token) => {
    if (!token) return;
    if (placeholderToBigram[token]) return; // already counted as a bigram
    if (token.length < 3) return;
    if (STOPWORDS.has(token)) return;
    if (/^\d+$/.test(token)) return; // pure number
    counts[token] = (counts[token] || 0) + 1;
  });

  // 6) Sort by frequency descending (stable tie-break by term).
  const sorted = Object.keys(counts).sort((a, b) => {
    if (counts[b] !== counts[a]) return counts[b] - counts[a];
    return a.localeCompare(b);
  });

  // 7) Return top 18 unique terms, restoring bigram placeholders.
  return sorted.slice(0, 18).map((term) => placeholderToBigram[term] || term);
}
