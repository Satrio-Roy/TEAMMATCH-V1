import React, { useState } from 'react';
import { RefreshCw, Check, Users, ShieldCheck, AlertTriangle, Clock } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function StudentsView() {
  const {
    students,
    prodiFilter,
    setProdiFilter,
    searchQuery,
    syncSiakad,
    openModal
  } = useAdmin();

  const [portfolioFilter, setPortfolioFilter] = useState('all');

  const filteredStudents = students.filter(s => {
    // Prodi filter
    if (prodiFilter !== 'all' && s.prodi !== prodiFilter) {
      return false;
    }

    // Portfolio Verification Status Filter
    const vStatus = s.portfolioVerification?.status || 'unsubmitted';
    if (portfolioFilter !== 'all' && vStatus !== portfolioFilter) {
      return false;
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = (s.name || '').toLowerCase().includes(q);
      const matchNim = (s.nim || '').toLowerCase().includes(q);
      const matchProdi = (s.prodi || '').toLowerCase().includes(q);
      const matchSkills = (s.skills || []).some(sk => sk.toLowerCase().includes(q));
      const matchPort = (s.portfolioVerification?.title || '').toLowerCase().includes(q);
      if (!matchName && !matchNim && !matchProdi && !matchSkills && !matchPort) return false;
    }

    return true;
  });

  const pendingCount = students.filter(s => s.portfolioVerification?.status === 'pending').length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Basis Data Mahasiswa & Verifikasi Portofolio</h2>
          <p className="text-xs text-slate-500 mt-0.5">Daftar mahasiswa terdaftar, validasi berkas portofolio resmi, dan sinkronisasi SIAKAD.</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={prodiFilter}
            onChange={(e) => setProdiFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Semua Program Studi</option>
            <option value="Teknik Informatika">Teknik Informatika</option>
            <option value="Sistem Informasi">Sistem Informasi</option>
            <option value="Teknik Komputer">Teknik Komputer</option>
            <option value="Desain Komunikasi Visual">Desain Komunikasi Visual</option>
            <option value="Teknik Elektronika">Teknik Elektronika</option>
          </select>
          <button
            onClick={syncSiakad}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sinkronkan SIAKAD</span>
          </button>
        </div>
      </div>

      {/* Portfolio Filter Sub-bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Filter Portofolio:</span>
        <button
          onClick={() => setPortfolioFilter('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            portfolioFilter === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
          }`}
        >
          Semua ({students.length})
        </button>
        <button
          onClick={() => setPortfolioFilter('pending')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap border flex items-center gap-1.5 ${
            portfolioFilter === 'pending'
              ? 'bg-amber-500 text-white border-amber-600'
              : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Menunggu Review ({pendingCount})</span>
        </button>
        <button
          onClick={() => setPortfolioFilter('verified')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap border flex items-center gap-1.5 ${
            portfolioFilter === 'verified'
              ? 'bg-emerald-600 text-white border-emerald-700'
              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Terverifikasi ({students.filter(s => s.portfolioVerification?.status === 'verified').length})</span>
        </button>
        <button
          onClick={() => setPortfolioFilter('revision')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap border flex items-center gap-1.5 ${
            portfolioFilter === 'revision'
              ? 'bg-rose-600 text-white border-rose-700'
              : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-200'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Perlu Revisi ({students.filter(s => s.portfolioVerification?.status === 'revision').length})</span>
        </button>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Nama & NIM Mahasiswa</th>
                <th className="py-3 px-4">Program Studi</th>
                <th className="py-3 px-4">IPK</th>
                <th className="py-3 px-4">Keahlian Utama</th>
                <th className="py-3 px-4">Status Tim</th>
                <th className="py-3 px-4">Validasi Portofolio</th>
                <th className="py-3 px-4 text-right">Aksi Moderasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-slate-400">
                    <Users className="w-10 h-10 mx-auto mb-2 opacity-40" />
                    <p className="text-sm font-medium">Tidak ada mahasiswa yang cocok dengan kriteria filter.</p>
                  </td>
                </tr>
              ) : (
                filteredStudents.map(s => {
                  const statusPill = s.statusTeam === 'Belum Ada Tim' ? (
                    <span className="badge-pill bg-amber-50 text-amber-700 border border-amber-200">
                      Belum Ada Tim
                    </span>
                  ) : (
                    <span className="badge-pill bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Check className="w-3 h-3" />
                      {s.statusTeam}
                    </span>
                  );

                  const v = s.portfolioVerification || { status: 'unsubmitted' };
                  let portBadge = (
                    <span className="badge-pill bg-slate-100 text-slate-500 border border-slate-200">
                      Belum Ada
                    </span>
                  );
                  if (v.status === 'verified') {
                    portBadge = (
                      <span className="badge-pill bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>✓ ACC Dosen</span>
                      </span>
                    );
                  } else if (v.status === 'pending') {
                    portBadge = (
                      <span className="badge-pill bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Menunggu Review</span>
                      </span>
                    );
                  } else if (v.status === 'revision') {
                    portBadge = (
                      <span className="badge-pill bg-rose-50 text-rose-700 border border-rose-200">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Perlu Revisi</span>
                      </span>
                    );
                  }

                  return (
                    <tr key={s.id} className="hover:bg-slate-50/80 transition-colors border-b border-slate-100">
                      <td className="py-3.5 px-4 flex items-center gap-3">
                        <img
                          src={s.avatar}
                          alt={s.name}
                          className="w-9 h-9 rounded-full object-cover border border-slate-200"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150';
                          }}
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{s.name}</p>
                          <p className="text-xs text-slate-400">NIM: {s.nim} • {s.email}</p>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-xs font-medium text-slate-700">{s.prodi}</span>
                        <span className="text-[10px] text-slate-400 block">Angkatan {s.cohort}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-xs font-bold text-slate-900">{s.gpa.toFixed(2)}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {s.skills.slice(0, 3).map((sk, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-medium">
                              {sk}
                            </span>
                          ))}
                          {s.skills.length > 3 && (
                            <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px]">
                              +{s.skills.length - 3}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">{statusPill}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-col gap-0.5">
                          {portBadge}
                          {v.title && (
                            <span className="text-[11px] text-slate-600 truncate max-w-[160px] font-medium" title={v.title}>
                              {v.title}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openModal('portfolioReview', s.id)}
                            title="Tinjau & Validasi Portofolio Mahasiswa"
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                              v.status === 'pending'
                                ? 'bg-amber-500 text-white hover:bg-amber-600 shadow-sm'
                                : 'bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white'
                            }`}
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>{v.status === 'pending' ? 'Review ACC' : 'Portofolio'}</span>
                          </button>
                          <button
                            onClick={() => openModal('studentDetail', s.id)}
                            className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-medium text-slate-600 transition-colors cursor-pointer"
                          >
                            Profil
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
