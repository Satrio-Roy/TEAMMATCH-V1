import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { X, UserPlus, Info } from 'lucide-react';

export const InterventionModal: React.FC = () => {
  const {
    interventionModalProjectId,
    closeAllModals,
    projects,
    students,
    assignStudentToProject,
  } = useAdmin();

  if (!interventionModalProjectId) return null;

  const proj = projects.find((p) => p.id === interventionModalProjectId);
  if (!proj) return null;

  // Filter students who are not in this project
  const availableStudents = students.filter(
    (s) => !proj.members.some((m) => m.id === s.id)
  );

  const [selectedStudentId, setSelectedStudentId] = useState(
    availableStudents[0]?.id || ''
  );
  const [roleInput, setRoleInput] = useState(
    proj.requiredSkills[0] || 'Anggota Tim'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) return;

    assignStudentToProject(proj.id, selectedStudentId, roleInput.trim());
    closeAllModals();
  };

  return (
    <div className="modal-overlay" onClick={closeAllModals}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '520px', padding: '28px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '14px', borderBottom: '1px solid var(--color-border)', marginBottom: '18px' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
              Intervensi Tim PJBL
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
              Pasangkan mahasiswa ke proyek "{proj.title}"
            </p>
          </div>
          <button className="btn-icon" onClick={closeAllModals} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '6px' }}>
              Pilih Mahasiswa Calon Anggota:
            </label>
            <select
              className="input-field"
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              required
            >
              {availableStudents.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.nim}) - {s.prodi} [{s.statusTeam}]
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '6px' }}>
              Peran / Keahlian yang Ditugaskan:
            </label>
            <input
              type="text"
              className="input-field"
              value={roleInput}
              onChange={(e) => setRoleInput(e.target.value)}
              required
            />
          </div>

          <div
            style={{
              padding: '12px 14px',
              backgroundColor: 'var(--color-primary-pale)',
              borderRadius: '12px',
              border: '1px solid var(--color-primary-light)',
              fontSize: '11.5px',
              color: 'var(--color-primary-dark)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px',
            }}
          >
            <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Catatan Koordinator PJBL:</strong>
              <div>
                Tindakan ini akan memasukkan mahasiswa secara resmi ke dalam tim proyek di aplikasi mobile tanpa menunggu verifikasi inisiator.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
            <button type="button" onClick={closeAllModals} className="btn btn-outline btn-sm">
              Batal
            </button>
            <button type="submit" className="btn btn-primary btn-sm" disabled={availableStudents.length === 0}>
              <UserPlus size={14} />
              <span>Konfirmasi Pasangkan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
