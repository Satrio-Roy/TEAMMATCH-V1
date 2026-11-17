<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Student;
use App\Models\Project;
use App\Models\ProjectMember;
use App\Models\Competition;
use App\Models\CompetitionTeam;
use App\Models\SawWeight;
use App\Models\ActivityLog;
use App\Models\JoinRequest;
use App\Models\ProjectInvitation;
use App\Models\Message;
use App\Models\StudentBookmark;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create Default Users (Admin & Students)
        User::updateOrCreate(
            ['email' => 'admin@teammatch.ac.id'],
            [
                'name' => 'Koordinator PJBL',
                'password' => Hash::make('password123'),
            ]
        );

        // 2. Seed Default SAW Weights
        SawWeight::updateOrCreate(
            ['id' => 1],
            [
                'is_active' => true,
                'skill_match' => 0.30,
                'interest_match' => 0.20,
                'study_program_match' => 0.15,
                'availability' => 0.15,
                'experience' => 0.10,
                'gpa' => 0.10,
            ]
        );

        // 3. Seed Students
        $students = [
            [
                'id' => 'student-1',
                'nim' => '220101001',
                'name' => 'Ahmad Fauzan',
                'prodi' => 'Teknik Informatika',
                'cohort' => 2022,
                'gpa' => 3.78,
                'bio' => 'Tertarik pada pengembangan aplikasi mobile Flutter, integrasi algoritma SPK, dan arsitektur clean code. Senang bekerja dalam tim dinamis.',
                'hours_available' => 15,
                'portfolio_links' => [
                    'https://github.com/dummy-fauzan/flutter-showcase',
                    'https://linkedin.com/in/dummy-ahmad-fauzan',
                ],
                'portfolio_items' => [
                    [
                        'id' => 'cert-1-1',
                        'title' => 'Sertifikat Juara 1 Gemastik Pemrograman Aplikasi',
                        'imageUrl' => 'https://images.unsplash.com/photo-1589330694653-dad6ef0140be?w=600',
                        'description' => 'Juara 1 Pagelaran Mahasiswa Nasional Bidang TIK (Gemastik) divisi Pengembangan Aplikasi Perangkat Bergerak dengan implementasi Flutter & Clean Architecture.',
                        'link' => 'https://github.com/dummy-fauzan/flutter-showcase',
                        'date' => '2025-11-15',
                    ],
                    [
                        'id' => 'cert-1-2',
                        'title' => 'Sertifikat Google Associate Android Developer',
                        'imageUrl' => 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600',
                        'description' => 'Sertifikasi kompetensi resmi tingkat internasional dalam merancang, membangun, dan menguji aplikasi mobile berstandar industri modern.',
                        'link' => 'https://linkedin.com/in/dummy-ahmad-fauzan',
                        'date' => '2025-08-20',
                    ],
                ],
                'skills' => ['Flutter', 'Dart', 'UI/UX', 'Git', 'Firebase'],
                'interests' => ['Mobile App', 'AI & Machine Learning', 'Healthcare'],
                'availability' => 'Tersedia',
                'project_count' => 3,
                'status_team' => 'Ketua Tim',
                'active_project_id' => 'proj-1',
                'avatar' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
                'email' => 'ahmad.fauzan@student.ac.id',
            ],
            [
                'id' => 'student-2',
                'nim' => '220101045',
                'name' => 'Siti Nurhaliza',
                'prodi' => 'Sistem Informasi',
                'cohort' => 2022,
                'gpa' => 3.92,
                'bio' => 'Spesialis analisis kebutuhan sistem, pemodelan proses bisnis, Scrum/Agile, dan product management untuk PJBL kampus.',
                'hours_available' => 20,
                'portfolio_links' => ['https://notion.so/dummy-siti/system-requirement-sample'],
                'portfolio_items' => [
                    [
                        'id' => 'cert-2-1',
                        'title' => 'Sertifikat Professional Scrum Master I',
                        'imageUrl' => 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600',
                        'description' => 'Sertifikasi keahlian dalam memimpin sprint Agile, menyusun product backlog, dan memfasilitasi kolaborasi tim lintas disiplin.',
                        'link' => 'https://notion.so/dummy-siti/system-requirement-sample',
                        'date' => '2025-09-10',
                    ],
                ],
                'skills' => ['System Analysis', 'Project Management', 'Agile', 'SQL', 'Figma'],
                'interests' => ['EdTech', 'FinTech', 'E-Commerce'],
                'availability' => 'Tersedia',
                'project_count' => 2,
                'status_team' => 'Ketua Tim',
                'active_project_id' => 'proj-2',
                'avatar' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
                'email' => 'siti.nurhaliza@student.ac.id',
            ],
            [
                'id' => 'student-3',
                'nim' => '220102012',
                'name' => 'Budi Santoso',
                'prodi' => 'Teknik Komputer',
                'cohort' => 2022,
                'gpa' => 3.65,
                'bio' => 'Fokus backend engineering dengan Laravel, Node.js, REST API, Docker, dan optimasi query database. Berpengalaman menghubungkan API ke mobile.',
                'hours_available' => 12,
                'portfolio_links' => ['https://github.com/dummy-budi/laravel-rest-api'],
                'portfolio_items' => [
                    [
                        'id' => 'cert-3-1',
                        'title' => 'Sertifikat Oracle Certified Database Associate',
                        'imageUrl' => 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600',
                        'description' => 'Sertifikasi administrasi database relasional, SQL complex query, index tuning, dan data modeling.',
                        'link' => 'https://github.com/dummy-budi/laravel-rest-api',
                        'date' => '2025-06-14',
                    ],
                ],
                'skills' => ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'REST API', 'Laravel'],
                'interests' => ['Backend Architecture', 'Cloud Infrastructure', 'DevOps'],
                'availability' => 'Tersedia',
                'project_count' => 2,
                'status_team' => 'Belum Ada Tim',
                'active_project_id' => null,
                'avatar' => 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
                'email' => 'budi.santoso@student.ac.id',
            ],
            [
                'id' => 'student-4',
                'nim' => '220103008',
                'name' => 'Dewi Anggraini',
                'prodi' => 'Desain Komunikasi Visual',
                'cohort' => 2022,
                'gpa' => 3.72,
                'bio' => 'Desainer produk visual dan UI/UX dengan pemahaman mendalam tentang design thinking, usability heuristics, dan micro-interaction.',
                'hours_available' => 18,
                'portfolio_links' => ['https://behance.net/dummy-dewi'],
                'portfolio_items' => [
                    [
                        'id' => 'cert-4-1',
                        'title' => 'Sertifikat Adobe Certified Professional UI/UX',
                        'imageUrl' => 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600',
                        'description' => 'Sertifikasi kompetensi desain antarmuka, user flow wireframing, dan usability heuristics.',
                        'link' => 'https://behance.net/dummy-dewi',
                        'date' => '2025-10-05',
                    ],
                ],
                'skills' => ['UI/UX', 'Figma', 'Prototyping', 'Design System', 'Adobe Illustrator'],
                'interests' => ['UI/UX Design', 'Design Thinking', 'Branding & Accessibility'],
                'availability' => 'Tersedia',
                'project_count' => 4,
                'status_team' => 'Ketua Tim',
                'active_project_id' => 'proj-3',
                'avatar' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
                'email' => 'dewi.anggraini@student.ac.id',
            ],
            [
                'id' => 'student-5',
                'nim' => '220101089',
                'name' => 'Reza Pratama',
                'prodi' => 'Teknik Informatika',
                'cohort' => 2022,
                'gpa' => 3.50,
                'bio' => 'Tertarik riset model Deep Learning, Computer Vision, CNN, dan integrasi kecerdasan buatan ke aplikasi edge device.',
                'hours_available' => 10,
                'portfolio_links' => ['https://github.com/dummy-reza/ai-waste-classifier'],
                'portfolio_items' => [
                    [
                        'id' => 'cert-5-1',
                        'title' => 'Sertifikat Deep Learning & Computer Vision',
                        'imageUrl' => 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600',
                        'description' => 'Sertifikasi perancangan model CNN dan transfer learning untuk klasifikasi citra real-time dengan TensorFlow.',
                        'link' => 'https://github.com/dummy-reza/ai-waste-classifier',
                        'date' => '2025-07-18',
                    ],
                ],
                'skills' => ['Python', 'TensorFlow', 'Machine Learning', 'Computer Vision', 'Data Analysis'],
                'interests' => ['Artificial Intelligence', 'Data Science', 'Computer Vision'],
                'availability' => 'Tersedia',
                'project_count' => 3,
                'status_team' => 'Anggota Tim',
                'active_project_id' => 'proj-1',
                'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
                'email' => 'reza.pratama@student.ac.id',
            ],
            [
                'id' => 'student-6',
                'nim' => '220104015',
                'name' => 'Nabila Putri',
                'prodi' => 'Teknik Komputer',
                'cohort' => 2023,
                'gpa' => 3.42,
                'bio' => 'Antusias teknologi mikrokontroler, ESP32, integrasi sensor IoT, dan protokol MQTT. Berpengalaman merakit purwarupa perangkat keras cerdas.',
                'hours_available' => 20,
                'portfolio_links' => ['https://github.com/dummy-nabila/esp32-sensors'],
                'portfolio_items' => [
                    [
                        'id' => 'cert-6-1',
                        'title' => 'Sertifikat Embedded Systems & IoT Engineering',
                        'imageUrl' => 'https://images.unsplash.com/photo-1589330694653-dad6ef0140be?w=600',
                        'description' => 'Sertifikasi perancangan modul sensor ESP32, komunikasi data MQTT/HTTP, dan integrasi dashboard telemetri.',
                        'link' => 'https://github.com/dummy-nabila/esp32-sensors',
                        'date' => '2025-08-30',
                    ],
                ],
                'skills' => ['IoT', 'Arduino', 'ESP32', 'Embedded C', 'MQTT'],
                'interests' => ['Hardware Automation', 'Smart City', 'Green Tech'],
                'availability' => 'Tersedia',
                'project_count' => 1,
                'status_team' => 'Belum Ada Tim',
                'active_project_id' => null,
                'avatar' => 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
                'email' => 'nabila.putri@student.ac.id',
            ],
        ];

        foreach ($students as $s) {
            Student::updateOrCreate(['id' => $s['id']], $s);
        }

        // 4. Seed Projects
        $projects = [
            [
                'id' => 'proj-1',
                'title' => 'Sistem Cerdas Pemilahan Sampah Berbasis IoT & Mobile',
                'description' => 'Mengembangkan perangkat pemilah sampah otomatis berbasis computer vision yang terhubung ke aplikasi mobile untuk monitoring volume tempat sampah kampus.',
                'category' => 'IoT & Lingkungan',
                'owner_id' => 'student-1',
                'owner_name' => 'Ahmad Fauzan',
                'prodi' => 'Teknik Informatika',
                'poster_url' => 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800',
                'member_slots' => 4,
                'filled_slots' => 2,
                'deadline' => '2026-11-30',
                'status' => 'open',
                'urgency' => 'high',
                'target_programs' => ['Teknik Komputer', 'Teknik Informatika', 'Desain Komunikasi Visual'],
                'target_cohorts' => [2022, 2023],
                'criteria_weights' => [
                    'skill_match' => 0.30,
                    'interest_match' => 0.20,
                    'study_program_match' => 0.15,
                    'availability' => 0.15,
                    'experience' => 0.10,
                    'gpa' => 0.10,
                ],
                'required_skills' => ['IoT', 'Machine Learning', 'Computer Vision', 'Figma'],
                'skill_slots' => [
                    'IoT' => 1,
                    'Machine Learning' => 1,
                    'Computer Vision' => 1,
                    'Figma' => 1,
                ],
            ],
            [
                'id' => 'proj-2',
                'title' => 'Aplikasi Manajemen PJBL & Matching Tim Kampus',
                'description' => 'Solusi mobile terpadu bagi mahasiswa untuk membentuk tim proyek mata kuliah berbasis kecocokan kriteria kompetensi dan minat studi.',
                'category' => 'EdTech',
                'owner_id' => 'student-2',
                'owner_name' => 'Siti Nurhaliza',
                'prodi' => 'Sistem Informasi',
                'poster_url' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
                'member_slots' => 3,
                'filled_slots' => 2,
                'deadline' => '2026-12-15',
                'status' => 'open',
                'urgency' => 'medium',
                'target_programs' => ['Teknik Informatika', 'Sistem Informasi'],
                'target_cohorts' => [2022, 2023],
                'criteria_weights' => [
                    'skill_match' => 0.30,
                    'interest_match' => 0.20,
                    'study_program_match' => 0.15,
                    'availability' => 0.15,
                    'experience' => 0.10,
                    'gpa' => 0.10,
                ],
                'required_skills' => ['UI/UX', 'Frontend', 'Backend'],
                'skill_slots' => [
                    'UI/UX' => 1,
                    'Frontend' => 1,
                    'Backend' => 1,
                ],
            ],
            [
                'id' => 'proj-3',
                'title' => 'Platform Konseling & Kesehatan Mental Mahasiswa',
                'description' => 'Portal komunikasi privat dan asesmen awal stres akademik mahasiswa dengan panduan psikolog kampus serta tips mindfulness berkala.',
                'category' => 'Healthcare',
                'owner_id' => 'student-4',
                'owner_name' => 'Dewi Anggraini',
                'prodi' => 'Desain Komunikasi Visual',
                'poster_url' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
                'member_slots' => 3,
                'filled_slots' => 2,
                'deadline' => '2026-11-20',
                'status' => 'open',
                'urgency' => 'high',
                'target_programs' => ['Teknik Informatika', 'Sistem Informasi', 'Desain Komunikasi Visual'],
                'target_cohorts' => [2022, 2023],
                'criteria_weights' => [
                    'skill_match' => 0.25,
                    'interest_match' => 0.20,
                    'study_program_match' => 0.15,
                    'availability' => 0.15,
                    'experience' => 0.15,
                    'gpa' => 0.10,
                ],
                'required_skills' => ['Flutter', 'System Analysis', 'UI/UX'],
                'skill_slots' => [
                    'Flutter' => 1,
                    'System Analysis' => 1,
                    'UI/UX' => 1,
                ],
            ],
            [
                'id' => 'proj-4',
                'title' => 'Lomba KTI GEMASTIK: Analisis Presensi AI Kampus',
                'description' => 'Karya Tulis Ilmiah berbasis eksperimen sistem absensi berbasis pengenalan wajah offline menggunakan arsitektur MobileNet pada edge device Raspberry Pi.',
                'category' => 'Artificial Intelligence',
                'owner_id' => 'student-3',
                'owner_name' => 'Budi Santoso',
                'prodi' => 'Teknik Komputer',
                'poster_url' => 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800',
                'member_slots' => 3,
                'filled_slots' => 1,
                'deadline' => '2026-11-10',
                'status' => 'approved',
                'urgency' => 'high',
                'target_programs' => ['Teknik Komputer', 'Teknik Informatika'],
                'target_cohorts' => [2022, 2023],
                'criteria_weights' => [
                    'skill_match' => 0.35,
                    'interest_match' => 0.20,
                    'study_program_match' => 0.15,
                    'availability' => 0.15,
                    'experience' => 0.10,
                    'gpa' => 0.05,
                ],
                'required_skills' => ['Python', 'Computer Vision', 'Deep Learning', 'Academic Writing'],
                'skill_slots' => [
                    'Python' => 1,
                    'Computer Vision' => 1,
                    'Academic Writing' => 1,
                ],
            ],
            [
                'id' => 'proj-5',
                'title' => 'Sistem Rekomendasi Destinasi Wisata Berkelanjutan',
                'description' => 'Membangun platform agregator wisata lokal berorientasi green tourism menggunakan integrasi collaborative filtering dan review sentiment analysis.',
                'category' => 'Mobile App',
                'owner_id' => 'student-2',
                'owner_name' => 'Siti Nurhaliza',
                'prodi' => 'Sistem Informasi',
                'poster_url' => 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
                'member_slots' => 4,
                'filled_slots' => 2,
                'deadline' => '2026-12-05',
                'status' => 'open',
                'urgency' => 'none',
                'target_programs' => ['Teknik Informatika', 'Sistem Informasi'],
                'target_cohorts' => [2022, 2023, 2024],
                'criteria_weights' => [
                    'skill_match' => 0.25,
                    'interest_match' => 0.25,
                    'study_program_match' => 0.15,
                    'availability' => 0.15,
                    'experience' => 0.10,
                    'gpa' => 0.10,
                ],
                'required_skills' => ['Flutter', 'Node.js', 'REST API', 'Figma'],
                'skill_slots' => [
                    'Flutter' => 1,
                    'Node.js' => 1,
                    'REST API' => 1,
                    'Figma' => 1,
                ],
            ],
            [
                'id' => 'proj-6',
                'title' => 'Edge AI IoT Pendeteksi Hama Padi Real-time',
                'description' => 'Purwarupa sistem IoT edge AI untuk mendeteksi hama dan penyakit pada tanaman padi secara langsung menggunakan kamera mikroskopis dan model kuantisasi TensorFlow Lite.',
                'category' => 'Artificial Intelligence',
                'owner_id' => 'student-5',
                'owner_name' => 'Reza Pratama',
                'prodi' => 'Teknik Informatika',
                'poster_url' => 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800',
                'member_slots' => 4,
                'filled_slots' => 1,
                'deadline' => '2026-12-30',
                'status' => 'open',
                'urgency' => 'none',
                'target_programs' => ['Teknik Informatika', 'Teknik Komputer'],
                'target_cohorts' => [2022, 2023],
                'criteria_weights' => [
                    'skill_match' => 0.35,
                    'interest_match' => 0.20,
                    'study_program_match' => 0.15,
                    'availability' => 0.15,
                    'experience' => 0.10,
                    'gpa' => 0.05,
                ],
                'required_skills' => ['Python', 'Machine Learning', 'Computer Vision', 'IoT'],
                'skill_slots' => [
                    'Python' => 1,
                    'Machine Learning' => 1,
                    'Computer Vision' => 1,
                    'IoT' => 1,
                ],
            ],
        ];

        foreach ($projects as $p) {
            Project::updateOrCreate(['id' => $p['id']], $p);
        }

        // 5. Seed Project Members
        ProjectMember::truncate();
        $members = [
            ['project_id' => 'proj-1', 'student_id' => 'student-1', 'name' => 'Ahmad Fauzan', 'role' => 'Ketua Tim / Mobile Dev'],
            ['project_id' => 'proj-1', 'student_id' => 'student-5', 'name' => 'Reza Pratama', 'role' => 'IoT Specialist'],
            ['project_id' => 'proj-2', 'student_id' => 'student-2', 'name' => 'Siti Nurhaliza', 'role' => 'Ketua Tim / System Analyst'],
            ['project_id' => 'proj-2', 'student_id' => 'student-1', 'name' => 'Ahmad Fauzan', 'role' => 'Flutter Mobile Developer'],
            ['project_id' => 'proj-3', 'student_id' => 'student-4', 'name' => 'Dewi Anggraini', 'role' => 'Ketua Tim / Lead UIUX'],
            ['project_id' => 'proj-4', 'student_id' => 'student-3', 'name' => 'Budi Santoso', 'role' => 'Ketua Tim / Backend AI'],
            ['project_id' => 'proj-5', 'student_id' => 'student-2', 'name' => 'Siti Nurhaliza', 'role' => 'Ketua Tim'],
            ['project_id' => 'proj-5', 'student_id' => 'student-4', 'name' => 'Dewi Anggraini', 'role' => 'UI/UX Designer'],
            ['project_id' => 'proj-6', 'student_id' => 'student-5', 'name' => 'Reza Pratama', 'role' => 'Ketua Tim / AI Engineer'],
        ];
        foreach ($members as $m) {
            ProjectMember::create($m);
        }

        // 6. Seed Competitions
        $competitions = [
            [
                'id' => 'comp-1',
                'title' => 'Gemastik XIX - Divisi UX Design & Software Development',
                'category' => 'UI/UX Design',
                'organizer' => 'Puspresnas / BPTI Kemendikbudristek',
                'deadline' => '2026-11-20',
                'status' => 'Mendesak',
                'target_teams' => 5,
                'registered_teams' => 3,
                'poster_url' => 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
                'guidebook_url' => 'https://gemastik.kemdikbud.go.id/juknis',
                'description' => 'Kompetisi bergengsi tahunan mahasiswa tingkat nasional dari Kemendikbudristek untuk memajukan talenta digital dalam perancangan pengalaman pengguna dan rekayasa perangkat lunak.',
            ],
            [
                'id' => 'comp-2',
                'title' => 'BRI Hackathon 2026 - FinTech & AI Innovation',
                'category' => 'Software Dev',
                'organizer' => 'PT Bank Rakyat Indonesia (Persero) Tbk',
                'deadline' => '2026-11-25',
                'status' => 'Mendesak',
                'target_teams' => 3,
                'registered_teams' => 1,
                'poster_url' => 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
                'guidebook_url' => 'https://bri.co.id/hackathon-guide',
                'description' => 'Ajang hackathon 48 jam untuk menciptakan inovasi layanan perbankan digital masa depan dengan memanfaatkan AI dan API perbankan modern.',
            ],
            [
                'id' => 'comp-3',
                'title' => 'COMPFEST 18 - Software Engineering Academy & Hackathon',
                'category' => 'Software Dev',
                'organizer' => 'Fakultas Ilmu Komputer Universitas Indonesia',
                'deadline' => '2026-12-10',
                'status' => 'Aktif',
                'target_teams' => 4,
                'registered_teams' => 2,
                'poster_url' => 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800',
                'guidebook_url' => 'https://compfest.id/guidebook',
                'description' => 'Kompetisi IT terbesar yang diselenggarakan mahasiswa Fasilkom UI dengan rangkaian bootcamp intensif dan kompetisi hackathon nasional.',
            ],
            [
                'id' => 'comp-4',
                'title' => 'PKM-KC (Karsa Cipta) & PKM-RE Kemendikbudristek 2026',
                'category' => 'KTI',
                'organizer' => 'Ditjen Diktiristek Kemendikbudristek',
                'deadline' => '2026-12-20',
                'status' => 'Aktif',
                'target_teams' => 2,
                'registered_teams' => 0,
                'poster_url' => 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
                'guidebook_url' => 'https://simbelmawa.kemdikbud.go.id/juknis',
                'description' => 'Program Kreativitas Mahasiswa untuk mendorong inovasi iptek dan riset aplikatif menuju ajang Pekan Ilmiah Mahasiswa Nasional (PIMNAS).',
            ],
            [
                'id' => 'comp-5',
                'title' => 'Indonesia AI & Data Science Challenge 2026',
                'category' => 'Data Science',
                'organizer' => 'Data Science Indonesia & Kominfo',
                'deadline' => '2026-12-28',
                'status' => 'Aktif',
                'target_teams' => 3,
                'registered_teams' => 1,
                'poster_url' => 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800',
                'guidebook_url' => 'https://datascience.or.id/challenge',
                'description' => 'Tantangan pengolahan big data dan pembuatan model machine learning prediktif untuk memajukan mobilitas perkotaan cerdas.',
            ],
        ];

        foreach ($competitions as $c) {
            Competition::updateOrCreate(['id' => $c['id']], $c);
        }

        // 7. Seed Join Requests
        JoinRequest::truncate();
        $joinRequests = [
            [
                'id' => 'req-1',
                'project_id' => 'proj-1',
                'student_id' => 'student-3',
                'role_applied' => 'Backend & IoT Engineer',
                'message' => 'Halo Fauzan, saya tertarik membantu integrasi API dan komunikasi data MQTT dari sensor IoT ke server backend.',
                'status' => 'pending',
                'created_at' => '2026-02-12 10:30:00',
            ],
            [
                'id' => 'req-2',
                'project_id' => 'proj-2',
                'student_id' => 'student-1',
                'role_applied' => 'Flutter Mobile Developer',
                'message' => 'Halo Siti, saya siap berkontribusi pada pengembangan aplikasi frontend Flutter dan implementasi SPK.',
                'status' => 'accepted',
                'created_at' => '2026-02-13 14:15:00',
            ],
            [
                'id' => 'req-3',
                'project_id' => 'proj-1',
                'student_id' => 'student-6',
                'role_applied' => 'Embedded System Specialist',
                'message' => 'Saya memiliki pengalaman langsung pemrograman ESP32 dan modul sensor ultrasonik untuk pemilah sampah.',
                'status' => 'pending',
                'created_at' => '2026-02-14 09:00:00',
            ],
            [
                'id' => 'req-4',
                'project_id' => 'proj-3',
                'student_id' => 'student-1',
                'role_applied' => 'Mobile UI/UX Designer',
                'message' => 'Halo Dewi, saya ingin berkontribusi merancang wireframe dan prototyping UI untuk platform riset ini.',
                'status' => 'rejected',
                'response_note' => 'Mohon maaf kuota posisi UI/UX Designer sudah terpenuhi oleh mahasiswa lain.',
                'created_at' => '2026-02-10 11:20:00',
            ],
        ];
        foreach ($joinRequests as $jr) {
            JoinRequest::create($jr);
        }

        // 8. Seed Project Invitations
        ProjectInvitation::truncate();
        $invitations = [
            [
                'id' => 'inv-1',
                'project_id' => 'proj-2',
                'project_title' => 'Aplikasi Manajemen PJBL & Matching Tim Kampus',
                'invited_student_id' => 'student-1',
                'inviter_student_id' => 'student-2',
                'inviter_name' => 'Siti Nurhaliza',
                'role_offered' => 'Lead Flutter Developer',
                'message' => 'Hai Ahmad Fauzan! Melihat portofolio Flutter dan IPK kamu yang tinggi, kami sangat berharap kamu bisa bergabung memimpin implementasi modul mobile app kami.',
                'status' => 'pending',
                'created_at' => '2026-02-15 10:00:00',
            ],
            [
                'id' => 'inv-2',
                'project_id' => 'proj-4',
                'project_title' => 'Lomba KTI GEMASTIK: Analisis Presensi AI Kampus',
                'invited_student_id' => 'student-1',
                'inviter_student_id' => 'student-3',
                'inviter_name' => 'Budi Santoso',
                'role_offered' => 'AI & Research Collaborator',
                'message' => 'Halo Fauzan, kami butuh kontribusi kamu untuk pengujian akurasi prototipe di mobile. Tertarik join tim GEMASTIK kami?',
                'status' => 'pending',
                'created_at' => '2026-02-14 16:30:00',
            ],
        ];
        foreach ($invitations as $inv) {
            ProjectInvitation::create($inv);
        }

        // 9. Seed Messages
        Message::truncate();
        $messages = [
            [
                'id' => 'msg-1',
                'conversation_id' => 'conv-1',
                'sender_id' => 'student-1',
                'receiver_id' => 'student-2',
                'body' => 'Halo Siti, join request kamu di proyek aplikasi sudah saya konfirmasi.',
                'is_read' => true,
                'sent_at' => '2026-02-14 16:15:00',
            ],
            [
                'id' => 'msg-2',
                'conversation_id' => 'conv-1',
                'sender_id' => 'student-2',
                'receiver_id' => 'student-1',
                'body' => 'Bagus sekali! Nanti sore kita bahas jadwal pembagian modul proyek PJBL ya.',
                'is_read' => false,
                'sent_at' => '2026-02-14 16:20:00',
            ],
            [
                'id' => 'msg-3',
                'conversation_id' => 'conv-2',
                'sender_id' => 'student-1',
                'receiver_id' => 'student-3',
                'body' => 'Hai Budi, bagaimana menurutmu struktur model data kita untuk fase mobile ini?',
                'is_read' => true,
                'sent_at' => '2026-02-14 11:30:00',
            ],
            [
                'id' => 'msg-4',
                'conversation_id' => 'conv-2',
                'sender_id' => 'student-3',
                'receiver_id' => 'student-1',
                'body' => 'Halo Ahmad, untuk arsitektur repository mock di Flutter sudah sangat cocok dengan skema Laravel nanti.',
                'is_read' => true,
                'sent_at' => '2026-02-14 11:45:00',
            ],
        ];
        foreach ($messages as $msg) {
            Message::create($msg);
        }

        // 10. Seed Bookmarks
        StudentBookmark::truncate();
        $bookmarks = [
            ['student_id' => 'student-1', 'type' => 'project', 'item_id' => 'proj-2', 'has_reminder' => false],
            ['student_id' => 'student-1', 'type' => 'competition', 'item_id' => 'comp-1', 'has_reminder' => true],
            ['student_id' => 'student-1', 'type' => 'competition', 'item_id' => 'comp-4', 'has_reminder' => false],
        ];
        foreach ($bookmarks as $bm) {
            StudentBookmark::create($bm);
        }

        // 11. Seed Activity Logs
        ActivityLog::truncate();
        $logs = [
            ['id' => 'log-1', 'action' => 'Registrasi Proyek Baru', 'detail' => 'Ahmad Fauzan mendaftarkan proposal "Sistem Cerdas Pemilahan Sampah"', 'time' => '10 menit lalu', 'type' => 'info'],
            ['id' => 'log-2', 'action' => 'Approval Koordinator', 'detail' => 'Proposal "Lomba KTI GEMASTIK" disetujui untuk penjajakan anggota tim', 'time' => '1 jam lalu', 'type' => 'success'],
            ['id' => 'log-3', 'action' => 'Pembaruan Kuota Lomba', 'detail' => 'Target tim delegasi Gemastik XIX ditingkatkan menjadi 5 tim', 'time' => '3 jam lalu', 'type' => 'info'],
            ['id' => 'log-4', 'action' => 'Intervensi Anggota', 'detail' => 'Reza Pratama berhasil dipasangkan ke proyek Sistem Cerdas Pemilahan Sampah', 'time' => '1 hari lalu', 'type' => 'success'],
        ];
        foreach ($logs as $l) {
            ActivityLog::create($l);
        }
    }
}
