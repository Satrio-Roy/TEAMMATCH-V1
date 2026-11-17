/**
 * ============================================================================
 * TeamMatch Admin Portal - Data Store & SPK SAW Calculation Engine
 * Sinkron 100% dengan mock_seed_data.dart & LocalStorage Persistence
 * ============================================================================
 */

const STORAGE_KEYS = {
  PROJECTS: 'tm_admin_projects_v1',
  STUDENTS: 'tm_admin_students_v1',
  COMPETITIONS: 'tm_admin_competitions_v1',
  SAW_WEIGHTS: 'tm_admin_saw_weights_v1',
  ACTIVITY_LOGS: 'tm_admin_activity_logs_v1',
};

const DEFAULT_STUDENTS = [
  {
    id: 'student-1',
    nim: '220101001',
    name: 'Ahmad Fauzan',
    prodi: 'Teknik Informatika',
    cohort: 2022,
    gpa: 3.78,
    skills: ['Flutter', 'Dart', 'UI/UX', 'Git', 'Firebase'],
    interests: ['Mobile App', 'AI & Machine Learning', 'Healthcare'],
    availability: 'Tersedia',
    projectCount: 3,
    statusTeam: 'Ketua Tim',
    activeProjectId: 'proj-1',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    email: 'ahmad.fauzan@student.ac.id'
  },
  {
    id: 'student-2',
    nim: '220101045',
    name: 'Siti Nurhaliza',
    prodi: 'Sistem Informasi',
    cohort: 2022,
    gpa: 3.85,
    skills: ['System Analysis', 'Project Management', 'Agile', 'SQL', 'Figma'],
    interests: ['EdTech', 'FinTech', 'E-Commerce'],
    availability: 'Tersedia',
    projectCount: 2,
    statusTeam: 'Ketua Tim',
    activeProjectId: 'proj-2',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    email: 'siti.nurhaliza@student.ac.id'
  },
  {
    id: 'student-3',
    nim: '220102012',
    name: 'Budi Santoso',
    prodi: 'Teknik Komputer',
    cohort: 2022,
    gpa: 3.65,
    skills: ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'REST API'],
    interests: ['Backend Architecture', 'Cloud Infrastructure', 'DevOps'],
    availability: 'Tersedia',
    projectCount: 2,
    statusTeam: 'Belum Ada Tim',
    activeProjectId: null,
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
    email: 'budi.santoso@student.ac.id'
  },
  {
    id: 'student-4',
    nim: '220103008',
    name: 'Dewi Anggraini',
    prodi: 'Desain Komunikasi Visual',
    cohort: 2022,
    gpa: 3.72,
    skills: ['UI/UX', 'Figma', 'Prototyping', 'Design System', 'Adobe Illustrator'],
    interests: ['Design System', 'Interaction Design', 'Product Research'],
    availability: 'Tersedia',
    projectCount: 4,
    statusTeam: 'Anggota Tim',
    activeProjectId: 'proj-2',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
    email: 'dewi.anggraini@student.ac.id'
  },
  {
    id: 'student-5',
    nim: '220101089',
    name: 'Reza Pratama',
    prodi: 'Teknik Informatika',
    cohort: 2022,
    gpa: 3.55,
    skills: ['Backend', 'Python', 'FastAPI', 'MongoDB', 'IoT'],
    interests: ['Smart City', 'Cyber Security', 'Robotics'],
    availability: 'Tersedia',
    projectCount: 2,
    statusTeam: 'Anggota Tim',
    activeProjectId: 'proj-1',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    email: 'reza.pratama@student.ac.id'
  },
  {
    id: 'student-6',
    nim: '220104015',
    name: 'Nabila Putri',
    prodi: 'Teknik Komputer',
    cohort: 2023,
    gpa: 3.42,
    skills: ['IoT', 'Arduino', 'ESP32', 'Embedded C', 'MQTT'],
    interests: ['Hardware Automation', 'Smart City', 'Green Tech'],
    availability: 'Tersedia',
    projectCount: 1,
    statusTeam: 'Anggota Tim',
    activeProjectId: 'proj-3',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    email: 'nabila.putri@student.ac.id'
  },
  {
    id: 'student-7',
    nim: '220101099',
    name: 'Fajar Nugraha',
    prodi: 'Teknik Informatika',
    cohort: 2023,
    gpa: 3.60,
    skills: ['Machine Learning', 'Python', 'TensorFlow', 'Data Analyst'],
    interests: ['AI & Machine Learning', 'Computer Vision'],
    availability: 'Tersedia',
    projectCount: 1,
    statusTeam: 'Belum Ada Tim',
    activeProjectId: null,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    email: 'fajar.nugraha@student.ac.id'
  },
  {
    id: 'student-8',
    nim: '220102044',
    name: 'Kevin Ardiansyah',
    prodi: 'Teknik Elektronika',
    cohort: 2022,
    gpa: 3.50,
    skills: ['Robotics', 'Computer Vision', 'PLC', 'Circuit Design'],
    interests: ['AgriTech', 'Drones', 'Robotics'],
    availability: 'Tersedia',
    projectCount: 2,
    statusTeam: 'Ketua Tim',
    activeProjectId: 'proj-5',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    email: 'kevin.ardiansyah@student.ac.id'
  }
];

