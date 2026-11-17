import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, Trash2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function DeleteProjectModal({ payload }) {
  const { projects, deleteProject, closeModal } = useAdmin();
  const projectId = payload;
  const proj = projects.find(p => p.id === projectId);

  const [reasonCategory, setReasonCategory] = useState('Judi Online (Judol) / Konten Terlarang');
  const [note, setNote] = useState('');

  if (!proj) return null;

  const handleExecuteDelete = () => {
    const fullReason = reasonCategory + (note.trim() ? ` — ${note.trim()}` : '');
    deleteProject(proj.id, fullReason);
  };

  return (
    <div className="relative bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl animate-modal-pop border border-slate-200">
      <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4 shadow-xs">
        <ShieldAlert className="w-7 h-7 stroke-[2.5]" />
      </div>

      <div className="flex items-center gap-2 mb-1.5">
        <span className="px-2.5 py-0.5 bg-rose-100 text-rose-700 rounded-full text-[10px] font-extrabold uppercase tracking-wide">
          Moderasi Pelanggaran
        </span>
      </div>

      <h3 className="font-black text-slate-900 text-lg mb-1.5 leading-snug">Take Down & Hapus Proyek?</h3>
      <p className="text-xs text-slate-500 mb-4 leading-relaxed">
        Tindakan ini akan menghapus proyek <strong className="text-slate-900">"{proj.title}"</strong> secara permanen dari sistem TeamMatch karena melanggar etika dan peraturan kampus.
      </p>

      {/* Alert Box */}
      <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-2xl mb-4 text-xs text-rose-900 space-y-1">
        <p className="font-bold flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-rose-600" />
          Dampak Terhadap Mahasiswa:
        </p>
        <p className="text-rose-800 text-[11px] leading-relaxed">
          Seluruh anggota tim yang terdaftar ({proj.filledSlots} mahasiswa) akan otomatis dibebaskan statusnya kembali menjadi <strong>"Belum Ada Tim"</strong> agar tidak terdampak proyek terlarang.
        </p>
      </div>

      {/* Violation Category & Reason Form */}
      <div className="space-y-3 mb-5 text-xs">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Kategori Pelanggaran (Alasan Utama):</label>
          <select
            value={reasonCategory}
            onChange={(e) => setReasonCategory(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs font-semibold focus:ring-2 focus:ring-rose-500 focus:outline-none"
          >
            <option value="Judi Online (Judol) / Konten Terlarang">🎰 Judi Online (Judol) / Konten Ilegal & Terlarang</option>
            <option value="Proyek Fiktif / Penipuan Lowongan">⚠️ Proyek Fiktif / Penipuan Lowongan</option>
            <option value="Plagiarisme / Pelanggaran Hak Cipta">🚫 Plagiarisme / Pelanggaran Hak Cipta</option>
            <option value="Ujaran Kebencian / Konten Tidak Pantas">💬 Ujaran Kebencian / Konten Tidak Pantas</option>
            <option value="Ketidaksesuaian Standar Kurikulum PJBL">📚 Ketidaksesuaian Standar Kurikulum PJBL</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Catatan Tambahan untuk Dosen / Inisiator (Opsional):</label>
          <textarea
            rows="2"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Contoh: Terindikasi mempromosikan platform slot/judi online ilegal pada deskripsi proyek..."
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
          ></textarea>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
        <button
          onClick={closeModal}
          className="px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors cursor-pointer"
        >
          Batal
        </button>
        <button
          onClick={handleExecuteDelete}
          className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-black shadow-lg shadow-rose-500/20 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Hapus & Take Down Sekarang</span>
        </button>
      </div>
    </div>
  );
}
