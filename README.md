# ATS Friendly Resume Builder

A modern ATS-optimized resume builder built with React.

<p align="left">
  <img alt="React" src="https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white" />
  <img alt="Create React App" src="https://img.shields.io/badge/CRA-5.0.1-09D3AC?logo=createreactapp&logoColor=white" />
  <img alt="lucide-react" src="https://img.shields.io/badge/lucide--react-0.383-000000" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue" />
  <img alt="Status" src="https://img.shields.io/badge/status-active-success" />
  <img alt="PRs Welcome" src="https://img.shields.io/badge/PRs-welcome-brightgreen" />
</p>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [ATS Scoring Engine](#ats-scoring-engine)
- [Resume Templates](#resume-templates)
- [Job Description Scanner](#job-description-scanner)
- [Bullet Point Enhancer](#bullet-point-enhancer)
- [Resume Checklist](#resume-checklist)
- [Auto Save System](#auto-save-system)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Environment Requirements](#environment-requirements)
- [Running Locally](#running-locally)
- [Production Build](#production-build)
- [Print / PDF Export](#print--pdf-export)
- [ATS Score Calculation Logic](#ats-score-calculation-logic)
- [Folder Architecture Explanation](#folder-architecture-explanation)
- [State Management Architecture](#state-management-architecture)
- [Local Storage Persistence](#local-storage-persistence)
- [Customization Guide](#customization-guide)
- [Deployment Guide](#deployment-guide)
- [Troubleshooting](#troubleshooting)
- [Future Enhancements](#future-enhancements)
- [License](#license)
- [Author](#author)

---

## Project Overview

**ATS Friendly Resume Builder** is a single-page React application that helps job seekers
craft resumes engineered to pass through **Applicant Tracking Systems (ATS)** — the automated
software employers use to parse, rank, and filter resumes before a human ever sees them.

Most resumes are rejected not because of the candidate, but because the resume is poorly
structured for machine parsing or missing the keywords a recruiter's ATS is scanning for.
This tool closes that gap with a **real-time, three-panel workspace**:

- A **left sidebar** with a live ATS score ring, matched/missing keyword chips, a profile
  completion bar, and section navigation.
- A **center editing surface** where you fill in each resume section through structured,
  guided forms.
- A **right preview panel** that renders your resume live in one of three ATS-safe templates,
  with zoom controls and one-click print/PDF export.

Everything runs **100% in the browser**. There is no backend, no account, and no network
request for your data — your resume is stored locally in your own browser via `localStorage`
and auto-saved as you type.

### Highlights

| Capability | Description |
| --- | --- |
| Live ATS scoring | A 0–100 score recomputed on every keystroke against a role-specific keyword set |
| 3 ATS-safe templates | Classic, Modern, and Minimal — each rendered as clean, parseable markup |
| JD keyword scanner | Paste a job description and extract its top keywords automatically |
| Bullet enhancer | Rewrite weak bullet phrases into strong, metric-backed action statements |
| 11-point checklist | A live completion checklist that tracks resume readiness |
| Auto-save | Debounced persistence to `localStorage` with a "saved Xs ago" indicator |
| Print/PDF export | Browser-native print pipeline scoped to the resume preview only |
| Privacy-first | No server, no tracking, no sign-up — all data stays on your device |

---

## Key Features

### 📊 Real-Time ATS Score Ring
A circular SVG gauge in the sidebar displays your current ATS score (0–100), color-coded by
tier, and animates as the score changes. Tiers: 🏆 **ATS Ready!** (80+), ✅ **Strong** (60–79),
⚠️ **Needs Work** (40–59), ❌ **Weak** (0–39).

### 🎯 Role-Targeted Keyword Matching
Pick a target role (Software Engineer, Data Analyst, Data Scientist, Full Stack Developer, or
Business Analyst) in **Settings**. The scorer matches your resume text against a curated
keyword set for that role and shows **matched** (green) and **missing** (red) keyword chips.

### 🖋️ Guided Section Forms
Eight structured tabs — Personal, Education, Experience, Projects, Skills, Certifications,
Extras, and Settings — each with purpose-built inputs (chip inputs for skills, toggles for
"currently working here", badge pickers for certifications, etc.).

### 🪄 Auto-Generate Summary
One click composes a professional summary paragraph from your name, top degree, target role,
most recent company, and top three technical skills.

### ⚡ Bullet Point Enhancer
Each experience bullet has a ⚡ button that rewrites weak phrasing into strong action verbs and
appends a plausible quantified metric when none is present.

### 🔍 Job Description Scanner
Paste any job description and extract its most relevant keywords (including multi-word phrases
like "machine learning" and "rest api"). The scanner splits results into terms already in your
resume vs. missing terms, and lets you add missing terms to your skills with one click.

### 📋 Resume Checklist
A floating 11-item checklist panel shows exactly what's done and what's left, with a large
completion percentage and progress bar.

### 🎨 Three Templates + Live Customization
Switch instantly between Classic, Modern, and Minimal templates. Adjust accent color, font
size, and preview zoom. The preview updates live.

### 💾 Auto-Save
All edits persist automatically to `localStorage` with a 1.5-second debounce. A footer
indicator shows when you last saved.

### 🖨️ Print / PDF Export
A dedicated print stylesheet hides the entire app except the resume preview, so the
browser's native **Print → Save as PDF** produces a clean, single-resume document.

---

## ATS Scoring Engine

The scoring engine lives in [src/utils/atsScorer.js](src/utils/atsScorer.js) and is the heart
of the application. It computes a deterministic **0–100 score** from three weighted dimensions.

```
┌──────────────────────────────────────────────────────────────┐
│                     ATS SCORE  (max 100)                       │
├──────────────────────────────────────────────────────────────┤
│  A. Keyword Match ........................ up to 50 points     │
│  B. Section Completeness ................. up to 30 points     │
│  C. Format Quality ....................... up to 20 points     │
└──────────────────────────────────────────────────────────────┘
```

| Dimension | Max | What it rewards |
| --- | ---: | --- |
| **A. Keyword Match** | 50 | Each role keyword found in your resume text adds 2 points (capped at 50) |
| **B. Section Completeness** | 30 | Complete contact block, rich summary, detailed experience, enough skills, a real project |
| **C. Format Quality** | 20 | Valid email, valid phone, LinkedIn, GitHub, third-person summary, action-verb bullets |

The function returns not just the score but also the **matched** and **missing** keyword
arrays and the score **tier** (`label`, `color`, `emoji`) used by the UI. See the full
breakdown in [ATS Score Calculation Logic](#ats-score-calculation-logic).

### Supported Target Roles

| Role | Keyword set size |
| --- | ---: |
| Data Analyst | 25 |
| Software Engineer | 25 |
| Data Scientist | 25 |
| Full Stack Developer | 25 |
| Business Analyst | 25 |

---

## Resume Templates

All three templates are implemented in
[src/components/ResumePreview/index.jsx](src/components/ResumePreview/index.jsx) and share the
same `resumeData` source of truth. Each is designed to be **ATS-parseable** — plain semantic
markup, no images, no multi-column text traps that confuse parsers.

| Template | Layout | Font | Best for |
| --- | --- | --- | --- |
| **Classic** | Single column, centered header, underlined section rules | Georgia (serif) | Traditional / corporate roles |
| **Modern** | Two-column with dark left sidebar (contact + skills) | DM Sans (sans-serif) | Tech / design-forward roles |
| **Minimal** | Single column, light weight, generous spacing | Georgia (serif) | Clean, content-first resumes |

Every template honors the live **accent color** and **font size** settings, renders only the
sections that contain data, marks capstone projects with a ⭐, and falls back to `Present`
for any blank end date.

---

## Job Description Scanner

Implemented in [src/components/JDExtractor.jsx](src/components/JDExtractor.jsx) with the
extraction logic in [src/utils/bulletEnhancer.js](src/utils/bulletEnhancer.js)
(`extractJDKeywords`).

**Flow:**

```
Paste JD text ──▶ extractJDKeywords() ──▶ top 18 keywords
                                              │
              ┌───────────────────────────────┴───────────────────────────┐
              ▼                                                             ▼
   ✅ Already in your resume                                   ❌ Missing from resume
   (highlighted green)                                         (one-click "+ Add" to skills)
```

**How extraction works:**

1. **Bigram detection first** — multi-word phrases (e.g. `machine learning`, `rest api`,
   `ci/cd`, `power bi`) are matched and counted before tokenization so they survive intact.
2. **Tokenization** — remaining text is split into single words.
3. **Filtering** — drops stopwords, pure numbers, and tokens shorter than 3 characters.
4. **Ranking** — terms sorted by frequency (descending), with an alphabetical tie-break.
5. **Top 18** unique terms are returned, with bigram placeholders restored to their phrases.

Extracted keywords also light up matching skill chips elsewhere in the app via the shared
`jdKeywords` state.

---

## Bullet Point Enhancer

Implemented in [src/utils/bulletEnhancer.js](src/utils/bulletEnhancer.js) (`enhanceBullet`).

The enhancer transforms weak bullet phrasing into recruiter-friendly, metric-backed
statements:

| Input phrase | Enhanced verb |
| --- | --- |
| was responsible for… | **Managed**… |
| worked on… | **Engineered**… |
| helped with… | **Collaborated on**… |
| used… | **Leveraged**… |
| created… | **Architected**… |
| improved… | **Optimized**… |
| fixed… | **Resolved**… |

> The replacement table contains 17 mappings, matched longest-prefix-first so specific
> phrases ("worked with") win over substrings ("worked on").

After verb replacement it:

1. **Capitalizes** the first character.
2. **Appends a quantified metric** (e.g. *", improving efficiency by ~25%"*) **only if the
   bullet contains no digit already**, so existing numbers are never doubled up.

There is also a `generateSummary(resumeData)` helper (used by **Auto-Generate Summary**) that
assembles a three-sentence professional summary from your name, degree, target role, most
recent company, and top three technical skills — with graceful fallbacks for missing fields.

---

## Resume Checklist

Implemented in [src/components/ChecklistPanel.jsx](src/components/ChecklistPanel.jsx), backed
by `getCompletionChecklist` in [src/utils/atsScorer.js](src/utils/atsScorer.js).

The checklist tracks **11 readiness items**:

| # | Item | Done when… |
| --: | --- | --- |
| 1 | Full name entered | `personal.name` is non-empty |
| 2 | Email address added | `personal.email` is non-empty |
| 3 | Phone number added | `personal.phone` is non-empty |
| 4 | LinkedIn URL added | `personal.linkedin` is non-empty |
| 5 | GitHub URL added | `personal.github` is non-empty |
| 6 | Summary is 40+ words | summary word count ≥ 40 |
| 7 | At least 1 experience entry | `experience.length ≥ 1` |
| 8 | Experience has 3+ bullet points total | total non-empty bullets ≥ 3 |
| 9 | 5+ technical skills listed | `skills.technical.length ≥ 5` |
| 10 | At least 1 project added | `projects.length ≥ 1` |
| 11 | At least 1 certification added | `certifications.length ≥ 1` |

The same checklist drives the **Profile Completion** bar in the sidebar
(`completed ÷ 11 × 100`).

---

## Auto Save System

Implemented in [src/context/ResumeContext.jsx](src/context/ResumeContext.jsx).

```
User types ──▶ resumeData changes ──▶ useEffect fires
                                          │
                                          ▼
                          clear any pending save timer
                                          │
                                          ▼
                     setTimeout( save, 1500ms )  ◀── debounce
                                          │
                              (no new edits for 1.5s)
                                          ▼
              localStorage.setItem('ats_resume_data', JSON)  +  setLastSaved(now)
```

- **Debounced**: writes only fire 1.5 seconds (`AUTOSAVE_DELAY`) after the last edit, so rapid
  typing doesn't thrash `localStorage`.
- **Skips first render**: an `isMountedRef` guard prevents an unnecessary write immediately
  after hydration.
- **Resilient**: write/read failures (e.g. private-mode quota errors) are caught and logged
  without crashing the app.
- **Visible**: the sidebar footer shows `💾 Saved 12s ago` (relative time) or
  `Not saved yet`.

---

## Tech Stack

| Layer | Technology | Version | Notes |
| --- | --- | --- | --- |
| UI library | [React](https://react.dev) | ^18.2.0 | Function components + hooks |
| DOM renderer | react-dom | ^18.2.0 | `createRoot` concurrent entry |
| Tooling | [Create React App](https://create-react-app.dev) (`react-scripts`) | 5.0.1 | Dev server, build, Babel, webpack |
| Icons | [lucide-react](https://lucide.dev) | ^0.383.0 | Icon set dependency |
| State | React Context + Hooks | built-in | No Redux/MobX — single provider |
| Persistence | Browser `localStorage` | native | No backend |
| Styling | Inline styles + CSS variables | native | Design tokens in `public/index.html` |
| Fonts | Google Fonts (DM Serif Display, DM Sans) | — | Loaded in `index.html` |

> **No backend.** This is a fully client-side SPA. Nothing is sent over the network except
> the static assets and Google Fonts.

---

## Project Structure

```
ats-resume-builder/
├── package.json                      # Dependencies, scripts, browserslist
├── public/
│   └── index.html                    # HTML shell, CSS variables, print styles, fonts
└── src/
    ├── index.js                      # React entry point — mounts <App> in <ResumeProvider>
    ├── App.jsx                       # Top-level 3-panel layout + header + template/zoom controls
    ├── context/
    │   └── ResumeContext.jsx         # Global state, CRUD actions, auto-save, localStorage hydrate
    ├── utils/
    │   ├── atsScorer.js              # KEYWORD_SETS, scoreATS(), getCompletionChecklist()
    │   └── bulletEnhancer.js         # enhanceBullet(), generateSummary(), extractJDKeywords()
    └── components/
        ├── UI.jsx                    # Reusable primitives: Input, Textarea, Select, ChipInput,
        │                             #   SectionCard, EntryCard, Toggle, Divider
        ├── ATSPanel.jsx              # Left sidebar: score ring, keyword chips, nav, completion bar
        ├── ChecklistPanel.jsx        # Floating 11-item completion checklist overlay
        ├── JDExtractor.jsx           # Floating job-description keyword scanner overlay
        ├── ResumeForm/
        │   └── index.jsx             # Center editor — all 8 section forms
        └── ResumePreview/
            └── index.jsx             # Right preview — Classic / Modern / Minimal templates
```

---

## Screenshots

> Replace the placeholder paths below with real captures (recommended location: `docs/screenshots/`).

| View | Screenshot |
| --- | --- |
| Full three-panel workspace | `![Workspace](docs/screenshots/workspace.png)` |
| ATS score ring & keyword chips | `![ATS Sidebar](docs/screenshots/ats-sidebar.png)` |
| Classic template preview | `![Classic Template](docs/screenshots/template-classic.png)` |
| Modern template preview | `![Modern Template](docs/screenshots/template-modern.png)` |
| Minimal template preview | `![Minimal Template](docs/screenshots/template-minimal.png)` |
| Job Description Scanner | `![JD Scanner](docs/screenshots/jd-scanner.png)` |
| Resume Checklist | `![Checklist](docs/screenshots/checklist.png)` |
| Print / PDF output | `![PDF Export](docs/screenshots/pdf-export.png)` |

---

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/ats-resume-builder.git

# 2. Enter the project directory
cd ats-resume-builder

# 3. Install dependencies
npm install
```

> Platform-specific, copy-paste setup guides are available:
> - 🪟 **Windows** → [WINDOWS_SETUP.md](WINDOWS_SETUP.md)
> - 🍎 **macOS** → [MACOS_SETUP.md](MACOS_SETUP.md)

---

## Environment Requirements

| Requirement | Recommended | Minimum |
| --- | --- | --- |
| Node.js | 18.x or 20.x **LTS** | 16.x |
| npm | 9.x or 10.x | 8.x |
| Disk space | ~400 MB (for `node_modules`) | — |
| Browser | Latest Chrome / Edge / Firefox / Safari | Any modern evergreen browser |
| OS | Windows 10/11, macOS 12+, Linux | — |

Check your versions:

```bash
node -v
npm -v
```

---

## Running Locally

```bash
npm start
```

This launches the Create React App dev server with hot reloading. By default it serves on:

```
http://localhost:3000
```

Your browser should open automatically. Edit any file under `src/` and the page reloads
instantly.

---

## Production Build

```bash
npm run build
```

This produces an optimized, minified, static bundle in the **`build/`** directory:

- Hashed asset filenames for long-term caching
- Tree-shaken and minified JS/CSS
- Ready to deploy to any static host

To preview the production build locally, serve the `build/` folder with any static server:

```bash
# Option A — npx serve (no install)
npx serve -s build

# Option B — Python (if installed)
cd build && python3 -m http.server 5000
```

---

## Print / PDF Export

The app uses the **browser's native print pipeline** — no PDF library, no server rendering.

**How it works:**

1. The **🖨 Print PDF** button (top-right of the preview panel) calls `window.print()`.
2. A `@media print` rule in [public/index.html](public/index.html#L65) hides **everything**
   except the element with `id="resume-preview-print"`.
3. The preview element is fixed to the top-left, given a white background and a `0.5in`
   margin, and set to `11pt`, producing a clean single-document layout.

```
@media print {
  body * { visibility: hidden; }
  #resume-preview-print,
  #resume-preview-print * { visibility: visible; }
  #resume-preview-print { position: fixed; top: 0; left: 0; width: 100%;
                          background: white; margin: 0.5in; font-size: 11pt; }
}
```

**To export a PDF:**

1. Click **🖨 Print PDF**.
2. In the print dialog, choose **Save as PDF** as the destination.
3. Set margins to **Default** and disable "Headers and footers" for the cleanest result.
4. Save.

> 💡 For best ATS parsing, keep the resume to **one page** and ensure all text is selectable
> (it always is here — the preview is real text, not an image).

---

## ATS Score Calculation Logic

> Source of truth: `scoreATS(resumeData, targetRole)` in
> [src/utils/atsScorer.js](src/utils/atsScorer.js).

The score is the sum of three components, clamped to a maximum of 100 and rounded.

### A. Keyword Match — up to 50 points

1. Every meaningful string/number in `resumeData` is flattened into one lowercase blob.
2. For each keyword in the target role's `KEYWORD_SETS` entry:
   - If found in the blob → added to **matched**, and **+2 points** (capped at 50).
   - If not found → added to **missing**.

```
keywordPoints = min(50, matchedKeywords × 2)
```

### B. Section Completeness — up to 30 points

| Condition | Points |
| --- | ---: |
| All of name, email, phone, location, linkedin, github filled | +6 |
| Summary word count ≥ 40 | +7 |
| At least one experience entry with **3+ non-empty bullets** | +8 |
| 5+ technical skills | +5 |
| At least one project with a description **longer than 20 chars** | +4 |
| **Subtotal** | **30** |

### C. Format Quality — up to 20 points

| Condition | Points |
| --- | ---: |
| Email matches `something@domain.tld` | +3 |
| Phone contains 10 digits (after stripping non-digits) | +2 |
| LinkedIn URL present | +4 |
| GitHub URL present | +4 |
| Summary present and does **not** start with "I " | +2 |
| 3+ bullets begin with a capitalized action verb (not "I"/"the") | +5 |
| **Subtotal** | **20** |

### Final Score & Tiers

```
score = min(100, round(A + B + C))
```

| Score range | Tier | Indicator |
| --- | --- | --- |
| 80 – 100 | ATS Ready! | 🏆 (accent) |
| 60 – 79 | Strong | ✅ (green) |
| 40 – 59 | Needs Work | ⚠️ (amber) |
| 0 – 39 | Weak | ❌ (red) |

> When the score drops below **40**, a red warning banner appears above the preview prompting
> the user to add keywords and complete sections.

---

## Folder Architecture Explanation

The project follows a small, conventional, feature-light CRA layout. Each directory has a
clear single responsibility:

| Path | Responsibility |
| --- | --- |
| `public/` | Static HTML shell. Holds global CSS variables (design tokens), the print stylesheet, and Google Fonts links. Nothing here is processed by webpack except `index.html`. |
| `src/index.js` | Application entry point. Creates the React root and wraps `<App>` in `<ResumeProvider>` so global state is available everywhere. |
| `src/App.jsx` | The shell layout: a flex container with the ATS sidebar (left), the editing surface (center), and the preview panel (right). Owns the template tabs, zoom controls, print button, and the low-score warning banner. |
| `src/context/` | The single global store. `ResumeContext.jsx` defines the data shape, all CRUD actions, UI flags, auto-save, and localStorage hydration. |
| `src/utils/` | Pure, framework-agnostic logic with **no React dependency**: ATS scoring, the completion checklist, bullet enhancement, summary generation, and JD keyword extraction. These are easy to unit test in isolation. |
| `src/components/` | Presentational and container components. `UI.jsx` holds reusable form primitives; the rest are feature panels and the form/preview composites. |

**Design principle:** *logic in `utils/`, state in `context/`, presentation in `components/`.*
This keeps the scoring and parsing rules testable and decoupled from rendering.

---

## State Management Architecture

State is managed entirely with **React Context + hooks** — no external state library.

```
                         ┌───────────────────────────────────┐
                         │          ResumeProvider            │
                         │   (src/context/ResumeContext.jsx)  │
                         │                                    │
                         │  resumeData ............ persisted │
                         │  activeTab / activeTemplate        │
                         │  zoom / showJD / showChecklist     │  UI-only
                         │  lastSaved / jdKeywords            │
                         │                                    │
                         │  + CRUD actions (memoized)         │
                         └───────────────┬────────────────────┘
                                         │ useResume()
        ┌────────────────────────────────┼─────────────────────────────────┐
        ▼                ▼                ▼               ▼                  ▼
    ATSPanel        ResumeForm      ResumePreview     JDExtractor      ChecklistPanel
   (score ring,   (8 section       (3 templates)     (JD scanner)     (11-item list)
    keywords,      forms, CRUD,
    nav, bar)      enhancer)
```

### What lives in the store

| Category | Keys | Persisted? |
| --- | --- | --- |
| **Resume data** | `resumeData` (personal, education, experience, projects, skills, certifications, extras, settings) | ✅ Yes (localStorage) |
| **UI state** | `activeTab`, `activeTemplate`, `zoom`, `showJD`, `showChecklist`, `jdKeywords`, `lastSaved` | ❌ No (intentionally ephemeral) |

### Update patterns

- **Immutable updates** everywhere — every action returns a new object/array via the
  functional `setResumeData(prev => …)` form.
- **Stable identities** — list items (education, experience, projects, certifications) carry a
  unique `id` (`crypto.randomUUID()` with a timestamp fallback) so React keys are stable and
  updates/removals are targeted.
- **Memoized actions** — all CRUD callbacks are wrapped in `useCallback` so consumers don't
  re-render unnecessarily.
- **Derived data** — the ATS score and checklist are computed with `useMemo` from
  `resumeData`, never stored. They recompute only when inputs change.

### Action surface (selected)

```
Personal/Skills/Settings/Extras:  updatePersonal, updateSkills, updateSettings, updateExtras
Education:                         addEducation, updateEducation, removeEducation
Experience:                        addExperience, updateExperience, removeExperience,
                                   addBullet, updateBullet, removeBullet
Projects:                          addProject, updateProject, removeProject
Certifications:                    addCertification, updateCertification, removeCertification
Global:                            resetAll
```

---

## Local Storage Persistence

| Property | Value |
| --- | --- |
| Storage key | `ats_resume_data` |
| Format | `JSON.stringify(resumeData)` |
| Write trigger | Debounced 1.5s after any `resumeData` change |
| Read trigger | Once, on mount (hydration) |
| Scope | Per-browser, per-origin |

### Hydration (on load)

On mount, the provider reads `localStorage`, parses it, and **merges it onto the defaults**.
This is important for forward-compatibility: if you later add a new field to the data shape,
existing saved resumes won't break — missing keys fall back to their defaults, and arrays are
defensively coerced to arrays.

```
localStorage["ats_resume_data"]  ──parse──▶  merge over defaults  ──▶  setResumeData
        (if corrupt/missing → keep defaults, log the error)
```

### Reset

The **Reset All Data** button (Settings → Danger Zone, with a confirm step) calls `resetAll()`,
which clears state back to defaults, removes the `localStorage` key, and clears the saved
indicator.

### Privacy note

Because data lives only in your browser's `localStorage`, it is **never transmitted anywhere**.
Clearing your browser data, using a different browser, or using private/incognito mode will
not carry your resume over.

---

## Customization Guide

Everything is data-driven and centralized, so common customizations are quick.

### Add or edit a target role's keywords
Edit `KEYWORD_SETS` in [src/utils/atsScorer.js](src/utils/atsScorer.js):

```js
export const KEYWORD_SETS = {
  "Your New Role": ["keyword one", "keyword two", /* … */],
  // existing roles…
};
```

Then add the role to the dropdown in `TARGET_ROLES` inside
[src/components/ResumeForm/index.jsx](src/components/ResumeForm/index.jsx).

### Tune the scoring weights
Adjust the point values in `scoreATS()` (keyword `+2`/cap `50`, the section `+6/+7/+8/+5/+4`,
the format `+3/+2/+4/+4/+2/+5`) in [src/utils/atsScorer.js](src/utils/atsScorer.js).

### Change the score tiers / colors
Edit the `TIERS` array in [src/utils/atsScorer.js](src/utils/atsScorer.js).

### Add bullet-enhancer phrases or metrics
Extend `REPLACEMENTS` or `METRIC_SUFFIXES` in
[src/utils/bulletEnhancer.js](src/utils/bulletEnhancer.js).

### Tune JD extraction
Add domain bigrams to `BIGRAMS` or noise words to `STOPWORDS` in
[src/utils/bulletEnhancer.js](src/utils/bulletEnhancer.js).

### Theme the editor UI
Edit the CSS variables under `:root` in [public/index.html](public/index.html#L20) (background
colors, accent, success/warning/danger, fonts, radius).

### Add a new resume template
Add a new template component in
[src/components/ResumePreview/index.jsx](src/components/ResumePreview/index.jsx), then register
it in the `TEMPLATES` array in [src/App.jsx](src/App.jsx#L21) and in the `activeTemplate`
switch at the bottom of the preview file.

### Adjust auto-save timing
Change `AUTOSAVE_DELAY` (milliseconds) in
[src/context/ResumeContext.jsx](src/context/ResumeContext.jsx#L11).

---

## Deployment Guide

The app builds to fully static assets, so it deploys to any static host. Build first:

```bash
npm run build
```

### Vercel

```bash
npm i -g vercel
vercel            # follow prompts; framework auto-detected as Create React App
vercel --prod     # promote to production
```

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --dir=build            # draft URL
netlify deploy --dir=build --prod     # production
```

Or set in the Netlify UI: **Build command** `npm run build`, **Publish directory** `build`.

### GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:

```json
{
  "homepage": "https://<your-username>.github.io/ats-resume-builder",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

Then:

```bash
npm run deploy
```

### Any static server / Docker / S3

Upload the contents of `build/` to your host (S3 + CloudFront, Nginx, Apache, Cloudflare
Pages, etc.). Because routing is client-side and single-page, configure your host to serve
`index.html` as the fallback for unknown paths.

| Host | Build command | Publish dir | SPA fallback |
| --- | --- | --- | --- |
| Vercel | `npm run build` | `build` | automatic |
| Netlify | `npm run build` | `build` | add `_redirects: /* /index.html 200` |
| GitHub Pages | `npm run build` | `build` | via `gh-pages` |
| S3 + CloudFront | `npm run build` | `build` | set error doc to `index.html` |

---

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `npm start` fails immediately | Stale or partial `node_modules` | `rm -rf node_modules package-lock.json && npm install` |
| Port 3000 already in use | Another process on 3000 | `PORT=3001 npm start` (macOS/Linux) — see platform guides for Windows |
| Blank white page | JS disabled or build error | Enable JavaScript; check the browser console for errors |
| Resume didn't persist | Private/incognito mode or cleared storage | Use a normal window; `localStorage` is disabled or wiped in private mode |
| Score stays at 0 | No target role keywords matched yet | Pick a target role in **Settings**, add relevant skills/experience |
| Print includes the whole app | Print triggered outside the in-app button | Use the in-app **🖨 Print PDF** button so the print stylesheet applies |
| Fonts look wrong | Offline / Google Fonts blocked | Connect to the internet, or self-host the fonts in `public/` |
| Changes don't hot-reload | Dev server in a bad state | Stop and restart `npm start` |
| `crypto.randomUUID is not a function` | Very old browser | The code already falls back to a timestamp-based id; update your browser for best results |

For OS-specific issues (execution policy, PATH, permissions, firewall, npm cache), see
[WINDOWS_SETUP.md](WINDOWS_SETUP.md) and [MACOS_SETUP.md](MACOS_SETUP.md).

---

## Future Enhancements

- [ ] **Multiple resume profiles** — save and switch between several tailored resumes.
- [ ] **JSON / Markdown import & export** for portability and backup.
- [ ] **Direct PDF generation** (e.g. via a headless renderer) for pixel-perfect output.
- [ ] **Custom keyword sets** definable from the UI without editing code.
- [ ] **More templates** and per-template section ordering.
- [ ] **Drag-and-drop reordering** of experience, projects, and sections.
- [ ] **Cover letter builder** sharing the same data and scoring.
- [ ] **i18n / localization** of the interface.
- [ ] **Accessibility audit** and full keyboard-navigation pass.
- [ ] **Unit tests** for `atsScorer` and `bulletEnhancer`, plus component tests.
- [ ] **Dark/light theme toggle** for the editor chrome.

---

## License

Released under the **MIT License**. You are free to use, modify, and distribute this software
with attribution. See the `LICENSE` file for the full text.

```
MIT License — Copyright (c) 2026 Anshuman Kumar Singh
```

---

## Author

**Author: Anshuman Kumar Singh**
