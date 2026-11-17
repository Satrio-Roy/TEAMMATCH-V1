/**
 * ============================================================================
 * TeamMatch Admin Portal - Application Controller
 * Menangani Interaktivitas UI, Tab Navigasi, Modal, Filter & Toasts
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  setupNavigation();
  setupGlobalSearch();
  setupModals();
  setupSawSliders();

  // Load initial view
  switchView('dashboard');
  lucide.createIcons();
}

/**
 * --- Navigation Controller ---
 */
function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = item.getAttribute('data-view');
      switchView(targetView);
    });
  });
}

function switchView(viewName) {
  // Update Active Nav
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.getAttribute('data-view') === viewName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Toggle View Panels
  const views = ['dashboard', 'projects', 'students', 'competitions', 'saw', 'reports'];
  views.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) {
      if (v === viewName) {
        el.classList.remove('hidden');
        el.classList.add('animate-fade-in');
      } else {
        el.classList.add('hidden');
        el.classList.remove('animate-fade-in');
      }
    }
  });

  // Trigger view-specific renderers
  if (viewName === 'dashboard') {
    renderDashboardKPI();
    setTimeout(() => {
      if (window.tmCharts) window.tmCharts.initDashboardCharts();
    }, 50);
  } else if (viewName === 'projects') {
    renderProjectsTable();
  } else if (viewName === 'students') {
    renderStudentsTable();
  } else if (viewName === 'competitions') {
    renderCompetitionsGrid();
  } else if (viewName === 'saw') {
    renderSawMatrix();
  } else if (viewName === 'reports') {
    renderReportsTable();
  }

  // Refresh Lucide Icons in new content
  setTimeout(() => {
    if (window.lucide) lucide.createIcons();
  }, 10);
}

