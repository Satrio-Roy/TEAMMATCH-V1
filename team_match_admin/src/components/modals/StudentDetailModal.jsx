import React from 'react';
import { X, Check } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function StudentDetailModal({ payload }) {
  const { students, closeModal } = useAdmin();
  const studentId = payload;
  const student = students.find(s => s.id === studentId);

  if (!student) return null;

  return (
    <div className="relative bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl animate-modal-pop border border-slate-200">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
        <h3 className="font-bold text-slate-900 text-base">Profil Mahasiswa</h3>
        <button
          onClick={closeModal}
          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="text-center mb-4">
        <img
          src={student.avatar}
          alt={student.name}
          className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-blue-500 shadow-md mb-2"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150';
          }}
        />
        <h4 className="font-bold text-slate-900 text-base">{student.name}</h4>
        <p className="text-xs text-slate-500">{student.nim} • {student.prodi}</p>
        <p className="text-[11px] text-slate-400 mt-0.5">{student.email}</p>
        <span
          className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
            student.statusTeam === 'Belum Ada Tim'
              ? 'bg-amber-50 text-amber-700 border border-amber-200'
              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
          }`}
        >
          {student.statusTeam}
        </span>
      </div>

      <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-xl mb-4">
        <div className="flex justify-between">
          <span className="text-slate-500">Indeks Prestasi (IPK):</span>
          <span className="font-bold text-slate-800">{student.gpa.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Ketersediaan Waktu:</span>
          <span className="font-semibold text-slate-800">{student.availability}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Partisipasi Proyek:</span>
          <span className="font-semibold text-slate-800">{student.projectCount} Proyek Selesai</span>
        </div>
        <div>
          <span className="text-slate-500 block mb-1">Keahlian Terdaftar:</span>
          <div className="flex flex-wrap gap-1">
            {student.skills.map((sk, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-blue-100 text-blue-700 font-medium rounded text-[10px]">
                {sk}
              </span>
            ))}
          </div>
        </div>
        <div>
          <span className="text-slate-500 block mb-1">Minat & Bidang Fokus:</span>
          <div className="flex flex-wrap gap-1">
            {student.interests.map((int, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-medium rounded text-[10px]">
                {int}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={closeModal}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
