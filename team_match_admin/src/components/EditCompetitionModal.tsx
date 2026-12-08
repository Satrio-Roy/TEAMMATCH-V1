import React, { useRef, useState } from 'react';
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
  const [totalHadiah, setTotalHadiah] = useState(comp?.totalPrize || '');
  const [bukuPanduanName, setBukuPanduanName] = useState('');
  const [guidebookUrl, setGuidebookUrl] = useState(comp?.guidebookUrl || '');
  const [organizer, setOrganizer] = useState(comp?.organizer || '');
  const [biayaPendaftaran, setBiayaPendaftaran] = useState(
    comp?.registrationFee && comp.registrationFee > 0 ? String(comp.registrationFee) : ''
  );
  const [posterUrl, setPosterUrl] = useState(comp?.posterUrl || '');
  const [description, setDescription] = useState(comp?.description || '');
  const [tautanSumber, setTautanSumber] = useState(comp?.sourceUrl || '');

  const pdfInputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (comp) {
      setTitle(comp.title);
      setCategory(comp.category);
      setStatus(comp.status);
      setDeadline(comp.deadline);
      setTotalHadiah(comp.totalPrize || '');
      setGuidebookUrl(comp.guidebookUrl || '');
      setBukuPanduanName('');
      setOrganizer(comp.organizer);
      setBiayaPendaftaran(
        comp.registrationFee && comp.registrationFee > 0 ? String(comp.registrationFee) : ''
      );
      setPosterUrl(comp.posterUrl);
      setDescription(comp.description);
      setTautanSumber(comp.sourceUrl || '');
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

  const handleGuidebookUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      showToast('Buku Panduan / Juknis hanya menerima file berformat PDF.', 'warning');
      e.target.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast('Ukuran dokumen PDF maksimal 10MB', 'warning');
      e.target.value = '';
      return;
    }

    setBukuPanduanName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      setGuidebookUrl(event.target?.result as string);
      showToast(`Dokumen "${file.name}" siap diperbarui!`, 'info');
    };
    reader.readAsDataURL(file);
  };

  const isValidHttpUrl = (value: string) => {
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedSource = tautanSumber.trim();
    if (trimmedSource && !isValidHttpUrl(trimmedSource)) {
      showToast('Format Tautan Sumber tidak valid. Gunakan awalan http:// atau https://', 'warning');
      return;
    }

    const numericFee = biayaPendaftaran.trim()
      ? Math.max(0, parseInt(biayaPendaftaran.replace(/\D/g, ''), 10) || 0)
      : 0;

    updateCompetition(comp.id, {
      title,
      category,
      status,
      deadline,
      totalPrize: totalHadiah.trim() || undefined,
      registrationFee: numericFee,
      guidebookUrl: guidebookUrl || '#',
      sourceUrl: trimmedSource || undefined,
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
        style={{ maxWidth: '640px', padding: '28px', maxHeight: '92vh' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '14px',
            borderBottom: '1px solid var(--color-border)',
            marginBottom: '18px',
          }}
        >
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
              Edit Informasi Kompetisi
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
              Perbarui tanggal deadline, biaya pendaftaran, dokumen panduan, atau foto pamflet lomba.
            </p>
          </div>
          <button
            type="button"
            className="btn-icon"
            onClick={closeAllModals}
            style={{ width: '32px', height: '32px' }}
          >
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

          <div className="comp-form-grid-2">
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

          <div className="comp-form-grid-2">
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
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                Total Hadiah (Opsional):
              </label>
              <input
                type="number"
                min="0"
                className="input-field"
                placeholder="Contoh: 75000000"
                value={totalHadiah}
                onChange={(e) => setTotalHadiah(e.target.value)}
              />
            </div>
          </div>

          <div className="comp-form-grid-2">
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
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                Biaya Pendaftaran (Rp):
              </label>
              <input
                type="number"
                min="0"
                className="input-field"
                placeholder="Gratis"
                value={biayaPendaftaran}
                onChange={(e) => setBiayaPendaftaran(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
              Buku Panduan / Juknis (PDF, Opsional):
            </label>
            <input
              ref={pdfInputRef}
              type="file"
              accept=".pdf,application/pdf"
              style={{ display: 'none' }}
              onChange={handleGuidebookUpload}
            />
            <button
              type="button"
              onClick={() => pdfInputRef.current?.click()}
              className="input-field"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <span
                style={{
                  color: bukuPanduanName || (guidebookUrl && guidebookUrl !== '#')
                    ? 'var(--color-text-primary)'
                    : 'var(--color-text-muted)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  fontSize: '13.5px',
                }}
              >
                {bukuPanduanName
                  ? bukuPanduanName
                  : guidebookUrl && guidebookUrl !== '#'
                  ? 'Dokumen PDF sudah terlampir (klik untuk ganti)'
                  : 'Pilih dokumen PDF...'}
              </span>
              <Upload size={16} color="var(--color-primary)" style={{ flexShrink: 0 }} />
            </button>
          </div>

          <div style={{ padding: '14px', backgroundColor: 'var(--color-surface-variant)', borderRadius: '16px', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
              Poster / Pamflet Lomba:
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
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
              <div style={{ flex: 1, minWidth: '200px' }}>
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

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
              Tautan Sumber (Opsional):
            </label>
            <input
              type="url"
              className="input-field"
              placeholder="https://contoh-penyelenggara.id/lomba"
              value={tautanSumber}
              onChange={(e) => setTautanSumber(e.target.value)}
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
