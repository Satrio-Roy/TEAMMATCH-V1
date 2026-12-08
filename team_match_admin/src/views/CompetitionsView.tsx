import React from 'react';
import { useAdmin } from '../context/AdminContext';
import {
  Trophy,
  Plus,
  Eye,
  Tag,
  Pencil,
  Trash2,
} from 'lucide-react';

export const CompetitionsView: React.FC = () => {
  const {
    competitions,
    setIsAddCompetitionModalOpen,
    openCompetitionDetailModal,
    openEditCompetitionModal,
    openDeleteCompetitionModal,
  } = useAdmin();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 900, color: 'var(--color-text-primary)', letterSpacing: '-0.3px' }}>
            Katalog Lomba & Delegasi Prestasi
          </h2>
          <p style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
            Kelola kompetisi mahasiswa nasional/internasional dan monitor pembentukan tim delegasi kampus.
          </p>
        </div>

        <button
          onClick={() => setIsAddCompetitionModalOpen(true)}
          className="btn btn-primary btn-sm"
          style={{ height: '38px' }}
        >
          <Plus size={16} />
          <span>Tambah Kompetisi Baru</span>
        </button>
      </div>

      {/* Grid */}
      {competitions.length === 0 ? (
        <div className="tm-card" style={{ padding: '48px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          <Trophy size={48} style={{ margin: '0 auto 10px', opacity: 0.3 }} />
          <p style={{ fontSize: '14px', fontWeight: 600 }}>Belum ada kompetisi yang dipublikasikan.</p>
          <button
            onClick={() => setIsAddCompetitionModalOpen(true)}
            className="btn btn-primary btn-sm"
            style={{ marginTop: '12px' }}
          >
            Tambah Kompetisi
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {competitions.map((c) => (
            <div
              key={c.id}
              className="tm-card tm-card-interactive tm-card-blue-stroke"
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Clickable Poster Cover */}
              <div
                style={{
                  height: '160px',
                  position: 'relative',
                  overflow: 'hidden',
                  backgroundColor: '#F1F5F9',
                  cursor: 'pointer',
                }}
                onClick={() => openCompetitionDetailModal(c.id)}
                title="Klik untuk lihat detail lengkap lomba"
              >
                <img
                  src={c.posterUrl}
                  alt={c.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800';
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    padding: '4px 10px',
                    backgroundColor: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '999px',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#0F172A',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                  }}
                >
                  {c.status}
                </span>

                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.2s ease',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0')}
                >
                  <span
                    style={{
                      padding: '6px 14px',
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(4px)',
                      borderRadius: '10px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#0F172A',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Eye size={14} color="var(--color-primary)" />
                    Lihat Detail
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--color-primary)', fontWeight: 700, marginBottom: '4px' }}>
                    <Tag size={13} />
                    <span>{c.category}</span>
                  </div>

                  <h3
                    onClick={() => openCompetitionDetailModal(c.id)}
                    style={{ fontSize: '15.5px', fontWeight: 800, color: 'var(--color-text-primary)', cursor: 'pointer', lineHeight: 1.35, marginBottom: '4px' }}
                    title={c.title}
                  >
                    {c.title}
                  </h3>

                  <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
                    {c.organizer}
                  </p>

                  <p
                    style={{
                      fontSize: '12.5px',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.45,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      marginBottom: '16px',
                    }}
                  >
                    {c.description}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      paddingTop: '12px',
                      borderTop: '1px solid var(--color-border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '12px',
                      marginBottom: '12px',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block' }}>Batas Waktu:</span>
                      <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{c.deadline}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block' }}>Biaya Pendaftaran:</span>
                      <span style={{ fontWeight: 800, color: 'var(--color-primary)' }}>
                        {!c.registrationFee || c.registrationFee <= 0
                          ? 'Gratis'
                          : `Rp ${Number(c.registrationFee).toLocaleString('id-ID')}`}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingTop: '10px', borderTop: '1px solid var(--color-border-subtle)' }}>
                    <button
                      onClick={() => openCompetitionDetailModal(c.id)}
                      className="btn btn-outline btn-sm"
                      style={{ flex: 1, padding: '6px 12px', fontSize: '11.5px' }}
                    >
                      <Eye size={13} />
                      <span>Detail</span>
                    </button>
                    <button
                      onClick={() => openEditCompetitionModal(c.id)}
                      title="Edit Lomba"
                      className="btn btn-icon"
                      style={{ width: '32px', height: '32px' }}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => openDeleteCompetitionModal(c.id)}
                      title="Hapus Lomba"
                      className="btn btn-icon"
                      style={{ width: '32px', height: '32px', color: 'var(--color-error)' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
