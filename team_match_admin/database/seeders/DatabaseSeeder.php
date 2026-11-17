<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\StudentProfile;
use App\Models\Project;
use App\Models\ProjectMember;
use App\Models\PortfolioVerification;
use App\Models\Competition;
use App\Models\SawCriteriaWeight;
use App\Models\Broadcast;
use App\Models\ActivityLog;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $defaultPassword = Hash::make('demo12345');
        $adminPassword = Hash::make('admin12345');

        // 1. Seed Admin & Lecturers
        User::create([
            'name' => 'Dr. Hendra, M.T.',
            'email' => 'hendra@dosen.ac.id',
            'role' => 'dosen_admin',
            'identifier' => '198504122010121002',
            'password' => $adminPassword,
        ]);

        User::create([
            'name' => 'Dra. Sri Wahyuni, M.Kom.',
            'email' => 'sri.wahyuni@dosen.ac.id',
            'role' => 'dosen_admin',
            'identifier' => '197808202005012001',
            'password' => $adminPassword,
        ]);

        // 2. Seed Students Data
        $studentsData = [
            [
                'name' => 'Ahmad Fauzan',
                'email' => 'ahmad.fauzan@student.ac.id',
                'nim' => '220101001',
                'study_program' => 'Teknik Informatika',
                'cohort' => 2022,
                'gpa' => 3.78,
                'skills' => ['Flutter', 'Dart', 'UI/UX', 'Git', 'Firebase'],
                'interests' => ['Mobile App', 'AI & Machine Learning', 'Healthcare'],
                'availability' => 'Tersedia',
                'project_count' => 3,
                'team_status' => 'Ketua Tim',
                'avatar_url' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
                'verif' => [
                    'status' => 'verified',
                    'title' => 'Aplikasi Smart Trash IoT & Mobile',
                    'link' => 'https://github.com/dummy-fauzan/flutter-showcase',
                    'description' => 'Aplikasi mobile Flutter terintegrasi IoT pemilah sampah berbasis computer vision dan clean architecture.',
                    'file_url' => 'https://images.unsplash.com/photo-1589330694653-dad6ef0140be?w=600',
                    'reviewer_notes' => 'Portofolio lengkap dan terverifikasi dosen.',
                ],
            ],
            [
                'name' => 'Siti Nurhaliza',
                'email' => 'siti.nurhaliza@student.ac.id',
                'nim' => '220101045',
                'study_program' => 'Sistem Informasi',
                'cohort' => 2022,
                'gpa' => 3.92,
                'skills' => ['Business Analysis', 'Scrum', 'Figma', 'Product Strategy', 'SQL'],
                'interests' => ['Smart City', 'Education', 'Product Management'],
                'availability' => 'Tersedia',
                'project_count' => 1,
                'team_status' => 'Sudah Punya Tim',
                'avatar_url' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
                'verif' => [
                    'status' => 'verified',
                    'title' => 'Sertifikat Scrum Master & Analisis Produk FinTech',
                    'link' => 'https://linkedin.com/in/dummy-sitinurhaliza',
                    'description' => 'Sertifikasi keahlian dalam memimpin sprint Agile dan perancangan roadmap produk digital.',
                    'file_url' => 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
                    'reviewer_notes' => 'Sertifikat Scrum terbukti valid dan terakreditasi.',
                ],
            ],
            [
                'name' => 'Budi Santoso',
                'email' => 'budi.santoso@student.ac.id',
                'nim' => '220101010',
                'study_program' => 'Teknik Komputer',
                'cohort' => 2022,
                'gpa' => 3.65,
                'skills' => ['Python', 'TensorFlow', 'Computer Vision', 'PyTorch', 'IoT'],
                'interests' => ['AI & Machine Learning', 'Robotics', 'Smart City'],
                'availability' => 'Tersedia',
                'project_count' => 2,
                'team_status' => 'Anggota Tim',
                'avatar_url' => 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
                'verif' => [
                    'status' => 'unsubmitted',
                    'title' => null,
                    'link' => null,
                    'description' => null,
                    'file_url' => null,
                    'reviewer_notes' => null,
                ],
            ],
            [
                'name' => 'Dewi Anggraini',
                'email' => 'dewi.anggraini@student.ac.id',
                'nim' => '220101032',
                'study_program' => 'Desain Komunikasi Visual',
                'cohort' => 2022,
                'gpa' => 3.85,
                'skills' => ['UI/UX', 'Figma', 'Prototyping', 'User Research', 'Design System'],
                'interests' => ['Healthcare', 'Education', 'Creative Media'],
                'availability' => 'Tersedia',
                'project_count' => 4,
                'team_status' => 'Ketua Tim',
                'avatar_url' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
                'verif' => [
                    'status' => 'verified',
                    'title' => 'Design System MindCare UI/UX',
                    'link' => 'https://figma.com/@dummy-dewi/mindcare',
                    'description' => 'Desain prototipe aplikasi kesehatan mental dengan riset 50 responden dan WCAG AA compliance.',
                    'file_url' => 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800',
                    'reviewer_notes' => 'Portofolio desain lengkap dan teruji.',
                ],
            ],
            [
                'name' => 'Fajar Nugraha',
                'email' => 'fajar.nugraha@student.ac.id',
                'nim' => '220101015',
                'study_program' => 'Teknik Informatika',
                'cohort' => 2023,
                'gpa' => 3.72,
                'skills' => ['Golang', 'Docker', 'PostgreSQL', 'Microservices', 'Git'],
                'interests' => ['Backend Architecture', 'Cloud Computing', 'Smart City'],
                'availability' => 'Tersedia',
                'project_count' => 3,
                'team_status' => 'Belum Ada Tim',
                'avatar_url' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
                'verif' => [
                    'status' => 'pending',
                    'title' => 'Backend API Microservices High Concurrency',
                    'link' => 'https://github.com/dummy-fajar/go-microservices',
                    'description' => 'Sistem backend REST & gRPC dengan Docker containerization dan PostgreSQL connection pool.',
                    'file_url' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
                    'reviewer_notes' => null,
                ],
            ],
            [
                'name' => 'Nabila Putri',
                'email' => 'nabila.putri@student.ac.id',
                'nim' => '220101028',
                'study_program' => 'Teknik Informatika',
                'cohort' => 2023,
                'gpa' => 3.60,
                'skills' => ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js'],
                'interests' => ['Web Development', 'Healthcare', 'FinTech'],
                'availability' => 'Terbatas',
                'project_count' => 1,
                'team_status' => 'Anggota Tim',
                'avatar_url' => 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
                'verif' => [
                    'status' => 'revision',
                    'title' => 'Dashboard E-Commerce React',
                    'link' => 'https://github.com/dummy-nabila/react-dash',
                    'description' => 'Dashboard admin toko online dengan context API.',
                    'file_url' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
                    'reviewer_notes' => 'Link repository private/tidak bisa dibuka. Mohon ubah visibility menjadi public.',
                ],
            ],
            [
                'name' => 'Rudi Hartono',
                'email' => 'rudi.hartono@student.ac.id',
                'nim' => '220101050',
                'study_program' => 'Teknik Komputer',
                'cohort' => 2023,
                'gpa' => 3.35,
                'skills' => ['C++', 'Arduino', 'Raspberry Pi', 'MQTT', 'Embedded Systems'],
                'interests' => ['IoT & Hardware', 'Robotics', 'Smart City'],
                'availability' => 'Tersedia',
                'project_count' => 1,
                'team_status' => 'Belum Ada Tim',
                'avatar_url' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
                'verif' => [
                    'status' => 'pending',
                    'title' => 'Smart Hydroponics Sensor Kit',
                    'link' => 'https://github.com/dummy-rudi/hydro-sensor',
                    'description' => 'Monitoring pH dan nutrisi hidroponik berbasis MQTT.',
                    'file_url' => 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
                    'reviewer_notes' => null,
                ],
            ],
            [
                'name' => 'Kevin Ardiansyah',
                'email' => 'kevin.ardiansyah@student.ac.id',
                'nim' => '220101019',
                'study_program' => 'Teknik Komputer',
                'cohort' => 2022,
                'gpa' => 3.50,
                'skills' => ['Robotics', 'Computer Vision', 'PLC', 'Circuit Design'],
                'interests' => ['AgriTech', 'Drones', 'Robotics'],
                'availability' => 'Tersedia',
                'project_count' => 2,
                'team_status' => 'Ketua Tim',
                'avatar_url' => 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
                'verif' => [
                    'status' => 'verified',
                    'title' => 'Purwarupa Drone Multispektral Pertanian',
                    'link' => 'https://github.com/dummy-kevin/agri-drone-hardware',
                    'description' => 'Rangkaian mikrokontroler dan telemetri autopilot Pixhawk.',
                    'file_url' => 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800',
                    'reviewer_notes' => 'Hardware prototype teruji.',
                ],
            ],
        ];

        $createdUsers = [];
        foreach ($studentsData as $st) {
            $user = User::create([
                'name' => $st['name'],
                'email' => $st['email'],
                'role' => 'mahasiswa',
                'identifier' => $st['nim'],
                'avatar' => $st['avatar_url'],
                'password' => $defaultPassword,
            ]);

            StudentProfile::create([
                'user_id' => $user->id,
                'nim' => $st['nim'],
                'full_name' => $st['name'],
                'study_program' => $st['study_program'],
                'cohort' => $st['cohort'],
                'gpa' => $st['gpa'],
                'skills' => $st['skills'],
                'interests' => $st['interests'],
                'availability' => $st['availability'],
                'project_count' => $st['project_count'],
                'team_status' => $st['team_status'],
                'avatar_url' => $st['avatar_url'],
            ]);

            PortfolioVerification::create([
                'user_id' => $user->id,
                'status' => $st['verif']['status'],
                'title' => $st['verif']['title'],
                'link' => $st['verif']['link'],
                'description' => $st['verif']['description'],
                'file_url' => $st['verif']['file_url'],
                'reviewer_notes' => $st['verif']['reviewer_notes'],
                'submitted_at' => in_array($st['verif']['status'], ['pending', 'verified', 'revision']) ? now()->subDays(2) : null,
                'verified_at' => $st['verif']['status'] === 'verified' ? now()->subDay() : null,
            ]);

            $createdUsers[$st['name']] = $user;
        }

        // 3. Seed Projects
        $proj1 = Project::create([
            'owner_id' => $createdUsers['Ahmad Fauzan']->id,
            'owner_name' => 'Ahmad Fauzan',
            'title' => 'Sistem Cerdas Pemilahan Sampah Berbasis IoT & Mobile',
            'description' => 'Mengembangkan perangkat pemilah sampah otomatis berbasis computer vision yang terhubung ke aplikasi mobile untuk monitoring volume tempat sampah kampus.',
            'category' => 'IoT & Lingkungan',
            'prodi' => 'Teknik Informatika',
            'poster_url' => null,
            'member_slots' => 4,
            'filled_slots' => 2,
            'deadline' => '2026-11-30',
            'status' => 'open',
            'urgency' => 'high',
            'required_skills' => ['Flutter', 'Python', 'Computer Vision', 'IoT'],
            'target_programs' => ['Teknik Informatika', 'Teknik Komputer'],
        ]);

        ProjectMember::create([
            'project_id' => $proj1->id,
            'user_id' => $createdUsers['Ahmad Fauzan']->id,
            'student_name' => 'Ahmad Fauzan',
            'role_name' => 'Ketua Tim & Mobile Dev',
        ]);
        ProjectMember::create([
            'project_id' => $proj1->id,
            'user_id' => $createdUsers['Budi Santoso']->id,
            'student_name' => 'Budi Santoso',
            'role_name' => 'AI & Hardware Engineer',
        ]);

        $proj2 = Project::create([
            'owner_id' => $createdUsers['Siti Nurhaliza']->id,
            'owner_name' => 'Siti Nurhaliza',
            'title' => 'E-Health Telemedicine Terintegrasi Faskes Kampus',
            'description' => 'Aplikasi konsultasi kesehatan daring dan rekam medis elektronik mahasiswa yang terhubung langsung dengan poliklinik kampus.',
            'category' => 'Healthcare & Mobile',
            'prodi' => 'Sistem Informasi',
            'poster_url' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
            'member_slots' => 5,
            'filled_slots' => 3,
            'deadline' => '2026-12-15',
            'status' => 'approved',
            'urgency' => 'medium',
            'required_skills' => ['React', 'Business Analysis', 'Golang', 'UI/UX'],
            'target_programs' => ['Sistem Informasi', 'Teknik Informatika'],
        ]);

        ProjectMember::create([
            'project_id' => $proj2->id,
            'user_id' => $createdUsers['Siti Nurhaliza']->id,
            'student_name' => 'Siti Nurhaliza',
            'role_name' => 'Product Owner & Scrum Master',
        ]);

        $proj3 = Project::create([
            'owner_id' => $createdUsers['Dewi Anggraini']->id,
            'owner_name' => 'Dewi Anggraini',
            'title' => 'Platform Pendukung Kesehatan Mental Mahasiswa (MindCare)',
            'description' => 'Platform konseling anonim dengan fitur mood tracking, konseling bersama psikolog kampus, dan komunitas sebaya berbasis gamifikasi.',
            'category' => 'Creative & Social Tech',
            'prodi' => 'Desain Komunikasi Visual',
            'poster_url' => 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800',
            'member_slots' => 4,
            'filled_slots' => 3,
            'deadline' => '2026-12-20',
            'status' => 'approved',
            'urgency' => 'low',
            'required_skills' => ['UI/UX', 'Figma', 'React', 'Node.js'],
            'target_programs' => ['Desain Komunikasi Visual', 'Teknik Informatika', 'Sistem Informasi'],
        ]);

        ProjectMember::create([
            'project_id' => $proj3->id,
            'user_id' => $createdUsers['Dewi Anggraini']->id,
            'student_name' => 'Dewi Anggraini',
            'role_name' => 'Lead UI/UX Designer',
        ]);

        // 4. Seed Competitions
        Competition::create([
            'title' => 'Gemastik XVI 2026 - Divisi UX Design & Smart City',
            'category' => 'UX Design & Software Development',
            'organizer' => 'Puspresnas / Kemendikbudristek',
            'level' => 'Nasional',
            'deadline' => '2026-11-25',
            'status' => 'Buka',
            'target_teams' => 3,
            'registered_teams' => 2,
            'poster_url' => 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800',
            'guidebook_url' => 'https://puspresnas.kemdikbud.go.id/gemastik',
            'description' => 'Kompetisi mahasiswa nasional bidang TIK paling bergengsi di Indonesia. Divisi Smart City dan Desain Pengalaman Pengguna.',
        ]);

        Competition::create([
            'title' => 'LIDM 2026 - Inovasi Teknologi Pembelajaran Digital',
            'category' => 'EdTech & Digital Media',
            'organizer' => 'Balai Pengembangan Talenta Indonesia',
            'level' => 'Nasional',
            'deadline' => '2026-12-05',
            'status' => 'Buka',
            'target_teams' => 2,
            'registered_teams' => 1,
            'poster_url' => 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
            'guidebook_url' => 'https://bpti.kemdikbud.go.id/lidm',
            'description' => 'Lomba Inovasi Digital Mahasiswa berfokus pada media pembelajaran transformatif dan pendidikan inklusif di era AI.',
        ]);

        Competition::create([
            'title' => 'National FinTech UX Hackathon 2026',
            'category' => 'FinTech & Inclusive Design',
            'organizer' => 'Asosiasi FinTech Indonesia & OJK',
            'level' => 'Nasional',
            'deadline' => '2026-12-18',
            'status' => 'Buka',
            'target_teams' => 2,
            'registered_teams' => 2,
            'poster_url' => 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800',
            'guidebook_url' => '#',
            'description' => 'Tantangan merancang antarmuka produk digital inklusif bagi penyandang disabilitas di sektor perbankan.',
        ]);

        // 5. Seed SAW Weights
        SawCriteriaWeight::create([
            'preset_name' => 'Standar Berimbang',
            'skill_match' => 0.30,
            'interest_match' => 0.20,
            'study_program_match' => 0.15,
            'availability' => 0.15,
            'experience' => 0.10,
            'gpa' => 0.10,
        ]);

        // 6. Seed Broadcasts
        Broadcast::create([
            'title' => 'Pengingat Batas Akhir Pembentukan Tim PJBL Semester Ganjil',
            'message' => 'Seluruh mahasiswa yang belum memiliki kelompok diwajibkan segera mengajukan lamaran ke proyek aktif sebelum tanggal 30 November 2026.',
            'target' => 'Semua Mahasiswa',
            'priority' => 'high',
            'sender_name' => 'Dr. Hendra, M.T. (Koordinator PJBL)',
            'read_count' => 68,
        ]);

        Broadcast::create([
            'title' => 'Wajib Verifikasi Portofolio untuk Rekomendasi SAW',
            'message' => 'Mahasiswa dihimbau untuk mengunggah link portofolio resmi agar mendapatkan verifikasi dosen dan nilai maksimal pada kriteria Pengalaman (C5).',
            'target' => 'Mahasiswa Belum Terverifikasi',
            'priority' => 'normal',
            'sender_name' => 'Tim Kemahasiswaan & PJBL',
            'read_count' => 54,
        ]);

        // 7. Seed Activity Logs
        ActivityLog::create([
            'action' => 'Proyek Baru',
            'detail' => 'Kevin Ardiansyah mendaftarkan "AI Agritech"',
            'type' => 'info',
        ]);
        ActivityLog::create([
            'action' => 'Kandidat Bergabung',
            'detail' => 'Nabila Putri bergabung ke "Platform Konseling"',
            'type' => 'success',
        ]);
        ActivityLog::create([
            'action' => 'Peringatan Tim',
            'detail' => 'Proyek "Sistem Cerdas Pemilahan Sampah" kekurangan 2 anggota menjelang deadline',
            'type' => 'warning',
        ]);
        ActivityLog::create([
            'action' => 'Sinkronisasi SIAKAD',
            'detail' => 'Pembaruan data 8 mahasiswa aktif semester ganjil',
            'type' => 'info',
        ]);
    }
}
