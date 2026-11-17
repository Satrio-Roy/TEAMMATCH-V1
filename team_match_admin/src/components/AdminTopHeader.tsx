import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { Search, Bell, Calendar, Plus, Menu } from 'lucide-react';

interface TopHeaderProps {
  onToggleSidebar: () => void;
}

export const AdminTopHeader: React.FC<TopHeaderProps> = ({ onToggleSidebar }) => {
  const { globalSearch, setGlobalSearch, setIsAddCompetitionModalOpen, activityLogs } = useAdmin();

  return (
    <header className="app-topheader">
      {/* Mobile Hamburger & Global Search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: '1 1 360px', maxWidth: '480px' }}>
        <button
          onClick={onToggleSidebar}
          className="btn-icon mobile-hamburger"
          style={{ display: 'none', width: '36px', height: '36px' }}
        >
          <Menu size={18} />
        </button>

        <div style={{ position: 'relative', width: '100%' }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-muted)',
            }}
          />
          <input
            type="text"
            className="input-field"
            style={{
              paddingLeft: '38px',
              paddingRight: '48px',
              height: '38px',
              fontSize: '12.5px',
              backgroundColor: '#F8FAFC',
            }}
            placeholder="Cari judul proyek, mahasiswa, NIM, atau topik..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
          />
          <span
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              padding: '2px 6px',
              backgroundColor: '#E2E8F0',
              color: '#64748B',
              borderRadius: '4px',
              fontSize: '10px',
              fontFamily: 'monospace',
            }}
          >
            ⌘K
          </span>
        </div>
      </div>

      {/* Right Header Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {/* Semester Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            backgroundColor: '#F1F5F9',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: 600,
            color: 'var(--color-text-secondary)',
          }}
          className="semester-pill"
        >
          <Calendar size={14} color="var(--color-text-muted)" />
          <span>Ganjil 2026/2027</span>
        </div>

        {/* Notification Bell */}
        <div style={{ position: 'relative' }}>
          <button className="btn-icon" style={{ width: '38px', height: '38px' }} title="Notifikasi Aktivitas">
            <Bell size={18} />
          </button>
          {activityLogs.length > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '6px',
                right: '6px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-error)',
              }}
            />
          )}
        </div>

        <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--color-border)' }} />

        {/* Quick Add Button */}
        <button
          onClick={() => setIsAddCompetitionModalOpen(true)}
          className="btn btn-primary btn-sm"
          style={{ height: '38px' }}
        >
          <Plus size={16} />
          <span>Tambah Lomba</span>
        </button>
      </div>
    </header>
  );
};
