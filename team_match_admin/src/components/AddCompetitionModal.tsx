import React, { useRef, useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { X, Upload } from 'lucide-react';

const DEFAULT_POSTER_URL =
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800';

export const AddCompetitionModal: React.FC = () => {
  const { isAddCompetitionModalOpen, closeAllModals, addCompetition, showToast } = useAdmin();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Software Development');
  const [deadline, setDeadline] = useState('');
  const [totalHadiah, setTotalHadiah] = useState('');
  const [bukuPanduan, setBukuPanduan] = useState<File | null>(null);
  const [guidebookUrl, setGuidebookUrl] = useState('');
  const [organizer, setOrganizer] = useState('');
  const [biayaPendaftaran, setBiayaPendaftaran] = useState('Gratis');
  const [posterUrl, setPosterUrl] = useState('');
  const [description, setDescription] = useState('');
  const [tautanSumber, setTautanSumber] = useState('');

  const pdfInputRef = useRef<HTMLInputElement | null>(null);
  const posterInputRef = useRef<HTMLInputElement | null>(null);

  if (!isAddCompetitionModalOpen) return null;

  const handlePosterUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      showToast('Ukuran file poster maksimal 8MB', 'warning');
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

    setBukuPanduan(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Pdf = event.target?.result as string;
      setGuidebookUrl(base64Pdf);
      showToast(`Dokumen "${file.name}" siap diunggah!`, 'info');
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

  const resetForm = () => {
    setTitle('');
    setCategory('Software Development');
    setDeadline('');
    setTotalHadiah('');
    setBukuPanduan(null);
    setGuidebookUrl('');
    setOrganizer('');
    setBiayaPendaftaran('Gratis');
    setPosterUrl('');
    setDescription('');
    setTautanSumber('');
    if (pdfInputRef.current) pdfInputRef.current.value = '';
    if (posterInputRef.current) posterInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !organizer.trim() || !deadline.trim()) {
      showToast('Mohon lengkapi nama kompetisi, penyelenggara, dan batas pendaftaran!', 'warning');
      return;
    }

    const trimmedSource = tautanSumber.trim();
    if (trimmedSource && !isValidHttpUrl(trimmedSource)) {
      showToast('Format Tautan Sumber tidak valid. Gunakan awalan http:// atau https://', 'warning');
      return;
    }

    const trimmedFee = biayaPendaftaran.trim().toLowerCase();
    const numericFee =
      !trimmedFee || trimmedFee === 'gratis'
        ? 0
        : Math.max(0, parseInt(trimmedFee.replace(/\D/g, ''), 10) || 0);

    await addCompetition({
      title: title.trim(),
      category,
      deadline,
      organizer: organizer.trim(),
      totalPrize: totalHadiah.trim() || undefined,
      registrationFee: numericFee,
      sourceUrl: trimmedSource || undefined,
      posterUrl: posterUrl.trim() || DEFAULT_POSTER_URL,
      guidebookUrl: guidebookUrl || '#',
      description: description.trim() || 'Kompetisi kemahasiswaan nasional.',
      status: 'Aktif',
    });

    resetForm();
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
              Tambah Kompetisi / Lomba Baru
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
              Publikasikan informasi lomba untuk dijajaki oleh tim mahasiswa.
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
          {/* 1. Nama Kompetisi */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--color-text-secondary)',
                marginBottom: '5px',
              }}
            >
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

          {/* 2. Baris 2 kolom: Kategori Bidang & Batas Pendaftaran */}
          <div className="comp-form-grid-2">
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--color-text-secondary)',
                  marginBottom: '5px',
                }}
              >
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
              <label
                style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--color-text-secondary)',
                  marginBottom: '5px',
                }}
              >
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

          {/* 3. Baris 2 kolom (BARU): Total Hadiah & Buku Panduan PDF */}
          <div className="comp-form-grid-2">
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--color-text-secondary)',
                  marginBottom: '5px',
                }}
              >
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
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--color-text-secondary)',
                  marginBottom: '5px',
                }}
              >
                Buku Panduan / Juknis (PDF, Opsional):
              </label>
              <input
                ref={pdfInputRef}
                type="file"
                id="addCompGuidebookPdf"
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
                    color: bukuPanduan ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    fontSize: '13.5px',
                  }}
                >
                  {bukuPanduan ? bukuPanduan.name : 'Pilih dokumen PDF...'}
                </span>
                <Upload size={16} color="var(--color-primary)" style={{ flexShrink: 0 }} />
              </button>
            </div>
          </div>

          {/* 4. Baris 2 kolom: Instansi Penyelenggara & Biaya Pendaftaran */}
          <div className="comp-form-grid-2">
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--color-text-secondary)',
                  marginBottom: '5px',
                }}
              >
                Instansi Penyelenggara:
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Contoh: Puspresnas / Kemendikbud"
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                required
              />
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--color-text-secondary)',
                  marginBottom: '5px',
                }}
              >
                Biaya Pendaftaran (Rp):
              </label>
              <input
                type="text"
                inputMode="numeric"
                className="input-field"
                placeholder="Gratis"
                value={biayaPendaftaran}
                onFocus={() => {
                  if (biayaPendaftaran.trim().toLowerCase() === 'gratis') {
                    setBiayaPendaftaran('');
                  }
                }}
                onBlur={() => {
                  const cleaned = biayaPendaftaran.replace(/\D/g, '');
                  if (!cleaned || parseInt(cleaned, 10) === 0) {
                    setBiayaPendaftaran('Gratis');
                  } else {
                    setBiayaPendaftaran(cleaned);
                  }
                }}
                onChange={(e) => setBiayaPendaftaran(e.target.value.replace(/[^\d]/g, ''))}
              />
            </div>
          </div>

          {/* 5. Poster / Pamflet Lomba */}
          <div
            style={{
              padding: '14px',
              backgroundColor: 'var(--color-surface-variant)',
              borderRadius: '16px',
              border: '1px solid var(--color-border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
              Poster / Pamflet Lomba:
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              {posterUrl && (
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid var(--color-border)',
                    backgroundColor: '#FFFFFF',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={posterUrl}
                    alt="Poster Preview"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = DEFAULT_POSTER_URL;
                    }}
                  />
                </div>
              )}
              <div style={{ flex: 1, minWidth: '200px' }}>
                <input
                  ref={posterInputRef}
                  type="file"
                  id="addCompFile"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handlePosterUpload}
                />
                <button
                  type="button"
                  onClick={() => posterInputRef.current?.click()}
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
          </div>

          {/* 6. Deskripsi & Syarat Delegasi */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--color-text-secondary)',
                marginBottom: '5px',
              }}
            >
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

          {/* 7. Tautan Sumber (Opsional) */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--color-text-secondary)',
                marginBottom: '5px',
              }}
            >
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

          {/* 8. Footer */}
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