const DEFAULT_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Sistem Cerdas Pemilahan Sampah Berbasis IoT & Mobile',
    description: 'Mengembangkan perangkat pemilah sampah otomatis berbasis computer vision yang terhubung ke aplikasi mobile untuk monitoring volume tempat sampah kampus.',
    category: 'IoT & Lingkungan',
    ownerId: 'student-1',
    ownerName: 'Ahmad Fauzan',
    prodi: 'Teknik Informatika',
    posterUrl: null, // Opsional / belum ada poster
    memberSlots: 4,
    filledSlots: 2,
    deadline: '2026-11-30',
    status: 'open', // open, pending, approved, rejected, completed
    urgency: 'high', // Butuh anggota segera
    targetPrograms: ['Teknik Komputer', 'Teknik Informatika', 'Desain Komunikasi Visual'],
    targetCohorts: [2022, 2023],
    criteriaWeights: { skill_match: 0.30, interest_match: 0.20, study_program_match: 0.15, availability: 0.15, experience: 0.10, gpa: 0.10 },
    requiredSkills: ['IoT', 'Machine Learning', 'Computer Vision', 'Figma'],
    members: [
      { id: 'student-1', name: 'Ahmad Fauzan', role: 'Leader & Mobile' },
      { id: 'student-5', name: 'Reza Pratama', role: 'IoT & Embedded' }
    ]
  },
  {
    id: 'proj-2',
    title: 'Aplikasi Manajemen PJBL & Matching Tim Kampus',
    description: 'Solusi mobile terpadu bagi mahasiswa untuk membentuk tim proyek mata kuliah berbasis kecocokan kriteria kompetensi dan minat studi.',
    category: 'EdTech',
    ownerId: 'student-2',
    ownerName: 'Siti Nurhaliza',
    prodi: 'Sistem Informasi',
    posterUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
    memberSlots: 3,
    filledSlots: 3,
    deadline: '2026-12-15',
    status: 'approved',
    urgency: 'low',
    targetPrograms: ['Teknik Informatika', 'Sistem Informasi'],
    targetCohorts: [2022, 2023],
    criteriaWeights: { skill_match: 0.30, interest_match: 0.20, study_program_match: 0.15, availability: 0.15, experience: 0.10, gpa: 0.10 },
    requiredSkills: ['UI/UX', 'Frontend', 'Backend'],
    members: [
      { id: 'student-2', name: 'Siti Nurhaliza', role: 'Product Manager' },
      { id: 'student-4', name: 'Dewi Anggraini', role: 'Frontend & UI/UX' },
      { id: 'student-5', name: 'Reza Pratama', role: 'Backend API' }
    ]
  },
  {
    id: 'proj-3',
    title: 'Platform Konseling & Kesehatan Mental Mahasiswa',
    description: 'Portal komunikasi privat dan asesmen awal stres akademik mahasiswa dengan panduan psikolog kampus serta tips mindfulness berkala.',
    category: 'Healthcare',
    ownerId: 'student-4',
    ownerName: 'Dewi Anggraini',
    prodi: 'Desain Komunikasi Visual',
    posterUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
    memberSlots: 3,
    filledSlots: 2,
    deadline: '2026-11-20',
    status: 'approved',
    urgency: 'medium',
    targetPrograms: ['Teknik Informatika', 'Sistem Informasi', 'Desain Komunikasi Visual'],
    targetCohorts: [2022, 2023],
    criteriaWeights: { skill_match: 0.25, interest_match: 0.20, study_program_match: 0.15, availability: 0.15, experience: 0.15, gpa: 0.10 },
    requiredSkills: ['Flutter', 'System Analysis', 'UI/UX'],
    members: [
      { id: 'student-4', name: 'Dewi Anggraini', role: 'UI/UX Lead' },
      { id: 'student-6', name: 'Nabila Putri', role: 'System Analyst' }
    ]
  },
  {
    id: 'proj-4',
    title: 'Marketplace Produk Inovasi Vokasi Kampus',
    description: 'Platform etalase digital terintegrasi untuk hilirisasi karya terapan dan inovasi produk mahasiswa vokasi ke UMKM mitra daerah.',
    category: 'E-Commerce',
    ownerId: 'student-3',
    ownerName: 'Budi Santoso',
    prodi: 'Teknik Komputer',
    posterUrl: null,
    memberSlots: 4,
    filledSlots: 4,
    deadline: '2026-10-25',
    status: 'completed',
    urgency: 'none',
    requiredSkills: ['Fullstack Web', 'Payment Gateway', 'SEO Marketing'],
    members: [
      { id: 'student-3', name: 'Budi Santoso', role: 'Lead Architect' }
    ]
  },
  {
    id: 'proj-5',
    title: 'AI Agritech: Deteksi Penyakit Daun Padi Drone Vision',
    description: 'Pengolahan citra multispektral udara dari drone untuk klasifikasi otomatis tingkat keparahan hawar daun padi pada lahan pertanian sawah.',
    category: 'AI & Robotics',
    ownerId: 'student-8',
    ownerName: 'Kevin Ardiansyah',
    prodi: 'Teknik Elektronika',
    posterUrl: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800',
    memberSlots: 4,
    filledSlots: 1,
    deadline: '2026-12-30',
    status: 'pending', // Butuh moderasi persetujuan Dosen PJBL
    urgency: 'high',
    targetPrograms: ['Teknik Elektronika', 'Teknik Informatika', 'Teknik Komputer'],
    targetCohorts: [2022, 2023],
    criteriaWeights: { skill_match: 0.35, interest_match: 0.20, study_program_match: 0.15, availability: 0.15, experience: 0.10, gpa: 0.05 },
    requiredSkills: ['Computer Vision', 'Drone Piloting', 'PyTorch', 'Circuit Design'],
    members: [
      { id: 'student-8', name: 'Kevin Ardiansyah', role: 'Hardware & Drone' }
    ]
  }
];

