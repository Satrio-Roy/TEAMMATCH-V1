import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { X, Trophy, Upload } from 'lucide-react';
import type { CompetitionItem } from '../types';

export const AddCompetitionModal: React.FC = () => {
  const { isAddCompetitionModalOpen, closeAllModals, addCompetition, showToast } = useAdmin();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Software Development');
  const [deadline, setDeadline] = useState('');
  const [organizer, setOrganizer] = useState('');
  const [targetTeams, setTargetTeams] = useState(3);
  const [posterUrl, setPosterUrl] = useState('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800');
  const [description, setDescription] = useState('');

  if (!isAddCompetitionModalOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      showToast('Ukuran file maksimal 8MB', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setPosterUrl(base64);
      showToast('Foto pamflet berhasil dimuat dari file komputer!', 'info');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !organizer.trim() || !deadline.trim()) {
      showToast('Mohon lengkapi judul, penyelenggara, dan batas waktu pendaftaran!', 'warning');
      return;
    }

    addCompetition({
      title: title.trim(),
      category,
      deadline,
      organizer: organizer.trim(),
      targetTeams: Number(targetTeams),
      posterUrl: posterUrl.trim() || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
      guidebookUrl: '#',
      description: description.trim() || 'Kompetisi kemahasiswaan nasional.',
      status: 'Aktif',
    });

    // Reset & close
    setTitle('');
    setDeadline('');
    setOrganizer('');
    setDescription('');
    closeAllModals();
  };

  return (
    <div className="modal-overlay" onClick={closeAllModals}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '600px', padding: '28px', maxHeight: '92vh' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '14px', borderBottom: '1px solid var(--color-border)', marginBottom: '18px' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
              Tambah Kompetisi / Lomba Baru
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
              Publikasikan informasi lomba untuk dijajaki oleh tim mahasiswa.
            </p>
          </div>
          <button className="btn-icon" onClick={closeAllModals} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
              Nama Kompetisi:
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="Contoh: Gemastik XX 2027"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                Kategori Bidang:
              </label>
              <select
                className="input-field"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Software Development">Software Development</option>
                <option value="IoT & Smart City">IoT & Smart City</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="AI & Data Science">AI & Data Science</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                Batas Pendaftaran (Deadline):
              </label>
              <input
                type="date"
                className="input-field"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                Instansi Penyelenggara:
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Contoh: Puspresnas / Kemendikbudristek"
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                Target Kuota Delegasi (Tim):
              </label>
              <input
                type="number"
                min="1"
                max="20"
                className="input-field"
                value={targetTeams}
                onChange={(e) => setTargetTeams(parseInt(e.target.value, 10) || 1)}
                required
              />
            </div>
          </div>

          {/* Photo upload with local computer file support */}
          <div style={{ padding: '14px', backgroundColor: 'var(--color-surface-variant)', borderRadius: '16px', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
              Poster / Pamflet Lomba:
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border)', backgroundColor: '#FFFFFF', flexShrink: 0 }}>
                <img
                  src={posterUrl}
                  alt="Poster Preview"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800';
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <input
                  type="file"
                  id="addCompFile"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleFileUpload}
                />
                <button
                  type="button"
                  onClick={() => document.getElementById('addCompFile')?.click()}
                  className="btn btn-outline btn-sm"
                  style={{ backgroundColor: '#FFFFFF' }}
                >
                  <Upload size={14} color="var(--color-primary)" />
                  <span>Pilih Foto dari Komputer (File)</span>
                </button>
                <div style={{ fontSize: '10.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                  Mendukung format JPG, PNG, atau WebP.
                </div>
              </div>
            </div>
            <div>
              <label style={{ fontSize: '11px', color: 'var(--color-text-secondary)', display: 'block', marginBottom: '3px' }}>
                Atau gunakan URL gambar:
              </label>
              <input
                type="url"
                className="input-field"
                style={{ height: '36px', fontSize: '12px' }}
                placeholder="https://images.unsplash.com/..."
                value={posterUrl}
                onChange={(e) => setPosterUrl(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
              Deskripsi & Syarat Delegasi:
            </label>
            <textarea
              className="textarea-field"
              rows={3}
              placeholder="Tuliskan gambaran lomba dan divisi yang dilombakan..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
            <button type="button" onClick={closeAllModals} className="btn btn-outline btn-sm">
              Batal
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              Publikasikan Lomba
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
