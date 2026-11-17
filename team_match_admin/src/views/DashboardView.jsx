import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import {
  FolderGit2,
  GraduationCap,
  PieChart,
  UserX,
  AlertTriangle,
  AlertCircle,
  FileSearch,
  Layers,
  Activity,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function DashboardView() {
  const { projects, students, activityLogs, openModal } = useAdmin();

  const prodiChartRef = useRef(null);
  const skillChartRef = useRef(null);
  const prodiChartInstance = useRef(null);
  const skillChartInstance = useRef(null);

  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'approved' || p.status === 'open').length;
  const totalStudents = students.length;
  const studentsWithTeam = students.filter(s => s.statusTeam !== 'Belum Ada Tim').length;
  const unassignedStudents = students.filter(s => s.statusTeam === 'Belum Ada Tim').length;
  const assignedRatio = totalStudents > 0 ? Math.round((studentsWithTeam / totalStudents) * 100) : 0;

  const urgentProjects = projects.filter(p => p.urgency === 'high' || p.status === 'pending');
  const pendingPortfolios = students.filter(s => s.portfolioVerification?.status === 'pending');

  // Initialize and update Chart.js
  useEffect(() => {
    // 1. Donut Chart: Distribusi Prodi
    if (prodiChartRef.current) {
      if (prodiChartInstance.current) {
        prodiChartInstance.current.destroy();
      }

      const ctx = prodiChartRef.current.getContext('2d');
      prodiChartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Teknik Informatika', 'Sistem Informasi', 'Teknik Komputer', 'DKV & Elektronika'],
          datasets: [{
            data: [42, 28, 18, 12],
            backgroundColor: [
              '#2563EB', // Cobalt Blue
              '#38BDF8', // Sky Blue
              '#818CF8', // Indigo
              '#CBD5E1'  // Slate
            ],
            borderWidth: 2,
            borderColor: '#FFFFFF',
            hoverOffset: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                boxWidth: 12,
                padding: 14,
                font: {
                  family: "'Plus Jakarta Sans', sans-serif",
                  size: 11,
                  weight: '500'
                },
                color: '#475569'
              }
            },
            tooltip: {
              backgroundColor: '#0F172A',
              padding: 10,
              cornerRadius: 8,
              callbacks: {
                label: function(context) {
                  return ` ${context.label}: ${context.raw}% Tim`;
                }
              }
            }
          },
          cutout: '72%'
        }
      });
    }

    // 2. Bar Chart: Kebutuhan Keahlian
    if (skillChartRef.current) {
      if (skillChartInstance.current) {
        skillChartInstance.current.destroy();
      }

      const ctx2 = skillChartRef.current.getContext('2d');
      skillChartInstance.current = new Chart(ctx2, {
        type: 'bar',
        data: {
          labels: ['IoT & Hardware', 'Flutter Mobile', 'UI/UX Design', 'Backend API', 'Machine Learning'],
          datasets: [{
            label: 'Kebutuhan Lowongan Dicari',
            data: [14, 22, 18, 19, 9],
            backgroundColor: '#3B82F6',
            borderRadius: 6,
            hoverBackgroundColor: '#1D4ED8'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              backgroundColor: '#0F172A',
              padding: 10,
              cornerRadius: 8,
              callbacks: {
                label: function(context) {
                  return ` ${context.raw} Lowongan dibuka`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: {
                font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 },
                color: '#64748B'
              }
            },
            y: {
              grid: { color: '#F1F5F9' },
              ticks: {
                stepSize: 5,
                font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 },
                color: '#64748B'
              }
            }
          }
        }
      });
    }

    return () => {
      if (prodiChartInstance.current) prodiChartInstance.current.destroy();
      if (skillChartInstance.current) skillChartInstance.current.destroy();
    };
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Ringkasan Sistem PJBL & Mahasiswa</h2>
          <p className="text-xs text-slate-500 mt-0.5">Pemantauan progres pembentukan tim mata kuliah terpadu semester ini.</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Sistem Aktif & Terhubung ke Mobile
          </span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs card-hover-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Proyek PJBL</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FolderGit2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{totalProjects}</span>
            <span className="text-xs font-semibold text-emerald-600">{activeProjects} Aktif</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Terdaftar di platform semester ini</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs card-hover-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mahasiswa Terdaftar</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{totalStudents}</span>
            <span className="text-xs font-semibold text-blue-600">4 Program Studi</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Data sinkron dengan SIAKAD</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs card-hover-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tingkat Keterisian Tim</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <PieChart className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{assignedRatio}%</span>
            <span className="text-xs font-semibold text-emerald-600">+14% minggu ini</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Sudah memiliki tim proyek PJBL</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs card-hover-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mahasiswa Tanpa Tim</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <UserX className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-amber-600">{unassignedStudents}</span>
            <span className="text-xs font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">Perlu Aksi</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Gunakan fitur intervensi koordinator</p>
        </div>
      </div>

      {/* Urgent Interventions Banner */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
            Proyek Butuh Intervensi & Persetujuan Dosen
          </h3>
          <span className="text-[11px] text-slate-400">Prioritas tinggi</span>
        </div>
        <div className="space-y-2">
          {urgentProjects.length > 0 ? (
            urgentProjects.map(p => (
              <div
                key={p.id}
                className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{p.title}</h4>
                    <p className="text-[11px] text-amber-800">
                      Inisiator: {p.ownerName} • Kuota: {p.filledSlots}/{p.memberSlots} ({p.status === 'pending' ? 'Perlu Moderasi / ACC' : 'Kurang Anggota'})
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => openModal('projectDetail', p.id)}
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileSearch className="w-3.5 h-3.5" />
                  <span>Review & ACC</span>
                </button>
              </div>
            ))
          ) : (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500 text-center">
              Tidak ada proyek yang memerlukan intervensi mendesak saat ini.
            </div>
          )}
        </div>
      </div>

      {/* Pending Portfolio Verification Banner */}
      {pendingPortfolios.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              Pengajuan Portofolio Mahasiswa Menunggu Validasi Dosen
            </h3>
            <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              {pendingPortfolios.length} Pengajuan Baru
            </span>
          </div>
          <div className="space-y-2">
            {pendingPortfolios.map(s => (
              <div
                key={s.id}
                className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={s.avatar}
                    alt={s.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150';
                    }}
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      {s.name} ({s.prodi} - Angkatan {s.cohort})
                    </h4>
                    <p className="text-[11px] text-blue-900">
                      Karya: <strong>"{s.portfolioVerification?.title || 'Portofolio Mahasiswa'}"</strong> • Diajukan: {s.portfolioVerification?.submittedAt || 'Baru saja'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => openModal('portfolioReview', s.id)}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Review & Validasi</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Donut Prodi Distribution */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Distribusi Tim per Program Studi</h3>
              <p className="text-[11px] text-slate-400">Persentase sebaran proyek PJBL</p>
            </div>
            <Layers className="w-4 h-4 text-slate-400" />
          </div>
          <div className="relative h-64 flex-1">
            <canvas ref={prodiChartRef}></canvas>
          </div>
        </div>

        {/* Chart 2: Bar Chart Skill Demand */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs lg:col-span-2 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Kebutuhan Keahlian Terbanyak yang Dibuka</h3>
              <p className="text-[11px] text-slate-400">Posisi anggota yang paling banyak dicari inisiator tim</p>
            </div>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
              Top 5 Kebutuhan
            </span>
          </div>
          <div className="relative h-64 flex-1">
            <canvas ref={skillChartRef}></canvas>
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Log Aktivitas Sistem Terkini</h3>
            <p className="text-[11px] text-slate-400">Pembaruan dari aplikasi mobile dan portal admin</p>
          </div>
          <Activity className="w-4 h-4 text-slate-400" />
        </div>
        <div className="divide-y divide-slate-100">
          {activityLogs.slice(0, 5).map(l => {
            const color = l.type === 'success' ? 'text-emerald-500 bg-emerald-50' :
                          l.type === 'warning' ? 'text-amber-500 bg-amber-50' : 'text-blue-500 bg-blue-50';
            const Icon = l.type === 'success' ? Check :
                         l.type === 'warning' ? AlertTriangle : Activity;

            return (
              <div key={l.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className={`w-8 h-8 rounded-full ${color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800">{l.action}</p>
                  <p className="text-xs text-slate-500 truncate">{l.detail}</p>
                </div>
                <span className="text-[10px] text-slate-400 whitespace-nowrap">{l.time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
