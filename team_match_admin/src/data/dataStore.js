import {
  STORAGE_KEYS,
  DEFAULT_PROJECTS,
  DEFAULT_STUDENTS,
  DEFAULT_COMPETITIONS,
  DEFAULT_SAW_WEIGHTS,
  DEFAULT_ACTIVITY_LOGS,
  DEFAULT_BROADCASTS,
} from './mockData.js';

export function initLocalStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(DEFAULT_PROJECTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(DEFAULT_STUDENTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.COMPETITIONS)) {
    localStorage.setItem(STORAGE_KEYS.COMPETITIONS, JSON.stringify(DEFAULT_COMPETITIONS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.SAW_WEIGHTS)) {
    localStorage.setItem(STORAGE_KEYS.SAW_WEIGHTS, JSON.stringify(DEFAULT_SAW_WEIGHTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOGS)) {
    localStorage.setItem(STORAGE_KEYS.ACTIVITY_LOGS, JSON.stringify(DEFAULT_ACTIVITY_LOGS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BROADCASTS)) {
    localStorage.setItem(STORAGE_KEYS.BROADCASTS, JSON.stringify(DEFAULT_BROADCASTS));
  }
}

export function loadProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return raw ? JSON.parse(raw) : DEFAULT_PROJECTS;
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
}

export function loadStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    return raw ? JSON.parse(raw) : DEFAULT_STUDENTS;
  } catch {
    return DEFAULT_STUDENTS;
  }
}

export function saveStudents(students) {
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
}

export function loadCompetitions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPETITIONS);
    return raw ? JSON.parse(raw) : DEFAULT_COMPETITIONS;
  } catch {
    return DEFAULT_COMPETITIONS;
  }
}

export function saveCompetitions(competitions) {
  localStorage.setItem(STORAGE_KEYS.COMPETITIONS, JSON.stringify(competitions));
}

export function loadSawWeights() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAW_WEIGHTS);
    return raw ? JSON.parse(raw) : DEFAULT_SAW_WEIGHTS;
  } catch {
    return DEFAULT_SAW_WEIGHTS;
  }
}

export function saveSawWeights(weights) {
  localStorage.setItem(STORAGE_KEYS.SAW_WEIGHTS, JSON.stringify(weights));
}

export function loadActivityLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOGS);
    return raw ? JSON.parse(raw) : DEFAULT_ACTIVITY_LOGS;
  } catch {
    return DEFAULT_ACTIVITY_LOGS;
  }
}

export function saveActivityLogs(logs) {
  localStorage.setItem(STORAGE_KEYS.ACTIVITY_LOGS, JSON.stringify(logs));
}

export function loadBroadcasts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BROADCASTS);
    return raw ? JSON.parse(raw) : DEFAULT_BROADCASTS;
  } catch {
    return DEFAULT_BROADCASTS;
  }
}

export function saveBroadcasts(broadcasts) {
  localStorage.setItem(STORAGE_KEYS.BROADCASTS, JSON.stringify(broadcasts));
  // Sync to general tm_broadcasts for web student app if present
  try {
    localStorage.setItem('tm_broadcasts', JSON.stringify(broadcasts));
  } catch {}
}

export function resetAllMockData() {
  localStorage.removeItem(STORAGE_KEYS.PROJECTS);
  localStorage.removeItem(STORAGE_KEYS.STUDENTS);
  localStorage.removeItem(STORAGE_KEYS.COMPETITIONS);
  localStorage.removeItem(STORAGE_KEYS.SAW_WEIGHTS);
  localStorage.removeItem(STORAGE_KEYS.ACTIVITY_LOGS);
  localStorage.removeItem(STORAGE_KEYS.BROADCASTS);
  initLocalStorage();
}

/**
 * SPK SAW Calculation Engine
 * Formula:
 * Normalisasi benefit: r_ij = x_ij / max(x_j)
 * Nilai preferensi: V_i = sum(w_j * r_ij)
 */
export function calculateSawRanking(projects, students, projectId, customWeights = null) {
  const weights = customWeights || loadSawWeights();
  const targetProject = projects.find(p => p.id === projectId) || projects[0];
  if (!targetProject) return [];

  const candidates = students.map(student => {
    // C1: Skill Match (0 - 1)
    const reqSkills = targetProject.requiredSkills || [];
    const matchedSkills = student.skills.filter(s => reqSkills.includes(s)).length;
    const c1 = reqSkills.length > 0 ? (matchedSkills / reqSkills.length) : 0.5;

    // C2: Interest Match (0 - 1)
    const cat = (targetProject.category || '').toLowerCase();
    const c2 = student.interests.some(i => i.toLowerCase().includes(cat) || cat.includes(i.toLowerCase())) ? 1.0 : 0.4;

    // C3: Study Program Match (0 - 1)
    const c3 = (student.prodi === targetProject.prodi) ? 1.0 : 0.7;

    // C4: Availability (0 - 1)
    const c4 = (student.statusTeam === 'Belum Ada Tim') ? 1.0 : (student.availability === 'Tersedia' ? 0.6 : 0.2);

    // C5: Experience / Project Count (Normalized to 1 - 5, Full 1.0 if Verified by Admin)
    const baseC5 = Math.min(student.projectCount || 0, 5) / 5;
    const c5 = student.portfolioVerification?.status === 'verified' ? 1.0 : baseC5;

    // C6: GPA (Normalized to 4.0)
    const c6 = student.gpa / 4.0;

    return {
      student,
      raw: { c1, c2, c3, c4, c5, c6 }
    };
  });

  const maxVals = {
    c1: Math.max(...candidates.map(c => c.raw.c1), 0.01),
    c2: Math.max(...candidates.map(c => c.raw.c2), 0.01),
    c3: Math.max(...candidates.map(c => c.raw.c3), 0.01),
    c4: Math.max(...candidates.map(c => c.raw.c4), 0.01),
    c5: Math.max(...candidates.map(c => c.raw.c5), 0.01),
    c6: Math.max(...candidates.map(c => c.raw.c6), 0.01)
  };

  const rankedResults = candidates.map(item => {
    const r = {
      c1: item.raw.c1 / maxVals.c1,
      c2: item.raw.c2 / maxVals.c2,
      c3: item.raw.c3 / maxVals.c3,
      c4: item.raw.c4 / maxVals.c4,
      c5: item.raw.c5 / maxVals.c5,
      c6: item.raw.c6 / maxVals.c6
    };

    const finalScore = (
      r.c1 * weights.skill_match +
      r.c2 * weights.interest_match +
      r.c3 * weights.study_program_match +
      r.c4 * weights.availability +
      r.c5 * weights.experience +
      r.c6 * weights.gpa
    );

    return {
      student: item.student,
      normalized: r,
      score: Math.round(finalScore * 1000) / 1000,
      scorePercent: Math.round(finalScore * 100)
    };
  });

  rankedResults.sort((a, b) => b.score - a.score);
  return rankedResults;
}
