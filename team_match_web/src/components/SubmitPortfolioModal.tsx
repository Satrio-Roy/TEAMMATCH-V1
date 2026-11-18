import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Upload,
  Award,
  Link,
  Send,
  Calendar,
  FileImage,
  RefreshCw,
  Trash2,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

interface SubmitPortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SubmitPortfolioModal: React.FC<SubmitPortfolioModalProps> = ({ isOpen, onClose }) => {
  const { submitPortfolioItem, showToast } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileSizeStr, setFileSizeStr] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const sampleCertificates = [
    {
      label: 'Sertifikat Prestasi',
      badge: 'Lomba',
      title: 'Sertifikat Juara 1 Gemastik Pemrograman Aplikasi',
      desc: 'Pencapaian Juara 1 Kategori Pengembangan Perangkat Lunak tingkat Nasional.',
      url: 'https://images.unsplash.com/photo-1589330694653-dad6ef0140be?w=600',
    },
    {
      label: 'Sertifikat Kursus',
      badge: 'Kompetensi',
      title: 'Sertifikat Google Associate Android Developer',
      desc: 'Sertifikasi kompetensi resmi Google Developers untuk rekayasa aplikasi Android modern.',
      url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600',
    },
    {
      label: 'Sertifikat Kelulusan',
      badge: 'Profesi',
      title: 'Sertifikat Professional Scrum Master I',
      desc: 'Sertifikasi penguasaan kerangka kerja Agile dan Scrum tingkat internasional dari Scrum.org.',
      url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600',
    },
  ];

  const processFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran berkas foto maksimal 5 MB', 'error');
      return;
    }
    if (!file.type.startsWith('image/')) {
      showToast('Format berkas harus berupa gambar (JPG, PNG, WebP)', 'error');
      return;
    }

    const sizeFormatted =
      file.size > 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.round(file.size / 1024)} KB`;

    setFileName(file.name);
    setFileSizeStr(sizeFormatted);

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setImageUrl(result);
        showToast('Foto sertifikat berhasil dimuat!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleSelectSample = (sample: typeof sampleCertificates[0]) => {
    setImageUrl(sample.url);
    setFileName(`${sample.label}.jpg`);
    setFileSizeStr('Demo Preset');
    if (!title.trim()) setTitle(sample.title);
    if (!description.trim()) setDescription(sample.desc);
    showToast(`Sampel "${sample.label}" dipilih`);
  };

  const handleClearImage = () => {
    setImageUrl('');
    setFileName('');
    setFileSizeStr('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Judul sertifikat / portofolio wajib diisi', 'error');
      return;
    }
    if (!description.trim()) {
      showToast('Deskripsi kontribusi wajib diisi', 'error');
      return;
    }

    const finalImage = imageUrl || sampleCertificates[0].url;

    submitPortfolioItem({
      title: title.trim(),
      description: description.trim(),
      link: link.trim() || undefined,
      imageUrl: finalImage,
      date,
    });

    setTitle('');
    setDescription('');
    setLink('');
    setImageUrl('');
    setFileName('');
    setFileSizeStr('');
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '20px 16px',
        animation: 'fadeIn 0.2s ease-out',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '620px',
          maxHeight: '90vh',
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.35)',
          border: '1.5px solid #BFDBFE',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Header (Sticky Top) */}
        <div
          style={{
            padding: '18px 24px',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
            borderBottom: '1px solid #E2E8F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                flexShrink: 0,
              }}
            >
              <Award size={22} />
            </div>
            <div>
              <h3
                style={{
                  fontSize: '17px',
                  fontWeight: 800,
                  color: 'var(--color-text-primary)',
                  letterSpacing: '-0.02em',
                  margin: 0,
                }}
              >
                Upload Sertifikat & Portofolio
              </h3>
              <p
                style={{
                  fontSize: '12px',
                  color: 'var(--color-text-secondary)',
                  marginTop: '2px',
                  margin: 0,
                }}
              >
                Unggah bukti foto dokumen untuk diverifikasi langsung oleh Dosen PJBL
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: '#F1F5F9',
              border: 'none',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E2E8F0')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#F1F5F9')}
          >
            <X size={18} />
          </button>
        </div>

        {/* 2. Scrollable Body */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          {/* Verification Benefit Banner */}
          <div
            style={{
              padding: '14px 16px',
              background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)',
              borderRadius: '16px',
              border: '1px solid #BFDBFE',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: '#DBEAFE',
                color: '#1D4ED8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '2px',
              }}
            >
              <ShieldCheck size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px', fontWeight: 800, color: '#1E3A8A' }}>
                  Verifikasi Resmi Dosen Koordinator
                </span>
                <span
                  style={{
                    fontSize: '10.5px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '999px',
                    backgroundColor: '#DCFCE7',
                    color: '#15803D',
                    border: '1px solid #BBF7D0',
                  }}
                >
                  SPK SAW C5 (1.00)
                </span>
              </div>
              <p style={{ fontSize: '12px', color: '#1E40AF', lineHeight: 1.5, margin: 0 }}>
                Sertifikat yang disetujui Dosen akan mendapatkan lencana{' '}
                <strong style={{ color: '#047857' }}>✓ Terverifikasi Dosen</strong> dan mendongkrak skor
                rekomendasi tim PJBL secara signifikan.
              </p>
            </div>
          </div>

          <form id="portfolio-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Judul Sertifikat */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  marginBottom: '6px',
                  color: 'var(--color-text-primary)',
                }}
              >
                <span>Judul Sertifikat / Portofolio *</span>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                  Wajib diisi
                </span>
              </label>
              <input
                type="text"
                className="tm-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Sertifikat Juara 1 Gemastik Pemrograman Aplikasi"
                required
              />
            </div>

            {/* Deskripsi */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  marginBottom: '6px',
                  color: 'var(--color-text-primary)',
                }}
              >
                <span>Keterangan / Deskripsi Kontribusi *</span>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                  Peran, pencapaian & materi
                </span>
              </label>
              <textarea
                className="tm-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Deskripsikan peran Anda, teknologi yang digunakan, atau pencapaian yang diperoleh..."
                rows={3}
                required
              />
            </div>

            {/* 2-Column Row: Tanggal Terbit & Tautan Kredensial */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    marginBottom: '6px',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  Tanggal Sertifikat / Terbit
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="date"
                    className="tm-input"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{ paddingLeft: '38px' }}
                  />
                  <Calendar
                    size={16}
                    color="var(--color-primary)"
                    style={{ position: 'absolute', left: '12px', top: '13px' }}
                  />
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    marginBottom: '6px',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  Tautan Karya / Kredensial
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="url"
                    className="tm-input"
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    placeholder="https://..."
                    style={{ paddingLeft: '38px' }}
                  />
                  <Link
                    size={16}
                    color="var(--color-primary)"
                    style={{ position: 'absolute', left: '12px', top: '13px' }}
                  />
                </div>
              </div>
            </div>

            {/* Upload Bukti Dokumen / Foto */}
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  marginBottom: '8px',
                  color: 'var(--color-text-primary)',
                }}
              >
                <span>Foto / Dokumen Sertifikat Bukti *</span>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                  PNG, JPG, WebP (Maks. 5 MB)
                </span>
              </label>

              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />

              {/* State A: Photo is Selected */}
              {imageUrl ? (
                <div
                  style={{
                    borderRadius: '16px',
                    border: '2px solid #3B82F6',
                    overflow: 'hidden',
                    backgroundColor: '#0F172A',
                    boxShadow: '0 8px 24px rgba(37, 99, 235, 0.15)',
                  }}
                >
                  <div
                    style={{
                      height: '180px',
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#0F172A',
                    }}
                  >
                    <img
                      src={imageUrl}
                      alt="Pratinjau Sertifikat"
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(15, 23, 42, 0.85) 0%, transparent 55%)',
                        pointerEvents: 'none',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '10px',
                        left: '12px',
                        right: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        color: '#FFFFFF',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                        <FileImage size={16} color="#93C5FD" style={{ flexShrink: 0 }} />
                        <span
                          style={{
                            fontSize: '12px',
                            fontWeight: 700,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {fileName || 'Dokumen Sertifikat'}
                        </span>
                        {fileSizeStr && (
                          <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 500 }}>
                            ({fileSizeStr})
                          </span>
                        )}
                      </div>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 800,
                          backgroundColor: '#10B981',
                          color: '#FFFFFF',
                          padding: '2px 8px',
                          borderRadius: '999px',
                        }}
                      >
                        ✓ SIAP UNGGAH
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '10px 14px',
                      backgroundColor: '#FFFFFF',
                      borderTop: '1px solid #E2E8F0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        background: 'none',
                        border: '1px solid #CBD5E1',
                        borderRadius: '8px',
                        padding: '6px 12px',
                        fontSize: '12px',
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <RefreshCw size={13} />
                      <span>Ganti Berkas</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleClearImage}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#EF4444',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '6px',
                      }}
                    >
                      <Trash2 size={14} />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* State B: Dropzone File Picker */
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    border: isDragging ? '2px dashed var(--color-primary)' : '2px dashed #93C5FD',
                    borderRadius: '18px',
                    padding: '26px 16px',
                    textAlign: 'center',
                    background: isDragging
                      ? '#EFF6FF'
                      : 'linear-gradient(180deg, #F8FAFC 0%, #EFF6FF 100%)',
                    cursor: 'pointer',
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: isDragging ? '0 0 0 4px rgba(37, 99, 235, 0.15)' : 'none',
                  }}
                >
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '16px',
                      background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 12px',
                      boxShadow: '0 6px 16px rgba(37, 99, 235, 0.25)',
                    }}
                  >
                    <Upload size={22} />
                  </div>
                  <h4
                    style={{
                      fontSize: '14px',
                      fontWeight: 800,
                      color: 'var(--color-text-primary)',
                      marginBottom: '4px',
                    }}
                  >
                    Pilih Foto Sertifikat dari File Komputer
                  </h4>
                  <p
                    style={{
                      fontSize: '12px',
                      color: 'var(--color-text-secondary)',
                      marginBottom: '12px',
                    }}
                  >
                    Klik untuk membuka berkas atau tarik & lepas gambar ke area ini
                  </p>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 16px',
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid #CBD5E1',
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: 'var(--color-primary)',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    <Upload size={13} />
                    <span>Telusuri Berkas Komputer</span>
                  </span>
                </div>
              )}

              {/* Sample Presets for Demo */}
              <div style={{ marginTop: '14px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginBottom: '8px',
                  }}
                >
                  <Sparkles size={14} color="var(--color-primary)" />
                  <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                    Atau gunakan preset sertifikat demo:
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {sampleCertificates.map((sample, idx) => {
                    const isSelected = imageUrl === sample.url;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectSample(sample)}
                        style={{
                          padding: '10px 10px',
                          borderRadius: '12px',
                          border: isSelected ? '1.5px solid var(--color-primary)' : '1px solid #E2E8F0',
                          backgroundColor: isSelected ? '#EFF6FF' : '#FFFFFF',
                          textAlign: 'left',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '3px',
                          transition: 'all 0.15s ease',
                          boxShadow: isSelected ? '0 2px 8px rgba(37, 99, 235, 0.15)' : 'none',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '9.5px',
                            fontWeight: 800,
                            padding: '1px 6px',
                            borderRadius: '4px',
                            backgroundColor: isSelected ? '#DBEAFE' : '#F1F5F9',
                            color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                            width: 'fit-content',
                          }}
                        >
                          {sample.badge}
                        </span>
                        <span
                          style={{
                            fontSize: '11.5px',
                            fontWeight: 700,
                            color: isSelected ? 'var(--color-primary)' : 'var(--color-text-primary)',
                            lineHeight: 1.25,
                            marginTop: '2px',
                          }}
                        >
                          {sample.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* 3. Sticky Action Footer (Always Visible!) */}
        <div
          style={{
            padding: '16px 24px',
            backgroundColor: '#FFFFFF',
            borderTop: '1px solid #E2E8F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '12px',
            flexShrink: 0,
            boxShadow: '0 -4px 12px rgba(0, 0, 0, 0.03)',
          }}
        >
          <button
            type="button"
            className="btn btn-outline"
            onClick={onClose}
            style={{
              padding: '9px 20px',
              fontSize: '13px',
              fontWeight: 600,
              minHeight: '40px',
            }}
          >
            Batal
          </button>
          <button
            type="submit"
            form="portfolio-form"
            className="btn btn-primary"
            style={{
              padding: '9px 24px',
              fontSize: '13px',
              fontWeight: 700,
              minHeight: '40px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
            }}
          >
            <Send size={15} />
            <span>Kirim untuk Verifikasi Dosen</span>
          </button>
        </div>
      </div>
    </div>
  );
};
