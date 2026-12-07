import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  buildProjectShareMessage,
  buildProjectShareUrl,
  copyTextToClipboard,
} from '../utils/projectShare';
import {
  X,
  Share2,
  Link as LinkIcon,
  Copy,
  Check,
  MessageCircle,
  Send,
  ExternalLink,
} from 'lucide-react';

export const ShareProjectModal: React.FC = () => {
  const { shareProjectId, setShareProjectId, projects, allProfiles, showToast } = useApp();
  const [copiedKind, setCopiedKind] = useState<'link' | 'message' | null>(null);

  if (!shareProjectId) return null;

  const project = projects.find((p) => p.id === shareProjectId);
  if (!project) return null;

  const owner = allProfiles.find((p) => p.id === project.ownerId);
  const shareUrl = buildProjectShareUrl(project.id);
  const shareMessage = buildProjectShareMessage(project, owner?.fullName);
  const remainingSlots = Math.max(0, project.memberSlots - project.filledSlots);

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(
    `Lowongan Proyek TeamMatch: ${project.title}`
  )}`;

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async (text: string, kind: 'link' | 'message', toastMsg: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKind(kind);
      showToast(toastMsg);
      setTimeout(() => {
        setCopiedKind((prev) => (prev === kind ? null : prev));
      }, 2500);
    } else {
      showToast('Gagal menyalin ke clipboard.', 'error');
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: `Lowongan Proyek: ${project.title}`,
        text: shareMessage,
        url: shareUrl,
      });
    } catch {
      // Pengguna membatalkan dialog share sistem
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={() => setShareProjectId(null)}
      style={{ zIndex: 1060 }}
    >
      <div
        className="modal-content"
        style={{ maxWidth: '540px', padding: '24px', maxHeight: '92vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                backgroundColor: 'var(--color-primary-pale)',
                border: '1px solid var(--color-primary-light)',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Share2 size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                Bagikan Lowongan Proyek
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                Ajak rekan mahasiswa yang sesuai untuk bergabung ke tim ini
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShareProjectId(null)}
            className="btn-icon"
            style={{ width: '32px', height: '32px' }}
            title="Tutup"
          >
            <X size={16} />
          </button>
        </div>

        {/* Ringkasan Proyek */}
        <div
          style={{
            padding: '14px 16px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #EFF6FF 0%, #F8FAFC 100%)',
            border: '1px solid #BFDBFE',
            marginBottom: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              flexWrap: 'wrap',
              marginBottom: '8px',
            }}
          >
            <span className="badge badge-sky" style={{ fontSize: '11px' }}>
              {project.category}
            </span>
            <span className="badge badge-primary" style={{ fontSize: '11px' }}>
              {remainingSlots > 0
                ? `Sisa ${remainingSlots} dari ${project.memberSlots} Slot`
                : 'Kuota Penuh'}
            </span>
          </div>
          <div
            style={{
              fontSize: '15px',
              fontWeight: 800,
              color: 'var(--color-text-primary)',
              marginBottom: '6px',
            }}
          >
            {project.title}
          </div>
          <div
            style={{
              fontSize: '12px',
              color: 'var(--color-text-secondary)',
              marginBottom: project.requiredSkills.length > 0 ? '8px' : 0,
            }}
          >
            Inisiator: <strong>{owner?.fullName || 'Mahasiswa'}</strong> • Batas:{' '}
            {project.deadline || 'Fleksibel'}
          </div>
          {project.requiredSkills.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {project.requiredSkills.map((skill, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '3px 9px',
                    borderRadius: '999px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #BFDBFE',
                    color: '#1D4ED8',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Tautan Lowongan */}
        <div style={{ marginBottom: '14px' }}>
          <label
            style={{
              display: 'block',
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              marginBottom: '6px',
            }}
          >
            Tautan Lowongan Proyek
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="input-field"
              style={{
                fontSize: '12.5px',
                backgroundColor: '#F8FAFC',
                color: 'var(--color-text-secondary)',
              }}
              onClick={(e) => e.currentTarget.select()}
            />
            <button
              type="button"
              onClick={() =>
                handleCopy(shareUrl, 'link', 'Tautan lowongan proyek berhasil disalin!')
              }
              className="btn btn-primary btn-sm"
              style={{ whiteSpace: 'nowrap', minWidth: '108px', justifyContent: 'center' }}
            >
              {copiedKind === 'link' ? <Check size={14} /> : <LinkIcon size={14} />}
              <span>{copiedKind === 'link' ? 'Tersalin!' : 'Salin Link'}</span>
            </button>
          </div>
        </div>

        {/* Pesan Ajakan */}
        <div style={{ marginBottom: '16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '6px',
            }}
          >
            <label
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
              }}
            >
              Pratinjau Pesan Ajakan
            </label>
            <button
              type="button"
              onClick={() =>
                handleCopy(shareMessage, 'message', 'Pesan lowongan proyek berhasil disalin!')
              }
              className="btn btn-outline btn-sm"
              style={{ padding: '4px 10px', fontSize: '11.5px' }}
            >
              {copiedKind === 'message' ? <Check size={13} /> : <Copy size={13} />}
              <span>{copiedKind === 'message' ? 'Tersalin!' : 'Salin Pesan'}</span>
            </button>
          </div>
          <textarea
            readOnly
            rows={4}
            value={shareMessage}
            className="textarea-field"
            style={{
              fontSize: '12px',
              backgroundColor: '#F8FAFC',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.5,
            }}
          />
        </div>

        {/* Kanal Bagikan */}
        <div>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              marginBottom: '8px',
            }}
          >
            Bagikan Melalui
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
              gap: '8px',
            }}
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
              style={{ justifyContent: 'center', textDecoration: 'none' }}
            >
              <MessageCircle size={15} color="#16A34A" />
              <span>WhatsApp</span>
            </a>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
              style={{ justifyContent: 'center', textDecoration: 'none' }}
            >
              <Send size={15} color="#0284C7" />
              <span>Telegram</span>
            </a>
            {canNativeShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="btn btn-outline btn-sm"
                style={{ justifyContent: 'center' }}
              >
                <ExternalLink size={15} color="var(--color-primary)" />
                <span>Bagikan Lainnya</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
