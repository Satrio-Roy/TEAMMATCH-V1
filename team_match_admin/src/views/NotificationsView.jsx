import React, { useState, useMemo } from 'react';
import {
  Bell,
  Send,
  ShieldCheck,
  AlertTriangle,
  Trophy,
  CheckCircle,
  Radio,
  Clock,
  ExternalLink,
  Users,
  Search,
  CheckCheck,
  ChevronRight,
  Filter,
  Megaphone,
  UserCheck
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function NotificationsView() {
  const {
    students,
    projects,
    competitions,
    broadcasts,
    sendBroadcast,
    openModal,
    showToast
  } = useAdmin();

  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'portfolio' | 'project' | 'competition' | 'broadcast'
  const [showBroadcastForm, setShowBroadcastForm] = useState(false);
  const [bcastTitle, setBcastTitle] = useState('');
  const [bcastMessage, setBcastMessage] = useState('');
  const [bcastTarget, setBcastTarget] = useState('Semua Mahasiswa');
  const [bcastPriority, setBcastPriority] = useState('normal');

  // 1. Pending Portfolios Notifications
  const pendingPortfolios = useMemo(() => {
    return students.filter(s => s.portfolioVerification?.status === 'pending');
  }, [students]);

  // 2. Urgent Projects Notifications
  const urgentProjects = useMemo(() => {
    return projects.filter(p => p.urgency === 'high' || p.status === 'pending');
  }, [projects]);

  // 3. Upcoming Competitions Notifications (< 30 days)
  const upcomingCompetitions = useMemo(() => {
    return competitions.filter(c => {
      const diff = Math.ceil((new Date(c.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      return diff > 0 && diff <= 30;
    });
  }, [competitions]);

  // Build unified notification items
  const unifiedNotifications = useMemo(() => {
    const list = [];

    // Portfolio submissions
    pendingPortfolios.forEach(student => {
      list.push({
        id: `port_${student.id}`,
        category: 'portfolio',
        title: `Pengajuan Verifikasi Portofolio: ${student.name}`,
        subtitle: `${student.nim} • ${student.prodi} (Angkatan ${student.cohort})`,
        description: `Mahasiswa mengajukan karya: "${student.portfolioVerification?.title || 'Portofolio Karya'}" untuk divalidasi keabsahannya.`,
        priority: 'high',
        date: student.portfolioVerification?.submittedAt || 'Hari ini',
        badge: 'Menunggu Verifikasi',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
        icon: ShieldCheck,
        iconBg: 'bg-amber-500',
        actionLabel: 'Review Portofolio',
        onAction: () => openModal('portfolioReview', { student })
      });
    });

    // Urgent projects
    urgentProjects.forEach(proj => {
      list.push({
        id: `proj_${proj.id}`,
        category: 'project',
        title: `Proyek Memerlukan Anggota: "${proj.title}"`,
        subtitle: `Ketua: ${proj.ownerName} • Batas: ${proj.deadline}`,
        description: `Keterisian tim baru ${proj.filledSlots}/${proj.memberSlots} mahasiswa. Batas waktu pendaftaran tim mendekati tenggat.`,
        priority: 'high',
        date: 'Segera',
        badge: 'Kritis / Kurang Anggota',
        badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
        icon: AlertTriangle,
        iconBg: 'bg-rose-500',
        actionLabel: 'Intervensi Tim (SAW)',
        onAction: () => openModal('intervention', { project: proj })
      });
    });

    // Upcoming competitions
    upcomingCompetitions.forEach(comp => {
      const diff = Math.ceil((new Date(comp.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      list.push({
        id: `comp_${comp.id}`,
        category: 'competition',
        title: `Pengingat Lomba: "${comp.title}"`,
        subtitle: `${comp.organizer} • Kategori: ${comp.category}`,
        description: `Tenggat pendaftaran tersisa ${diff} hari lagi (${comp.deadline}). Terdaftar: ${comp.registeredTeams}/${comp.targetTeams} tim kampus.`,
        priority: diff <= 7 ? 'high' : 'normal',
        date: `${diff} hari lagi`,
        badge: diff <= 7 ? 'Tenggat Dekat' : 'Pendaftaran Buka',
        badgeColor: diff <= 7 ? 'bg-orange-100 text-orange-800 border-orange-200' : 'bg-blue-100 text-blue-800 border-blue-200',
        icon: Trophy,
        iconBg: 'bg-blue-500',
        actionLabel: 'Kelola Lomba',
        onAction: () => openModal('competition', { mode: 'edit', comp })
      });
    });

    // Broadcasts history
    (broadcasts || []).forEach(bcast => {
      list.push({
        id: `bcast_${bcast.id}`,
        category: 'broadcast',
        title: `Pengumuman Broadcast: "${bcast.title}"`,
        subtitle: `Penerima: ${bcast.target} • Pengirim: ${bcast.sender}`,
        description: bcast.message,
        priority: bcast.priority,
        date: bcast.sentAt,
        badge: `Tersiar (${bcast.readCount || 0} dibaca)`,
        badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        icon: Megaphone,
        iconBg: 'bg-indigo-500',
        actionLabel: 'Disiarkan',
        onAction: null
      });
    });

    return list;
  }, [pendingPortfolios, urgentProjects, upcomingCompetitions, broadcasts, openModal]);

  // Filter based on active tab
  const filteredNotifications = useMemo(() => {
    if (activeTab === 'all') return unifiedNotifications;
    return unifiedNotifications.filter(item => item.category === activeTab);
  }, [unifiedNotifications, activeTab]);

  const handleSendBroadcast = (e) => {
    e.preventDefault();
    if (!bcastTitle.trim() || !bcastMessage.trim()) {
      showToast('Judul dan pesan broadcast wajib diisi!', 'warning');
      return;
    }
    sendBroadcast(bcastTitle.trim(), bcastMessage.trim(), bcastTarget, bcastPriority);
    setBcastTitle('');
    setBcastMessage('');
    setShowBroadcastForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
            <Bell className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Pusat Notifikasi & Broadcast</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                {unifiedNotifications.length} Notifikasi
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Pantau peringatan sistem, pengajuan portofolio mahasiswa yang membutuhkan validasi, serta siarkan pengumuman massal langsung ke aplikasi mahasiswa.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowBroadcastForm(!showBroadcastForm)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm shadow-blue-500/20 transition-all cursor-pointer"
          >
            <Megaphone className="w-4 h-4" />
            <span>{showBroadcastForm ? 'Tutup Formulir' : 'Kirim Broadcast'}</span>
          </button>
        </div>
      </div>

      {/* Broadcast Form (Collapsible) */}
      {showBroadcastForm && (
        <form
          onSubmit={handleSendBroadcast}
          className="bg-gradient-to-br from-indigo-50/50 via-white to-blue-50/40 border-2 border-indigo-200/80 rounded-2xl p-6 shadow-sm space-y-4 animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between border-b border-indigo-100 pb-3">
            <div className="flex items-center gap-2">
              <Radio className="w-5 h-5 text-indigo-600 animate-pulse" />
              <h3 className="text-sm font-extrabold text-slate-800">Kirim Push Notification & Broadcast Mahasiswa</h3>
            </div>
            <span className="text-[11px] font-medium text-slate-500">Tersinkronisasi ke Web & Mobile Mahasiswa</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Judul Pengumuman *</label>
              <input
                type="text"
                value={bcastTitle}
                onChange={(e) => setBcastTitle(e.target.value)}
                placeholder="Contoh: Pengingat Batas Pengajuan Tim PJBL Semester Ganjil"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sasaran Mahasiswa</label>
              <select
                value={bcastTarget}
                onChange={(e) => setBcastTarget(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
              >
                <option value="Semua Mahasiswa">Semua Mahasiswa (Global)</option>
                <option value="Mahasiswa Belum Punya Tim">Mahasiswa Belum Punya Tim</option>
                <option value="Mahasiswa Belum Terverifikasi">Mahasiswa Belum Terverifikasi</option>
                <option value="Teknik Informatika">Khusus Teknik Informatika</option>
                <option value="Sistem Informasi">Khusus Sistem Informasi</option>
                <option value="Teknik Komputer">Khusus Teknik Komputer</option>
                <option value="Desain Komunikasi Visual">Khusus DKV</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Isi Pesan Pengumuman *</label>
              <textarea
                rows={3}
                value={bcastMessage}
                onChange={(e) => setBcastMessage(e.target.value)}
                placeholder="Tuliskan instruksi atau pengumuman resmi yang akan diterima mahasiswa..."
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tingkat Prioritas</label>
              <div className="space-y-2 mt-1">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="radio"
                    name="priority"
                    value="normal"
                    checked={bcastPriority === 'normal'}
                    onChange={() => setBcastPriority('normal')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span>Normal (Informasi Rutin)</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="radio"
                    name="priority"
                    value="high"
                    checked={bcastPriority === 'high'}
                    onChange={() => setBcastPriority('high')}
                    className="text-rose-600 focus:ring-rose-500"
                  />
                  <span className="text-rose-600 font-bold">Penting / Mendesak (High Priority)</span>
                </label>
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBroadcastForm(false)}
                  className="px-3 py-1.5 border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-indigo-500/20 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Siarkan Pengumuman</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Filter Tabs & Quick Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Semua ({unifiedNotifications.length})
          </button>

          <button
            onClick={() => setActiveTab('portfolio')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'portfolio'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200/60'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Validasi Portofolio</span>
            {pendingPortfolios.length > 0 && (
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'portfolio' ? 'bg-amber-800 text-white' : 'bg-amber-200 text-amber-900 font-extrabold'}`}>
                {pendingPortfolios.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('project')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'project'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/60'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Peringatan Proyek</span>
            {urgentProjects.length > 0 && (
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'project' ? 'bg-rose-800 text-white' : 'bg-rose-200 text-rose-900 font-extrabold'}`}>
                {urgentProjects.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('competition')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'competition'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200/60'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Info Lomba</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'competition' ? 'bg-blue-800 text-white' : 'bg-blue-200 text-blue-900 font-extrabold'}`}>
              {upcomingCompetitions.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('broadcast')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'broadcast'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/60'
            }`}
          >
            <Megaphone className="w-3.5 h-3.5" />
            <span>Riwayat Broadcast ({broadcasts?.length || 0})</span>
          </button>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Menampilkan <strong className="text-slate-800">{filteredNotifications.length}</strong> entri
        </div>
      </div>

      {/* Notification Cards List */}
      {filteredNotifications.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-xs">
          <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
            <CheckCheck className="w-7 h-7 text-emerald-500" />
          </div>
          <h4 className="text-sm font-bold text-slate-800">Semua Notifikasi Selesai Diproses</h4>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Tidak ada notifikasi aktif pada kategori ini. Seluruh sistem berjalan optimal!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 shadow-xs transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className={`w-10 h-10 rounded-xl ${item.iconBg} text-white flex items-center justify-center flex-shrink-0 shadow-xs mt-0.5`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-600">{item.subtitle}</p>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">{item.description}</p>

                    <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{item.date}</span>
                      </span>
                      {item.priority === 'high' && (
                        <span className="text-rose-600 font-bold flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Tindakan Diperlukan</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {item.onAction && (
                  <div className="flex items-center gap-2 flex-shrink-0 self-end md:self-center">
                    <button
                      onClick={item.onAction}
                      className="px-4 py-2 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200 hover:border-blue-600 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <span>{item.actionLabel}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
