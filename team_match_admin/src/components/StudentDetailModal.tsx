import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { X } from 'lucide-react';

export const StudentDetailModal: React.FC = () => {
  const { studentDetailModalId, closeAllModals, students } = useAdmin();

  if (!studentDetailModalId) return null;

  const student = students.find((s) => s.id === studentDetailModalId);
  if (!student) return null;

  return (
    <div className="modal-overlay" onClick={closeAllModals}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '460px', padding: '24px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid var(--color-border)', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
            Profil Mahasiswa
          </h3>
          <button className="btn-icon" onClick={closeAllModals} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <img
            src={student.avatar}
            alt={student.name}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              margin: '0 auto 10px',
              objectFit: 'cover',
              border: '3px solid var(--color-primary)',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
            }}
          />
          <h4 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
            {student.name}
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
            {student.nim} • {student.prodi} (Angkatan {student.cohort})
          </p>
          <div style={{ marginTop: '8px' }}>
            <span
              className={`badge ${
                student.statusTeam === 'Belum Ada Tim'
                  ? 'badge-warning'
                  : student.statusTeam === 'Ketua Tim'
                  ? 'badge-primary'
                  : 'badge-success'
              }`}
              style={{ fontSize: '11px', padding: '4px 12px' }}
            >
              {student.statusTeam}
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            fontSize: '12.5px',
            backgroundColor: 'var(--color-surface-variant)',
            padding: '16px',
            borderRadius: '14px',
            marginBottom: '18px',
            border: '1px solid var(--color-border)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--color-text-secondary)' }}>Indeks Prestasi (IPK):</span>
            <span style={{ fontWeight: 800, color: 'var(--color-text-primary)' }}>{student.gpa.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--color-text-secondary)' }}>Ketersediaan Waktu:</span>
            <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{student.availability}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--color-text-secondary)' }}>Partisipasi Proyek:</span>
            <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{student.projectCount} Proyek Selesai</span>
          </div>
          <div>
            <span style={{ color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>
              Keahlian Terdaftar:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {student.skills.map((sk) => (
                <span key={sk} className="badge badge-sky" style={{ fontSize: '10.5px' }}>
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={closeAllModals} className="btn btn-outline btn-sm">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
