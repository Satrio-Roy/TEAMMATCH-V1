import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { RefreshCw, Check } from 'lucide-react';

export const StudentsView: React.FC = () => {
  const { students, globalSearch, simulateSiakadSync, openStudentDetailModal } = useAdmin();

  const [prodiFilter, setProdiFilter] = useState('all');

  const filteredStudents = students.filter((s) => {
    const matchProdi = prodiFilter === 'all' || s.prodi === prodiFilter;
    const q = globalSearch.toLowerCase().trim();
    const matchSearch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.nim.includes(q) ||
      s.prodi.toLowerCase().includes(q) ||
      s.skills.some((sk) => sk.toLowerCase().includes(q));

    return matchProdi && matchSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 900, color: 'var(--color-text-primary)', letterSpacing: '-0.3px' }}>
            Basis Data Mahasiswa PJBL
          </h2>
          <p style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
            Daftar mahasiswa terdaftar, indeks prestasi, status tim, dan sinkronisasi SIAKAD.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <select
            className="input-field"
            style={{ width: 'auto', minWidth: '190px', height: '38px', fontSize: '12.5px' }}
            value={prodiFilter}
            onChange={(e) => setProdiFilter(e.target.value)}
          >
            <option value="all">Semua Program Studi</option>
            <option value="Teknik Informatika">Teknik Informatika</option>
            <option value="Sistem Informasi">Sistem Informasi</option>
            <option value="Teknik Komputer">Teknik Komputer</option>
            <option value="Desain Komunikasi Visual">Desain Komunikasi Visual</option>
            <option value="Teknik Elektronika">Teknik Elektronika</option>
          </select>

          <button
            onClick={simulateSiakadSync}
            className="btn btn-primary btn-sm"
            style={{ height: '38px' }}
          >
            <RefreshCw size={14} />
            <span>Sinkronkan SIAKAD</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nama & NIM Mahasiswa</th>
              <th>Program Studi</th>
              <th>IPK</th>
              <th>Keahlian Utama</th>
              <th>Status Tim PJBL</th>
              <th style={{ textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '36px', color: 'var(--color-text-muted)' }}>
                  Tidak ada mahasiswa yang sesuai dengan filter.
                </td>
              </tr>
            ) : (
              filteredStudents.map((s) => (
                <tr key={s.id}>
                  {/* Avatar, Name & NIM */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img
                        src={s.avatar}
                        alt={s.name}
                        style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--color-border)' }}
                      />
                      <div>
                        <p style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                          {s.name}
                        </p>
                        <p style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                          NIM: {s.nim} • {s.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Prodi */}
                  <td>
                    <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                      {s.prodi}
                    </span>
                    <span style={{ fontSize: '10.5px', color: 'var(--color-text-muted)', display: 'block' }}>
                      Angkatan {s.cohort}
                    </span>
                  </td>

                  {/* IPK */}
                  <td>
                    <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                      {s.gpa.toFixed(2)}
                    </span>
                  </td>

                  {/* Skills */}
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', maxWidth: '240px' }}>
                      {s.skills.slice(0, 3).map((sk) => (
                        <span
                          key={sk}
                          style={{
                            fontSize: '10.5px',
                            fontWeight: 600,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            backgroundColor: '#F1F5F9',
                            color: '#475569',
                          }}
                        >
                          {sk}
                        </span>
                      ))}
                      {s.skills.length > 3 && (
                        <span
                          style={{
                            fontSize: '10.5px',
                            fontWeight: 600,
                            padding: '2px 6px',
                            borderRadius: '6px',
                            backgroundColor: '#F1F5F9',
                            color: '#94A3B8',
                          }}
                        >
                          +{s.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Status Tim */}
                  <td>
                    {s.statusTeam === 'Belum Ada Tim' ? (
                      <span className="badge badge-warning" style={{ fontSize: '11px' }}>
                        Belum Ada Tim
                      </span>
                    ) : (
                      <span className="badge badge-success" style={{ fontSize: '11px' }}>
                        <Check size={12} />
                        {s.statusTeam}
                      </span>
                    )}
                  </td>

                  {/* Aksi */}
                  <td style={{ textAlign: 'right' }}>
                    <button
                      onClick={() => openStudentDetailModal(s.id)}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '4px 12px', fontSize: '11.5px' }}
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
