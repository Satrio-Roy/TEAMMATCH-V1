import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import type { SawWeights } from '../types';
import { Info } from 'lucide-react';

export const SawConfigView: React.FC = () => {
  const { sawWeights, saveSawWeights, projects, calculateSawRanking, showToast } = useAdmin();

  // Local state for smooth slider adjustments
  const [sliderVals, setSliderVals] = useState<SawWeights>(sawWeights);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    projects[0]?.id || 'proj-1'
  );

  const keys: (keyof SawWeights)[] = [
    'skill_match',
    'interest_match',
    'study_program_match',
    'availability',
    'experience',
    'gpa',
  ];

  const totalSum = Math.round(
    keys.reduce((acc, k) => acc + (sliderVals[k] || 0) * 100, 0)
  );

  const isExact100 = totalSum === 100;

  const handleSliderChange = (key: keyof SawWeights, val: number) => {
    setSliderVals((prev) => ({
      ...prev,
      [key]: val / 100,
    }));
  };

  const handleSave = () => {
    if (!isExact100) {
      showToast(`Total bobot harus tepat 100% (saat ini ${totalSum}%). Harap sesuaikan!`, 'warning');
      return;
    }
    saveSawWeights(sliderVals);
  };

  // Run live calculation on selected project using current sliderVals
  const rankingResults = calculateSawRanking(selectedProjectId, sliderVals);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 900, color: 'var(--color-text-primary)', letterSpacing: '-0.3px' }}>
            Konfigurasi Algoritma SPK SAW (Simple Additive Weighting)
          </h2>
          <p style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
            Atur pembobotan 6 kriteria matching rekomendasi tim dan uji kalkulasi matriks secara real-time.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
            Total Bobot:
          </span>
          <span
            style={{
              fontSize: '13px',
              fontWeight: 800,
              padding: '4px 14px',
              borderRadius: '999px',
              backgroundColor: isExact100 ? 'var(--color-secondary-pale)' : 'var(--color-error-light)',
              color: isExact100 ? 'var(--color-success-dark)' : 'var(--color-error)',
              border: isExact100 ? '1px solid var(--color-secondary-light)' : '1px solid #FECACA',
            }}
          >
            {totalSum}%
          </span>
          <button
            onClick={handleSave}
            className="btn btn-primary btn-sm"
            style={{ height: '36px' }}
          >
            Simpan Bobot Baru
          </button>
        </div>
      </div>

      {/* Formulas Banner */}
      <div
        style={{
          padding: '16px 20px',
          backgroundColor: '#EFF6FF',
          border: '1px solid #BFDBFE',
          borderRadius: '16px',
          fontSize: '12px',
          color: '#1E3A8A',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        <p style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
          <Info size={16} color="var(--color-primary)" />
          Metode SPK SAW Baku:
        </p>
        <p>
          1. <strong>Normalisasi Benefit Kriteria:</strong> <code style={{ backgroundColor: 'rgba(255,255,255,0.85)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace' }}>r_ij = x_ij / max(x_j)</code> untuk seluruh kriteria kompetensi.
        </p>
        <p>
          2. <strong>Nilai Preferensi Akhir:</strong> <code style={{ backgroundColor: 'rgba(255,255,255,0.85)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace' }}>V_i = Σ (w_j * r_ij)</code> di mana total bobot kriteria <code style={{ backgroundColor: 'rgba(255,255,255,0.85)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace' }}>Σ w_j = 1.00 (100%)</code>.
        </p>
      </div>

      {/* Sliders Grid */}
      <div className="tm-card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '18px', paddingBottom: '10px', borderBottom: '1px solid var(--color-border)' }}>
          Penyesuaian Bobot 6 Kriteria Utama
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '22px' }}>
          {/* C1: Skill Match */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                C1: Kecocokan Skill (Benefit)
              </span>
              <span className="badge badge-primary" style={{ fontSize: '11px', fontWeight: 700 }}>
                {Math.round(sliderVals.skill_match * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              className="saw-slider"
              value={Math.round(sliderVals.skill_match * 100)}
              onChange={(e) => handleSliderChange('skill_match', parseInt(e.target.value, 10))}
            />
            <p style={{ fontSize: '10.5px', color: 'var(--color-text-muted)' }}>
              Persentase kesesuaian skill mahasiswa dengan requirement proyek.
            </p>
          </div>

          {/* C2: Interest Match */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                C2: Minat / Topik (Benefit)
              </span>
              <span className="badge badge-primary" style={{ fontSize: '11px', fontWeight: 700 }}>
                {Math.round(sliderVals.interest_match * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              className="saw-slider"
              value={Math.round(sliderVals.interest_match * 100)}
              onChange={(e) => handleSliderChange('interest_match', parseInt(e.target.value, 10))}
            />
            <p style={{ fontSize: '10.5px', color: 'var(--color-text-muted)' }}>
              Kesesuaian kategori proyek (IoT, EdTech, Healthcare, dll.).
            </p>
          </div>

          {/* C3: Study Program */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                C3: Program Studi (Benefit)
              </span>
              <span className="badge badge-primary" style={{ fontSize: '11px', fontWeight: 700 }}>
                {Math.round(sliderVals.study_program_match * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              className="saw-slider"
              value={Math.round(sliderVals.study_program_match * 100)}
              onChange={(e) => handleSliderChange('study_program_match', parseInt(e.target.value, 10))}
            />
            <p style={{ fontSize: '10.5px', color: 'var(--color-text-muted)' }}>
              Relevansi program studi terhadap mata kuliah PJBL.
            </p>
          </div>

          {/* C4: Availability */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                C4: Ketersediaan Waktu (Benefit)
              </span>
              <span className="badge badge-primary" style={{ fontSize: '11px', fontWeight: 700 }}>
                {Math.round(sliderVals.availability * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              className="saw-slider"
              value={Math.round(sliderVals.availability * 100)}
              onChange={(e) => handleSliderChange('availability', parseInt(e.target.value, 10))}
            />
            <p style={{ fontSize: '10.5px', color: 'var(--color-text-muted)' }}>
              Status beban tim (Prioritas bagi mahasiswa yang belum punya tim).
            </p>
          </div>

          {/* C5: Experience */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                C5: Portofolio Proyek (Benefit)
              </span>
              <span className="badge badge-primary" style={{ fontSize: '11px', fontWeight: 700 }}>
                {Math.round(sliderVals.experience * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              className="saw-slider"
              value={Math.round(sliderVals.experience * 100)}
              onChange={(e) => handleSliderChange('experience', parseInt(e.target.value, 10))}
            />
            <p style={{ fontSize: '10.5px', color: 'var(--color-text-muted)' }}>
              Jumlah riwayat proyek dan sertifikasi yang pernah diselesaikan.
            </p>
          </div>

          {/* C6: GPA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                C6: Indeks Prestasi / IPK (Benefit)
              </span>
              <span className="badge badge-primary" style={{ fontSize: '11px', fontWeight: 700 }}>
                {Math.round(sliderVals.gpa * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              className="saw-slider"
              value={Math.round(sliderVals.gpa * 100)}
              onChange={(e) => handleSliderChange('gpa', parseInt(e.target.value, 10))}
            />
            <p style={{ fontSize: '10.5px', color: 'var(--color-text-muted)' }}>
              Pencapaian akademis kumulatif mahasiswa (skala 4.0).
            </p>
          </div>
        </div>
      </div>

      {/* Simulator Decision Matrix & Live Ranking Table */}
      <div className="admin-table-container">
        {/* Table Top Selector Bar */}
        <div
          style={{
            padding: '16px 20px',
            backgroundColor: '#F8FAFC',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
              Simulator Perhitungan SAW Real-time
            </h3>
            <p style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '1px' }}>
              Simulasikan kandidat terbaik untuk proyek tertentu:
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
              Pilih Proyek Uji:
            </label>
            <select
              className="input-field"
              style={{ width: 'auto', minWidth: '240px', height: '36px', fontSize: '12px' }}
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table" style={{ fontSize: '12.5px' }}>
            <thead>
              <tr>
                <th style={{ width: '50px' }}>Rank</th>
                <th>Nama Mahasiswa</th>
                <th>Prodi</th>
                <th>r1 (Skill)</th>
                <th>r2 (Minat)</th>
                <th>r3 (Prodi)</th>
                <th>r4 (Avail)</th>
                <th>r5 (Exp)</th>
                <th>r6 (IPK)</th>
                <th style={{ textAlign: 'right' }}>Skor Akhir (V_i)</th>
              </tr>
            </thead>
            <tbody>
              {rankingResults.map((item, idx) => (
                <tr
                  key={item.student.id}
                  style={{
                    backgroundColor: idx === 0 ? 'rgba(239, 246, 255, 0.7)' : undefined,
                  }}
                >
                  <td style={{ fontWeight: 800, color: idx === 0 ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}>
                    #{idx + 1}
                  </td>
                  <td style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                    {item.student.name}
                  </td>
                  <td style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
                    {item.student.prodi}
                  </td>
                  <td>{item.normalized.c1.toFixed(2)}</td>
                  <td>{item.normalized.c2.toFixed(2)}</td>
                  <td>{item.normalized.c3.toFixed(2)}</td>
                  <td>{item.normalized.c4.toFixed(2)}</td>
                  <td>{item.normalized.c5.toFixed(2)}</td>
                  <td>{item.normalized.c6.toFixed(2)}</td>
                  <td style={{ textAlign: 'right' }}>
                    <span
                      style={{
                        padding: '3px 10px',
                        borderRadius: '999px',
                        fontSize: '11.5px',
                        fontWeight: 800,
                        backgroundColor: idx === 0 ? 'var(--color-primary)' : '#F1F5F9',
                        color: idx === 0 ? '#FFFFFF' : '#334155',
                      }}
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
};
