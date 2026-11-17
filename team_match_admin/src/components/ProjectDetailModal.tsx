import React from 'react';
import { useAdmin } from '../context/AdminContext';
import {
  X,
  Tag,
  Calendar,
  Image,
  ImageOff,
  ZoomIn,
  AlignLeft,
  CheckCircle2,
  ShieldAlert,
  Check,
  Trash2,
  UserPlus,
} from 'lucide-react';

export const ProjectDetailModal: React.FC = () => {
  const {
    projectDetailModalId,
    closeAllModals,
    projects,
    students,
    updateProjectStatus,
    openDeleteProjectModal,
    openInterventionModal,
    openPosterModal,
  } = useAdmin();

  if (!projectDetailModalId) return null;

  const proj = projects.find((p) => p.id === projectDetailModalId);
  if (!proj) return null;

  const owner = students.find((s) => s.id === proj.ownerId) || {
    name: proj.ownerName,
    nim: '220101001',
    prodi: proj.prodi,
    cohort: 2022,
    gpa: 3.75,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    email: `${proj.ownerName.toLowerCase().replace(/\s+/g, '.')}@student.ac.id`,
  };

  const statusBadge = () => {
    if (proj.status === 'approved' || proj.status === 'open') {
      return (
        <span className="badge badge-success">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          Status: Proyek Aktif
        </span>
      );
    } else if (proj.status === 'pending') {
      return (
        <span className="badge badge-warning animate-pulse">
          <span className="w-2 h-2 rounded-full bg-amber-500"></span>
          Menunggu Approval Dosen
        </span>
      );
    } else if (proj.status === 'completed') {
      return (
        <span className="badge badge-sky">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          Proyek Selesai
        </span>
      );
    }
    return <span className="badge badge-danger">Ditolak / Ditutup</span>;
  };

  const handleApprove = () => {
    updateProjectStatus(proj.id, 'approved');
    closeAllModals();
  };

  const handleReject = () => {
    updateProjectStatus(proj.id, 'rejected');
    closeAllModals();
  };

  return (
    <div className="modal-overlay" onClick={closeAllModals}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '780px', padding: '28px', maxHeight: '92vh' }}
      >
        {/* Top Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid var(--color-border)', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="badge badge-primary">
              <Tag size={12} />
              {proj.category}
            </span>
            {statusBadge()}
          </div>
          <button className="btn-icon" onClick={closeAllModals} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        {/* Poster Section */}
        {proj.posterUrl ? (
          <div
            style={{
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              backgroundColor: '#0F172A',
              marginBottom: '20px',
              height: '240px',
            }}
          >
            <img
              src={proj.posterUrl}
              alt={proj.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                padding: '16px',
              }}
            >
              <span className="badge badge-primary" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#0F172A' }}>
                <Image size={13} color="var(--color-primary)" />
                Pamflet Promosi Resmi
              </span>
              <button
                type="button"
                onClick={() => openPosterModal(proj.posterUrl!, proj.title)}
                className="btn btn-sm"
                style={{ backgroundColor: 'rgba(0, 0, 0, 0.65)', color: '#FFFFFF', backdropFilter: 'blur(4px)' }}
              >
                <ZoomIn size={14} />
                <span>Lihat Ukuran Penuh</span>
              </button>
            </div>
          </div>
        ) : (
          <div
            style={{
              padding: '16px',
              backgroundColor: 'var(--color-surface-variant)',
              border: '1px solid var(--color-border)',
              borderRadius: '16px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: '#E2E8F0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-muted)',
              }}
            >
              <ImageOff size={20} />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                Proyek Berbasis Deskripsi Teks
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                Inisiator tidak melampirkan berkas poster grafis (opsional).
              </div>
            </div>
          </div>
        )}

        {/* Title & Leader Profile Grid */}
        <div style={{ marginBottom: '22px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-text-primary)', lineHeight: 1.35 }}>
            {proj.title}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '6px' }}>
            <span>ID: <code style={{ padding: '2px 6px', background: '#F1F5F9', borderRadius: '4px', fontFamily: 'monospace' }}>{proj.id}</code></span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={14} />
              Batas Waktu: <strong style={{ color: 'var(--color-text-primary)' }}>{proj.deadline}</strong>
            </span>
          </div>

          {/* Leader Card */}
          <div
            style={{
              marginTop: '14px',
              padding: '16px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img
                src={owner.avatar}
                alt={owner.name}
                style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #FFFFFF' }}
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                    {owner.name}
                  </h4>
                  <span className="badge badge-primary" style={{ fontSize: '10px', padding: '2px 6px' }}>
                    Ketua Proyek
                  </span>
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                  NIM: {owner.nim} • {owner.prodi} (Angkatan {owner.cohort})
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                  {owner.email}
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                IPK Kumulatif
              </div>
              <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                {owner.gpa ? owner.gpa.toFixed(2) : '3.50'}
              </div>
            </div>
          </div>
        </div>

        {/* Description Block */}
        <div style={{ marginBottom: '22px' }}>
          <h3 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <AlignLeft size={14} color="var(--color-primary)" />
            Deskripsi & Latar Belakang Proyek
          </h3>
          <div
            style={{
              padding: '14px 18px',
              backgroundColor: 'var(--color-surface-variant)',
              borderRadius: '14px',
              border: '1px solid var(--color-border)',
              fontSize: '13px',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.5,
            }}
          >
            {proj.description}
          </div>
        </div>

        {/* Formation & Vacancies Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          {/* Members formation */}
          <div style={{ padding: '16px', borderRadius: '16px', border: '1px solid var(--color-border)', backgroundColor: '#FFFFFF' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                Formasi Anggota Tim
              </h4>
              <span style={{ fontSize: '12px', fontWeight: 700, color: proj.filledSlots >= proj.memberSlots ? 'var(--color-success)' : 'var(--color-warning)' }}>
                {proj.filledSlots} dari {proj.memberSlots} Terisi
              </span>
            </div>

            <div style={{ width: '100%', height: '8px', backgroundColor: '#F1F5F9', borderRadius: '4px', overflow: 'hidden', marginBottom: '14px' }}>
              <div
                style={{
                  width: `${(proj.filledSlots / proj.memberSlots) * 100}%`,
                  height: '100%',
                  backgroundColor: 'var(--color-primary)',
                  borderRadius: '4px',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {proj.members.map((m, idx) => (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    backgroundColor: 'var(--color-surface-variant)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-primary-light)',
                        color: 'var(--color-primary-dark)',
                        fontSize: '11px',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        {m.name}
                      </div>
                      <div style={{ fontSize: '10.5px', color: 'var(--color-text-secondary)' }}>
                        Peran: <strong style={{ color: 'var(--color-primary)' }}>{m.role}</strong>
                      </div>
                    </div>
                  </div>
                  <span className="badge badge-success" style={{ fontSize: '10px' }}>
                    Terdaftar
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements & Target */}
          <div style={{ padding: '16px', borderRadius: '16px', border: '1px solid var(--color-border)', backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
                Keahlian yang Dicari
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                {proj.requiredSkills.map((sk) => (
                  <span key={sk} className="badge badge-primary" style={{ fontSize: '11px' }}>
                    <CheckCircle2 size={12} />
                    {sk}
                  </span>
                ))}
              </div>

              <h4 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
                Target Program Studi
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {proj.targetPrograms.map((tp) => (
                  <span key={tp} className="badge badge-sky" style={{ fontSize: '11px' }}>
                    {tp}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: '12px', borderTop: '1px solid var(--color-border-subtle)', marginTop: '14px', fontSize: '11.5px', color: 'var(--color-text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Target Angkatan: <strong>{proj.targetCohorts.join(', ')}</strong></span>
              <span>Urgensi: <strong style={{ color: 'var(--color-warning)', textTransform: 'uppercase' }}>{proj.urgency}</strong></span>
            </div>
          </div>
        </div>

        {/* Footer Moderation Panel */}
        <div style={{ paddingTop: '18px', borderTop: '1px solid var(--color-border)' }}>
          {proj.status === 'pending' ? (
            <div>
              <div
                style={{
                  padding: '14px 18px',
                  backgroundColor: 'var(--color-warning-light)',
                  border: '1px solid #FDE68A',
                  borderRadius: '14px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                }}
              >
                <ShieldAlert size={20} color="var(--color-warning)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#92400E' }}>
                    Persetujuan Koordinator Diperlukan
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#B45309', marginTop: '2px' }}>
                    Proyek ini berstatus <strong>Menunggu Persetujuan (Pending)</strong>. Setelah Anda menekan tombol Setujui (ACC), proyek akan otomatis dipublikasikan dan dapat dicari oleh mahasiswa di aplikasi mobile TeamMatch.
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={closeAllModals} className="btn btn-outline btn-sm">
                    Kembali
                  </button>
                  <button
                    onClick={() => {
                      closeAllModals();
                      openDeleteProjectModal(proj.id);
                    }}
                    className="btn btn-danger btn-sm"
                  >
                    <ShieldAlert size={14} />
                    <span>Take Down (Judol/Ilegal)</span>
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={handleReject} className="btn btn-outline btn-sm">
                    <X size={14} />
                    <span>Tolak Proyek</span>
                  </button>
                  <button onClick={handleApprove} className="btn btn-success btn-sm">
                    <Check size={16} />
                    <span>Setujui Proyek (ACC)</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--color-success)' }}>
                <CheckCircle2 size={16} />
                <span>Proyek telah diverifikasi dan aktif dalam sistem PJBL</span>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => {
                    closeAllModals();
                    openDeleteProjectModal(proj.id);
                  }}
                  className="btn btn-danger btn-sm"
                >
                  <Trash2 size={14} />
                  <span>Take Down / Hapus</span>
                </button>
                <button onClick={closeAllModals} className="btn btn-outline btn-sm">
                  Tutup
                </button>
                <button
                  onClick={() => {
                    closeAllModals();
                    openInterventionModal(proj.id);
                  }}
                  className="btn btn-primary btn-sm"
                >
                  <UserPlus size={14} />
                  <span>Intervensi Tim</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
