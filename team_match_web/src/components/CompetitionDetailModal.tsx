import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Bookmark,
  Bell,
  Users,
  FileText,
  ExternalLink,
} from 'lucide-react';

export const CompetitionDetailModal: React.FC = () => {
  const {
    selectedCompetitionId,
    setSelectedCompetitionId,
    competitions,
    toggleBookmarkCompetition,
    toggleReminderCompetition,
    setIsProjectFormOpen,
    setEditingProject,
  } = useApp();

  if (!selectedCompetitionId) return null;

  const comp = competitions.find((c) => c.id === selectedCompetitionId);
  if (!comp) return null;

  const handleCreateTeamForCompetition = () => {
    setSelectedCompetitionId(null);
    setEditingProject({
      id: '',
      ownerId: '',
      competitionId: comp.id,
      title: `Tim Lomba: ${comp.title}`,
      description: `Pencarian rekan tim kompetisi "${comp.title}" yang diselenggarakan oleh ${comp.organizer}. Fokus pada kategori ${comp.category} dengan target prestasi maksimal.`,
      category:
        comp.category === 'UI/UX Design'
          ? 'EdTech'
          : comp.category === 'KTI'
          ? 'IoT & Lingkungan'
          : 'Artificial Intelligence',
      requiredSkills: comp.requiredSkills,
      skillSlots: comp.requiredSkills.reduce((acc, s) => ({ ...acc, [s]: 1 }), {}),
      targetPrograms: ['TRPL', 'TRI', 'TRE', 'MI'],
      targetCohorts: [2022, 2023, 2024],
      memberSlots: 3,
      filledSlots: 1,
      deadline: comp.registrationDeadline,
      status: 'open',
      criteriaWeights: {
        skill_match: 0.35,
        interest_match: 0.20,
        study_program_match: 0.10,
        availability: 0.15,
        experience: 0.10,
        gpa: 0.10,
      },
      createdAt: new Date().toISOString().split('T')[0],
    });
    setIsProjectFormOpen(true);
  };

  return (
    <div className="modal-overlay" onClick={() => setSelectedCompetitionId(null)}>
      <div
        className="modal-content"
        style={{ maxWidth: '640px', padding: '26px', maxHeight: '90vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            marginBottom: '16px',
          }}
        >
          <div>
            <span className="badge badge-sky" style={{ marginBottom: '6px' }}>
              {comp.category}
            </span>
            <h2
              style={{
                fontSize: '19px',
                fontWeight: 900,
                color: 'var(--color-text-primary)',
              }}
            >
              {comp.title}
            </h2>
            <p
              style={{
                fontSize: '12.5px',
                color: 'var(--color-text-secondary)',
                marginTop: '2px',
              }}
            >
              Penyelenggara: <strong>{comp.organizer}</strong> • Batas:{' '}
              {comp.registrationDeadline}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              type="button"
              onClick={() => toggleBookmarkCompetition(comp.id)}
              className="btn-icon"
              title={comp.isBookmarked ? 'Hapus Simpanan' : 'Simpan Lomba'}
              style={{
                width: '34px',
                height: '34px',
                color: comp.isBookmarked ? 'var(--color-primary)' : 'inherit',
              }}
            >
              <Bookmark size={15} fill={comp.isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => setSelectedCompetitionId(null)}
              className="btn-icon"
              style={{ width: '34px', height: '34px' }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Poster */}
        {comp.posterUrl && (
          <div
            style={{
              height: '200px',
              borderRadius: '14px',
              overflow: 'hidden',
              marginBottom: '16px',
              border: '1px solid var(--color-border)',
            }}
          >
            <img
              src={comp.posterUrl}
              alt={comp.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        )}

        {/* Description */}
        <p
          style={{
            fontSize: '13.5px',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.55,
            marginBottom: '18px',
          }}
        >
          {comp.description}
        </p>

        {/* Summary Info Box */}
        <div
          style={{
            backgroundColor: 'var(--color-surface-variant)',
            padding: '14px 16px',
            borderRadius: '14px',
            marginBottom: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '12.5px',
            }}
          >
            <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
              Total Hadiah:
            </span>
            <span style={{ fontWeight: 800, color: 'var(--color-text-primary)' }}>
              {comp.prizePool || '-'}
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '12.5px',
            }}
          >
            <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
              Biaya Pendaftaran:
            </span>
            <span style={{ fontWeight: 800, color: 'var(--color-text-primary)' }}>
              {comp.registrationFee || 'Gratis'}
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '12.5px',
            }}
          >
            <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
              Target Tim Delegasi Kampus:
            </span>
            <span style={{ fontWeight: 800, color: 'var(--color-primary)' }}>
              {comp.registeredTeams || 0}/{comp.targetTeams || 3} Tim
            </span>
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
            Delegasi resmi difasilitasi oleh Koordinator Kampus.
          </div>
        </div>

        {/* Primary CTA Pill */}
        <div style={{ marginBottom: '18px' }}>
          <button
            type="button"
            onClick={handleCreateTeamForCompetition}
            className="btn btn-primary btn-sm"
            style={{ padding: '8px 18px', fontSize: '13px', fontWeight: 700 }}
          >
            <Users size={15} />
            <span>Buat Tim Lomba</span>
          </button>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            borderTop: '1px solid var(--color-border)',
            paddingTop: '16px',
          }}
        >
          <button
            type="button"
            onClick={() => toggleReminderCompetition(comp.id)}
            className="btn btn-sm btn-outline"
            style={{
              color: comp.hasReminder ? 'var(--color-warning)' : 'inherit',
              fontSize: '12px',
            }}
          >
            <Bell size={14} fill={comp.hasReminder ? 'currentColor' : 'none'} />
            <span>{comp.hasReminder ? 'Pengingat Aktif' : 'Pasang Pengingat'}</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {comp.guidebookUrl && comp.guidebookUrl !== '#' && (
              <a
                href={comp.guidebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline"
                style={{ fontSize: '12px', textDecoration: 'none' }}
              >
                <FileText size={13} />
                <span>Unduh Juknis</span>
              </a>
            )}
            {comp.registrationUrl && comp.registrationUrl !== '#' && (
              <a
                href={comp.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline"
                style={{ fontSize: '12px', textDecoration: 'none' }}
              >
                <ExternalLink size={13} />
                <span>Tautan Sumber</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setSelectedCompetitionId(null)}
              className="btn btn-sm btn-primary"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