const DEFAULT_COMPETITIONS = [
  {
    id: 'comp-1',
    title: 'Gemastik XIX 2026',
    category: 'Software Development',
    organizer: 'Kemendikbudristek & Puspresnas',
    deadline: '2026-12-01',
    status: 'Aktif',
    targetTeams: 5,
    registeredTeams: 3,
    posterUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
    guidebookUrl: 'https://puspresnas.kemdikbud.go.id/juknis-gemastik-2026.pdf',
    description: 'Pagelaran Mahasiswa Nasional Bidang TIK divisi Pengembangan Aplikasi Perangkat Bergerak dan Smart City.',
    registeredTeamsList: [
      { name: 'Tim IoT Vokasi (Proj-1)', leader: 'Ahmad Fauzan', prodi: 'Teknik Informatika' },
      { name: 'Tim EdTech Match (Proj-2)', leader: 'Siti Nurhaliza', prodi: 'Sistem Informasi' },
      { name: 'Tim AgriDrone (Proj-5)', leader: 'Kevin Ardiansyah', prodi: 'Teknik Elektronika' }
    ]
  },
  {
    id: 'comp-2',
    title: 'Hackathon Maritim Smart Harbor 2026',
    category: 'IoT & Smart City',
    organizer: 'Kemenhub & Pelindo Regional',
    deadline: '2026-11-28',
    status: 'Mendesak',
    targetTeams: 3,
    registeredTeams: 1,
    posterUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
    guidebookUrl: '#',
    description: 'Kompetisi perancangan sensor IoT telemetri kapal dan manajemen logistik pelabuhan berbasis cloud.',
    registeredTeamsList: [
      { name: 'Tim Telemetri Harbor', leader: 'Nabila Putri', prodi: 'Teknik Komputer' }
    ]
  },
  {
    id: 'comp-3',
    title: 'UX National Design Challenge 2026',
    category: 'UI/UX Design',
    organizer: 'Asosiasi Desainer Interaksi Indonesia (ADII)',
    deadline: '2026-12-20',
    status: 'Aktif',
    targetTeams: 4,
    registeredTeams: 2,
    posterUrl: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800',
    guidebookUrl: '#',
    description: 'Tantangan merancang antarmuka produk digital inklusif bagi penyandang disabilitas di sektor perbankan.',
    registeredTeamsList: [
      { name: 'Tim MindCare (Proj-3)', leader: 'Dewi Anggraini', prodi: 'Desain Komunikasi Visual' },
      { name: 'Tim Inklusif Design', leader: 'Siti Nurhaliza', prodi: 'Sistem Informasi' }
    ]
  },
  {
    id: 'comp-4',
    title: 'AI Innovation Summit Vokasi 2026',
    category: 'AI & Data Science',
    organizer: 'Forum Direktur Politeknik Se-Indonesia',
    deadline: '2027-01-15',
    status: 'Mendatang',
    targetTeams: 2,
    registeredTeams: 0,
    posterUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
    guidebookUrl: '#',
    description: 'Ajang unjuk kebolehan aplikasi berbasis model LLM & kecerdasan buatan terapan untuk memajukan industri lokal.',
    registeredTeamsList: []
  }
];

