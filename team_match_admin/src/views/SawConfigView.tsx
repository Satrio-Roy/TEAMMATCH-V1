import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { Printer, Download, FileText, Sliders } from 'lucide-react';

export const SawConfigView: React.FC = () => {
  const { sawWeights, projects, calculateSawRanking, showToast } = useAdmin();

  // Tab State: 'rekap' (default) or 'saw'
  const [activeTab, setActiveTab] = useState<'rekap' | 'saw'>('rekap');

  // Simulator project selection
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    projects[0]?.id || 'proj-1'
  );

  // Run live calculation on selected project using sawWeights
  const rankingResults = calculateSawRanking(selectedProjectId, sawWeights);

  // Formatted current date (e.g. "15 November 2026" or today's date in Indonesian)
  const currentDateFormatted = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  // Handle PDF Print
  const handlePrint = () => {
    window.print();
  };

  // Handle CSV / Excel Download
  const handleExportCsv = () => {
    if (!projects || projects.length === 0) {
      showToast('Tidak ada data proyek untuk diekspor.', 'error');
      return;
    }

    try {
      const headers = ['No', 'Judul Proyek', 'Kategori', 'Ketua Tim', 'Prodi', 'Terisi', 'Kuota', 'Status'];
      const rows = projects.map((p, idx) => {
        const category = p.category && p.category.trim() !== '' ? p.category : 'Belum ditentukan';
        const leader = p.ownerName || '-';
        const prodi = p.prodi || '-';
        const filled = p.filledSlots ?? 0;
        const slots = p.memberSlots ?? 0;
        const statusVal = (p.status as string) || '';
        let status = 'OPEN';
        if (statusVal === 'completed' || statusVal === 'closed' || statusVal === 'rejected') {
          status = 'CLOSED';
        } else if (statusVal === 'pending') {
          status = 'DRAFT';
        }

        return [
          idx + 1,
          `"${(p.title || '').replace(/"/g, '""')}"`,
          `"${category.replace(/"/g, '""')}"`,
          `"${leader.replace(/"/g, '""')}"`,
          `"${prodi.replace(/"/g, '""')}"`,
          filled,
          slots,
          status,
        ].join(',');
      });

      // UTF-8 BOM (\uFEFF) ensures Excel renders Indonesian characters correctly
      const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      link.href = url;
      link.setAttribute('download', `rekapitulasi-pjbl-iku-ganjil-2026-2027-${dateStamp}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast('Laporan Rekapitulasi PJBL & IKU berhasil diunduh (CSV / Excel)!', 'success');
    } catch (err: any) {
      showToast('Gagal mengunduh file CSV: ' + (err.message || 'Terjadi kesalahan'), 'error');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* CSS @media print styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #rekap-pjbl-print-card, #rekap-pjbl-print-card * {
            visibility: visible;
          }
          #rekap-pjbl-print-card {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 24px !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            background: #FFFFFF !important;
          }
          .no-print {
            display: none !important;
          }
          @page {
            size: A4;
            margin: 15mm;
          }
          thead {
            display: table-header-group;
          }
          tr {
            page-break-inside: avoid;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      {/* 1. Sub-Tab Navigation Header */}

      {/* 2. TAB CONTENT 1: Rekapitulasi PJBL & IKU */}
      {activeTab === 'rekap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Header Laporan */}
          <div
            className="no-print"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: '26px',
                  fontWeight: 800,
                  color: '#0F172A',
                  letterSpacing: '-0.4px',
                  margin: 0,
                }}
              >
                Laporan Rekapitulasi PJBL & IKU Kampus
              </h2>
              <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', margin: 0 }}>
                Ekspor rekapitulasi data partisipasi proyek untuk kebutuhan akreditasi dan IKU Perguruan Tinggi.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                type="button"
                onClick={handlePrint}
                disabled={projects.length === 0}
                style={{
                  height: '40px',
                  padding: '0 18px',
                  backgroundColor: '#FFFFFF',
                  color: '#1E293B',
                  border: '1.5px solid #E2E8F0',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: projects.length === 0 ? 'not-allowed' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                  opacity: projects.length === 0 ? 0.6 : 1,
                  transition: 'background-color 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  if (projects.length > 0) e.currentTarget.style.backgroundColor = '#F8FAFC';
                }}
                onMouseLeave={(e) => {
                  if (projects.length > 0) e.currentTarget.style.backgroundColor = '#FFFFFF';
                }}
              >
                <Printer size={15} color="#475569" />
                <span>Cetak / PDF</span>
              </button>

              <button
                type="button"
                onClick={handleExportCsv}
                disabled={projects.length === 0}
                style={{
                  height: '40px',
                  padding: '0 18px',
                  backgroundColor: '#16a34a',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: projects.length === 0 ? 'not-allowed' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 1px 3px rgba(22, 163, 74, 0.3)',
                  opacity: projects.length === 0 ? 0.6 : 1,
                  transition: 'background-color 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  if (projects.length > 0) e.currentTarget.style.backgroundColor = '#15803d';
                }}
                onMouseLeave={(e) => {
                  if (projects.length > 0) e.currentTarget.style.backgroundColor = '#16a34a';
                }}
              >
                <Download size={15} />
                <span>Unduh CSV / Excel</span>
              </button>
            </div>
          </div>

          {/* Kartu Dokumen Laporan (Area yang Dicetak) */}
          <div
            id="rekap-pjbl-print-card"
            className="tm-card"
            style={{
              padding: '32px 36px',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.02)',
              border: '1px solid #F1F5F9',
            }}
          >
            {/* Kop Laporan */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '22px',
                marginBottom: '22px',
                borderBottom: '2px solid #E2E8F0',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                {/* TeamMatch Logo Box */}
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    backgroundColor: '#EFF6FF',
                    border: '1.5px solid #DBEAFE',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2px',
                    flexShrink: 0,
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                      stroke="#2563EB"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="9" cy="7" r="4" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path
                      d="M22 21v-2a4 4 0 0 0-3-3.87"
                      stroke="#2563EB"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16 3.13a4 4 0 0 1 0 7.75"
                      stroke="#2563EB"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontSize: '7px',
                      fontWeight: 800,
                      color: '#2563EB',
                      letterSpacing: '-0.3px',
                      lineHeight: 1,
                    }}
                  >
                    TeamMatch
                  </span>
                </div>

                <div>
                  <h3
                    style={{
                      fontSize: '15px',
                      fontWeight: 900,
                      color: '#0F172A',
                      letterSpacing: '-0.2px',
                      textTransform: 'uppercase',
                      margin: 0,
                    }}
                  >
                    REKAPITULASI PELAKSANAAN PROYEK BERBASIS PEMBELAJARAN (PJBL)
                  </h3>
                  <p style={{ fontSize: '12px', color: '#64748B', marginTop: '3px', margin: 0 }}>
                    Semester Ganjil Tahun Akademik 2026/2027 — Platform TeamMatch
                  </p>
                </div>
              </div>

              <div style={{ textAlign: 'right', fontSize: '11.5px', color: '#64748B' }}>
                <p style={{ margin: 0 }}>
                  Tanggal Cetak: <strong style={{ color: '#0F172A' }}>{currentDateFormatted}</strong>
                </p>
                <p style={{ margin: '4px 0 0 0', color: '#94A3B8' }}>Pengelola: Unit Koordinator PJBL</p>
              </div>
            </div>

            {/* Tabel Rekapitulasi */}
            {projects.length === 0 ? (
              <div
                style={{
                  padding: '48px 20px',
                  textAlign: 'center',
                  color: '#64748B',
                  fontSize: '13.5px',
                }}
              >
                Belum ada data proyek pada periode ini.
              </div>
            ) : (
              <div style={{ overflowX: 'auto', marginBottom: '28px' }}>
                <table className="admin-table" style={{ width: '100%', fontSize: '12.5px', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1.5px solid #E2E8F0' }}>
                      <th
                        style={{
                          width: '45px',
                          textAlign: 'left',
                          padding: '12px 10px',
                          fontSize: '11px',
                          fontWeight: 700,
                          color: '#64748B',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        NO
                      </th>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: '12px 14px',
                          fontSize: '11px',
                          fontWeight: 700,
                          color: '#64748B',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        JUDUL PROYEK
                      </th>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: '12px 14px',
                          fontSize: '11px',
                          fontWeight: 700,
                          color: '#64748B',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        KATEGORI
                      </th>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: '12px 14px',
                          fontSize: '11px',
                          fontWeight: 700,
                          color: '#64748B',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        KETUA TIM (PRODI)
                      </th>
                      <th
                        style={{
                          textAlign: 'center',
                          padding: '12px 14px',
                          fontSize: '11px',
                          fontWeight: 700,
                          color: '#64748B',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          width: '140px',
                        }}
                      >
                        KETERISIAN KUOTA
                      </th>
                      <th
                        style={{
                          textAlign: 'left',
                          padding: '12px 14px',
                          fontSize: '11px',
                          fontWeight: 700,
                          color: '#64748B',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          width: '90px',
                        }}
                      >
                        STATUS
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((p, idx) => {
                      const categoryDisplay =
                        p.category && p.category.trim() !== '' && p.category !== 'Belum ditentukan'
                          ? p.category
                          : 'Belum ditentukan';
                      const prodiDisplay = p.prodi && p.prodi.trim() !== '' ? p.prodi : '-';

                      const statusVal = (p.status as string) || '';
                      const isClosed = statusVal === 'completed' || statusVal === 'closed' || statusVal === 'rejected';
                      const isDraft = statusVal === 'pending';
                      const statusText = isClosed ? 'CLOSED' : isDraft ? 'DRAFT' : 'OPEN';
                      const statusColor = isClosed ? '#DC2626' : isDraft ? '#64748B' : '#16A34A';

                      return (
                        <tr
                          key={p.id}
                          style={{
                            borderBottom: '1px solid #F1F5F9',
                            transition: 'background-color 0.15s ease',
                          }}
                        >
                          <td style={{ padding: '14px 10px', fontSize: '12px', color: '#94A3B8', fontWeight: 600 }}>
                            {idx + 1}
                          </td>
                          <td style={{ padding: '14px 14px', fontWeight: 600, color: '#0F172A', fontSize: '13px' }}>
                            {p.title}
                          </td>
                          <td style={{ padding: '14px 14px', fontSize: '12.5px', color: '#64748B' }}>
                            {categoryDisplay}
                          </td>
                          <td style={{ padding: '14px 14px', fontSize: '12.5px', color: '#334155' }}>
                            {p.ownerName || '-'} ({prodiDisplay})
                          </td>
                          <td
                            style={{
                              padding: '14px 14px',
                              textAlign: 'center',
                              fontWeight: 800,
                              fontSize: '13px',
                              color: '#0F172A',
                            }}
                          >
                            {p.filledSlots ?? 0}/{p.memberSlots ?? 0}
                          </td>
                          <td style={{ padding: '14px 14px' }}>
                            <span
                              style={{
                                fontSize: '11.5px',
                                fontWeight: 800,
                                textTransform: 'uppercase',
                                color: statusColor,
                                letterSpacing: '0.04em',
                              }}
                            >
                              {statusText}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Blok Tanda Tangan */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                paddingTop: '20px',
              }}
            >
              <div
                style={{
                  textAlign: 'center',
                  minWidth: '220px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <p style={{ fontSize: '12.5px', color: '#475569', margin: 0 }}>Mengetahui,</p>
                <p style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', margin: '2px 0 0 0' }}>
                  Koordinator PJBL Kampus
                </p>

                <div style={{ height: '64px' }} />

                <div>
                  <p
                    style={{
                      fontSize: '13.5px',
                      fontWeight: 800,
                      textDecoration: 'underline',
                      color: '#0F172A',
                      margin: 0,
                    }}
                  >
                    Dr. Ir. Hendra, M.T.
                  </p>
                  <p style={{ fontSize: '11px', color: '#64748B', margin: '3px 0 0 0', letterSpacing: '0.2px' }}>
                    NIP. 19780512 200501 1 002
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. TAB CONTENT 2: Simulator SAW (Komponen Simulator Asli Tanpa Perubahan) */}
      {activeTab === 'saw' && (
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
                    <td
                      style={{
                        fontWeight: 800,
                        color: idx === 0 ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      }}
                    >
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
      )}
    </div>
  );
};
