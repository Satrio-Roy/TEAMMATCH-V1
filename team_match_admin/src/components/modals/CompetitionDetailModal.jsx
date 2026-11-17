import React from 'react';
import {
  X,
  Tag,
  Building,
  Calendar,
  Users,
  Download,
  FileText,
  Award,
  Image,
  ZoomIn,
  Trash2,
  Pencil
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function CompetitionDetailModal({ payload }) {
  const { competitions, closeModal, openModal } = useAdmin();
  const comp = payload && payload.comp ? payload.comp : competitions.find(c => c.id === payload);

  if (!comp) return null;

  return (
    <div className="relative bg-white rounded-3xl p-6 md:p-8 max-w-3xl w-full shadow-2xl animate-modal-pop border border-slate-200 max-h-[90vh] overflow-y-auto">
      {/* Modal Top Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full flex items-center gap-1">
            <Tag className="w-3 h-3" />
            {comp.category}
          </span>
          <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold rounded-full">
            {comp.status}
          </span>
        </div>
        <button
          onClick={closeModal}
          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Poster Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 group mb-6">
        <img
          src={comp.posterUrl}
          alt={comp.title}
          className="w-full h-56 md:h-64 object-cover object-center group-hover:scale-102 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-4">
          <span className="px-2.5 py-1 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-slate-800 shadow-sm flex items-center gap-1.5">
            <Image className="w-3.5 h-3.5 text-blue-600" />
            Pamflet Resmi Lomba
          </span>
          <button
            onClick={() => openModal('poster', { url: comp.posterUrl, title: comp.title })}
            className="px-3 py-1.5 bg-black/60 hover:bg-black/90 backdrop-blur text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            Lihat Ukuran Penuh
          </button>
        </div>
      </div>

      {/* Title & Organizer Info */}
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-snug">{comp.title}</h2>
        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
          <Building className="w-3.5 h-3.5 text-slate-400" />
          Diselenggarakan oleh: <strong className="text-slate-800">{comp.organizer}</strong>
        </p>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 text-xs">
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
          <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider mb-1">Batas Pendaftaran</span>
          <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-blue-600" />
            {comp.deadline}
          </span>
        </div>
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
          <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider mb-1">Delegasi Kampus</span>
          <span className="text-sm font-bold text-blue-600 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-blue-600" />
            {comp.registeredTeams || 0} / {comp.targetTeams || 3} Tim
          </span>
        </div>
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
          <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider mb-1">Buku Panduan / Juknis</span>
          {comp.guidebookUrl && comp.guidebookUrl !== '#' ? (
            <a
              href={comp.guidebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-bold hover:underline flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              Unduh Juknis
            </a>
          ) : (
            <span className="text-slate-400 italic">Belum dilampirkan</span>
          )}
        </div>
      </div>

      {/* Description Block */}
      <div className="mb-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-blue-600" />
          Deskripsi & Syarat Delegasi
        </h3>
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/70 text-slate-700 text-xs leading-relaxed whitespace-pre-line">
          {comp.description}
        </div>
      </div>

      {/* Registered Teams Block */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            Tim Delegasi Mahasiswa Terdaftar ({(comp.registeredTeamsList || []).length})
          </h3>
          <span className="text-[11px] text-slate-400">Target Kuota: {comp.targetTeams || 3} Tim</span>
        </div>
        <div className="space-y-2">
          {comp.registeredTeamsList && comp.registeredTeamsList.length > 0 ? (
            comp.registeredTeamsList.map((t, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                    {idx + 1}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{t.name}</h5>
                    <p className="text-[11px] text-slate-500">
                      Ketua: <strong className="text-slate-700">{t.leader}</strong> • {t.prodi}
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold rounded-md">
                  Terverifikasi
                </span>
              </div>
            ))
          ) : (
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-center text-slate-400 text-xs">
              <Users className="w-6 h-6 mx-auto mb-1 opacity-40" />
              Belum ada tim mahasiswa yang mendaftar sebagai delegasi resmi.
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={closeModal}
          className="w-full sm:w-auto px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors cursor-pointer"
        >
          Tutup
        </button>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => openModal('deleteCompetition', comp.id)}
            className="flex-1 sm:flex-initial px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Hapus Lomba</span>
          </button>
          <button
            onClick={() => openModal('competition', { mode: 'edit', comp })}
            className="flex-1 sm:flex-initial px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
            <span>Edit Lomba</span>
          </button>
        </div>
      </div>
    </div>
  );
}
