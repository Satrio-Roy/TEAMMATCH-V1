export const STORAGE_KEYS = {
  PROJECTS: 'tm_admin_projects_v1',
  STUDENTS: 'tm_admin_students_v1',
  COMPETITIONS: 'tm_admin_competitions_v1',
  SAW_WEIGHTS: 'tm_admin_saw_weights_v1',
  ACTIVITY_LOGS: 'tm_admin_activity_logs_v1',
  BROADCASTS: 'tm_admin_broadcasts_v1',
};

export const DEFAULT_STUDENTS = [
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
    email: 'ahmad.fauzan@student.ac.id',
    portfolioVerification: {
      status: 'verified',
      title: 'Aplikasi Smart Trash IoT & Mobile',
      link: 'https://github.com/dummy-fauzan/flutter-showcase',
      description: 'Aplikasi mobile Flutter terintegrasi IoT pemilah sampah berbasis computer vision dan clean architecture.',
      fileUrl: 'https://images.unsplash.com/photo-1589330694653-dad6ef0140be?w=600',
      submittedAt: '2026-11-10',
      verifiedAt: '2026-11-12',
      reviewerNotes: 'Portofolio lengkap dan memenuhi standar kompetensi PJBL.'
    }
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
    email: 'siti.nurhaliza@student.ac.id',
    portfolioVerification: {
      status: 'verified',
      title: 'System Requirement & Backlog Manajemen Lab',
      link: 'https://notion.so/dummy-siti/system-requirement-sample',
      description: 'Perancangan requirement traceability matrix dan backlog Scrum untuk lab kampus.',
      fileUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600',
      submittedAt: '2026-11-11',
      verifiedAt: '2026-11-13',
      reviewerNotes: 'Dokumentasi SRS sangat terstruktur.'
    }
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
    email: 'budi.santoso@student.ac.id',
    portfolioVerification: {
      status: 'unsubmitted',
      title: '',
      link: '',
      description: '',
      fileUrl: null,
      submittedAt: null,
      verifiedAt: null,
      reviewerNotes: ''
    }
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
    email: 'dewi.anggraini@student.ac.id',
    portfolioVerification: {
      status: 'verified',
      title: 'Design System UI/UX Edukasi Disabilitas',
      link: 'https://behance.net/dummy-dewi-ux',
      description: 'Design system inklusif berstandar WCAG 2.1 AA di sektor perbankan dan edukasi.',
      fileUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600',
      submittedAt: '2026-11-09',
      verifiedAt: '2026-11-11',
      reviewerNotes: 'Karya desain sangat baik dan memenuhi standar aksesibilitas.'
    }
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
    email: 'reza.pratama@student.ac.id',
    portfolioVerification: {
      status: 'pending',
      title: 'Klasifikasi Citra Sampah Organik/Anorganik CNN',
      link: 'https://github.com/dummy-reza/ai-waste-classifier',
      description: 'Model deep learning MobileNetV2 dengan akurasi 94% untuk klasifikasi limbah kampus.',
      fileUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600',
      submittedAt: '2026-11-16',
      verifiedAt: null,
      reviewerNotes: ''
    }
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
    email: 'nabila.putri@student.ac.id',
    portfolioVerification: {
      status: 'revision',
      title: 'Telemetri Sensor ESP32 & Cloud MQTT',
      link: 'https://drive.google.com/file/d/dummy-esp32-report/view',
      description: 'Laporan uji coba komunikasi protokol MQTT sensor suhu dan kelembaban jarak jauh.',
      fileUrl: 'https://images.unsplash.com/photo-1589330694653-dad6ef0140be?w=600',
      submittedAt: '2026-11-14',
      verifiedAt: null,
      reviewerNotes: 'Tautan Google Drive masih bersifat privat (terkunci). Mohon ubah perizinan link menjadi Siapa saja yang memiliki link atau ganti dengan link repositori GitHub.'
    }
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
    email: 'fajar.nugraha@student.ac.id',
    portfolioVerification: {
      status: 'pending',
      title: 'Pipeline Deteksi Objek Drone Vision',
      link: 'https://github.com/dummy-fajar/drone-vision',
      description: 'Model YOLOv8 untuk pemantauan lahan pertanian sawah kampus.',
      fileUrl: null,
      submittedAt: '2026-11-16',
      verifiedAt: null,
      reviewerNotes: ''
    }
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
    email: 'kevin.ardiansyah@student.ac.id',
    portfolioVerification: {
      status: 'verified',
      title: 'Purwarupa Drone Multispektral Pertanian',
      link: 'https://github.com/dummy-kevin/agri-drone-hardware',
      description: 'Rangkaian mikrokontroler dan telemetri autopilot Pixhawk.',
      fileUrl: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800',
      submittedAt: '2026-11-10',
      verifiedAt: '2026-11-12',
      reviewerNotes: 'Hardware prototype teruji.'
    }
  }
];

