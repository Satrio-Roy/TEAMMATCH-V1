import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, Plus, Trash2, Check, User, Upload, Award, ShieldCheck, Clock, AlertTriangle } from 'lucide-react';
import { SubmitPortfolioModal } from './SubmitPortfolioModal';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ isOpen, onClose }) => {
  const { currentProfile, updateProfile, deletePortfolioItem, showToast } = useApp();

  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(currentProfile.avatarUrl);
  const [bio, setBio] = useState(currentProfile.bio);
  const [gpa, setGpa] = useState(currentProfile.gpa);
  const [availability, setAvailability] = useState(currentProfile.availability);
  const [skills, setSkills] = useState<string[]>(currentProfile.skills);
  const [interests, setInterests] = useState<string[]>(currentProfile.interests);
  const [portfolioLinks, setPortfolioLinks] = useState<string[]>(currentProfile.portfolioLinks || []);
  const [isSubmitPortfolioModalOpen, setIsSubmitPortfolioModalOpen] = useState(false);

  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');
  const [newLink, setNewLink] = useState('');

  useEffect(() => {
    if (isOpen) {
      setAvatarUrl(currentProfile.avatarUrl);
      setBio(currentProfile.bio);
      setGpa(currentProfile.gpa);
      setAvailability(currentProfile.availability);
      setSkills(currentProfile.skills);
      setInterests(currentProfile.interests);
      setPortfolioLinks(currentProfile.portfolioLinks || []);
    }
  }, [isOpen, currentProfile]);

  if (!isOpen) return null;

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('Ukuran berkas foto maksimal 5 MB', 'error');
        return;
      }
      if (!file.type.startsWith('image/')) {
        showToast('Format berkas harus berupa gambar (JPG, PNG, WebP)', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setAvatarUrl(result);
          showToast('Foto profil berhasil dimuat!');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl(undefined);
    showToast('Foto profil dihapus');
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleAddInterest = () => {
    if (newInterest.trim() && !interests.includes(newInterest.trim())) {
      setInterests([...interests, newInterest.trim()]);
      setNewInterest('');
    }
  };

  const handleRemoveInterest = (interest: string) => {
    setInterests(interests.filter((i) => i !== interest));
  };

  const handleAddLink = () => {
    if (newLink.trim()) {
      setPortfolioLinks([...portfolioLinks, newLink.trim()]);
      setNewLink('');
    }
  };

  const handleRemoveLink = (link: string) => {
    setPortfolioLinks(portfolioLinks.filter((l) => l !== link));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      avatarUrl,
      bio,
      gpa: Math.min(4.0, Math.max(0.0, Number(gpa))),
      availability,
      skills,
      interests,
      portfolioLinks,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ maxWidth: '620px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-light)',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <User size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 800 }}>Edit Profil Mahasiswa</h3>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                {currentProfile.fullName} • {currentProfile.studentNumberMock}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="btn-icon" style={{ width: '34px', height: '34px' }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
          {/* Foto Profil Mahasiswa (Upload dari File) */}
          <div
            style={{
              padding: '16px',
              backgroundColor: 'var(--color-surface-variant)',
              borderRadius: '16px',
              border: '1px solid var(--color-border)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            {/* Avatar Preview */}
            <div
              style={{
                position: 'relative',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                fontWeight: 900,
                border: '3px solid #FFFFFF',
                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.25)',
                overflow: 'hidden',
                flexShrink: 0,
              }}
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Foto Profil"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                currentProfile.fullName.charAt(0)
              )}
            </div>

            {/* Upload & Actions */}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                Foto Profil Mahasiswa
              </div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '10px' }}>
                Unggah foto profil dari file komputer Anda (JPG, PNG, WebP maks. 5 MB).
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <label
                  className="btn btn-primary btn-sm"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    fontWeight: 700,
                  }}
                >
                  <Upload size={14} />
                  <span>Pilih Foto dari File</span>
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleAvatarUpload}
                  />
                </label>

                {avatarUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    className="btn btn-outline btn-sm"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: 'var(--color-error)',
                      borderColor: '#FECACA',
                    }}
                  >
                    <Trash2 size={14} />
                    <span>Hapus Foto</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bio */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
              Bio / Deskripsi Diri
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="textarea-field"
              required
            />
          </div>

          {/* IPK & Ketersediaan */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
                Indeks Prestasi Kumulatif (IPK)
              </label>
              <input
                type="number"
                step="0.01"
                min="0.00"
                max="4.00"
                value={gpa}
                onChange={(e) => setGpa(parseFloat(e.target.value) || 0)}
                className="input-field"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
                Status Ketersediaan Waktu
              </label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value as any)}
                className="input-field"
                style={{ borderRadius: '12px', cursor: 'pointer' }}
              >
                <option value="Tersedia">Tersedia</option>
                <option value="Terbatas">Terbatas</option>
                <option value="Sibuk">Sibuk</option>
              </select>
            </div>
          </div>

          {/* Keahlian (Skills) Manager */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
              Keahlian (Skills)
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Ketik keahlian (cth: Flutter, UI/UX)..."
                className="input-field"
              />
              <button type="button" onClick={handleAddSkill} className="btn btn-secondary btn-sm">
                <Plus size={16} />
                <span>Tambah</span>
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {skills.map((s) => (
                <span
                  key={s}
                  style={{
                    padding: '4px 8px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-primary-pale)',
                    color: 'var(--color-primary)',
                    fontSize: '12px',
                    fontWeight: 600,
                    border: '1px solid var(--color-primary-light)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {s}
                  <X
                    size={13}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleRemoveSkill(s)}
                  />
                </span>
              ))}
            </div>
          </div>

          {/* Minat & Topik Manager */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
              Minat & Topik Proyek
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input
                type="text"
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                placeholder="Ketik minat (cth: Mobile App, Smart City)..."
                className="input-field"
              />
              <button type="button" onClick={handleAddInterest} className="btn btn-secondary btn-sm">
                <Plus size={16} />
                <span>Tambah</span>
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {interests.map((int) => (
                <span
                  key={int}
                  style={{
                    padding: '4px 8px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-surface-variant)',
                    color: 'var(--color-text-primary)',
                    fontSize: '12px',
                    fontWeight: 600,
                    border: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {int}
                  <X
                    size={13}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleRemoveInterest(int)}
                  />
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio Links */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
              Tautan Portofolio / GitHub
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input
                type="url"
                value={newLink}
                onChange={(e) => setNewLink(e.target.value)}
                placeholder="https://github.com/username/project"
                className="input-field"
              />
              <button type="button" onClick={handleAddLink} className="btn btn-secondary btn-sm">
                <Plus size={16} />
                <span>Tambah</span>
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {portfolioLinks.map((link) => (
                <div
                  key={link}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-surface-variant)',
                    fontSize: '12px',
                  }}
                >
                  <span style={{ wordBreak: 'break-all' }}>{link}</span>
                  <Trash2
                    size={14}
                    color="var(--color-error)"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleRemoveLink(link)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Portofolio & Sertifikat (Selaras 100% dengan Mobile) */}
          <div
            style={{
              padding: '16px',
              backgroundColor: '#F8FAFC',
              borderRadius: '16px',
              border: '1px solid #BFDBFE',
              marginBottom: '24px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    backgroundColor: '#EFF6FF',
                    color: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Award size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--color-text-primary)', margin: 0 }}>
                    Portofolio & Sertifikat
                  </h4>
                  <p style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)', margin: 0 }}>
                    Unggah foto bukti sertifikat dari komputer untuk verifikasi dosen
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsSubmitPortfolioModalOpen(true)}
                className="btn btn-primary btn-sm"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                <Upload size={13} />
                <span>Upload Foto Portofolio</span>
              </button>
            </div>

            {/* Existing Portfolio Items Mini List */}
            {currentProfile.portfolioItems && currentProfile.portfolioItems.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
                {currentProfile.portfolioItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      backgroundColor: '#FFFFFF',
                      borderRadius: '10px',
                      border: '1px solid #E2E8F0',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        style={{ width: '42px', height: '32px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0 }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-primary)', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                          {item.title}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                          {item.verificationStatus === 'verified' && (
                            <span style={{ fontSize: '10.5px', color: '#059669', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                              <ShieldCheck size={11} /> Terverifikasi Dosen
                            </span>
                          )}
                          {item.verificationStatus === 'pending' && (
                            <span style={{ fontSize: '10.5px', color: '#D97706', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                              <Clock size={11} /> Menunggu Verifikasi
                            </span>
                          )}
                          {item.verificationStatus === 'revision' && (
                            <span style={{ fontSize: '10.5px', color: '#DC2626', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                              <AlertTriangle size={11} /> Perlu Revisi
                            </span>
                          )}
                          {(!item.verificationStatus || item.verificationStatus === 'unsubmitted') && (
                            <span style={{ fontSize: '10.5px', color: '#64748B', fontWeight: 600 }}>
                              Draft
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => deletePortfolioItem(item.id)}
                      title="Hapus portofolio"
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#EF4444',
                        cursor: 'pointer',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  padding: '12px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '10px',
                  border: '1px dashed #CBD5E1',
                  textAlign: 'center',
                  marginTop: '10px',
                }}
              >
                <p style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)', margin: 0 }}>
                  Belum ada sertifikat/portofolio yang diunggah. Klik <strong>"Upload Foto Portofolio"</strong> untuk memilih berkas dari komputer.
                </p>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button type="button" onClick={onClose} className="btn btn-outline">
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} />
              <span>Simpan Profil</span>
            </button>
          </div>
        </form>

        {/* Modal Upload Portofolio Selaras Mobile */}
        <SubmitPortfolioModal
          isOpen={isSubmitPortfolioModalOpen}
          onClose={() => setIsSubmitPortfolioModalOpen(false)}
        />
      </div>
    </div>
  );
};
