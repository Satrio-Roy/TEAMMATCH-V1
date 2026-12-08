import React, { useState, useMemo } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Check, Award, Clock, AlertTriangle, Download } from 'lucide-react';

export const StudentsView: React.FC = () => {
  const { students, globalSearch, openStudentDetailModal, openPortfolioReviewModal, showToast } = useAdmin();

  const [prodiFilter, setProdiFilter] = useState('all');
  const [cohortFilter, setCohortFilter] = useState('all');
  const [verificationFilter, setVerificationFilter] = useState<'all' | 'pending' | 'verified' | 'revision'>('all');
  const [failedAvatarIds, setFailedAvatarIds] = useState<Record<string, boolean>>({});

  const getInitials = (name: string) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'M';

  const prodiOptions = useMemo(() => {
    const set = new Set<string>();
    students.forEach((s) => {
      if (s.prodi) set.add(s.prodi);
    });
    return Array.from(set).sort();
  }, [students]);

  const cohortOptions = useMemo(() => {
    const set = new Set<number>();
    students.forEach((s) => {
      if (s.cohort) set.add(s.cohort);
    });
    return Array.from(set).sort((a, b) => b - a);
  }, [students]);

  const pendingCount = students.filter((s) => s.portfolioVerificationStatus === 'pending').length;
  const verifiedCount = students.filter((s) => s.portfolioVerificationStatus === 'verified').length;
  const revisionCount = students.filter((s) => s.portfolioVerificationStatus === 'revision').length;

  const filteredStudents = students.filter((s) => {
    const matchProdi = prodiFilter === 'all' || s.prodi === prodiFilter;
    const matchCohort = cohortFilter === 'all' || String(s.cohort) === cohortFilter;
    const matchVerification =
      verificationFilter === 'all' || s.portfolioVerificationStatus === verificationFilter;

    const q = globalSearch.toLowerCase().trim();
    const matchSearch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.nim.includes(q) ||
      s.prodi.toLowerCase().includes(q) ||
      s.skills.some((sk) => sk.toLowerCase().includes(q));

    return matchProdi && matchCohort && matchVerification && matchSearch;
  });

  const handleExportCsv = () => {
    const headers = ['Nama', 'NIM', 'Email', 'Program Studi', 'Angkatan', 'IPK', 'Keahlian Utama', 'Status Portofolio', 'Status Tim'];
    const escapeCell = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = filteredStudents.map((s) => [
      escapeCell(s.name),
      escapeCell(s.nim),
      escapeCell(s.email),
      escapeCell(s.prodi),
      escapeCell(s.cohort),
      escapeCell(s.gpa.toFixed(2)),
      escapeCell((s.skills || []).join('; ')),
      escapeCell(s.portfolioVerificationStatus || 'unsubmitted'),
      escapeCell(s.statusTeam || 'Belum Ada Tim'),
    ].join(','));

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `data_mahasiswa_teammatch_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Berhasil mengekspor ${filteredStudents.length} data mahasiswa ke CSV!`, 'success');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 900, color: 'var(--color-text-primary)', letterSpacing: '-0.3px' }}>
            Basis Data Mahasiswa
          </h2>
          <p style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
            Daftar mahasiswa terdaftar, indeks prestasi, dan status tim.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <select
            className="input-field"
            style={{ width: 'auto', minWidth: '175px', height: '38px', fontSize: '12.5px', borderRadius: '999px' }}
            value={prodiFilter}
            onChange={(e) => setProdiFilter(e.target.value)}
          >
            <option value="all">Semua Program Studi</option>
            {prodiOptions.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>

          <select
            className="input-field"
            style={{ width: 'auto', minWidth: '145px', height: '38px', fontSize: '12.5px', borderRadius: '999px' }}
            value={cohortFilter}
            onChange={(e) => setCohortFilter(e.target.value)}
          >
            <option value="all">Semua Periode</option>
            {cohortOptions.map((year) => (
              <option key={year} value={String(year)}>Angkatan {year}</option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              height: '38px',
              padding: '0 16px',
              borderRadius: '999px',
              border: 'none',
              backgroundColor: '#16A34A',
              color: '#FFFFFF',
              fontSize: '12.5px',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(22, 163, 74, 0.25)',
            }}
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Verification Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => setVerificationFilter('all')}
          className={`btn btn-sm ${verificationFilter === 'all' ? 'btn-primary' : 'btn-outline'}`}
          style={{ fontSize: '12px' }}
        >
          Semua ({students.length})
        </button>
        <button
          type="button"
          onClick={() => setVerificationFilter('pending')}
          className={`btn btn-sm ${verificationFilter === 'pending' ? 'btn-primary' : 'btn-outline'}`}
          style={{
            fontSize: '12px',
            borderColor: '#FDE68A',
            color: verificationFilter === 'pending' ? '#fff' : '#D97706',
            backgroundColor: verificationFilter === 'pending' ? '#D97706' : '#FFFBEB',
          }}
        >
          <Clock size={13} />
          <span>Menunggu Verifikasi ({pendingCount})</span>
        </button>
        <button
          type="button"
          onClick={() => setVerificationFilter('verified')}
          className={`btn btn-sm ${verificationFilter === 'verified' ? 'btn-primary' : 'btn-outline'}`}
          style={{
            fontSize: '12px',
            borderColor: '#A7F3D0',
            color: verificationFilter === 'verified' ? '#fff' : '#059669',
            backgroundColor: verificationFilter === 'verified' ? '#059669' : '#ECFDF5',
          }}
        >
          <Check size={13} />
          <span>Terverifikasi ({verifiedCount})</span>
        </button>
        <button
          type="button"
          onClick={() => setVerificationFilter('revision')}
          className={`btn btn-sm ${verificationFilter === 'revision' ? 'btn-primary' : 'btn-outline'}`}
          style={{
            fontSize: '12px',
            borderColor: '#FECDD3',
            color: verificationFilter === 'revision' ? '#fff' : '#E11D48',
            backgroundColor: verificationFilter === 'revision' ? '#E11D48' : '#FFF1F2',
          }}
        >
          <AlertTriangle size={13} />
          <span>Perlu Revisi ({revisionCount})</span>
        </button>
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
              <th>Portofolio & Verifikasi</th>
              <th>Status Tim</th>
              <th style={{ textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '36px', color: 'var(--color-text-muted)' }}>
                  Tidak ada mahasiswa yang sesuai dengan filter.
                </td>
              </tr>
            ) : (
              filteredStudents.map((s) => (
                <tr key={s.id}>
                  {/* Avatar, Name & NIM */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {s.avatar && !failedAvatarIds[s.id] ? (
                        <img
                          src={s.avatar}
                          alt={s.name}
                          onError={() =>
                            setFailedAvatarIds((prev) => (prev[s.id] ? prev : { ...prev, [s.id]: true }))
                          }
                          style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--color-border)', flexShrink: 0 }}
                        />
                      ) : (
                        <div
                          aria-label={s.name}
                          style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-primary-pale)',
                            color: 'var(--color-primary)',
                            border: '1px solid var(--color-primary-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '12.5px',
                            fontWeight: 800,
                            flexShrink: 0,
                          }}
                        >
                          {getInitials(s.name)}
                        </div>
                      )}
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
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', maxWidth: '200px' }}>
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

                  {/* Portofolio & Verifikasi */}
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' }}>
                      {s.portfolioVerificationStatus === 'verified' && (
                        <span className="badge" style={{ backgroundColor: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0', fontWeight: 700, fontSize: '10.5px' }}>
                          ✓ Terverifikasi (ACC)
                        </span>
                      )}
                      {s.portfolioVerificationStatus === 'pending' && (
                        <span className="badge" style={{ backgroundColor: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A', fontWeight: 700, fontSize: '10.5px' }}>
                          ⏳ Menunggu Review
                        </span>
                      )}
                      {s.portfolioVerificationStatus === 'revision' && (
                        <span className="badge" style={{ backgroundColor: '#FFF1F2', color: '#E11D48', border: '1px solid #FECDD3', fontWeight: 700, fontSize: '10.5px' }}>
                          ⚠️ Perlu Revisi
                        </span>
                      )}
                      {(!s.portfolioVerificationStatus || s.portfolioVerificationStatus === 'unsubmitted') && (
                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Belum Unggah</span>
                      )}

                      {s.portfolioItems && s.portfolioItems.length > 0 && (
                        <button
                          type="button"
                          onClick={() => openPortfolioReviewModal(s.id, s.name, s.portfolioItems![0])}
                          style={{
                            padding: '3px 8px',
                            fontSize: '11px',
                            fontWeight: 700,
                            borderRadius: '6px',
                            backgroundColor: '#EFF6FF',
                            color: 'var(--color-primary)',
                            border: '1px solid #BFDBFE',
                            cursor: 'pointer',
                            marginTop: '2px',
                          }}
                        >
                          Review ({s.portfolioItems.length}) &rarr;
                        </button>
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