export const DEFAULT_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Sistem Cerdas Pemilahan Sampah Berbasis IoT & Mobile',
    description: 'Mengembangkan perangkat pemilah sampah otomatis berbasis computer vision yang terhubung ke aplikasi mobile untuk monitoring volume tempat sampah kampus.',
    category: 'IoT & Lingkungan',
    ownerId: 'student-1',
    ownerName: 'Ahmad Fauzan',
    prodi: 'Teknik Informatika',
    posterUrl: null,
    memberSlots: 4,
    filledSlots: 2,
    deadline: '2026-11-30',
    status: 'open',
    urgency: 'high',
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
    targetPrograms: ['Teknik Komputer', 'Teknik Informatika'],
    targetCohorts: [2022],
    criteriaWeights: { skill_match: 0.30, interest_match: 0.20, study_program_match: 0.15, availability: 0.15, experience: 0.10, gpa: 0.10 },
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
    status: 'pending',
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

export const DEFAULT_COMPETITIONS = [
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

export const DEFAULT_SAW_WEIGHTS = {
  skill_match: 0.30,
  interest_match: 0.20,
  study_program_match: 0.15,
  availability: 0.15,
  experience: 0.10,
  gpa: 0.10
};

export const DEFAULT_ACTIVITY_LOGS = [
  { id: 'log-1', action: 'Proyek Baru', detail: 'Kevin Ardiansyah mendaftarkan "AI Agritech"', time: '10 menit yang lalu', type: 'info' },
  { id: 'log-2', action: 'Kandidat Bergabung', detail: 'Nabila Putri bergabung ke "Platform Konseling"', time: '1 jam yang lalu', type: 'success' },
  { id: 'log-3', action: 'Peringatan Tim', detail: 'Proyek "Sistem Cerdas Pemilahan Sampah" kekurangan 2 anggota menjelang deadline', time: '3 jam yang lalu', type: 'warning' },
  { id: 'log-4', action: 'Sinkronisasi SIAKAD', detail: 'Pembaruan data 8 mahasiswa aktif semester ganjil', time: 'Kemarin', type: 'info' }
];

export const DEFAULT_BROADCASTS = [
  {
    id: 'bcast-1',
    title: 'Pengingat Batas Akhir Pembentukan Tim PJBL Semester Ganjil',
    message: 'Seluruh mahasiswa yang belum memiliki kelompok diwajibkan segera mengajukan lamaran ke proyek aktif sebelum tanggal 30 November 2026.',
    target: 'Semua Mahasiswa',
    priority: 'high',
    sentAt: '2026-11-15 09:30',
    sender: 'Dr. Hendra, M.T. (Koordinator PJBL)',
    readCount: 68
  },
  {
    id: 'bcast-2',
    title: 'Wajib Verifikasi Portofolio untuk Rekomendasi SAW',
    message: 'Mahasiswa dihimbau untuk mengunggah link portofolio resmi agar mendapatkan verifikasi dosen dan nilai maksimal pada kriteria Pengalaman (C5).',
    target: 'Mahasiswa Belum Terverifikasi',
    priority: 'normal',
    sentAt: '2026-11-12 14:15',
    sender: 'Tim Kemahasiswaan & PJBL',
    readCount: 54
  }
];