const DEFAULT_SAW_WEIGHTS = {
  skill_match: 0.30,
  interest_match: 0.20,
  study_program_match: 0.15,
  availability: 0.15,
  experience: 0.10,
  gpa: 0.10
};

const DEFAULT_ACTIVITY_LOGS = [
  { id: 'log-1', action: 'Proyek Baru', detail: 'Kevin Ardiansyah mendaftarkan "AI Agritech"', time: '10 menit yang lalu', type: 'info' },
  { id: 'log-2', action: 'Kandidat Bergabung', detail: 'Nabila Putri bergabung ke "Platform Konseling"', time: '1 jam yang lalu', type: 'success' },
  { id: 'log-3', action: 'Peringatan Tim', detail: 'Proyek "Sistem Cerdas Pemilahan Sampah" kekurangan 2 anggota menjelang deadline', time: '3 jam yang lalu', type: 'warning' },
  { id: 'log-4', action: 'Sinkronisasi SIAKAD', detail: 'Pembaruan data 8 mahasiswa aktif semester ganjil', time: 'Kemarin', type: 'info' }
];

class DataStore {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(DEFAULT_PROJECTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(DEFAULT_STUDENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.COMPETITIONS)) {
      localStorage.setItem(STORAGE_KEYS.COMPETITIONS, JSON.stringify(DEFAULT_COMPETITIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SAW_WEIGHTS)) {
      localStorage.setItem(STORAGE_KEYS.SAW_WEIGHTS, JSON.stringify(DEFAULT_SAW_WEIGHTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOGS)) {
      localStorage.setItem(STORAGE_KEYS.ACTIVITY_LOGS, JSON.stringify(DEFAULT_ACTIVITY_LOGS));
    }
  }

