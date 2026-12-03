import React from 'react';
import { useAdmin } from '../context/AdminContext';
import type { AdminTab } from '../types';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Trophy,
  Sliders,
  FileText,
  Settings,
  X,
  ExternalLink,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminSidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { activeTab, setActiveTab, logout, projects, students, adminName } = useAdmin();
  const adminInitials = adminName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || 'A';

  const pendingCount = projects.filter((p) => p.status === 'pending').length;
  const unassignedCount = students.filter((s) => s.statusTeam === 'Belum Ada Tim').length;
  const pendingPortfoliosCount = students
    .flatMap((s) => s.portfolioItems || [])
    .filter((item) => item.verificationStatus === 'pending').length;
  const hasUnseenPortfolios = pendingPortfoliosCount > 0;

  const handleNav = (tab: AdminTab) => {
    setActiveTab(tab);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.4)',
            backdropFilter: 'blur(3px)',
            zIndex: 35,
          }}
        />
      )}

      <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand Header */}
        <div
          style={{
            height: '64px',
            padding: '0 20px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="assets/img/logo.png"
              alt="TeamMatch Logo"
              style={{
                width: '36px',
                height: '36px',
                objectFit: 'contain',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              }}
              onError={(e) => {
                // Fallback SVG if logo.png not found
                (e.target as HTMLImageElement).src =
                  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%232563EB'><path d='M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z'/></svg>";
              }}
            />
            <div>
              <h1 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--color-text-primary)', lineHeight: 1 }}>
                TeamMatch
              </h1>
              <span
                style={{
                  fontSize: '9.5px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--color-primary)',
                  backgroundColor: 'var(--color-primary-pale)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  display: 'inline-block',
                  marginTop: '3px',
                }}
              >
                Portal Admin
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="btn-icon"
            style={{ display: 'none', width: '32px', height: '32px' }}
            id="mobile-sidebar-close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation List */}
        <nav style={{ padding: '16px 12px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ padding: '4px 12px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)' }}>
            Utama
          </div>

          <button
            onClick={() => handleNav('dashboard')}
            className={`btn-nav ${activeTab === 'dashboard' ? 'active' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '12px',
              border: activeTab === 'dashboard' ? '1px solid var(--color-primary-light)' : '1px solid transparent',
              backgroundColor: activeTab === 'dashboard' ? 'var(--color-primary-pale)' : 'transparent',
              color: activeTab === 'dashboard' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: activeTab === 'dashboard' ? 700 : 500,
              fontSize: '13px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <LayoutDashboard size={18} />
              <span>Dashboard Ringkasan</span>
            </div>
          </button>

          {/* Dedicated Verifikasi Portofolio Menu */}
          {/* Dedicated Verifikasi Portofolio Menu */}
          <button
            onClick={() => handleNav('portfolio-verification')}
            className={`btn-nav ${activeTab === 'portfolio-verification' ? 'active' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '12px',
              border: activeTab === 'portfolio-verification' ? '1px solid var(--color-primary-light)' : '1px solid transparent',
              backgroundColor: activeTab === 'portfolio-verification' ? 'var(--color-primary-pale)' : 'transparent',
              color: activeTab === 'portfolio-verification' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: activeTab === 'portfolio-verification' ? 700 : 500,
              fontSize: '13px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShieldCheck size={18} />
              <span>Verifikasi Portofolio</span>
            </div>
            {hasUnseenPortfolios && (
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#EF4444',
                  flexShrink: 0,
                }}
              />
            )}
          </button>

          <button
            onClick={() => handleNav('projects')}
            className={`btn-nav ${activeTab === 'projects' ? 'active' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '12px',
              border: activeTab === 'projects' ? '1px solid var(--color-primary-light)' : '1px solid transparent',
              backgroundColor: activeTab === 'projects' ? 'var(--color-primary-pale)' : 'transparent',
              color: activeTab === 'projects' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: activeTab === 'projects' ? 700 : 500,
              fontSize: '13px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FolderKanban size={18} />
              <span>Proyek dan Moderasi</span>
            </div>
            {pendingCount > 0 && (
              <span
                style={{
                  fontSize: '10.5px',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: '999px',
                  backgroundColor: '#EF4444',
                  color: '#FFFFFF',
                  boxShadow: '0 1px 3px rgba(239, 68, 68, 0.35)',
                }}
              >
                {pendingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => handleNav('students')}
            className={`btn-nav ${activeTab === 'students' ? 'active' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '12px',
              border: activeTab === 'students' ? '1px solid var(--color-primary-light)' : '1px solid transparent',
              backgroundColor: activeTab === 'students' ? 'var(--color-primary-pale)' : 'transparent',
              color: activeTab === 'students' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: activeTab === 'students' ? 700 : 500,
              fontSize: '13px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Users size={18} />
              <span>Data Mahasiswa</span>
            </div>
            {unassignedCount > 0 && (
              <span className="badge badge-sky" style={{ fontSize: '10.5px', padding: '2px 7px' }}>
                {unassignedCount}
              </span>
            )}
          </button>

          <div style={{ padding: '16px 12px 4px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)' }}>
            Kemahasiswaan
          </div>

          <button
            onClick={() => handleNav('competitions')}
            className={`btn-nav ${activeTab === 'competitions' ? 'active' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '12px',
              border: activeTab === 'competitions' ? '1px solid var(--color-primary-light)' : '1px solid transparent',
              backgroundColor: activeTab === 'competitions' ? 'var(--color-primary-pale)' : 'transparent',
              color: activeTab === 'competitions' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: activeTab === 'competitions' ? 700 : 500,
              fontSize: '13px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Trophy size={18} />
              <span>Katalog Lomba</span>
            </div>
          </button>

          <button
            onClick={() => handleNav('saw')}
            className={`btn-nav ${activeTab === 'saw' ? 'active' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '12px',
              border: activeTab === 'saw' ? '1px solid var(--color-primary-light)' : '1px solid transparent',
              backgroundColor: activeTab === 'saw' ? 'var(--color-primary-pale)' : 'transparent',
              color: activeTab === 'saw' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: activeTab === 'saw' ? 700 : 500,
              fontSize: '13px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
          
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FileText size={18} />
              <span>Laporan & Ekspor</span>
            </div>
          </button>

          <button
            onClick={() => handleNav('account-settings')}
            className={`btn-nav ${activeTab === 'account-settings' ? 'active' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '12px',
              border: activeTab === 'account-settings' ? '1px solid var(--color-primary-light)' : '1px solid transparent',
              backgroundColor: activeTab === 'account-settings' ? 'var(--color-primary-pale)' : 'transparent',
              color: activeTab === 'account-settings' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: activeTab === 'account-settings' ? 700 : 500,
              fontSize: '13px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Settings size={18} />
              <span>Pengaturan Akun</span>
            </div>
          </button>
        </nav>

        {/* User Profile Footer (Unified with Logout) */}
        <div
          style={{
            padding: '12px 14px',
            borderTop: '1px solid var(--color-border)',
            backgroundColor: '#FFFFFF',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '8px 10px',
              borderRadius: '14px',
              backgroundColor: 'var(--color-surface-variant)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '13px',
                  border: '1.5px solid var(--color-primary)',
                  flexShrink: 0,
                }}
              >
                {adminInitials}
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '12.5px', fontWeight: 800, color: 'var(--color-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {adminName}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Koordinator PJBL Kampus
                </div>
              </div>
            </div>

            <button
              onClick={logout}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                border: '1px solid var(--color-border)',
                backgroundColor: '#FFFFFF',
                color: '#64748B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                flexShrink: 0,
              }}
              title="Keluar dari sesi Admin"
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F1F5F9';
                e.currentTarget.style.borderColor = '#CBD5E1';
                e.currentTarget.style.color = '#334155';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.color = '#64748B';
              }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
