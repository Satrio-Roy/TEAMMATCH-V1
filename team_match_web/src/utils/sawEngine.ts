import type { StudentProfile, Project, CriterionConfig, RecommendationResult } from '../types';

export const defaultCriteria: CriterionConfig[] = [
  { key: 'skill_match', label: 'Kecocokan Keahlian (Skill Match)', weight: 0.30, type: 'benefit' },
  { key: 'interest_match', label: 'Kecocokan Minat / Topik', weight: 0.20, type: 'benefit' },
  { key: 'study_program_match', label: 'Kesesuaian Program Studi', weight: 0.15, type: 'benefit' },
  { key: 'availability', label: 'Ketersediaan Waktu / Komitmen', weight: 0.15, type: 'benefit' },
  { key: 'experience', label: 'Pengalaman & Portofolio', weight: 0.10, type: 'benefit' },
  { key: 'gpa', label: 'Indeks Prestasi Kumulatif (IPK)', weight: 0.10, type: 'benefit' },
];

export const defaultWeightPresets: Record<string, Record<string, number>> = {
  'Standar Berimbang': {
    skill_match: 0.30,
    interest_match: 0.20,
    study_program_match: 0.15,
    availability: 0.15,
    experience: 0.10,
    gpa: 0.10,
  },
  'Fokus Akademik / Lomba Ilmiah': {
    gpa: 0.35,
    skill_match: 0.25,
    interest_match: 0.15,
    study_program_match: 0.10,
    experience: 0.10,
    availability: 0.05,
  },
  'Fokus Pengalaman / Portofolio': {
    experience: 0.30,
    skill_match: 0.30,
    interest_match: 0.15,
    availability: 0.15,
    gpa: 0.05,
    study_program_match: 0.05,
  },
  'Fokus Keahlian Teknis': {
    skill_match: 0.45,
    experience: 0.20,
    interest_match: 0.15,
    availability: 0.10,
    gpa: 0.05,
    study_program_match: 0.05,
  },
};

export function isPortfolioCountedInSaw(status?: string): boolean {
  const normalized = (status || '').trim().toLowerCase();
  if (!normalized) return true;
  if (
    [
      'revision',
      'revisi',
      'revision_required',
      'needs_revision',
      'perlu_revisi',
      'rejected',
      'ditolak',
    ].includes(normalized)
  ) {
    return false;
  }
  return ['verified', 'terverifikasi', 'approved', 'pending', 'menunggu'].includes(normalized);
}

