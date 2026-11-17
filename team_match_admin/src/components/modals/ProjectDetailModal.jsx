import React from 'react';
import {
  X,
  Tag,
  Calendar,
  Image,
  ImageOff,
  ZoomIn,
  AlignLeft,
  CheckCircle2,
  ShieldAlert,
  Check,
  UserPlus,
  Trash2,
  CheckCircle
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function ProjectDetailModal({ payload }) {
  const {
    projects,
    students,
    closeModal,
    openModal,
    approveProject,
    rejectProject
  } = useAdmin();

  const projectId = payload;
  const proj = projects.find(p => p.id === projectId);

  if (!proj) return null;

  const owner = students.find(s => s.id === proj.ownerId) || {
    name: proj.ownerName,
    nim: '220102044',
    prodi: proj.prodi,
    cohort: 2022,
    gpa: 3.50,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    email: `${proj.ownerName.toLowerCase().replace(/\s+/g, '.')}@student.ac.id`
  };

  // Status Badge
  let statusBadge = (
    <span className="badge-pill bg-slate-100 text-slate-600 border border-slate-200">
      Ditutup
    </span>
  );
  if (proj.status === 'approved' || proj.status === 'open') {
    statusBadge = (
      <span className="badge-pill bg-emerald-50 text-emerald-700 border border-emerald-200">
        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
        Status: Proyek Aktif
      </span>
    );
  } else if (proj.status === 'pending') {
    statusBadge = (
      <span className="badge-pill bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
        Menunggu Approval Dosen
      </span>
    );
  } else if (proj.status === 'completed') {
    statusBadge = (
      <span className="badge-pill bg-blue-50 text-blue-700 border border-blue-200">
        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
        Proyek Selesai
      </span>
    );
  } else if (proj.status === 'rejected') {
    statusBadge = (
      <span className="badge-pill bg-rose-50 text-rose-700 border border-rose-200">
        Ditolak / Ditutup
      </span>
    );
  }

  return (
    <div className="relative bg-white rounded-3xl p-6 md:p-8 max-w-3xl w-full shadow-2xl animate-modal-pop border border-slate-200 max-h-[90vh] overflow-y-auto">
      {/* Modal Top Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full flex items-center gap-1">
            <Tag className="w-3 h-3" />
            {proj.category}
          </span>
          {statusBadge}
        </div>
        <button
          onClick={closeModal}
          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Poster Banner */}
      {proj.posterUrl ? (
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 group mb-5">
          <img
            src={proj.posterUrl}
            alt={proj.title}
            className="w-full h-56 md:h-64 object-cover object-center group-hover:scale-102 transition-transform duration-300"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-4">
            <span className="px-2.5 py-1 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-slate-800 shadow-sm flex items-center gap-1.5">
              <Image className="w-3.5 h-3.5 text-blue-600" />
              Pamflet Promosi Resmi
            </span>
            <button
              onClick={() => openModal('poster', { url: proj.posterUrl, title: proj.title })}
              className="px-3 py-1.5 bg-black/60 hover:bg-black/90 backdrop-blur text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              Lihat Ukuran Penuh
            </button>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl mb-5 flex items-center gap-3 text-slate-500">
          <div className="w-10 h-10 rounded-xl bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-400">
            <ImageOff className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-700">Proyek Berbasis Deskripsi Teks</p>
            <p className="text-[11px] text-slate-400">Inisiator tidak melampirkan berkas poster grafis (opsional).</p>
          </div>
        </div>
      )}

      {/* Project Title & Leader Profile Grid */}
      <div className="space-y-4 mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-snug">{proj.title}</h2>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
            <span>ID: <code className="font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">{proj.id}</code></span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> Batas Waktu: <strong>{proj.deadline}</strong>
            </span>
          </p>
        </div>

        {/* Leader Card */}
        <div className="p-4 bg-gradient-to-r from-slate-50 to-blue-50/40 border border-slate-200/80 rounded-2xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={owner.avatar}
              alt={owner.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150';
              }}
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-sm font-bold text-slate-900">{owner.name}</h4>
                <span className="px-2 py-0.5 bg-blue-600 text-white rounded text-[10px] font-extrabold uppercase tracking-wide">
                  Ketua Proyek
                </span>
              </div>
              <p className="text-xs text-slate-500">NIM: {owner.nim} • {owner.prodi} (Angkatan {owner.cohort})</p>
              <p className="text-[11px] text-slate-400">{owner.email}</p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">IPK Kumulatif</span>
            <span className="text-lg font-black text-slate-900">{owner.gpa ? owner.gpa.toFixed(2) : '3.50'}</span>
          </div>
        </div>
      </div>

      {/* Description Block */}
      <div className="mb-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
          <AlignLeft className="w-3.5 h-3.5 text-blue-600" />
          Deskripsi & Latar Belakang Proyek
        </h3>
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/70 text-slate-700 text-xs leading-relaxed whitespace-pre-line">
          {proj.description}
        </div>
      </div>

      {/* Formation & Vacancies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Left: Slot and Members */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Formasi Anggota Tim</h3>
            <span className={`text-xs font-bold ${proj.filledSlots >= proj.memberSlots ? 'text-emerald-600' : 'text-amber-600'}`}>
              {proj.filledSlots} dari {proj.memberSlots} Terisi
            </span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden mb-3.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full"
              style={{ width: `${Math.min(100, (proj.filledSlots / proj.memberSlots) * 100)}%` }}
            ></div>
          </div>
          <div className="space-y-2">
            {proj.members && proj.members.length > 0 ? (
              proj.members.map((m, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{m.name || m.studentName}</p>
                      <span className="text-[10px] text-slate-400 font-medium">
                        Peran: <strong className="text-blue-600">{m.role || 'Anggota Tim'}</strong>
                      </span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-md">Terdaftar</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic">Belum ada anggota terdaftar.</p>
            )}
          </div>
        </div>

        {/* Right: Requirements */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">Keahlian yang Dicari</h3>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {(proj.requiredSkills || []).map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200/60 rounded-lg text-xs font-bold flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3 h-3 text-blue-500" />
                  {sk}
                </span>
              ))}
            </div>

            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target Program Studi</h3>
            <div className="flex flex-wrap gap-1.5">
              {(proj.targetPrograms || [proj.prodi]).map((tp, idx) => (
                <span key={idx} className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold">
                  {tp}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 mt-4 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Target Angkatan: <strong>{(proj.targetCohorts || [2022, 2023]).join(', ')}</strong></span>
            <span>Urgensi: <strong className="uppercase text-amber-600 font-bold">{proj.urgency || 'Normal'}</strong></span>
          </div>
        </div>
      </div>

      {/* Moderation / Action Footer Panel */}
      <div className="pt-5 border-t border-slate-200">
        {proj.status === 'pending' ? (
          <div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl mb-4 text-xs text-amber-900 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-amber-900">Persetujuan Koordinator Diperlukan</p>
                <p className="text-amber-800 text-[11px] mt-0.5">
                  Proyek ini berstatus <strong>Menunggu Persetujuan (Pending)</strong>. Setelah Anda menekan tombol Setujui (ACC), proyek akan otomatis dipublikasikan dan dapat dicari oleh mahasiswa di aplikasi mobile TeamMatch.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={closeModal}
                  className="px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Kembali
                </button>
                <button
                  onClick={() => openModal('deleteProject', proj.id)}
                  title="Hapus proyek terlarang"
                  className="px-3.5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <span>Take Down (Judol/Ilegal)</span>
                </button>
              </div>
              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  onClick={() => {
                    rejectProject(proj.id);
                    closeModal();
                  }}
                  className="flex-1 sm:flex-initial px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>Tolak Proyek</span>
                </button>
                <button
                  onClick={() => {
                    approveProject(proj.id);
                    closeModal();
                  }}
                  className="flex-1 sm:flex-initial px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Setujui Proyek (ACC)</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>Proyek telah diverifikasi dan aktif dalam sistem PJBL</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => openModal('deleteProject', proj.id)}
                title="Take down proyek karena pelanggaran etika"
                className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Take Down / Hapus</span>
              </button>
              <button
                onClick={closeModal}
                className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Tutup
              </button>
              <button
                onClick={() => openModal('intervention', proj.id)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm shadow-blue-500/20 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Intervensi Tim</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
