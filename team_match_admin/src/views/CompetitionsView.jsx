import React from 'react';
import { Plus, Trophy, Tag, Eye, Pencil, Trash2 } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function CompetitionsView() {
  const { competitions, searchQuery, openModal } = useAdmin();

  const filteredCompetitions = competitions.filter(c => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      (c.title || '').toLowerCase().includes(q) ||
      (c.category || '').toLowerCase().includes(q) ||
      (c.organizer || '').toLowerCase().includes(q) ||
      (c.description || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Katalog Lomba & Delegasi Prestasi</h2>
          <p className="text-xs text-slate-500 mt-0.5">Kelola kompetisi mahasiswa nasional/internasional dan monitor pembentukan tim delegasi kampus.</p>
        </div>
        <button
          onClick={() => openModal('competition', { mode: 'add', comp: null })}
          className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-blue-500/20 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Kompetisi Baru</span>
        </button>
      </div>

      {/* Competitions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompetitions.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 bg-white rounded-2xl border border-slate-200">
            <Trophy className="w-12 h-12 mx-auto mb-2 opacity-30" />
            <p className="text-sm font-semibold">Belum ada kompetisi yang cocok atau dipublikasikan.</p>
            <button
              onClick={() => openModal('competition', { mode: 'add', comp: null })}
              className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              Tambah Kompetisi
            </button>
          </div>
        ) : (
          filteredCompetitions.map(c => (
            <div
              key={c.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group card-hover-border"
            >
              {/* Clickable Poster Cover */}
              <div
                className="h-40 relative overflow-hidden bg-slate-100 cursor-pointer"
                onClick={() => openModal('competition', { mode: 'detail', comp: c })}
                title="Klik untuk lihat detail lengkap lomba"
              >
                <img
                  src={c.posterUrl}
                  alt={c.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800';
                  }}
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur rounded-full text-[11px] font-bold text-slate-800 shadow-sm">
                  {c.status}
                </span>
                <span className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="px-3 py-1.5 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-slate-900 shadow flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-blue-600" />
                    <span>Lihat Detail</span>
                  </span>
                </span>
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold mb-1">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{c.category}</span>
                  </div>
                  <h3
                    className="font-bold text-slate-900 text-base mb-1 cursor-pointer hover:text-blue-600 transition-colors line-clamp-1"
                    onClick={() => openModal('competition', { mode: 'detail', comp: c })}
                    title={c.title}
                  >
                    {c.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-2 truncate">{c.organizer}</p>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">{c.description}</p>
                </div>

                <div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs mb-3">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Batas Waktu:</span>
                      <span className="font-semibold text-slate-700">{c.deadline}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 block text-[10px]">Delegasi Kampus:</span>
                      <span className="font-bold text-blue-600">{c.registeredTeams || 0} / {c.targetTeams || 3} Tim</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-1.5 pt-2.5 border-t border-slate-100">
                    <button
                      onClick={() => openModal('competition', { mode: 'detail', comp: c })}
                      className="flex-1 py-1.5 px-3 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-600 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Detail</span>
                    </button>
                    <button
                      onClick={() => openModal('competition', { mode: 'edit', comp: c })}
                      title="Edit Lomba"
                      className="p-1.5 bg-slate-50 hover:bg-amber-50 text-slate-600 hover:text-amber-700 rounded-xl text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => openModal('deleteCompetition', c.id)}
                      title="Hapus Lomba"
                      className="p-1.5 bg-slate-50 hover:bg-rose-50 text-slate-600 hover:text-rose-700 rounded-xl text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
