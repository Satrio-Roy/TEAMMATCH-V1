import React from 'react';
import {
  Eye,
  ImageOff,
  ArrowUpRight,
  Check,
  X,
  UserPlus,
  Trash2,
  FolderSearch
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function ProjectsView() {
  const {
    projects,
    searchQuery,
    statusFilter,
    setStatusFilter,
    openModal,
    approveProject,
    rejectProject
  } = useAdmin();

  // Filter projects by status & search
  const filteredProjects = projects.filter(p => {
    // Status filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'open' && p.status !== 'open' && p.status !== 'approved') return false;
      if (statusFilter === 'pending' && p.status !== 'pending') return false;
      if (statusFilter === 'completed' && p.status !== 'completed') return false;
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchTitle = (p.title || '').toLowerCase().includes(q);
      const matchCat = (p.category || '').toLowerCase().includes(q);
      const matchOwner = (p.ownerName || '').toLowerCase().includes(q);
      const matchProdi = (p.prodi || '').toLowerCase().includes(q);
      if (!matchTitle && !matchCat && !matchOwner && !matchProdi) return false;
    }

    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Manajemen & Moderasi Proyek PJBL</h2>
          <p className="text-xs text-slate-500 mt-0.5">Kelola lowongan proyek mahasiswa, validasi pamflet/poster, dan intervensi anggota.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setStatusFilter('pending')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
              statusFilter === 'pending'
                ? 'bg-amber-500 text-white border-amber-600'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200'
            }`}
          >
            Menunggu Persetujuan
          </button>
          <button
            onClick={() => setStatusFilter('open')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
              statusFilter === 'open'
                ? 'bg-emerald-600 text-white border-emerald-700'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
            }`}
          >
            Aktif
          </button>
          <button
            onClick={() => setStatusFilter('completed')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
              statusFilter === 'completed'
                ? 'bg-blue-600 text-white border-blue-700'
                : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200'
            }`}
          >
            Selesai
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4 w-16">Pamflet</th>
                <th className="py-3 px-4">Judul Proyek & Kategori</th>
                <th className="py-3 px-4">Ketua Tim & Prodi</th>
                <th className="py-3 px-4">Kuota Anggota</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi Tindak Lanjut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-slate-400">
                    <FolderSearch className="w-10 h-10 mx-auto mb-2 opacity-40" />
                    <p className="text-sm font-medium">Tidak ada data proyek yang cocok.</p>
                  </td>
                </tr>
              ) : (
                filteredProjects.map(p => {
                  let statusBadge = (
                    <span className="badge-pill bg-slate-100 text-slate-600 border border-slate-200">
                      Ditutup
                    </span>
                  );
                  if (p.status === 'approved' || p.status === 'open') {
                    statusBadge = (
                      <span className="badge-pill bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        Aktif
                      </span>
                    );
                  } else if (p.status === 'pending') {
                    statusBadge = (
                      <span className="badge-pill bg-amber-50 text-amber-700 border border-amber-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                        Menunggu Approval
                      </span>
                    );
                  } else if (p.status === 'completed') {
                    statusBadge = (
                      <span className="badge-pill bg-blue-50 text-blue-700 border border-blue-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        Selesai
                      </span>
                    );
                  }

                  const posterCell = p.posterUrl ? (
                    <div
                      className="relative group cursor-pointer"
                      onClick={() => openModal('projectDetail', p.id)}
                      title="Klik untuk lihat detail lengkap proyek & pamflet"
                    >
                      <img
                        src={p.posterUrl}
                        alt="Poster"
                        className="w-12 h-12 object-cover rounded-lg border border-slate-200 group-hover:scale-105 transition-transform"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800';
                        }}
                      />
                      <span className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Eye className="w-4 h-4 text-white" />
                      </span>
                    </div>
                  ) : (
                    <div
                      className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-200 transition-colors"
                      onClick={() => openModal('projectDetail', p.id)}
                      title="Klik untuk lihat detail lengkap proyek"
                    >
                      <ImageOff className="w-4 h-4 mb-0.5" />
                      <span className="text-[9px] uppercase tracking-wider font-semibold">Teks</span>
                    </div>
                  );

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition-colors border-b border-slate-100">
                      <td className="py-3.5 px-4">{posterCell}</td>
                      <td className="py-3.5 px-4">
                        <div
                          className="cursor-pointer group inline-block max-w-md"
                          onClick={() => openModal('projectDetail', p.id)}
                          title="Buka Detail Proyek untuk Review / ACC"
                        >
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                              {p.title}
                            </p>
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {p.category} • Deadline: {p.deadline}
                          </p>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="text-xs font-semibold text-slate-800">{p.ownerName}</p>
                        <p className="text-[11px] text-slate-400">{p.prodi}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${Math.min(100, (p.filledSlots / p.memberSlots) * 100)}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-semibold text-slate-700">{p.filledSlots}/{p.memberSlots}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {p.memberSlots - p.filledSlots === 0 ? 'Lengkap' : `Kurang ${p.memberSlots - p.filledSlots} org`}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">{statusBadge}</td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openModal('projectDetail', p.id)}
                            title="Buka Detail & Moderasi Proyek"
                            className="px-2.5 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Detail</span>
                          </button>
                          {p.status === 'pending' ? (
                            <>
                              <button
                                onClick={() => approveProject(p.id)}
                                title="Langsung Setujui (ACC)"
                                className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                              >
                                <Check className="w-4 h-4 stroke-[2.5]" />
                              </button>
                              <button
                                onClick={() => rejectProject(p.id)}
                                title="Tolak Proyek"
                                className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => openModal('intervention', p.id)}
                              title="Intervensi Pasangkan Anggota"
                              className="p-1.5 bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                            >
                              <UserPlus className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => openModal('deleteProject', p.id)}
                            title="Take Down / Hapus Proyek (Pelanggaran/Judol/Ilegal)"
                            className="p-1.5 bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
