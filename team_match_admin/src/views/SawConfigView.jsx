import React, { useState, useMemo } from 'react';
import { Info, Sliders } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { calculateSawRanking } from '../data/dataStore';

export default function SawConfigView() {
  const { projects, students, sawWeights, saveSawWeights, showToast } = useAdmin();

  // Local state for sliders so user can drag them before saving
  const [sliderWeights, setSliderWeights] = useState({
    skill_match: Math.round(sawWeights.skill_match * 100),
    interest_match: Math.round(sawWeights.interest_match * 100),
    study_program_match: Math.round(sawWeights.study_program_match * 100),
    availability: Math.round(sawWeights.availability * 100),
    experience: Math.round(sawWeights.experience * 100),
    gpa: Math.round(sawWeights.gpa * 100)
  });

  const [selectedProjectId, setSelectedProjectId] = useState(
    projects[0] ? projects[0].id : ''
  );

  const totalSum = Object.values(sliderWeights).reduce((a, b) => a + b, 0);

  const handleSliderChange = (key, val) => {
    setSliderWeights(prev => ({
      ...prev,
      [key]: parseInt(val, 10)
    }));
  };

  const handleSave = () => {
    if (totalSum !== 100) {
      showToast(`Total bobot harus tepat 100% (saat ini ${totalSum}%). Harap sesuaikan!`, 'warning');
      return;
    }

    const newWeights = {
      skill_match: sliderWeights.skill_match / 100,
      interest_match: sliderWeights.interest_match / 100,
      study_program_match: sliderWeights.study_program_match / 100,
      availability: sliderWeights.availability / 100,
      experience: sliderWeights.experience / 100,
      gpa: sliderWeights.gpa / 100
    };

    saveSawWeights(newWeights);
  };

  // Convert slider weights to normalized fraction for simulator
  const activeCalcWeights = useMemo(() => {
    return {
      skill_match: sliderWeights.skill_match / 100,
      interest_match: sliderWeights.interest_match / 100,
      study_program_match: sliderWeights.study_program_match / 100,
      availability: sliderWeights.availability / 100,
      experience: sliderWeights.experience / 100,
      gpa: sliderWeights.gpa / 100
    };
  }, [sliderWeights]);

  const rankings = useMemo(() => {
    const projId = selectedProjectId || (projects[0] ? projects[0].id : null);
    if (!projId) return [];
    return calculateSawRanking(projects, students, projId, activeCalcWeights);
  }, [projects, students, selectedProjectId, activeCalcWeights]);

  const criteriaList = [
    { key: 'skill_match', label: 'C1: Kecocokan Skill (Benefit)', desc: 'Persentase kesesuaian skill mahasiswa dengan requirement proyek.' },
    { key: 'interest_match', label: 'C2: Minat / Topik (Benefit)', desc: 'Kesesuaian kategori proyek (IoT, EdTech, Healthcare, dll.).' },
    { key: 'study_program_match', label: 'C3: Program Studi (Benefit)', desc: 'Relevansi program studi terhadap mata kuliah PJBL.' },
    { key: 'availability', label: 'C4: Ketersediaan Waktu (Benefit)', desc: 'Status beban tim (Prioritas bagi mahasiswa yang belum punya tim).' },
    { key: 'experience', label: 'C5: Portofolio Proyek (Benefit)', desc: 'Jumlah riwayat proyek dan sertifikasi yang pernah diselesaikan.' },
    { key: 'gpa', label: 'C6: Indeks Prestasi / IPK (Benefit)', desc: 'Pencapaian akademis kumulatif mahasiswa (skala 4.0).' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Konfigurasi Algoritma SPK SAW (Simple Additive Weighting)</h2>
          <p className="text-xs text-slate-500 mt-0.5">Atur pembobotan 6 kriteria matching rekomendasi tim dan uji kalkulasi matriks secara real-time.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Total Bobot:</span>
          <span
            className={`text-sm font-bold px-3 py-1 rounded-full border ${
              totalSum === 100
                ? 'text-emerald-600 bg-emerald-50 border-emerald-200'
                : 'text-rose-600 bg-rose-50 border-rose-200'
            }`}
          >
            {totalSum}%
          </span>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm shadow-blue-500/20 transition-colors cursor-pointer"
          >
            Simpan Bobot Baru
          </button>
        </div>
      </div>

      {/* Formulas Banner */}
      <div className="p-4 bg-blue-50/80 border border-blue-100 rounded-2xl text-xs text-blue-900 space-y-1">
        <p className="font-bold flex items-center gap-1.5">
          <Info className="w-4 h-4 text-blue-600" />
          Metode SPK SAW Baku:
        </p>
        <p>1. <strong>Normalisasi Benefit Kriteria:</strong> <code className="bg-white/80 px-1 py-0.5 rounded font-mono">r_ij = x_ij / max(x_j)</code> untuk seluruh kriteria kompetensi.</p>
        <p>2. <strong>Nilai Preferensi Akhir:</strong> <code className="bg-white/80 px-1 py-0.5 rounded font-mono">V_i = Σ (w_j * r_ij)</code> di mana total bobot kriteria <code className="bg-white/80 px-1 py-0.5 rounded font-mono">Σ w_j = 1.00 (100%)</code>.</p>
      </div>

      {/* Sliders Grid */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">Penyesuaian Bobot 6 Kriteria Utama</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {criteriaList.map(c => (
            <div key={c.key} className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">{c.label}</span>
                <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  {sliderWeights[c.key]}%
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={sliderWeights[c.key]}
                onChange={(e) => handleSliderChange(c.key, e.target.value)}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <p className="text-[10px] text-slate-400">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Simulator Decision Matrix & Live Ranking Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Simulator Perhitungan SAW Real-time</h3>
            <p className="text-[11px] text-slate-400">Simulasikan kandidat terbaik untuk proyek tertentu:</p>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-600">Pilih Proyek Uji:</label>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100/70 border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 px-4 w-12">Rank</th>
                <th className="py-2.5 px-4">Nama Mahasiswa</th>
                <th className="py-2.5 px-4">Prodi</th>
                <th className="py-2.5 px-4">r1 (Skill)</th>
                <th className="py-2.5 px-4">r2 (Minat)</th>
                <th className="py-2.5 px-4">r3 (Prodi)</th>
                <th className="py-2.5 px-4">r4 (Avail)</th>
                <th className="py-2.5 px-4">r5 (Exp)</th>
                <th className="py-2.5 px-4">r6 (IPK)</th>
                <th className="py-2.5 px-4 text-right">Skor Akhir (V_i)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rankings.map((item, idx) => (
                <tr
                  key={item.student.id}
                  className={`hover:bg-slate-50 transition-colors border-b border-slate-100 ${
                    idx === 0 ? 'bg-blue-50/40' : ''
                  }`}
                >
                  <td className={`py-3 px-4 font-bold ${idx === 0 ? 'text-blue-600' : 'text-slate-600'}`}>
                    #{idx + 1}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{item.student.name}</td>
                  <td className="py-3 px-4 text-xs text-slate-500">{item.student.prodi}</td>
                  <td className="py-3 px-4 text-xs">{item.normalized.c1.toFixed(2)}</td>
                  <td className="py-3 px-4 text-xs">{item.normalized.c2.toFixed(2)}</td>
                  <td className="py-3 px-4 text-xs">{item.normalized.c3.toFixed(2)}</td>
                  <td className="py-3 px-4 text-xs">{item.normalized.c4.toFixed(2)}</td>
                  <td className="py-3 px-4 text-xs">{item.normalized.c5.toFixed(2)}</td>
                  <td className="py-3 px-4 text-xs">{item.normalized.c6.toFixed(2)}</td>
                  <td className="py-3 px-4 text-right">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                        idx === 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {item.score.toFixed(3)} ({item.scorePercent}%)
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
