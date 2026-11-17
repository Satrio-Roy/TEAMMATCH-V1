import React from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Trophy,
  Sliders,
  FileText,
  RotateCcw,
  Bell,
  LogOut
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function Sidebar() {
  const {
    activeView,
    setActiveView,
    resetData,
    unreadNotifsCount,
    currentUser,
    logout
  } = useAdmin();

  const navItems = [
    { section: 'Utama' },
    { id: 'dashboard', label: 'Dashboard Ringkasan', icon: LayoutDashboard },
    { id: 'notifications', label: 'Notifikasi & Broadcast', icon: Bell, badge: unreadNotifsCount },
    { id: 'projects', label: 'Proyek PJBL & Moderasi', icon: FolderKanban },
    { id: 'students', label: 'Data Mahasiswa', icon: Users },
    { section: 'Kemahasiswaan' },
    { id: 'competitions', label: 'Katalog Lomba', icon: Trophy },
    { id: 'saw', label: 'Konfigurasi SPK SAW', icon: Sliders },
    { id: 'reports', label: 'Laporan & Ekspor IKU', icon: FileText },
  ];

  return (
    <aside id="sidebar" className="w-64 bg-white border-r border-slate-200 flex flex-col flex-shrink-0 z-20 transition-smooth select-none">
      {/* Brand Header */}
      <div className="h-16 px-5 border-b border-slate-100 flex items-center gap-3">
        <img
          src="/assets/img/logo.png"
          alt="TeamMatch Logo"
          className="w-9 h-9 object-contain rounded-lg border border-slate-100 shadow-sm"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        <div>
          <h1 className="text-sm font-extrabold tracking-tight text-slate-900 leading-none">TeamMatch</h1>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded mt-0.5 inline-block">
            Portal Admin
          </span>
        </div>
      </div>

      {/* Main Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item, idx) => {
          if (item.section) {
            return (
              <div
                key={`sec-${idx}`}
                className={`${idx > 0 ? 'pt-4 ' : ''}px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400`}
              >
                {item.section}
              </div>
            );
          }

          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-left ${
                isActive
                  ? 'nav-item-active'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="flex-1">{item.label}</span>
              {item.badge > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500 text-white leading-none">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Profile & Footer Action */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-white border border-slate-200/80 shadow-xs mb-2">
          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
            {currentUser?.initials || 'DH'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-800 truncate">{currentUser?.name || 'Dr. Hendra, M.T.'}</p>
            <p className="text-[10px] text-slate-500 truncate">{currentUser?.role || 'Koordinator PJBL Kampus'}</p>
          </div>
          <button
            onClick={logout}
            title="Keluar dari Portal Admin (Logout)"
            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center justify-between text-[11px] px-1 text-slate-400">
          <button
            onClick={() => {
              if (window.confirm('Reset semua data ke data awal pabrik?')) {
                resetData();
              }
            }}
            className="hover:text-rose-600 transition-colors flex items-center gap-1 font-medium"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Data</span>
          </button>
          <span>v1.0.4 React</span>
        </div>
      </div>
    </aside>
  );
}
