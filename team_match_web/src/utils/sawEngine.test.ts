import { describe, it, expect } from 'vitest';
import { computeRawScores, rankCandidates, defaultWeightPresets } from './sawEngine';
import type { StudentProfile, Project } from '../types';

describe('sawEngine', () => {
  const mockProject: Project = {
    id: 'proj-1',
    title: 'Sistem Deteksi Hama AI',
    description: 'Proyek IoT dan Computer Vision',
    category: 'IoT & Lingkungan',
    requiredSkills: ['Python', 'TensorFlow', 'IoT'],
    targetPrograms: ['Teknik Informatika', 'Teknik Komputer'],
    targetCohorts: [2022, 2023],
    memberSlots: 4,
    filledSlots: 2,
    ownerId: 'student-1',
    status: 'open',
    deadline: '2026-11-30',
    createdAt: '2026-10-25T10:00:00Z',
    criteriaWeights: {
      skill_match: 0.30,
      interest_match: 0.20,
      study_program_match: 0.15,
      availability: 0.15,
      experience: 0.10,
      gpa: 0.10,
    },
  };

  const candidateA: StudentProfile = {
    id: 'student-2',
    fullName: 'Siti Rahmawati',
    studentNumberMock: '230102002',
    studyProgram: 'Teknik Informatika',
    cohortYear: 2023,
    bio: 'Tertarik dengan Machine Learning',
    gpa: 3.85,
    skills: ['Python', 'TensorFlow', 'React'],
    interests: ['Artificial Intelligence', 'IoT & Lingkungan'],
    availability: 'Tersedia',
    projectCount: 4,
    portfolioLinks: ['https://github.com/sitir'],
  };

  const candidateB: StudentProfile = {
    id: 'student-3',
    fullName: 'Budi Santoso',
    studentNumberMock: '230102003',
    studyProgram: 'Desain Komunikasi Visual',
    cohortYear: 2023,
    bio: 'Desainer UI/UX',
    gpa: 3.20,
    skills: ['Desain UI/UX', 'Figma'],
    interests: ['Desain Grafis'],
    availability: 'Sibuk',
    projectCount: 1,
    portfolioLinks: [],
  };

  it('computes raw scores accurately for candidate matching requirements', () => {
    const rawScoresA = computeRawScores(candidateA, mockProject);

    // 2 out of 3 skills match ('Python', 'TensorFlow') -> 2/3 ≈ 0.6667
    expect(rawScoresA.skill_match).toBeCloseTo(2 / 3, 2);
    // Program matches 'Teknik Informatika' -> 1.0
    expect(rawScoresA.study_program_match).toBe(1.0);
    // Availability is 'Tersedia' -> 1.0
    expect(rawScoresA.availability).toBe(1.0);
    // GPA is 3.85 / 4.0 -> 0.9625
    expect(rawScoresA.gpa).toBeCloseTo(3.85 / 4.0, 2);
  });

  it('ranks higher matching candidate higher than lower matching candidate', () => {
    const rankings = rankCandidates([candidateA, candidateB], mockProject);

    expect(rankings).toHaveLength(2);
    expect(rankings[0].student.id).toBe(candidateA.id);
    expect(rankings[1].student.id).toBe(candidateB.id);
    expect(rankings[0].score).toBeGreaterThan(rankings[1].score);
    expect(rankings[0].matchPercentage).toBeGreaterThan(rankings[1].matchPercentage);
  });

  it('provides complete matrix breakdown including normalized values and contributions', () => {
    const rankings = rankCandidates([candidateA, candidateB], mockProject);
    const topResult = rankings[0];

    expect(topResult.rawValues).toBeDefined();
    expect(topResult.normalizedValues).toBeDefined();
    expect(topResult.criterionContributions).toBeDefined();

    // Verify SAW Benefit normalization r_ij = x_ij / max(x_j)
    // For candidateA on study_program_match, candidateA is max (1.0 vs 0.3) -> r = 1.0
    expect(topResult.normalizedValues.study_program_match).toBe(1.0);
    expect(topResult.criterionContributions.study_program_match).toBeCloseTo(0.15, 2);
  });

  it('has valid default weight presets that sum to approximately 1.0', () => {
    for (const [, weights] of Object.entries(defaultWeightPresets)) {
      const sum = Object.values(weights).reduce((a, b) => a + b, 0);
      expect(sum).toBeCloseTo(1.0, 2);
    }
  });

  it('handles empty candidates list gracefully', () => {
    const rankings = rankCandidates([], mockProject);
    expect(rankings).toEqual([]);
  });
});
