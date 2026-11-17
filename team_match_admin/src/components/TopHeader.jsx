import React from 'react';
import { Search, Calendar, Bell, Plus } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function TopHeader() {
  const {
    searchQuery,
    setSearchQuery,
    openModal,
    activeView,
    setActiveView,
    unreadNotifsCount
  } = useAdmin();

  return (
    <header id="topbar" className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-4 z-10">
      {/* Search Input */}
      <div className="relative max-w-md w-full">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari judul proyek, mahasiswa, NIM, atau topik..."
          className="w-full pl-9 pr-12 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 bg-slate-200 text-slate-500 rounded text-[10px] font-mono">
          ⌘K
        </span>
      </div>

      {/* Right Header Actions */}
      <div className="flex items-center gap-3">
        {/* Semester Pill */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl text-xs font-medium text-slate-700">
          <Calendar className="w-3.5 h-3.5 text-slate-500" />
          <span>Ganjil 2026/2027</span>
        </div>

        {/* Notification Bell */}
        <button
          onClick={() => setActiveView('notifications')}
          title="Buka Pusat Notifikasi & Broadcast"
          className={`relative p-2 rounded-xl transition-all cursor-pointer ${
            activeView === 'notifications'
              ? 'text-blue-600 bg-blue-50 border border-blue-200 shadow-xs'
              : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
          }`}
        >
          <Bell className="w-5 h-5" />
          {unreadNotifsCount > 0 ? (
            <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 bg-rose-500 text-white text-[10px] font-black rounded-full flex items-center justify-center leading-none shadow-xs border-2 border-white">
              {unreadNotifsCount}
            </span>
          ) : (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-slate-300"></span>
          )}
        </button>

        <div className="h-6 w-px bg-slate-200"></div>

        {/* Quick Add Button */}
        <button
          onClick={() => openModal('competition', { mode: 'add', comp: null })}
          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-blue-500/20 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Lomba</span>
        </button>
      </div>
    </header>
  );
}
