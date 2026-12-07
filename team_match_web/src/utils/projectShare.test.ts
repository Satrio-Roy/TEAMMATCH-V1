import { describe, expect, it } from 'vitest';
import type { Project } from '../types';
import { buildProjectShareMessage, buildProjectShareUrl } from './projectShare';

const sampleProject: Project = {
  id: 'proj-42',
  ownerId: 'student-1',
  title: 'Sistem Deteksi Dini Banjir IoT',
  description: 'Membangun node sensor banjir terintegrasi dashboard web.',
  category: 'IoT & Lingkungan',
  requiredSkills: ['Flutter', 'IoT', 'Backend'],
  targetPrograms: ['TRPL', 'TRI'],
  targetCohorts: [2023, 2024],
  memberSlots: 5,
  filledSlots: 2,
  deadline: '2026-12-30',
  status: 'open',
  criteriaWeights: {
    skill_match: 0.3,
    study_program_match: 0.25,
    availability: 0.15,
    experience: 0.25,
    gpa: 0.05,
  },
  createdAt: '2026-12-01',
};

describe('projectShare utilities', () => {
  it('builds a deep-link URL to discovery project detail modal', () => {
    const url = buildProjectShareUrl('proj-42', 'https://teamfinder.web.id');
    expect(url).toBe('https://teamfinder.web.id/?activeTab=discovery&project=proj-42');
  });

  it('builds a complete recruitment invitation message', () => {
    const message = buildProjectShareMessage(
      sampleProject,
      'Ahmad Fauzan',
      'https://teamfinder.web.id'
    );

    expect(message).toContain('Lowongan Proyek TeamMatch: Sistem Deteksi Dini Banjir IoT');
    expect(message).toContain('Kategori: IoT & Lingkungan (Sisa 3 dari 5 slot)');
    expect(message).toContain('Keahlian dibutuhkan: Flutter, IoT, Backend');
    expect(message).toContain('Batas pendaftaran: 2026-12-30');
    expect(message).toContain('Inisiator: Ahmad Fauzan');
    expect(message).toContain('https://teamfinder.web.id/?activeTab=discovery&project=proj-42');
  });
});
