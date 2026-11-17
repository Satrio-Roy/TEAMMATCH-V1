import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { Trash2, X } from 'lucide-react';

export const DeleteCompetitionModal: React.FC = () => {
  const { deleteCompetitionModalId, closeAllModals, competitions, deleteCompetition } = useAdmin();

  if (!deleteCompetitionModalId) return null;

  const comp = competitions.find((c) => c.id === deleteCompetitionModalId);
  if (!comp) return null;

  const handleConfirm = () => {
    deleteCompetition(comp.id);
    closeAllModals();
  };

  return (
    <div className="modal-overlay" onClick={closeAllModals}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '480px', padding: '28px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '16px',
              backgroundColor: 'var(--color-error-light)',
              color: 'var(--color-error)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Trash2 size={24} />
          </div>
          <button className="btn-icon" onClick={closeAllModals} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '6px' }}>
          Hapus Kompetisi?
        </h3>
        <p style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: '20px' }}>
          Apakah Anda yakin ingin menghapus kompetisi <strong style={{ color: 'var(--color-text-primary)' }}>"{comp.title}"</strong> dari katalog? Mahasiswa tidak akan dapat melihat atau mendaftar ke lomba ini lagi.
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button onClick={closeAllModals} className="btn btn-outline btn-sm">
            Batal
          </button>
          <button onClick={handleConfirm} className="btn btn-danger btn-sm">
            Hapus Sekarang
          </button>
        </div>
      </div>
    </div>
  );
};
