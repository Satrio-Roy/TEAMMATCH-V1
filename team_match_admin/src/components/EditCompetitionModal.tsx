import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { X, Upload } from 'lucide-react';
import type { CompetitionItem } from '../types';

export const EditCompetitionModal: React.FC = () => {
  const { editCompetitionModalId, closeAllModals, competitions, updateCompetition, showToast } = useAdmin();

  const comp = competitions.find((c) => c.id === editCompetitionModalId);

  const [title, setTitle] = useState(comp?.title || '');
  const [category, setCategory] = useState(comp?.category || 'Software Development');
  const [status, setStatus] = useState<CompetitionItem['status']>(comp?.status || 'Aktif');
  const [deadline, setDeadline] = useState(comp?.deadline || '');
  const [targetTeams, setTargetTeams] = useState(comp?.targetTeams || 3);
  const [organizer, setOrganizer] = useState(comp?.organizer || '');
  const [posterUrl, setPosterUrl] = useState(comp?.posterUrl || '');
  const [description, setDescription] = useState(comp?.description || '');

  // Update form if comp changes
  React.useEffect(() => {
    if (comp) {
      setTitle(comp.title);
      setCategory(comp.category);
      setStatus(comp.status);
      setDeadline(comp.deadline);
      setTargetTeams(comp.targetTeams);
      setOrganizer(comp.organizer);
      setPosterUrl(comp.posterUrl);
      setDescription(comp.description);
    }
  }, [comp]);

  if (!editCompetitionModalId || !comp) return null;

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
    updateCompetition(comp.id, {
      title,
      category,
      status,
      deadline,
      targetTeams: Number(targetTeams),
      organizer,
      posterUrl,
      description,
    });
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
              Edit Informasi Kompetisi
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
              Perbarui tanggal deadline, deskripsi, atau foto pamflet lomba.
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
                Status Lomba:
              </label>
              <select
                className="input-field"
                value={status}
                onChange={(e) => setStatus(e.target.value as CompetitionItem['status'])}
              >
                <option value="Aktif">Aktif</option>
                <option value="Mendesak">Mendesak</option>
                <option value="Mendatang">Mendatang</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                Batas Waktu (Deadline):
              </label>
              <input
                type="date"
                className="input-field"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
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

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
              Instansi Penyelenggara:
            </label>
            <input
              type="text"
              className="input-field"
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              required
            />
          </div>

          {/* Photo upload with local file support */}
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
                  id="editCompFile"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleFileUpload}
                />
                <button
                  type="button"
                  onClick={() => document.getElementById('editCompFile')?.click()}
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
                Atau gunakan tautan URL poster:
              </label>
              <input
                type="url"
                className="input-field"
                style={{ height: '36px', fontSize: '12px' }}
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
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
            <button type="button" onClick={closeAllModals} className="btn btn-outline btn-sm">
              Batal
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
