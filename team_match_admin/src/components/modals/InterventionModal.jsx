import React, { useState } from 'react';
import { X, UserPlus, Info } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function InterventionModal({ payload }) {
  const { projects, students, assignStudentToProject, closeModal } = useAdmin();
  const projectId = payload;
  const proj = projects.find(p => p.id === projectId);

  const availableStudents = students.filter(
    s => !proj || !proj.members.some(m => m.id === s.id)
  );

  const [selectedStudentId, setSelectedStudentId] = useState(
    availableStudents[0] ? availableStudents[0].id : ''
  );
  const [roleName, setRoleName] = useState(
    proj && proj.requiredSkills && proj.requiredSkills[0] ? proj.requiredSkills[0] : 'Anggota Tim'
  );

  if (!proj) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedStudentId) return;
    assignStudentToProject(proj.id, selectedStudentId, roleName);
  };

  return (
    <div className="relative bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl animate-modal-pop border border-slate-200">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Intervensi Tim PJBL</h3>
          <p className="text-xs text-slate-500">Pasangkan mahasiswa ke proyek "{proj.title}"</p>
        </div>
        <button
          onClick={closeModal}
          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Pilih Mahasiswa Calon Anggota:</label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            {availableStudents.map(s => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.nim}) - {s.prodi} [{s.statusTeam}]
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Peran / Keahlian yang Ditugaskan:</label>
          <input
            type="text"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-800">
          <p className="font-semibold mb-0.5 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-blue-600" />
            Catatan Koordinator PJBL:
          </p>
          <p>Tindakan ini akan memasukkan mahasiswa secara resmi ke dalam tim proyek di aplikasi mobile tanpa menunggu verifikasi inisiator.</p>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 font-medium transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Konfirmasi Pasangkan</span>
          </button>
        </div>
      </form>
    </div>
  );
}
