import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';

const STORAGE_KEY = 'ats_resume_data';
const AUTOSAVE_DELAY = 1500;

const defaultResumeData = {
  personal: {
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
    summary: '',
  },
  education: [],
  experience: [],
  projects: [],
  skills: {
    technical: [],
    tools: [],
    soft: [],
    languages: [],
  },
  certifications: [],
  extras: {
    volunteer: '',
    publications: '',
    spokenLanguages: '',
    hobbies: '',
  },
  settings: {
    targetRole: 'Software Engineer',
    fontSize: 'medium',
    accentColor: '#00d4ff',
  },
};

// Generate a fresh, deeply-cloned copy of the defaults so resets never
// share references with the live state object.
const makeDefaultResumeData = () => ({
  personal: { ...defaultResumeData.personal },
  education: [],
  experience: [],
  projects: [],
  skills: {
    technical: [],
    tools: [],
    soft: [],
    languages: [],
  },
  certifications: [],
  extras: { ...defaultResumeData.extras },
  settings: { ...defaultResumeData.settings },
});

const newId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID.
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

const makeEducationItem = () => ({
  id: newId(),
  degree: '',
  major: '',
  institution: '',
  startYear: '',
  endYear: '',
  gpa: '',
  coursework: [],
  isCurrent: false,
});

const makeExperienceItem = () => ({
  id: newId(),
  title: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  type: '',
  bullets: [''],
  isCurrent: false,
});

const makeProjectItem = () => ({
  id: newId(),
  name: '',
  techStack: [],
  github: '',
  demo: '',
  description: '',
  isCapstone: false,
});

const makeCertificationItem = () => ({
  id: newId(),
  name: '',
  issuer: '',
  year: '',
  link: '',
  icon: '',
});

export const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(makeDefaultResumeData);

  // UI state — kept separate from resumeData so it is never persisted.
  const [activeTab, setActiveTab] = useState('personal');
  const [activeTemplate, setActiveTemplate] = useState('classic');
  const [zoom, setZoom] = useState(100);
  const [showJD, setShowJD] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [jdKeywords, setJdKeywords] = useState([]);

  // Holds the pending debounce timer for auto-save.
  const saveTimerRef = useRef(null);
  // Skip auto-save on the very first render (before any user edit / after hydrate).
  const isMountedRef = useRef(false);

  // --- Hydrate from localStorage on mount ---
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          // Merge onto defaults so missing/new fields stay well-formed.
          setResumeData({
            ...makeDefaultResumeData(),
            ...parsed,
            personal: {
              ...defaultResumeData.personal,
              ...(parsed.personal || {}),
            },
            skills: {
              ...defaultResumeData.skills,
              ...(parsed.skills || {}),
            },
            extras: {
              ...defaultResumeData.extras,
              ...(parsed.extras || {}),
            },
            settings: {
              ...defaultResumeData.settings,
              ...(parsed.settings || {}),
            },
            education: Array.isArray(parsed.education) ? parsed.education : [],
            experience: Array.isArray(parsed.experience)
              ? parsed.experience
              : [],
            projects: Array.isArray(parsed.projects) ? parsed.projects : [],
            certifications: Array.isArray(parsed.certifications)
              ? parsed.certifications
              : [],
          });
        }
      }
    } catch (err) {
      // Corrupt or unreadable storage — keep defaults.
      // eslint-disable-next-line no-console
      console.error('Failed to load saved resume data:', err);
    }
  }, []);

  // --- Auto-save with 1500ms debounce ---
  useEffect(() => {
    // Don't write on the initial mount render.
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      return undefined;
    }

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
        setLastSaved(new Date());
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to auto-save resume data:', err);
      }
    }, AUTOSAVE_DELAY);

    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, [resumeData]);

  // --- Simple section updaters ---
  const updatePersonal = useCallback((key, val) => {
    setResumeData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [key]: val },
    }));
  }, []);

  const updateSkills = useCallback((cat, arr) => {
    setResumeData((prev) => ({
      ...prev,
      skills: { ...prev.skills, [cat]: arr },
    }));
  }, []);

  const updateSettings = useCallback((key, val) => {
    setResumeData((prev) => ({
      ...prev,
      settings: { ...prev.settings, [key]: val },
    }));
  }, []);

  const updateExtras = useCallback((key, val) => {
    setResumeData((prev) => ({
      ...prev,
      extras: { ...prev.extras, [key]: val },
    }));
  }, []);

  // --- Education CRUD ---
  const addEducation = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, makeEducationItem()],
    }));
  }, []);

  const updateEducation = useCallback((id, key, val) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.map((item) =>
        item.id === id ? { ...item, [key]: val } : item
      ),
    }));
  }, []);

  const removeEducation = useCallback((id) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
  }, []);

  // --- Experience CRUD ---
  const addExperience = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      experience: [...prev.experience, makeExperienceItem()],
    }));
  }, []);

  const updateExperience = useCallback((id, key, val) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === id ? { ...item, [key]: val } : item
      ),
    }));
  }, []);

  const removeExperience = useCallback((id) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
  }, []);

  const updateBullet = useCallback((expId, idx, val) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => {
        if (item.id !== expId) return item;
        const bullets = item.bullets.map((b, i) => (i === idx ? val : b));
        return { ...item, bullets };
      }),
    }));
  }, []);

  const addBullet = useCallback((expId) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === expId
          ? { ...item, bullets: [...item.bullets, ''] }
          : item
      ),
    }));
  }, []);

  const removeBullet = useCallback((expId, idx) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => {
        if (item.id !== expId) return item;
        const bullets = item.bullets.filter((_, i) => i !== idx);
        return { ...item, bullets };
      }),
    }));
  }, []);

  // --- Project CRUD ---
  const addProject = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      projects: [...prev.projects, makeProjectItem()],
    }));
  }, []);

  const updateProject = useCallback((id, key, val) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.map((item) =>
        item.id === id ? { ...item, [key]: val } : item
      ),
    }));
  }, []);

  const removeProject = useCallback((id) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
    }));
  }, []);

  // --- Certification CRUD ---
  const addCertification = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, makeCertificationItem()],
    }));
  }, []);

  const updateCertification = useCallback((id, key, val) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((item) =>
        item.id === id ? { ...item, [key]: val } : item
      ),
    }));
  }, []);

  const removeCertification = useCallback((id) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((item) => item.id !== id),
    }));
  }, []);

  // --- Reset everything ---
  const resetAll = useCallback(() => {
    setResumeData(makeDefaultResumeData());
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Failed to clear saved resume data:', err);
    }
    setLastSaved(null);
  }, []);

  const value = {
    // Data
    resumeData,
    setResumeData,

    // UI state
    activeTab,
    setActiveTab,
    activeTemplate,
    setActiveTemplate,
    zoom,
    setZoom,
    showJD,
    setShowJD,
    showChecklist,
    setShowChecklist,
    lastSaved,
    setLastSaved,
    jdKeywords,
    setJdKeywords,

    // Section updaters
    updatePersonal,
    updateSkills,
    updateSettings,
    updateExtras,

    // Education
    addEducation,
    updateEducation,
    removeEducation,

    // Experience
    addExperience,
    updateExperience,
    removeExperience,
    updateBullet,
    addBullet,
    removeBullet,

    // Projects
    addProject,
    updateProject,
    removeProject,

    // Certifications
    addCertification,
    updateCertification,
    removeCertification,

    // Reset
    resetAll,
  };

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  );
}

export const useResume = () => useContext(ResumeContext);

export default ResumeProvider;