export function computeRawScores(candidate: StudentProfile, project: Project): Record<string, number> {
  // 1. C1: Skill Match
  let skillScore = 0.0;
  if (!project.requiredSkills || project.requiredSkills.length === 0) {
    skillScore = 1.0;
  } else {
    const candidateSkillsLower = new Set(candidate.skills.map((s) => s.toLowerCase().trim()));
    const projectSkillsLower = project.requiredSkills.map((s) => s.toLowerCase().trim());
    const matchedCount = projectSkillsLower.filter((s) => candidateSkillsLower.has(s)).length;
    skillScore = matchedCount / projectSkillsLower.length;
  }

  // 2. C2: Interest Match
  let interestScore = 0.2;
  const projectKeywords = [
    project.category.toLowerCase(),
    ...project.title.toLowerCase().split(' '),
  ];
  for (const interest of candidate.interests) {
    const intLower = interest.toLowerCase();
    if (projectKeywords.some((kw) => kw.includes(intLower) || intLower.includes(kw))) {
      interestScore += 0.4;
    }
  }
  interestScore = Math.min(1.0, interestScore);

  // 3. C3: Study Program Match
  let programScore = 0.3;
  const candidateProgramLower = candidate.studyProgram.toLowerCase().trim();
  if (project.targetPrograms && project.targetPrograms.some((prog) => prog.toLowerCase().trim() === candidateProgramLower)) {
    programScore = 1.0;
  }

  // 4. C4: Availability
  let availabilityScore = 0.5;
  switch (candidate.availability.toLowerCase()) {
    case 'tersedia':
      availabilityScore = 1.0;
      break;
    case 'terbatas':
      availabilityScore = 0.6;
      break;
    case 'sibuk':
      availabilityScore = 0.2;
      break;
    default:
      availabilityScore = 0.5;
  }

  // 5. C5: Experience & Portfolio — hanya menghitung portofolio terverifikasi & menunggu verifikasi (revisi tidak dihitung)
  const eligiblePortfolioItems = (candidate.portfolioItems || []).filter((item) =>
    isPortfolioCountedInSaw(item.verificationStatus)
  );
  let verificationBonus = 0.0;
  if (candidate.portfolioVerificationStatus === 'verified') {
    verificationBonus = 0.35;
  } else if (candidate.portfolioVerificationStatus === 'pending') {
    verificationBonus = 0.15;
  }
  const projectExp = (candidate.projectCount || 0) * 0.2;
  const portfolioExp =
    ((candidate.portfolioLinks ? candidate.portfolioLinks.length : 0) +
      eligiblePortfolioItems.length) *
    0.1;
  const experienceScore = Math.min(1.0, 0.2 + projectExp + portfolioExp + verificationBonus);

  // 6. C6: GPA
  const gpaScore = Math.min(1.0, Math.max(0.0, (candidate.gpa || 0) / 4.0));

  return {
    skill_match: skillScore,
    interest_match: interestScore,
    study_program_match: programScore,
    availability: availabilityScore,
    experience: experienceScore,
    gpa: gpaScore,
  };
}

export function rankCandidates(
  candidates: StudentProfile[],
  project: Project,
  customCriteria?: CriterionConfig[]
): RecommendationResult[] {
  if (!candidates || candidates.length === 0) return [];

  const activeCriteria = customCriteria || defaultCriteria.map((c) => ({
    ...c,
    weight: project.criteriaWeights?.[c.key] ?? c.weight,
  }));

  const rawMatrix: Record<string, Record<string, number>> = {};
  for (const c of candidates) {
    rawMatrix[c.id] = computeRawScores(c, project);
  }

  const maxPerCriterion: Record<string, number> = {};
  const minPerCriterion: Record<string, number> = {};

  for (const crit of activeCriteria) {
    let maxVal = 0.0;
    let minVal = Infinity;
    for (const c of candidates) {
      const val = rawMatrix[c.id]?.[crit.key] ?? 0.0;
      if (val > maxVal) maxVal = val;
      if (val < minVal) minVal = val;
    }
    maxPerCriterion[crit.key] = maxVal === 0 ? 1.0 : maxVal;
    minPerCriterion[crit.key] = minVal === Infinity ? 0.0 : minVal;
  }

  const results: RecommendationResult[] = [];

  for (const c of candidates) {
    const raw = rawMatrix[c.id];
    const normalized: Record<string, number> = {};
    const contributions: Record<string, number> = {};
    let totalScore = 0.0;

    for (const crit of activeCriteria) {
      const x = raw[crit.key] ?? 0.0;
      let r = 0.0;
      if (crit.type === 'benefit') {
        const max = maxPerCriterion[crit.key];
        r = max > 0 ? x / max : 0.0;
      } else {
        const min = minPerCriterion[crit.key];
        r = x > 0 ? min / x : 0.0;
      }
      normalized[crit.key] = r;
      const weighted = r * crit.weight;
      contributions[crit.key] = weighted;
      totalScore += weighted;
    }

    const matchedSkills = c.skills.filter((skill) =>
      project.requiredSkills?.some((req) => req.toLowerCase().trim() === skill.toLowerCase().trim())
    );

    results.push({
      student: c,
      score: totalScore,
      matchPercentage: Math.min(100, Math.round(totalScore * 100)),
      criterionContributions: contributions,
      rawValues: raw,
      normalizedValues: normalized,
      matchedSkills,
    });
  }

  return results.sort((a, b) => b.score - a.score);
}
