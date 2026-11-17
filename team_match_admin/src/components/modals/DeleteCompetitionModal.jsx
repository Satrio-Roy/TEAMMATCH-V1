import React from 'react';
import { Trash2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function DeleteCompetitionModal({ payload }) {
  const { competitions, deleteCompetition, closeModal } = useAdmin();
  const compId = payload;
  const comp = competitions.find(c => c.id === compId);

  if (!comp) return null;

  return (
    <div className="relative bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl animate-modal-pop border border-slate-200">
      <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
        <Trash2 className="w-6 h-6" />
      </div>
      <h3 className="font-black text-slate-900 text-base mb-1">Hapus Kompetisi?</h3>
      <p className="text-xs text-slate-500 mb-5 leading-relaxed">
        Apakah Anda yakin ingin menghapus kompetisi <strong className="text-slate-800">"{comp.title}"</strong> dari katalog? Mahasiswa tidak akan dapat melihat atau mendaftar ke lomba ini lagi.
      </p>
      <div className="flex items-center justify-end gap-2.5">
        <button
          onClick={closeModal}
          className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors cursor-pointer"
        >
          Batal
        </button>
        <button
          onClick={() => deleteCompetition(comp.id)}
          className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-500/20 transition-colors cursor-pointer"
        >
          Hapus Sekarang
        </button>
      </div>
    </div>
  );
}
