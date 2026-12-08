import React from 'react';
import { useAdmin } from '../context/AdminContext';
import {
  X,
  Tag,
  Calendar,
  Download,
  Building,
  FileText,
  Award,
  Trash2,
  Pencil,
  Image,
  ZoomIn,
} from 'lucide-react';

export const CompetitionDetailModal: React.FC = () => {
  const {
    competitionDetailModalId,
    closeAllModals,
    competitions,
    openEditCompetitionModal,
    openDeleteCompetitionModal,
    openPosterModal,
  } = useAdmin();

  if (!competitionDetailModalId) return null;

  const comp = competitions.find((c) => c.id === competitionDetailModalId);
  if (!comp) return null;

  return (
    <div className="modal-overlay" onClick={closeAllModals}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '780px', padding: '28px', maxHeight: '92vh' }}
      >
        {/* Top Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '14px', borderBottom: '1px solid var(--color-border)', marginBottom: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="badge badge-primary">
              <Tag size={12} />
              {comp.category}
            </span>
            <span
              className={`badge ${
                comp.status === 'Mendesak'
                  ? 'badge-danger'
                  : comp.status === 'Aktif'
                  ? 'badge-success'
                  : 'badge-sky'
              }`}
            >
              {comp.status}
            </span>
          </div>
          <button className="btn-icon" onClick={closeAllModals} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        {/* Poster Banner */}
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
            src={comp.posterUrl}
            alt={comp.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
              display: 'flex',
              alignItems: 'end',
              justifyContent: 'space-between',
              padding: '16px',
            }}
          >
            <span className="badge badge-primary" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#0F172A' }}>
              <Image size={13} color="var(--color-primary)" />
              Pamflet Resmi Lomba
            </span>
            <button
              type="button"
              onClick={() => openPosterModal(comp.posterUrl, comp.title)}
              className="btn btn-sm"
              style={{ backgroundColor: 'rgba(0, 0, 0, 0.65)', color: '#FFFFFF', backdropFilter: 'blur(4px)' }}
            >
              <ZoomIn size={14} />
              <span>Lihat Ukuran Penuh</span>
            </button>
          </div>
        </div>

        {/* Title & Organizer Info */}
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
            {comp.title}
          </h2>
          <p style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Building size={14} />
            Diselenggarakan oleh: <strong style={{ color: 'var(--color-text-primary)' }}>{comp.organizer}</strong>
          </p>
        </div>

        {/* Key Metrics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '20px' }}>
          <div style={{ padding: '14px', backgroundColor: 'var(--color-surface-variant)', borderRadius: '14px', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '10.5px', color: 'var(--color-text-muted)', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
              Batas Pendaftaran
            </span>
            <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={15} color="var(--color-primary)" />
              {comp.deadline}
            </span>
          </div>

          <div style={{ padding: '14px', backgroundColor: 'var(--color-surface-variant)', borderRadius: '14px', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '10.5px', color: 'var(--color-text-muted)', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
              TOTAL HADIAH
            </span>
            <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-text-primary)', display: 'block' }}>
              {comp.totalPrize
                ? Number.isFinite(Number(comp.totalPrize))
                  ? `Rp ${Number(comp.totalPrize).toLocaleString('id-ID')}`
                  : comp.totalPrize
                : '-'}
            </span>
          </div>

          <div style={{ padding: '14px', backgroundColor: 'var(--color-surface-variant)', borderRadius: '14px', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '10.5px', color: 'var(--color-text-muted)', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
              BIAYA PENDAFTARAN
            </span>
            <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-text-primary)', display: 'block' }}>
              {!comp.registrationFee || comp.registrationFee <= 0
                ? 'Gratis'
                : `Rp ${Number(comp.registrationFee).toLocaleString('id-ID')}`}
            </span>
          </div>

          <div style={{ padding: '14px', backgroundColor: 'var(--color-surface-variant)', borderRadius: '14px', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '10.5px', color: 'var(--color-text-muted)', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
              BUKU PANDUAN / JUKNIS
            </span>
            {comp.guidebookUrl && comp.guidebookUrl !== '#' ? (
              <a
                href={comp.guidebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={comp.guidebookUrl.startsWith('data:') ? `${comp.title}-juknis.pdf` : undefined}
                style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <Download size={14} />
                Unduh Juknis
              </a>
            ) : (
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
                Belum dilampirkan
              </span>
            )}
          </div>

          <div style={{ padding: '14px', backgroundColor: 'var(--color-surface-variant)', borderRadius: '14px', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '10.5px', color: 'var(--color-text-muted)', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
              TAUTAN SUMBER
            </span>
            {comp.sourceUrl ? (
              <a
                href={comp.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none', wordBreak: 'break-all' }}
              >
                {comp.sourceUrl}
              </a>
            ) : (
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
                Belum dilampirkan
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FileText size={14} color="var(--color-primary)" />
            Deskripsi & Syarat Delegasi
          </h3>
          <div style={{ padding: '14px 18px', backgroundColor: 'var(--color-surface-variant)', borderRadius: '14px', border: '1px solid var(--color-border)', fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
            {comp.description}
          </div>
        </div>

        {/* Registered Teams */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Award size={14} color="var(--color-primary)" />
              Tim Delegasi Mahasiswa Terdaftar ({comp.registeredTeamsList?.length || 0})
            </h3>
            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
              Target: 3 Tim
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {comp.registeredTeamsList && comp.registeredTeamsList.length > 0 ? (
              comp.registeredTeamsList.map((t, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--color-surface-variant)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--color-primary-light)',
                        color: 'var(--color-primary-dark)',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        {t.name}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                        Ketua: <strong>{t.leader}</strong> • {t.prodi}
                      </div>
                    </div>
                  </div>
                  <span className="badge badge-success" style={{ fontSize: '10px' }}>
                    Terverifikasi
                  </span>
                </div>
              ))
            ) : (
              <div style={{ padding: '16px', textAlign: 'center', backgroundColor: 'var(--color-surface-variant)', borderRadius: '12px', color: 'var(--color-text-muted)', fontSize: '12.5px' }}>
                Belum ada tim mahasiswa yang mendaftar sebagai delegasi resmi.
              </div>
            )}
          </div>
        </div>

        {/* Bottom Actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--color-border)' }}>
          <button onClick={closeAllModals} className="btn btn-outline btn-sm">
            Tutup
          </button>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => {
                closeAllModals();
                openDeleteCompetitionModal(comp.id);
              }}
              className="btn btn-danger btn-sm"
            >
              <Trash2 size={14} />
              <span>Hapus Lomba</span>
            </button>
            <button
              onClick={() => {
                closeAllModals();
                openEditCompetitionModal(comp.id);
              }}
              className="btn btn-primary btn-sm"
            >
              <Pencil size={14} />
              <span>Edit Lomba</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