/**
 * --- Toast Notification Helper ---
 */
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  const bgClass = type === 'success' ? 'bg-emerald-600 text-white' :
                  type === 'warning' ? 'bg-amber-600 text-white' :
                  type === 'error' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-white';

  const iconName = type === 'success' ? 'check-circle' :
                   type === 'warning' ? 'alert-triangle' :
                   type === 'error' ? 'alert-circle' : 'info';

  toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl font-medium text-sm transition-smooth transform translate-y-2 opacity-0 ${bgClass}`;
  toast.innerHTML = `
    <i data-lucide="${iconName}" class="w-5 h-5 flex-shrink-0"></i>
    <span class="flex-1">${message}</span>
  `;

  container.appendChild(toast);
  lucide.createIcons({ root: toast });

  // Animate in
  setTimeout(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  }, 10);

  // Auto remove after 3.5s
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-x-4');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/**
 * --- View 1: Dashboard Renderers ---
 */
function renderDashboardKPI() {
  const projects = window.tmDataStore.getProjects();
  const students = window.tmDataStore.getStudents();

  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'completed').length;
  const activeProjects = projects.filter(p => p.status === 'approved' || p.status === 'open').length;
  const studentsWithTeam = students.filter(s => s.statusTeam !== 'Belum Ada Tim').length;
  const studentsUnassigned = students.filter(s => s.statusTeam === 'Belum Ada Tim').length;

  document.getElementById('kpiTotalProjects').innerText = totalProjects;
  document.getElementById('kpiActiveProjects').innerText = `${activeProjects} Proyek`;
  document.getElementById('kpiTotalStudents').innerText = students.length;
  document.getElementById('kpiAssignedRatio').innerText = `${Math.round((studentsWithTeam / students.length) * 100)}%`;
  document.getElementById('kpiUnassignedCount').innerText = `${studentsUnassigned} Mahasiswa`;

  // Render Activity Logs
  const logContainer = document.getElementById('recentActivityList');
  if (logContainer) {
    const logs = window.tmDataStore.getActivityLogs();
    logContainer.innerHTML = logs.map(l => {
      const color = l.type === 'success' ? 'text-emerald-500 bg-emerald-50' :
                    l.type === 'warning' ? 'text-amber-500 bg-amber-50' : 'text-blue-500 bg-blue-50';
      return `
        <div class="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
          <div class="w-8 h-8 rounded-full ${color} flex items-center justify-center flex-shrink-0 mt-0.5">
            <i data-lucide="${l.type === 'success' ? 'check' : l.type === 'warning' ? 'alert-triangle' : 'activity'}" class="w-4 h-4"></i>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-semibold text-slate-800">${l.action}</p>
            <p class="text-xs text-slate-500 truncate">${l.detail}</p>
          </div>
          <span class="text-[10px] text-slate-400 whitespace-nowrap">${l.time}</span>
        </div>
      `;
    }).join('');
  }

  // Urgent Interventions Box
  const urgentProjs = projects.filter(p => p.urgency === 'high' || p.status === 'pending');
  const alertContainer = document.getElementById('urgentAlertBox');
  if (alertContainer) {
    alertContainer.innerHTML = urgentProjs.map(p => `
      <div class="p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
            <i data-lucide="alert-circle" class="w-5 h-5"></i>
          </div>
          <div>
            <h4 class="text-xs font-bold text-slate-900">${p.title}</h4>
            <p class="text-[11px] text-amber-800">Inisiator: ${p.ownerName} • Kuota: ${p.filledSlots}/${p.memberSlots} (${p.status === 'pending' ? 'Perlu Moderasi / ACC' : 'Kurang Anggota'})</p>
          </div>
        </div>
        <button onclick="openProjectDetailModal('${p.id}')" class="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap">
          <i data-lucide="file-search" class="w-3.5 h-3.5"></i>
          Review & ACC
        </button>
      </div>
    `).join('');
  }
}

/**
 * --- View 2: Projects Management Table ---
 */
function renderProjectsTable(filteredList = null) {
  const projects = filteredList || window.tmDataStore.getProjects();
  const tbody = document.getElementById('projectsTableBody');
  if (!tbody) return;

  if (projects.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-10 text-slate-400">
          <i data-lucide="folder-search" class="w-10 h-10 mx-auto mb-2 opacity-40"></i>
          <p class="text-sm font-medium">Tidak ada data proyek yang cocok.</p>
        </td>
      </tr>
    `;
    lucide.createIcons();
    return;
  }

  tbody.innerHTML = projects.map(p => {
    // Status Badge
    let statusBadge = '';
    if (p.status === 'approved' || p.status === 'open') {
      statusBadge = '<span class="badge-pill bg-emerald-50 text-emerald-700 border border-emerald-200"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Aktif</span>';
    } else if (p.status === 'pending') {
      statusBadge = '<span class="badge-pill bg-amber-50 text-amber-700 border border-amber-200"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Menunggu Approval</span>';
    } else if (p.status === 'completed') {
      statusBadge = '<span class="badge-pill bg-blue-50 text-blue-700 border border-blue-200"><span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>Selesai</span>';
    } else {
      statusBadge = '<span class="badge-pill bg-slate-100 text-slate-600 border border-slate-200">Ditutup</span>';
    }

    // Poster thumbnail or placeholder
    const posterCell = p.posterUrl ? `
      <div class="relative group cursor-pointer" onclick="openProjectDetailModal('${p.id}')" title="Klik untuk lihat detail lengkap proyek & pamflet">
        <img src="${p.posterUrl}" class="w-12 h-12 object-cover rounded-lg border border-slate-200 group-hover:scale-105 transition-transform" />
        <span class="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <i data-lucide="eye" class="w-4 h-4 text-white"></i>
        </span>
      </div>
    ` : `
      <div class="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-200 transition-colors" onclick="openProjectDetailModal('${p.id}')" title="Klik untuk lihat detail lengkap proyek">
        <i data-lucide="image-off" class="w-4 h-4 mb-0.5"></i>
        <span class="text-[9px] uppercase tracking-wider font-semibold">Teks</span>
      </div>
    `;

    return `
      <tr class="hover:bg-slate-50/80 transition-colors border-b border-slate-100">
        <td class="py-3.5 px-4">${posterCell}</td>
        <td class="py-3.5 px-4">
          <div class="cursor-pointer group inline-block max-w-md" onclick="openProjectDetailModal('${p.id}')" title="Buka Detail Proyek untuk Review / ACC">
            <div class="flex items-center gap-1.5">
              <p class="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">${escapeHtml(p.title)}</p>
              <i data-lucide="arrow-up-right" class="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0"></i>
            </div>
            <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(p.category)} • Deadline: ${p.deadline}</p>
          </div>
        </td>
        <td class="py-3.5 px-4">
          <p class="text-xs font-semibold text-slate-800">${escapeHtml(p.ownerName)}</p>
          <p class="text-[11px] text-slate-400">${escapeHtml(p.prodi)}</p>
        </td>
        <td class="py-3.5 px-4">
          <div class="flex items-center gap-2">
            <div class="w-20 bg-slate-100 rounded-full h-2 overflow-hidden">
              <div class="bg-blue-600 h-2 rounded-full" style="width: ${(p.filledSlots / p.memberSlots) * 100}%"></div>
            </div>
            <span class="text-xs font-semibold text-slate-700">${p.filledSlots}/${p.memberSlots}</span>
          </div>
          <p class="text-[10px] text-slate-400 mt-0.5">${p.memberSlots - p.filledSlots === 0 ? 'Lengkap' : `Kurang ${p.memberSlots - p.filledSlots} org`}</p>
        </td>
        <td class="py-3.5 px-4">${statusBadge}</td>
        <td class="py-3.5 px-4 text-right">
          <div class="flex items-center justify-end gap-1.5">
            <button onclick="openProjectDetailModal('${p.id}')" title="Buka Detail & Moderasi Proyek" class="px-2.5 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>Detail</span>
            </button>
            ${p.status === 'pending' ? `
              <button onclick="approveProjectAction('${p.id}')" title="Langsung Setujui (ACC)" class="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-lg transition-colors">
                <i data-lucide="check" class="w-4 h-4 stroke-[2.5]"></i>
              </button>
              <button onclick="rejectProjectAction('${p.id}')" title="Tolak Proyek" class="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white rounded-lg transition-colors">
                <i data-lucide="x" class="w-4 h-4"></i>
              </button>
            ` : `
              <button onclick="openInterventionModal('${p.id}')" title="Intervensi Pasangkan Anggota" class="p-1.5 bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white rounded-lg transition-colors">
                <i data-lucide="user-plus" class="w-4 h-4"></i>
              </button>
            `}
            <button onclick="confirmDeleteProject('${p.id}')" title="Take Down / Hapus Proyek (Pelanggaran/Judol/Ilegal)" class="p-1.5 bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  lucide.createIcons();
}

function filterProjectsByStatus(status) {
  const all = window.tmDataStore.getProjects();
  if (status === 'all') {
    renderProjectsTable(all);
  } else {
    const filtered = all.filter(p => p.status === status);
    renderProjectsTable(filtered);
  }
}

function approveProjectAction(projectId) {
  window.tmDataStore.updateProjectStatus(projectId, 'approved');
  renderProjectsTable();
  renderDashboardKPI();
  showToast('Proyek berhasil disetujui & dipublikasikan ke aplikasi mahasiswa', 'success');
}

function rejectProjectAction(projectId) {
  window.tmDataStore.updateProjectStatus(projectId, 'rejected');
  renderProjectsTable();
  renderDashboardKPI();
  showToast('Proyek telah ditolak', 'warning');
}

/**
 * --- View 3: Students Management Table ---
 */
function renderStudentsTable(filteredList = null) {
  const students = filteredList || window.tmDataStore.getStudents();
  const tbody = document.getElementById('studentsTableBody');
  if (!tbody) return;

  tbody.innerHTML = students.map(s => {
    const statusPill = s.statusTeam === 'Belum Ada Tim' ?
      '<span class="badge-pill bg-amber-50 text-amber-700 border border-amber-200">Belum Ada Tim</span>' :
      '<span class="badge-pill bg-emerald-50 text-emerald-700 border border-emerald-200"><i data-lucide="check" class="w-3 h-3"></i>' + s.statusTeam + '</span>';

    return `
      <tr class="hover:bg-slate-50/80 transition-colors border-b border-slate-100">
        <td class="py-3.5 px-4 flex items-center gap-3">
          <img src="${s.avatar}" class="w-9 h-9 rounded-full object-cover border border-slate-200" />
          <div>
            <p class="text-sm font-semibold text-slate-900">${escapeHtml(s.name)}</p>
            <p class="text-xs text-slate-400">NIM: ${s.nim} • ${s.email}</p>
          </div>
        </td>
        <td class="py-3.5 px-4">
          <span class="text-xs font-medium text-slate-700">${escapeHtml(s.prodi)}</span>
          <span class="text-[10px] text-slate-400 block">Angkatan ${s.cohort}</span>
        </td>
        <td class="py-3.5 px-4">
          <span class="text-xs font-bold text-slate-900">${s.gpa.toFixed(2)}</span>
        </td>
        <td class="py-3.5 px-4">
          <div class="flex flex-wrap gap-1 max-w-xs">
            ${s.skills.slice(0, 3).map(sk => `<span class="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-medium">${sk}</span>`).join('')}
            ${s.skills.length > 3 ? `<span class="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px]">+${s.skills.length - 3}</span>` : ''}
          </div>
        </td>
        <td class="py-3.5 px-4">${statusPill}</td>
        <td class="py-3.5 px-4 text-right">
          <button onclick="openStudentDetailModal('${s.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-lg text-xs font-medium text-slate-600 transition-colors">
            Detail
          </button>
        </td>
      </tr>
    `;
  }).join('');

  lucide.createIcons();
}

function filterStudentsByProdi(prodi) {
  const all = window.tmDataStore.getStudents();
  if (prodi === 'all') {
    renderStudentsTable(all);
  } else {
    renderStudentsTable(all.filter(s => s.prodi === prodi));
  }
}

function simulateSiakadSync() {
  showToast('Menghubungkan ke API SIAKAD Kampus...', 'info');
  setTimeout(() => {
    showToast('Sinkronisasi Berhasil: 8 Mahasiswa & Riwayat KRS Terkini Diperbarui!', 'success');
    renderStudentsTable();
  }, 1200);
}

/**
 * --- View 4: Competitions Grid ---
 */
function renderCompetitionsGrid() {
  const comps = window.tmDataStore.getCompetitions();
  const container = document.getElementById('competitionsGrid');
  if (!container) return;

  if (comps.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center text-slate-400 bg-white rounded-2xl border border-slate-200">
        <i data-lucide="trophy" class="w-12 h-12 mx-auto mb-2 opacity-30"></i>
        <p class="text-sm font-semibold">Belum ada kompetisi yang dipublikasikan.</p>
        <button onclick="openAddCompetitionModal()" class="mt-3 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold">Tambah Kompetisi</button>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = comps.map(c => `
    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group card-hover-border">
      <!-- Clickable Poster Cover -->
      <div class="h-40 relative overflow-hidden bg-slate-100 cursor-pointer" onclick="openCompetitionDetailModal('${c.id}')" title="Klik untuk lihat detail lengkap lomba">
        <img src="${c.posterUrl}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="this.src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800'" />
        <span class="absolute top-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur rounded-full text-[11px] font-bold text-slate-800 shadow-sm">
          ${c.status}
        </span>
        <span class="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span class="px-3 py-1.5 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-slate-900 shadow flex items-center gap-1.5">
            <i data-lucide="eye" class="w-3.5 h-3.5 text-blue-600"></i>
            Lihat Detail
          </span>
        </span>
      </div>

      <!-- Card Content -->
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-1.5 text-xs text-blue-600 font-semibold mb-1">
            <i data-lucide="tag" class="w-3.5 h-3.5"></i>
            <span>${c.category}</span>
          </div>
          <h3 class="font-bold text-slate-900 text-base mb-1 cursor-pointer hover:text-blue-600 transition-colors line-clamp-1" onclick="openCompetitionDetailModal('${c.id}')" title="${escapeHtml(c.title)}">
            ${escapeHtml(c.title)}
          </h3>
          <p class="text-xs text-slate-500 mb-2 truncate">${escapeHtml(c.organizer)}</p>
          <p class="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">${escapeHtml(c.description)}</p>
        </div>

        <div>
          <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs mb-3">
            <div>
              <span class="text-slate-400 block text-[10px]">Batas Waktu:</span>
              <span class="font-semibold text-slate-700">${c.deadline}</span>
            </div>
            <div class="text-right">
              <span class="text-slate-400 block text-[10px]">Delegasi Kampus:</span>
              <span class="font-bold text-blue-600">${c.registeredTeams || 0} / ${c.targetTeams || 3} Tim</span>
            </div>
          </div>

          <!-- Action Buttons (Detail, Edit, Delete) -->
          <div class="flex items-center gap-1.5 pt-2.5 border-t border-slate-100">
            <button onclick="openCompetitionDetailModal('${c.id}')" class="flex-1 py-1.5 px-3 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-600 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>Detail</span>
            </button>
            <button onclick="openEditCompetitionModal('${c.id}')" title="Edit Lomba" class="p-1.5 bg-slate-50 hover:bg-amber-50 text-slate-600 hover:text-amber-700 rounded-xl text-xs font-semibold flex items-center justify-center transition-colors">
              <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="confirmDeleteCompetition('${c.id}')" title="Hapus Lomba" class="p-1.5 bg-slate-50 hover:bg-rose-50 text-slate-600 hover:text-rose-700 rounded-xl text-xs font-semibold flex items-center justify-center transition-colors">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

/**
 * --- View 5: SAW Weights & Matrix Simulator ---
 */
function setupSawSliders() {
  const weights = window.tmDataStore.getSawWeights();
  const keys = ['skill_match', 'interest_match', 'study_program_match', 'availability', 'experience', 'gpa'];

  keys.forEach(k => {
    const slider = document.getElementById(`slider-${k}`);
    const badge = document.getElementById(`badge-${k}`);
    if (slider && badge) {
      slider.value = Math.round(weights[k] * 100);
      badge.innerText = `${slider.value}%`;

      slider.addEventListener('input', () => {
        badge.innerText = `${slider.value}%`;
        updateSawTotalSum();
      });
    }
  });

  updateSawTotalSum();
}

function updateSawTotalSum() {
  const keys = ['skill_match', 'interest_match', 'study_program_match', 'availability', 'experience', 'gpa'];
  let total = 0;
  keys.forEach(k => {
    const slider = document.getElementById(`slider-${k}`);
    if (slider) total += parseInt(slider.value, 10);
  });

  const sumEl = document.getElementById('sawTotalSum');
  if (sumEl) {
    sumEl.innerText = `${total}%`;
    if (total === 100) {
      sumEl.className = 'text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200';
    } else {
      sumEl.className = 'text-sm font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200';
    }
  }
}

function saveSawWeightsFromSliders() {
  const keys = ['skill_match', 'interest_match', 'study_program_match', 'availability', 'experience', 'gpa'];
  const newWeights = {};
  let total = 0;

  keys.forEach(k => {
    const val = parseInt(document.getElementById(`slider-${k}`).value, 10);
    newWeights[k] = val / 100;
    total += val;
  });

  if (total !== 100) {
    showToast(`Total bobot harus tepat 100% (saat ini ${total}%). Harap sesuaikan!`, 'warning');
    return;
  }

  window.tmDataStore.saveSawWeights(newWeights);
  showToast('Konfigurasi bobot SAW berhasil disimpan!', 'success');
  renderSawMatrix();
}

function renderSawMatrix() {
  const projectSelect = document.getElementById('sawProjectSelector');
  const projects = window.tmDataStore.getProjects();
  if (projectSelect && projectSelect.options.length === 0) {
    projectSelect.innerHTML = projects.map(p => `<option value="${p.id}">${p.title}</option>`).join('');
  }

  const selectedProjId = projectSelect ? projectSelect.value : (projects[0] ? projects[0].id : null);
  if (!selectedProjId) return;

  const rankings = window.tmDataStore.calculateSawRanking(selectedProjId);
  const tbody = document.getElementById('sawRankingTableBody');
  if (!tbody) return;

  tbody.innerHTML = rankings.map((item, idx) => `
    <tr class="hover:bg-slate-50 transition-colors border-b border-slate-100 ${idx === 0 ? 'bg-blue-50/40' : ''}">
      <td class="py-3 px-4 font-bold ${idx === 0 ? 'text-blue-600' : 'text-slate-600'}">#${idx + 1}</td>
      <td class="py-3 px-4 font-semibold text-slate-900">${escapeHtml(item.student.name)}</td>
      <td class="py-3 px-4 text-xs text-slate-500">${escapeHtml(item.student.prodi)}</td>
      <td class="py-3 px-4 text-xs">${item.normalized.c1.toFixed(2)}</td>
      <td class="py-3 px-4 text-xs">${item.normalized.c2.toFixed(2)}</td>
      <td class="py-3 px-4 text-xs">${item.normalized.c3.toFixed(2)}</td>
      <td class="py-3 px-4 text-xs">${item.normalized.c4.toFixed(2)}</td>
      <td class="py-3 px-4 text-xs">${item.normalized.c5.toFixed(2)}</td>
      <td class="py-3 px-4 text-xs">${item.normalized.c6.toFixed(2)}</td>
      <td class="py-3 px-4 text-right">
        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${idx === 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-800'}">
          ${item.score.toFixed(3)} (${item.scorePercent}%)
        </span>
      </td>
    </tr>
  `).join('');
}

/**
 * --- View 6: Reports & Export ---
 */
function renderReportsTable() {
  const projects = window.tmDataStore.getProjects();
  const tbody = document.getElementById('reportsTableBody');
  if (!tbody) return;

  tbody.innerHTML = projects.map((p, idx) => `
    <tr class="border-b border-slate-200">
      <td class="py-2.5 px-3 text-xs text-slate-600">${idx + 1}</td>
      <td class="py-2.5 px-3 text-xs font-medium text-slate-900">${escapeHtml(p.title)}</td>
      <td class="py-2.5 px-3 text-xs text-slate-700">${escapeHtml(p.category)}</td>
      <td class="py-2.5 px-3 text-xs text-slate-700">${escapeHtml(p.ownerName)} (${p.prodi})</td>
      <td class="py-2.5 px-3 text-xs text-center font-bold text-slate-800">${p.filledSlots}/${p.memberSlots}</td>
      <td class="py-2.5 px-3 text-xs text-slate-600 uppercase font-semibold">${p.status}</td>
    </tr>
  `).join('');
}

function exportCsvReport() {
  const projects = window.tmDataStore.getProjects();
  let csv = 'No,Judul Proyek,Kategori,Ketua Tim,Program Studi,Kuota Terisi,Kapasitas,Status,Batas Waktu\n';

  projects.forEach((p, i) => {
    csv += `"${i+1}","${p.title.replace(/"/g, '""')}","${p.category}","${p.ownerName}","${p.prodi}","${p.filledSlots}","${p.memberSlots}","${p.status}","${p.deadline}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `Laporan_PJBL_TeamMatch_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('Laporan CSV berhasil diunduh!', 'success');
}

/**
 * --- Modals Handling ---
 */
function setupModals() {
  // Close modals on backdrop click or ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/**
 * --- Full Project Detail Modal (Review & ACC / Moderasi) ---
 */
function openProjectDetailModal(projectId) {
  const proj = window.tmDataStore.getProjectById(projectId);
  if (!proj) return;

  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  if (!backdrop || !content) return;

  // Status Badge
  let statusBadge = '';
  if (proj.status === 'approved' || proj.status === 'open') {
    statusBadge = '<span class="badge-pill bg-emerald-50 text-emerald-700 border border-emerald-200"><span class="w-2 h-2 rounded-full bg-emerald-500"></span>Status: Proyek Aktif</span>';
  } else if (proj.status === 'pending') {
    statusBadge = '<span class="badge-pill bg-amber-50 text-amber-700 border border-amber-200 animate-pulse"><span class="w-2 h-2 rounded-full bg-amber-500"></span>Menunggu Approval Dosen</span>';
  } else if (proj.status === 'completed') {
    statusBadge = '<span class="badge-pill bg-blue-50 text-blue-700 border border-blue-200"><span class="w-2 h-2 rounded-full bg-blue-500"></span>Proyek Selesai</span>';
  } else {
    statusBadge = '<span class="badge-pill bg-rose-50 text-rose-700 border border-rose-200">Ditolak / Ditutup</span>';
  }

  // Poster Section
  const posterSection = proj.posterUrl ? `
    <div class="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 group mb-5">
      <img src="${proj.posterUrl}" class="w-full h-56 md:h-64 object-cover object-center group-hover:scale-102 transition-transform duration-300" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-4">
        <span class="px-2.5 py-1 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-slate-800 shadow-sm flex items-center gap-1.5">
          <i data-lucide="image" class="w-3.5 h-3.5 text-blue-600"></i>
          Pamflet Promosi Resmi
        </span>
        <button onclick="openPosterModal('${proj.posterUrl}', '${escapeHtml(proj.title)}')" class="px-3 py-1.5 bg-black/60 hover:bg-black/90 backdrop-blur text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors">
          <i data-lucide="zoom-in" class="w-3.5 h-3.5"></i>
          Lihat Ukuran Penuh
        </button>
      </div>
    </div>
  ` : `
    <div class="p-4 bg-slate-50 border border-slate-200 rounded-2xl mb-5 flex items-center gap-3 text-slate-500">
      <div class="w-10 h-10 rounded-xl bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-400">
        <i data-lucide="image-off" class="w-5 h-5"></i>
      </div>
      <div>
        <p class="text-xs font-semibold text-slate-700">Proyek Berbasis Deskripsi Teks</p>
        <p class="text-[11px] text-slate-400">Inisiator tidak melampirkan berkas poster grafis (opsional).</p>
      </div>
    </div>
  `;

  // Existing members list
  const membersList = (proj.members && proj.members.length > 0) ? proj.members.map((m, idx) => `
    <div class="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
      <div class="flex items-center gap-2.5">
        <div class="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
          ${idx + 1}
        </div>
        <div>
          <p class="text-xs font-bold text-slate-900">${escapeHtml(m.name || m.studentName)}</p>
          <span class="text-[10px] text-slate-400 font-medium">Peran: <strong class="text-blue-600">${escapeHtml(m.role || 'Anggota Tim')}</strong></span>
        </div>
      </div>
      <span class="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-md">Terdaftar</span>
    </div>
  `).join('') : '<p class="text-xs text-slate-400 italic">Belum ada anggota terdaftar.</p>';

  // Target programs chips
  const programsList = (proj.targetPrograms || [proj.prodi]).map(tp => `
    <span class="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold">${escapeHtml(tp)}</span>
  `).join('');

  // Required skills badges
  const skillsList = (proj.requiredSkills || []).map(sk => `
    <span class="px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200/60 rounded-lg text-xs font-bold flex items-center gap-1">
      <i data-lucide="check-circle-2" class="w-3 h-3 text-blue-500"></i>
      ${escapeHtml(sk)}
    </span>
  `).join('');

  content.innerHTML = `
    <div class="relative bg-white rounded-3xl p-6 md:p-8 max-w-3xl w-full shadow-2xl animate-modal-pop border border-slate-200 max-h-[90vh] overflow-y-auto">
      <!-- Modal Top Bar -->
      <div class="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full flex items-center gap-1">
            <i data-lucide="tag" class="w-3 h-3"></i>
            ${escapeHtml(proj.category)}
          </span>
          ${statusBadge}
        </div>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <!-- Poster Banner (if available) -->
      ${posterSection}

      <!-- Project Title & Leader Profile Grid -->
      <div class="space-y-4 mb-6">
        <div>
          <h2 class="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-snug">${escapeHtml(proj.title)}</h2>
          <p class="text-xs text-slate-400 mt-1 flex items-center gap-2">
            <span>ID: <code class="font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">${proj.id}</code></span>
            <span>•</span>
            <span class="flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5"></i> Batas Waktu: <strong>${proj.deadline}</strong></span>
          </p>
        </div>

        <!-- Leader Card -->
        <div class="p-4 bg-gradient-to-r from-slate-50 to-blue-50/40 border border-slate-200/80 rounded-2xl flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <img src="${proj.owner.avatar}" class="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
            <div>
              <div class="flex items-center gap-1.5">
                <h4 class="text-sm font-bold text-slate-900">${escapeHtml(proj.owner.name)}</h4>
                <span class="px-2 py-0.5 bg-blue-600 text-white rounded text-[10px] font-extrabold uppercase tracking-wide">Ketua Proyek</span>
              </div>
              <p class="text-xs text-slate-500">NIM: ${proj.owner.nim} • ${escapeHtml(proj.owner.prodi)} (Angkatan ${proj.owner.cohort})</p>
              <p class="text-[11px] text-slate-400">${proj.owner.email}</p>
            </div>
          </div>
          <div class="text-right hidden sm:block">
            <span class="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">IPK Kumulatif</span>
            <span class="text-lg font-black text-slate-900">${proj.owner.gpa ? proj.owner.gpa.toFixed(2) : '3.50'}</span>
          </div>
        </div>
      </div>

      <!-- Description Block -->
      <div class="mb-6">
        <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
          <i data-lucide="align-left" class="w-3.5 h-3.5 text-blue-600"></i>
          Deskripsi & Latar Belakang Proyek
        </h3>
        <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200/70 text-slate-700 text-xs leading-relaxed">
          ${escapeHtml(proj.description)}
        </div>
      </div>

      <!-- Formation & Vacancies Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <!-- Left: Slot and Members -->
        <div class="p-4 bg-white rounded-2xl border border-slate-200">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">Formasi Anggota Tim</h3>
            <span class="text-xs font-bold ${proj.filledSlots >= proj.memberSlots ? 'text-emerald-600' : 'text-amber-600'}">
              ${proj.filledSlots} dari ${proj.memberSlots} Terisi
            </span>
          </div>
          <div class="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden mb-3.5">
            <div class="bg-blue-600 h-2.5 rounded-full" style="width: ${(proj.filledSlots / proj.memberSlots) * 100}%"></div>
          </div>
          <div class="space-y-2">
            ${membersList}
          </div>
        </div>

        <!-- Right: Requirements -->
        <div class="p-4 bg-white rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">Keahlian yang Dicari</h3>
            <div class="flex flex-wrap gap-1.5 mb-4">
              ${skillsList}
            </div>

            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target Program Studi</h3>
            <div class="flex flex-wrap gap-1.5">
              ${programsList}
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 mt-4 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Target Angkatan: <strong>${(proj.targetCohorts || [2022, 2023]).join(', ')}</strong></span>
            <span>Urgensi: <strong class="uppercase text-amber-600 font-bold">${proj.urgency || 'Normal'}</strong></span>
          </div>
        </div>
      </div>

      <!-- Moderation / Action Footer Panel -->
      <div class="pt-5 border-t border-slate-200">
        ${proj.status === 'pending' ? `
          <div class="p-4 bg-amber-50 border border-amber-200 rounded-2xl mb-4 text-xs text-amber-900 flex items-start gap-3">
            <div class="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 mt-0.5">
              <i data-lucide="shield-alert" class="w-4 h-4"></i>
            </div>
            <div class="flex-1">
              <p class="font-bold text-amber-900">Persetujuan Koordinator Diperlukan</p>
              <p class="text-amber-800 text-[11px] mt-0.5">Proyek ini berstatus <strong>Menunggu Persetujuan (Pending)</strong>. Setelah Anda menekan tombol Setujui (ACC), proyek akan otomatis dipublikasikan dan dapat dicari oleh mahasiswa di aplikasi mobile TeamMatch.</p>
            </div>
          </div>
          <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-2 w-full sm:w-auto">
              <button onclick="closeModal()" class="px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors">
                Kembali
              </button>
              <button onclick="confirmDeleteProject('${proj.id}')" title="Hapus proyek terlarang" class="px-3.5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors">
                <i data-lucide="shield-alert" class="w-4 h-4 text-rose-600"></i>
                <span>Take Down (Judol/Ilegal)</span>
              </button>
            </div>
            <div class="flex items-center gap-2.5 w-full sm:w-auto">
              <button onclick="rejectProjectFromModal('${proj.id}')" class="flex-1 sm:flex-initial px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors">
                <i data-lucide="x" class="w-4 h-4"></i>
                <span>Tolak Proyek</span>
              </button>
              <button onclick="approveProjectFromModal('${proj.id}')" class="flex-1 sm:flex-initial px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-colors">
                <i data-lucide="check" class="w-4 h-4 stroke-[3]"></i>
                <span>Setujui Proyek (ACC)</span>
              </button>
            </div>
          </div>
        ` : `
          <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-2 text-xs text-slate-500">
              <i data-lucide="check-circle" class="w-4 h-4 text-emerald-500"></i>
              <span>Proyek telah diverifikasi dan aktif dalam sistem PJBL</span>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="confirmDeleteProject('${proj.id}')" title="Take down proyek karena pelanggaran etika" class="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
                <span>Take Down / Hapus</span>
              </button>
              <button onclick="closeModal()" class="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors">
                Tutup
              </button>
              <button onclick="closeModal(); openInterventionModal('${proj.id}')" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm shadow-blue-500/20 flex items-center gap-1.5 transition-colors">
                <i data-lucide="user-plus" class="w-4 h-4"></i>
                <span>Intervensi Tim</span>
              </button>
            </div>
          </div>
        `}
      </div>

    </div>
  `;

  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

function approveProjectFromModal(projectId) {
  const proj = window.tmDataStore.updateProjectStatus(projectId, 'approved');
  closeModal();
  renderProjectsTable();
  renderDashboardKPI();
  showToast(`Proyek "${proj ? proj.title : ''}" resmi disetujui (ACC) & dipublikasikan ke aplikasi mobile!`, 'success');
}

function rejectProjectFromModal(projectId) {
  const proj = window.tmDataStore.updateProjectStatus(projectId, 'rejected');
  closeModal();
  renderProjectsTable();
  renderDashboardKPI();
  showToast(`Proyek "${proj ? proj.title : ''}" telah ditolak`, 'warning');
}

/**
 * --- Take Down / Delete Project Confirmation Modal (Judol / Pelanggaran) ---
 */
function confirmDeleteProject(projectId) {
  const proj = window.tmDataStore.getProjectById(projectId);
  if (!proj) return;

  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  if (!backdrop || !content) return;

  content.innerHTML = `
    <div class="relative bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl animate-modal-pop border border-slate-200">
      <div class="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4 shadow-xs">
        <i data-lucide="shield-alert" class="w-7 h-7 stroke-[2.5]"></i>
      </div>

      <div class="flex items-center gap-2 mb-1.5">
        <span class="px-2.5 py-0.5 bg-rose-100 text-rose-700 rounded-full text-[10px] font-extrabold uppercase tracking-wide">
          Moderasi Pelanggaran
        </span>
      </div>

      <h3 class="font-black text-slate-900 text-lg mb-1.5 leading-snug">Take Down & Hapus Proyek?</h3>
      <p class="text-xs text-slate-500 mb-4 leading-relaxed">
        Tindakan ini akan menghapus proyek <strong class="text-slate-900">"${escapeHtml(proj.title)}"</strong> secara permanen dari sistem TeamMatch karena melanggar etika dan peraturan kampus.
      </p>

      <!-- Alert Box -->
      <div class="p-3.5 bg-rose-50 border border-rose-100 rounded-2xl mb-4 text-xs text-rose-900 space-y-1">
        <p class="font-bold flex items-center gap-1.5">
          <i data-lucide="alert-triangle" class="w-4 h-4 text-rose-600"></i>
          Dampak Terhadap Mahasiswa:
        </p>
        <p class="text-rose-800 text-[11px] leading-relaxed">
          Seluruh anggota tim yang terdaftar (${proj.filledSlots} mahasiswa) akan otomatis dibebaskan statusnya kembali menjadi <strong>"Belum Ada Tim"</strong> agar tidak terdampak proyek terlarang.
        </p>
      </div>

      <!-- Violation Category & Reason Form -->
      <div class="space-y-3 mb-5 text-xs">
        <div>
          <label class="block font-bold text-slate-700 mb-1">Kategori Pelanggaran (Alasan Utama):</label>
          <select id="deleteProjectReason" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs font-semibold focus:ring-2 focus:ring-rose-500 focus:outline-none">
            <option value="Judi Online (Judol) / Konten Terlarang">🎰 Judi Online (Judol) / Konten Ilegal & Terlarang</option>
            <option value="Proyek Fiktif / Penipuan Lowongan">⚠️ Proyek Fiktif / Penipuan Lowongan</option>
            <option value="Plagiarisme / Pelanggaran Hak Cipta">🚫 Plagiarisme / Pelanggaran Hak Cipta</option>
            <option value="Ujaran Kebencian / Konten Tidak Pantas">💬 Ujaran Kebencian / Konten Tidak Pantas</option>
            <option value="Ketidaksesuaian Standar Kurikulum PJBL">📚 Ketidaksesuaian Standar Kurikulum PJBL</option>
          </select>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Catatan Tambahan untuk Dosen / Inisiator (Opsional):</label>
          <textarea id="deleteProjectNote" rows="2" placeholder="Contoh: Terindikasi mempromosikan platform slot/judi online ilegal pada deskripsi proyek..." class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"></textarea>
        </div>
      </div>

      <div class="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
        <button onclick="closeModal()" class="px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors">
          Batal
        </button>
        <button onclick="executeDeleteProject('${proj.id}')" class="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-black shadow-lg shadow-rose-500/20 flex items-center gap-1.5 transition-colors">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
          <span>Hapus & Take Down Sekarang</span>
        </button>
      </div>
    </div>
  `;

  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

function executeDeleteProject(projectId) {
  const reasonSelect = document.getElementById('deleteProjectReason');
  const noteInput = document.getElementById('deleteProjectNote');
  const reasonText = (reasonSelect ? reasonSelect.value : 'Pelanggaran Aturan') + (noteInput && noteInput.value.trim() ? ` — ${noteInput.value.trim()}` : '');

  const deletedProj = window.tmDataStore.deleteProject(projectId, reasonText);
  closeModal();
  renderProjectsTable();
  renderDashboardKPI();
  renderStudentsTable();
  if (typeof renderReportsTable === 'function') renderReportsTable();

  showToast(`Proyek "${deletedProj ? deletedProj.title : ''}" berhasil di-take down permanen karena ${reasonText}`, 'warning');
}

function openPosterModal(imageUrl, title) {
  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  if (!backdrop || !content) return;

  content.innerHTML = `
    <div class="relative bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl animate-modal-pop">
      <div class="p-4 border-b border-slate-100 flex items-center justify-between">
        <h3 class="font-bold text-slate-900 text-sm truncate max-w-md">${title}</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div class="p-4 bg-slate-900 flex items-center justify-center">
        <img src="${imageUrl}" class="max-h-[70vh] rounded-lg object-contain shadow-lg" />
      </div>
      <div class="p-3 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
        <span>Pratinjau Pamflet Proyek Resmi</span>
        <a href="${imageUrl}" target="_blank" class="text-blue-600 font-semibold hover:underline">Buka Gambar Asli &rarr;</a>
      </div>
    </div>
  `;

  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

function openInterventionModal(projectId) {
  const projects = window.tmDataStore.getProjects();
  const proj = projects.find(p => p.id === projectId);
  if (!proj) return;

  const students = window.tmDataStore.getStudents();
  // Filter students who are not in this project and ideally unassigned
  const availableStudents = students.filter(s => !proj.members.some(m => m.id === s.id));

  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  if (!backdrop || !content) return;

  content.innerHTML = `
    <div class="relative bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl animate-modal-pop">
      <div class="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
        <div>
          <h3 class="font-bold text-slate-900 text-base">Intervensi Tim PJBL</h3>
          <p class="text-xs text-slate-500">Pasangkan mahasiswa ke proyek "${escapeHtml(proj.title)}"</p>
        </div>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-4 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Pilih Mahasiswa Calon Anggota:</label>
          <select id="modalStudentSelect" class="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none">
            ${availableStudents.map(s => `
              <option value="${s.id}">${s.name} (${s.nim}) - ${s.prodi} [${s.statusTeam}]</option>
            `).join('')}
          </select>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Peran / Keahlian yang Ditugaskan:</label>
          <input type="text" id="modalRoleInput" value="${proj.requiredSkills[0] || 'Anggota Tim'}" class="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        </div>

        <div class="p-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-800">
          <p class="font-semibold mb-0.5">Catatan Koordinator PJBL:</p>
          <p>Tindakan ini akan memasukkan mahasiswa secara resmi ke dalam tim proyek di aplikasi mobile tanpa menunggu verifikasi inisiator.</p>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button onclick="closeModal()" class="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 font-medium">Batal</button>
          <button onclick="submitIntervention('${proj.id}')" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20">Konfirmasi Pasangkan</button>
        </div>
      </div>
    </div>
  `;

  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

function submitIntervention(projectId) {
  const studentId = document.getElementById('modalStudentSelect').value;
  const roleName = document.getElementById('modalRoleInput').value;

  const success = window.tmDataStore.assignStudentToProject(projectId, studentId, roleName);
  closeModal();

  if (success) {
    showToast('Mahasiswa berhasil dipasangkan ke dalam proyek!', 'success');
    renderProjectsTable();
    renderStudentsTable();
    renderDashboardKPI();
  } else {
    showToast('Gagal memasangkan mahasiswa', 'error');
  }
}

function openStudentDetailModal(studentId) {
  const student = window.tmDataStore.getStudents().find(s => s.id === studentId);
  if (!student) return;

  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  if (!backdrop || !content) return;

  content.innerHTML = `
    <div class="relative bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl animate-modal-pop">
      <div class="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
        <h3 class="font-bold text-slate-900 text-base">Profil Mahasiswa</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="text-center mb-4">
        <img src="${student.avatar}" class="w-20 h-20 rounded-full mx-auto object-cover border-2 border-blue-500 shadow-md mb-2" />
        <h4 class="font-bold text-slate-900 text-base">${escapeHtml(student.name)}</h4>
        <p class="text-xs text-slate-500">${student.nim} • ${student.prodi}</p>
        <span class="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${student.statusTeam === 'Belum Ada Tim' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">
          ${student.statusTeam}
        </span>
      </div>

      <div class="space-y-3 text-xs bg-slate-50 p-4 rounded-xl mb-4">
        <div class="flex justify-between">
          <span class="text-slate-500">Indeks Prestasi (IPK):</span>
          <span class="font-bold text-slate-800">${student.gpa.toFixed(2)}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-slate-500">Ketersediaan Waktu:</span>
          <span class="font-semibold text-slate-800">${student.availability}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-slate-500">Partisipasi Proyek:</span>
          <span class="font-semibold text-slate-800">${student.projectCount} Proyek Selesai</span>
        </div>
        <div>
          <span class="text-slate-500 block mb-1">Keahlian Terdaftar:</span>
          <div class="flex flex-wrap gap-1">
            ${student.skills.map(sk => `<span class="px-2 py-0.5 bg-blue-100 text-blue-700 font-medium rounded text-[10px]">${sk}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="flex justify-end">
        <button onclick="closeModal()" class="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold">Tutup</button>
      </div>
    </div>
  `;

  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

/**
 * --- Helper for Local File Upload with FileReader ---
 */
function previewUploadImage(event, previewImgId, targetInputId) {
  const file = event.target.files[0];
  if (!file) return;

  // Check file size (max 8MB)
  if (file.size > 8 * 1024 * 1024) {
    showToast('Ukuran file maksimal 8MB', 'warning');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const base64Url = e.target.result;
    const previewImg = document.getElementById(previewImgId);
    const targetInput = document.getElementById(targetInputId);
    const previewContainer = document.getElementById(previewImgId + 'Container');

    if (previewImg) {
      previewImg.src = base64Url;
      previewImg.classList.remove('hidden');
    }
    if (previewContainer) {
      previewContainer.classList.remove('hidden');
    }
    if (targetInput) {
      targetInput.value = base64Url;
    }
    showToast('Foto pamflet berhasil dimuat dari file komputer!', 'info');
  };
  reader.readAsDataURL(file);
}

/**
 * --- Competition Detail Modal ---
 */
function openCompetitionDetailModal(compId) {
  const comp = window.tmDataStore.getCompetitionById(compId);
  if (!comp) return;

  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  if (!backdrop || !content) return;

  const teamsList = (comp.registeredTeamsList && comp.registeredTeamsList.length > 0) ?
    comp.registeredTeamsList.map((t, idx) => `
      <div class="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
        <div class="flex items-center gap-3">
          <div class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
            ${idx + 1}
          </div>
          <div>
            <h5 class="text-xs font-bold text-slate-900">${escapeHtml(t.name)}</h5>
            <p class="text-[11px] text-slate-500">Ketua: <strong class="text-slate-700">${escapeHtml(t.leader)}</strong> • ${escapeHtml(t.prodi)}</p>
          </div>
        </div>
        <span class="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold rounded-md">Terverifikasi</span>
      </div>
    `).join('') : `
      <div class="p-4 bg-slate-50 border border-slate-100 rounded-xl text-center text-slate-400 text-xs">
        <i data-lucide="users" class="w-6 h-6 mx-auto mb-1 opacity-40"></i>
        Belum ada tim mahasiswa yang mendaftar sebagai delegasi resmi.
      </div>
    `;

  content.innerHTML = `
    <div class="relative bg-white rounded-3xl p-6 md:p-8 max-w-3xl w-full shadow-2xl animate-modal-pop border border-slate-200 max-h-[90vh] overflow-y-auto">
      <!-- Modal Top Bar -->
      <div class="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full flex items-center gap-1">
            <i data-lucide="tag" class="w-3 h-3"></i>
            ${escapeHtml(comp.category)}
          </span>
          <span class="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold rounded-full">
            ${comp.status}
          </span>
        </div>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <!-- Poster Banner -->
      <div class="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 group mb-6">
        <img src="${comp.posterUrl}" class="w-full h-56 md:h-64 object-cover object-center group-hover:scale-102 transition-transform duration-300" onerror="this.src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800'" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-4">
          <span class="px-2.5 py-1 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-slate-800 shadow-sm flex items-center gap-1.5">
            <i data-lucide="image" class="w-3.5 h-3.5 text-blue-600"></i>
            Pamflet Resmi Lomba
          </span>
          <button onclick="openPosterModal('${comp.posterUrl}', '${escapeHtml(comp.title)}')" class="px-3 py-1.5 bg-black/60 hover:bg-black/90 backdrop-blur text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors">
            <i data-lucide="zoom-in" class="w-3.5 h-3.5"></i>
            Lihat Ukuran Penuh
          </button>
        </div>
      </div>

      <!-- Title & Organizer Info -->
      <div class="mb-6">
        <h2 class="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-snug">${escapeHtml(comp.title)}</h2>
        <p class="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
          <i data-lucide="building" class="w-3.5 h-3.5 text-slate-400"></i>
          Diselenggarakan oleh: <strong class="text-slate-800">${escapeHtml(comp.organizer)}</strong>
        </p>
      </div>

      <!-- Key Metrik Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 text-xs">
        <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
          <span class="text-slate-400 block text-[10px] font-bold uppercase tracking-wider mb-1">Batas Pendaftaran</span>
          <span class="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <i data-lucide="calendar" class="w-4 h-4 text-blue-600"></i>
            ${comp.deadline}
          </span>
        </div>
        <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
          <span class="text-slate-400 block text-[10px] font-bold uppercase tracking-wider mb-1">Delegasi Kampus</span>
          <span class="text-sm font-bold text-blue-600 flex items-center gap-1.5">
            <i data-lucide="users" class="w-4 h-4 text-blue-600"></i>
            ${comp.registeredTeams || 0} / ${comp.targetTeams || 3} Tim
          </span>
        </div>
        <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
          <span class="text-slate-400 block text-[10px] font-bold uppercase tracking-wider mb-1">Buku Panduan / Juknis</span>
          ${comp.guidebookUrl && comp.guidebookUrl !== '#' ? `
            <a href="${comp.guidebookUrl}" target="_blank" class="text-blue-600 font-bold hover:underline flex items-center gap-1">
              <i data-lucide="download" class="w-3.5 h-3.5"></i>
              Unduh Juknis
            </a>
          ` : `
            <span class="text-slate-400 italic">Belum dilampirkan</span>
          `}
        </div>
      </div>

      <!-- Description Block -->
      <div class="mb-6">
        <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
          <i data-lucide="file-text" class="w-3.5 h-3.5 text-blue-600"></i>
          Deskripsi & Syarat Delegasi
        </h3>
        <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200/70 text-slate-700 text-xs leading-relaxed">
          ${escapeHtml(comp.description)}
        </div>
      </div>

      <!-- Registered Teams Block -->
      <div class="mb-6">
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <i data-lucide="award" class="w-3.5 h-3.5 text-blue-600"></i>
            Tim Delegasi Mahasiswa Terdaftar (${(comp.registeredTeamsList || []).length})
          </h3>
          <span class="text-[11px] text-slate-400">Target Kuota: ${comp.targetTeams || 3} Tim</span>
        </div>
        <div class="space-y-2">
          ${teamsList}
        </div>
      </div>

      <!-- Bottom Action Buttons (Close, Delete, Edit) -->
      <div class="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button onclick="closeModal()" class="w-full sm:w-auto px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors">
          Tutup
        </button>
        <div class="flex items-center gap-2 w-full sm:w-auto">
          <button onclick="confirmDeleteCompetition('${comp.id}')" class="flex-1 sm:flex-initial px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
            <span>Hapus Lomba</span>
          </button>
          <button onclick="openEditCompetitionModal('${comp.id}')" class="flex-1 sm:flex-initial px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 transition-colors">
            <i data-lucide="pencil" class="w-4 h-4"></i>
            <span>Edit Lomba</span>
          </button>
        </div>
      </div>
    </div>
  `;

  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

/**
 * --- Edit Competition Modal ---
 */
function openEditCompetitionModal(compId) {
  const comp = window.tmDataStore.getCompetitionById(compId);
  if (!comp) return;

  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  if (!backdrop || !content) return;

  content.innerHTML = `
    <div class="relative bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-2xl animate-modal-pop border border-slate-200 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div>
          <h3 class="font-bold text-slate-900 text-base">Edit Informasi Kompetisi</h3>
          <p class="text-xs text-slate-400 mt-0.5">Perbarui tanggal deadline, deskripsi, atau foto pamflet lomba.</p>
        </div>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="editCompForm" onsubmit="submitEditCompetition(event, '${comp.id}')" class="space-y-4 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Nama Kompetisi:</label>
          <input type="text" id="editCompTitle" required value="${escapeHtml(comp.title)}" class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Kategori Bidang:</label>
            <select id="editCompCategory" class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="Software Development" ${comp.category === 'Software Development' ? 'selected' : ''}>Software Development</option>
              <option value="IoT & Smart City" ${comp.category === 'IoT & Smart City' ? 'selected' : ''}>IoT & Smart City</option>
              <option value="UI/UX Design" ${comp.category === 'UI/UX Design' ? 'selected' : ''}>UI/UX Design</option>
              <option value="AI & Data Science" ${comp.category === 'AI & Data Science' ? 'selected' : ''}>AI & Data Science</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Status Lomba:</label>
            <select id="editCompStatus" class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="Aktif" ${comp.status === 'Aktif' ? 'selected' : ''}>Aktif</option>
              <option value="Mendesak" ${comp.status === 'Mendesak' ? 'selected' : ''}>Mendesak</option>
              <option value="Mendatang" ${comp.status === 'Mendatang' ? 'selected' : ''}>Mendatang</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Batas Waktu (Deadline):</label>
            <input type="date" id="editCompDeadline" required value="${comp.deadline}" class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Target Kuota Delegasi (Tim):</label>
            <input type="number" id="editCompTargetTeams" min="1" max="20" required value="${comp.targetTeams || 3}" class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          </div>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Instansi Penyelenggara:</label>
          <input type="text" id="editCompOrganizer" required value="${escapeHtml(comp.organizer)}" class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        </div>

        <!-- UPLOAD FOTO DARI FILE KOMPUTER -->
        <div class="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
          <label class="block font-bold text-slate-800">Poster / Pamflet Lomba:</label>
          <div class="flex items-center gap-3">
            <div id="editCompPreviewContainer" class="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 flex-shrink-0 bg-white shadow-xs">
              <img id="editCompPosterPreview" src="${comp.posterUrl}" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800'" />
            </div>
            <div class="flex-1">
              <input type="file" id="editCompPhotoFile" accept="image/*" class="hidden" onchange="previewUploadImage(event, 'editCompPosterPreview', 'editCompPosterUrl')" />
              <button type="button" onclick="document.getElementById('editCompPhotoFile').click()" class="px-3.5 py-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-2 shadow-xs transition-colors">
                <i data-lucide="upload" class="w-4 h-4 text-blue-600"></i>
                <span>Pilih Foto dari Komputer (File)</span>
              </button>
              <p class="text-[10px] text-slate-400 mt-1">Mendukung format JPG, PNG, atau WebP.</p>
            </div>
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-500 mb-0.5">Atau tautan URL poster:</label>
            <input type="url" id="editCompPosterUrl" value="${escapeHtml(comp.posterUrl)}" class="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" oninput="document.getElementById('editCompPosterPreview').src = this.value" />
          </div>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Deskripsi & Syarat Delegasi:</label>
          <textarea id="editCompDesc" rows="3" required class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed">${escapeHtml(comp.description)}</textarea>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="closeModal()" class="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 font-bold transition-colors">Batal</button>
          <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 transition-colors">Simpan Perubahan</button>
        </div>
      </form>
    </div>
  `;

  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

function submitEditCompetition(event, compId) {
  event.preventDefault();

  const updatedData = {
    title: document.getElementById('editCompTitle').value,
    category: document.getElementById('editCompCategory').value,
    status: document.getElementById('editCompStatus').value,
    deadline: document.getElementById('editCompDeadline').value,
    targetTeams: parseInt(document.getElementById('editCompTargetTeams').value, 10) || 3,
    organizer: document.getElementById('editCompOrganizer').value,
    posterUrl: document.getElementById('editCompPosterUrl').value || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
    description: document.getElementById('editCompDesc').value
  };

  const updated = window.tmDataStore.updateCompetition(compId, updatedData);
  closeModal();
  renderCompetitionsGrid();
  showToast(`Kompetisi "${updated ? updated.title : ''}" berhasil diperbarui!`, 'success');
}

/**
 * --- Delete Competition Confirmation ---
 */
function confirmDeleteCompetition(compId) {
  const comp = window.tmDataStore.getCompetitionById(compId);
  if (!comp) return;

  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  if (!backdrop || !content) return;

  content.innerHTML = `
    <div class="relative bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl animate-modal-pop border border-slate-200">
      <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
        <i data-lucide="trash-2" class="w-6 h-6"></i>
      </div>
      <h3 class="font-black text-slate-900 text-base mb-1">Hapus Kompetisi?</h3>
      <p class="text-xs text-slate-500 mb-5 leading-relaxed">
        Apakah Anda yakin ingin menghapus kompetisi <strong class="text-slate-800">"${escapeHtml(comp.title)}"</strong> dari katalog? Mahasiswa tidak akan dapat melihat atau mendaftar ke lomba ini lagi.
      </p>
      <div class="flex items-center justify-end gap-2.5">
        <button onclick="closeModal()" class="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors">
          Batal
        </button>
        <button onclick="executeDeleteCompetition('${comp.id}')" class="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-500/20 transition-colors">
          Hapus Sekarang
        </button>
      </div>
    </div>
  `;

  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

function executeDeleteCompetition(compId) {
  window.tmDataStore.deleteCompetition(compId);
  closeModal();
  renderCompetitionsGrid();
  renderDashboardKPI();
  showToast('Kompetisi berhasil dihapus dari katalog', 'warning');
}

function openAddCompetitionModal() {
  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  if (!backdrop || !content) return;

  content.innerHTML = `
    <div class="relative bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-2xl animate-modal-pop border border-slate-200 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
        <div>
          <h3 class="font-bold text-slate-900 text-base">Tambah Kompetisi / Lomba Baru</h3>
          <p class="text-xs text-slate-400 mt-0.5">Publikasikan informasi lomba untuk dijajaki oleh tim mahasiswa.</p>
        </div>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="addCompForm" onsubmit="submitNewCompetition(event)" class="space-y-4 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Nama Kompetisi:</label>
          <input type="text" id="compTitle" required placeholder="Contoh: Gemastik XX 2027" class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Kategori Bidang:</label>
            <select id="compCategory" class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="Software Development">Software Development</option>
              <option value="IoT & Smart City">IoT & Smart City</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="AI & Data Science">AI & Data Science</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Batas Pendaftaran (Deadline):</label>
            <input type="date" id="compDeadline" required class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Instansi Penyelenggara:</label>
            <input type="text" id="compOrganizer" required placeholder="Contoh: Puspresnas / Kemendikbudristek" class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Target Kuota Delegasi (Tim):</label>
            <input type="number" id="compTargetTeams" min="1" max="20" value="3" required class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          </div>
        </div>

        <!-- UPLOAD FOTO DARI FILE KOMPUTER -->
        <div class="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
          <label class="block font-bold text-slate-800">Poster / Pamflet Lomba:</label>
          <div class="flex items-center gap-3">
            <div id="addCompPreviewContainer" class="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 flex-shrink-0 bg-white shadow-xs">
              <img id="addCompPosterPreview" src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800" class="w-full h-full object-cover" />
            </div>
            <div class="flex-1">
              <input type="file" id="addCompPhotoFile" accept="image/*" class="hidden" onchange="previewUploadImage(event, 'addCompPosterPreview', 'compPoster')" />
              <button type="button" onclick="document.getElementById('addCompPhotoFile').click()" class="px-3.5 py-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-2 shadow-xs transition-colors">
                <i data-lucide="upload" class="w-4 h-4 text-blue-600"></i>
                <span>Pilih Foto dari Komputer (File)</span>
              </button>
              <p class="text-[10px] text-slate-400 mt-1">Mendukung format JPG, PNG, atau WebP.</p>
            </div>
          </div>
          <div>
            <label class="block text-[11px] font-medium text-slate-500 mb-0.5">Atau gunakan URL gambar:</label>
            <input type="url" id="compPoster" placeholder="https://images.unsplash.com/..." value="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800" class="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none" oninput="document.getElementById('addCompPosterPreview').src = this.value" />
          </div>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Deskripsi & Syarat Delegasi:</label>
          <textarea id="compDesc" rows="3" placeholder="Tuliskan gambaran lomba dan divisi yang dilombakan..." class="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"></textarea>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="closeModal()" class="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 font-bold transition-colors">Batal</button>
          <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 transition-colors">Publikasikan Lomba</button>
        </div>
      </form>
    </div>
  `;

  backdrop.classList.remove('hidden');
  lucide.createIcons();
}

function submitNewCompetition(e) {
  e.preventDefault();
  const newComp = {
    title: document.getElementById('compTitle').value,
    category: document.getElementById('compCategory').value,
    deadline: document.getElementById('compDeadline').value,
    organizer: document.getElementById('compOrganizer').value,
    targetTeams: parseInt(document.getElementById('compTargetTeams').value, 10) || 3,
    posterUrl: document.getElementById('compPoster').value || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
    description: document.getElementById('compDesc').value || 'Kompetisi kemahasiswaan nasional.',
    status: 'Aktif'
  };

  window.tmDataStore.addCompetition(newComp);
  closeModal();
  renderCompetitionsGrid();
  showToast('Kompetisi baru berhasil dipublikasikan!', 'success');
}

function closeModal() {
  const backdrop = document.getElementById('modalBackdrop');
  if (backdrop) backdrop.classList.add('hidden');
}

/**
 * --- Global Search & Utility ---
 */
function setupGlobalSearch() {
  const searchInput = document.getElementById('globalSearchInput');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (!q) {
      renderProjectsTable();
      renderStudentsTable();
      return;
    }

    // Filter projects
    const allProjects = window.tmDataStore.getProjects();
    const matchedProjects = allProjects.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.ownerName.toLowerCase().includes(q)
    );
    renderProjectsTable(matchedProjects);

    // Filter students
    const allStudents = window.tmDataStore.getStudents();
    const matchedStudents = allStudents.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.nim.toLowerCase().includes(q) ||
      s.prodi.toLowerCase().includes(q)
    );
    renderStudentsTable(matchedStudents);
  });
}

function escapeHtml(text) {
  if (!text) return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

