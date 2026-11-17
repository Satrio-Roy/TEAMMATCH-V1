import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { ShieldAlert, AlertTriangle, Trash2, X } from 'lucide-react';

export const TakeDownProjectModal: React.FC = () => {
  const { deleteProjectModalId, closeAllModals, projects, deleteProject } = useAdmin();

  const [reasonCategory, setReasonCategory] = useState('Judi Online (Judol) / Konten Terlarang');
  const [note, setNote] = useState('');

  if (!deleteProjectModalId) return null;

  const proj = projects.find((p) => p.id === deleteProjectModalId);
  if (!proj) return null;

  const handleConfirm = () => {
    const fullReason = note.trim() ? `${reasonCategory} — ${note.trim()}` : reasonCategory;
    deleteProject(proj.id, fullReason);
    closeAllModals();
  };

  return (
    <div className="modal-overlay" onClick={closeAllModals}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '540px', padding: '28px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              backgroundColor: 'var(--color-error-light)',
              color: 'var(--color-error)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShieldAlert size={26} />
          </div>
          <button className="btn-icon" onClick={closeAllModals} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <span className="badge badge-danger" style={{ fontSize: '10px', textTransform: 'uppercase', marginBottom: '6px' }}>
            Moderasi Pelanggaran
          </span>
          <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
            Take Down & Hapus Proyek?
          </h3>
          <p style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', marginTop: '4px', lineHeight: 1.4 }}>
            Tindakan ini akan menghapus proyek <strong style={{ color: 'var(--color-text-primary)' }}>"{proj.title}"</strong> secara permanen dari sistem TeamMatch karena melanggar etika dan peraturan kampus.
          </p>
        </div>

        {/* Impact Warning Box */}
        <div
          style={{
            padding: '12px 16px',
            backgroundColor: 'var(--color-error-light)',
            borderRadius: '14px',
            border: '1px solid #FECACA',
            marginBottom: '16px',
            fontSize: '12px',
            color: '#991B1B',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, marginBottom: '2px' }}>
            <AlertTriangle size={14} />
            Dampak Terhadap Mahasiswa:
          </div>
          <div>
            Seluruh anggota tim yang terdaftar ({proj.filledSlots} mahasiswa) akan otomatis dibebaskan statusnya kembali menjadi <strong>"Belum Ada Tim"</strong> agar tidak terdampak proyek terlarang.
          </div>
        </div>

        {/* Form Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '6px' }}>
              Kategori Pelanggaran (Alasan Utama):
            </label>
            <select
              className="input-field"
              value={reasonCategory}
              onChange={(e) => setReasonCategory(e.target.value)}
            >
              <option value="Judi Online (Judol) / Konten Terlarang">🎰 Judi Online (Judol) / Konten Ilegal & Terlarang</option>
              <option value="Proyek Fiktif / Penipuan Lowongan">⚠️ Proyek Fiktif / Penipuan Lowongan</option>
              <option value="Plagiarisme / Pelanggaran Hak Cipta">🚫 Plagiarisme / Pelanggaran Hak Cipta</option>
              <option value="Ujaran Kebencian / Konten Tidak Pantas">💬 Ujaran Kebencian / Konten Tidak Pantas</option>
              <option value="Ketidaksesuaian Standar Kurikulum PJBL">📚 Ketidaksesuaian Standar Kurikulum PJBL</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '6px' }}>
              Catatan Tambahan untuk Dosen / Inisiator (Opsional):
            </label>
            <textarea
              className="textarea-field"
              placeholder="Contoh: Terindikasi mempromosikan platform slot/judi online ilegal pada deskripsi proyek..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button onClick={closeAllModals} className="btn btn-outline btn-sm">
            Batal
          </button>
          <button onClick={handleConfirm} className="btn btn-danger btn-sm">
            <Trash2 size={14} />
            <span>Hapus & Take Down Sekarang</span>
          </button>
        </div>
      </div>
    </div>
  );
};