  // --- Projects ---
  getProjects() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS)) || [];
  }

  getProjectById(projectId) {
    const projects = this.getProjects();
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return null;
    const students = this.getStudents();
    const owner = students.find(s => s.id === proj.ownerId) || {
      name: proj.ownerName,
      nim: '220102044',
      prodi: proj.prodi,
      cohort: 2022,
      gpa: 3.50,
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
      email: `${proj.ownerName.toLowerCase().replace(/\s+/g, '.')}@student.ac.id`
    };
    return {
      ...proj,
      owner,
      targetPrograms: proj.targetPrograms || [proj.prodi, 'Teknik Informatika', 'Teknik Komputer'],
      targetCohorts: proj.targetCohorts || [2022, 2023],
      criteriaWeights: proj.criteriaWeights || this.getSawWeights()
    };
  }

  saveProjects(projects) {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  }

  updateProjectStatus(projectId, newStatus) {
    const projects = this.getProjects();
    const proj = projects.find(p => p.id === projectId);
    if (proj) {
      proj.status = newStatus;
      this.saveProjects(projects);
      this.addLog(`Status Proyek Diperbarui`, `Proyek "${proj.title}" diubah menjadi ${newStatus.toUpperCase()}`, 'success');
      return proj;
    }
    return null;
  }

  deleteProject(projectId, reason = 'Pelanggaran Ketentuan Kampus') {
    const projects = this.getProjects();
    const projToDelete = projects.find(p => p.id === projectId);
    if (!projToDelete) return null;

    // Reset students enrolled in this project
    const students = this.getStudents();
    let updatedStudents = false;
    students.forEach(s => {
      if (s.activeProjectId === projectId) {
        s.activeProjectId = null;
        s.statusTeam = 'Belum Ada Tim';
        updatedStudents = true;
      }
    });
    if (updatedStudents) {
      this.saveStudents(students);
    }

    const filtered = projects.filter(p => p.id !== projectId);
    this.saveProjects(filtered);
    this.addLog(`Proyek Di-Take Down`, `Proyek "${projToDelete.title}" dihapus permanen. Alasan: ${reason}`, 'warning');
    return projToDelete;
  }

  assignStudentToProject(projectId, studentId, roleName) {
    const projects = this.getProjects();
    const students = this.getStudents();
    const proj = projects.find(p => p.id === projectId);
    const stud = students.find(s => s.id === studentId);

    if (proj && stud) {
      if (!proj.members.some(m => m.id === studentId)) {
        proj.members.push({ id: stud.id, name: stud.name, role: roleName || 'Anggota Tim' });
        proj.filledSlots = proj.members.length;
        if (proj.filledSlots >= proj.memberSlots) {
          proj.urgency = 'none';
        }
        stud.statusTeam = 'Anggota Tim';
        stud.activeProjectId = proj.id;

        this.saveProjects(projects);
        this.saveStudents(students);
        this.addLog(`Intervensi Tim Sukses`, `Dosen memasangkan ${stud.name} (${roleName}) ke proyek "${proj.title}"`, 'success');
        return true;
      }
    }
    return false;
  }

  // --- Students ---
  getStudents() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS)) || [];
  }

  saveStudents(students) {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }

  // --- Competitions ---
  getCompetitions() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPETITIONS)) || [];
  }

  getCompetitionById(id) {
    const comps = this.getCompetitions();
    return comps.find(c => c.id === id) || null;
  }

  saveCompetitions(comps) {
    localStorage.setItem(STORAGE_KEYS.COMPETITIONS, JSON.stringify(comps));
  }

  addCompetition(comp) {
    const comps = this.getCompetitions();
    comp.id = 'comp-' + Date.now();
    comp.registeredTeams = comp.registeredTeams || 0;
    comp.registeredTeamsList = comp.registeredTeamsList || [];
    comps.unshift(comp);
    this.saveCompetitions(comps);
    this.addLog(`Katalog Lomba Ditambah`, `Lomba "${comp.title}" berhasil dipublikasikan ke mahasiswa`, 'success');
    return comp;
  }

  updateCompetition(id, updatedData) {
    const comps = this.getCompetitions();
    const idx = comps.findIndex(c => c.id === id);
    if (idx !== -1) {
      comps[idx] = { ...comps[idx], ...updatedData };
      this.saveCompetitions(comps);
      this.addLog(`Lomba Diperbarui`, `Informasi kompetisi "${comps[idx].title}" berhasil diperbarui`, 'info');
      return comps[idx];
    }
    return null;
  }

  deleteCompetition(id) {
    const comps = this.getCompetitions();
    const compToDelete = comps.find(c => c.id === id);
    const filtered = comps.filter(c => c.id !== id);
    this.saveCompetitions(filtered);
    if (compToDelete) {
      this.addLog(`Lomba Dihapus`, `Kompetisi "${compToDelete.title}" telah dihapus dari katalog`, 'warning');
    }
    return true;
  }

  // --- SAW Weights & Calculation Engine ---
  getSawWeights() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SAW_WEIGHTS)) || DEFAULT_SAW_WEIGHTS;
  }

  saveSawWeights(weights) {
    localStorage.setItem(STORAGE_KEYS.SAW_WEIGHTS, JSON.stringify(weights));
    this.addLog(`Bobot SPK SAW Diperbarui`, `Konfigurasi 6 kriteria algoritma pencocokan disimpan`, 'info');
  }

  // --- Calculation Engine: Simple Additive Weighting (SAW) ---
  calculateSawRanking(projectId, customWeights = null) {
    const weights = customWeights || this.getSawWeights();
    const projects = this.getProjects();
    const targetProject = projects.find(p => p.id === projectId) || projects[0];
    const students = this.getStudents();

    // 1. Build Decision Matrix for Candidates
    const candidates = students.map(student => {
      // C1: Skill Match (0 - 1)
      const matchedSkills = student.skills.filter(s => targetProject.requiredSkills.includes(s)).length;
      const c1 = targetProject.requiredSkills.length > 0 ? (matchedSkills / targetProject.requiredSkills.length) : 0.5;

      // C2: Interest Match (0 - 1)
      const c2 = student.interests.some(i => i.toLowerCase().includes(targetProject.category.toLowerCase()) || targetProject.category.toLowerCase().includes(i.toLowerCase())) ? 1.0 : 0.4;

      // C3: Study Program Match (0 - 1)
      const c3 = (student.prodi === targetProject.prodi) ? 1.0 : 0.7;

      // C4: Availability (0 - 1)
      const c4 = (student.statusTeam === 'Belum Ada Tim') ? 1.0 : (student.availability === 'Tersedia' ? 0.6 : 0.2);

      // C5: Experience / Project Count (Normalized to 1 - 5)
      const c5 = Math.min(student.projectCount, 5) / 5;

      // C6: GPA (Normalized to 4.0)
      const c6 = student.gpa / 4.0;

      return {
        student,
        raw: { c1, c2, c3, c4, c5, c6 }
      };
    });

    // 2. Normalization Step (All 6 are Benefit Criteria: r_ij = x_ij / max(x_j))
    const maxVals = {
      c1: Math.max(...candidates.map(c => c.raw.c1), 0.01),
      c2: Math.max(...candidates.map(c => c.raw.c2), 0.01),
      c3: Math.max(...candidates.map(c => c.raw.c3), 0.01),
      c4: Math.max(...candidates.map(c => c.raw.c4), 0.01),
      c5: Math.max(...candidates.map(c => c.raw.c5), 0.01),
      c6: Math.max(...candidates.map(c => c.raw.c6), 0.01)
    };

    // 3. Weight Multiplication & Ranking (V_i = sum(w_j * r_ij))
    const rankedResults = candidates.map(item => {
      const r = {
        c1: item.raw.c1 / maxVals.c1,
        c2: item.raw.c2 / maxVals.c2,
        c3: item.raw.c3 / maxVals.c3,
        c4: item.raw.c4 / maxVals.c4,
        c5: item.raw.c5 / maxVals.c5,
        c6: item.raw.c6 / maxVals.c6
      };

      const finalScore = (
        r.c1 * weights.skill_match +
        r.c2 * weights.interest_match +
        r.c3 * weights.study_program_match +
        r.c4 * weights.availability +
        r.c5 * weights.experience +
        r.c6 * weights.gpa
      );

      return {
        student: item.student,
        normalized: r,
        score: Math.round(finalScore * 1000) / 1000,
        scorePercent: Math.round(finalScore * 100)
      };
    });

    // Sort descending (highest score first)
    rankedResults.sort((a, b) => b.score - a.score);
    return rankedResults;
  }

  // --- Activity Logs ---
  getActivityLogs() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOGS)) || [];
  }

  addLog(action, detail, type = 'info') {
    const logs = this.getActivityLogs();
    logs.unshift({
      id: 'log-' + Date.now(),
      action,
      detail,
      time: 'Baru saja',
      type
    });
    if (logs.length > 20) logs.pop();
    localStorage.setItem(STORAGE_KEYS.ACTIVITY_LOGS, JSON.stringify(logs));
  }

  // --- Reset to default factory mock ---
  resetMockData() {
    localStorage.removeItem(STORAGE_KEYS.PROJECTS);
    localStorage.removeItem(STORAGE_KEYS.STUDENTS);
    localStorage.removeItem(STORAGE_KEYS.COMPETITIONS);
    localStorage.removeItem(STORAGE_KEYS.SAW_WEIGHTS);
    localStorage.removeItem(STORAGE_KEYS.ACTIVITY_LOGS);
    this.init();
  }
}

// Global Singleton Instance
window.tmDataStore = new DataStore();

