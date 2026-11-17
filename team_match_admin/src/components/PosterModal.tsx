import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { X } from 'lucide-react';

export const PosterModal: React.FC = () => {
  const { posterModalData, closeAllModals } = useAdmin();

  if (!posterModalData) return null;

  return (
    <div className="modal-overlay" onClick={closeAllModals}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px', padding: '0', overflow: 'hidden' }}
      >
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
            {posterModalData.title}
          </h3>
          <button className="btn-icon" onClick={closeAllModals} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ backgroundColor: '#0F172A', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={posterModalData.url}
            alt={posterModalData.title}
            style={{ maxHeight: '72vh', width: 'auto', maxWidth: '100%', objectFit: 'contain', borderRadius: '12px' }}
          />
        </div>

        <div style={{ padding: '12px 18px', backgroundColor: '#F8FAFC', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
          <span>Pratinjau Pamflet Proyek Resmi</span>
          <a
            href={posterModalData.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}
          >
            Buka Gambar Asli &rarr;
          </a>
        </div>
      </div>
    </div>
  );
};
