@extends('layouts.legal')

@section('title', 'Kebijakan Privasi')

@section('content')
    <div class="doc-category-badge" style="background-color: #ECFDF5; color: #059669; border-color: #A7F3D0;">
        <i data-lucide="shield-check" style="width: 13px; height: 13px;"></i>
        <span>Pelindungan Data Pribadi</span>
    </div>

    <h1 class="doc-title">Kebijakan Privasi Platform TeamMatch</h1>

    <div class="doc-meta">
        <i data-lucide="calendar" style="width: 14px; height: 14px; color: #94A3B8;"></i>
        <span>Terakhir diperbarui: <strong>28 November 2026</strong></span>
        <span style="margin: 0 4px;">•</span>
        <span>Kepatuhan: <strong>UU PDP No. 27 Tahun 2022</strong></span>
    </div>

    <hr class="doc-divider">

    <!-- 1. Pendahuluan -->
    <section class="doc-section">
        <h2>1. Pendahuluan</h2>
        <p>
            Unit Koordinator PJBL di lingkungan <strong>[Nama Perguruan Tinggi / Kampus]</strong> berkomitmen penuh untuk melindungi dan menghormati hak privasi serta kerahasiaan data pribadi seluruh civitas akademika yang menggunakan platform <strong>TeamMatch</strong>.
        </p>
        <p>
            Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, memproses, menyimpan, dan menjaga informasi pribadi Anda sesuai dengan prinsip tata kelola data yang bertanggung jawab serta ketentuan hukum yang berlaku di Indonesia, khususnya <strong>Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)</strong>.
        </p>
    </section>

    <!-- 2. Data yang Dikumpulkan -->
    <section class="doc-section">
        <h2>2. Data Pribadi yang Kami Kumpulkan</h2>
        <p>
            Untuk menjalankan fungsi platform secara optimal, kami mengumpulkan dan mengolah kategori data berikut:
        </p>
        <ul>
            <li><strong>Data Identitas Akademik:</strong> Nama lengkap, Nomor Induk Mahasiswa (NIM), Nomor Induk Pegawai/Dosen (NIP), program studi, jurusan/fakultas, dan angkatan masuk.</li>
            <li><strong>Data Kontak:</strong> Alamat surat elektronik (email) resmi institusi kampus.</li>
            <li><strong>Data Kualifikasi & Profil:</strong> Indeks Prestasi Kumulatif (IPK), keahlian teknis (<em>skills</em>), minat/topik riset, bio perkenalan, serta status ketersediaan komitmen waktu.</li>
            <li><strong>Berkas Portofolio & Luaran:</strong> Berkas dokumen proyek (PDF/DOCX), tautan repositori (GitHub/GitLab/LinkedIn), sertifikat penghargaan, serta foto poster lomba.</li>
            <li><strong>Data Teknis & Log Aktivitas:</strong> Waktu login, riwayat pengajuan kecocokan tim, status verifikasi portofolio, alamat IP, dan log operasional sistem demi keamanan akun.</li>
        </ul>
    </section>

    <!-- 3. Tujuan Penggunaan -->
    <section class="doc-section">
        <h2>3. Tujuan Pemrosesan Data Pribadi</h2>
        <p>Data pribadi Anda diproses secara terbatas untuk kepentingan tridarma perguruan tinggi, meliputi:</p>
        <ol>
            <li><strong>Verifikasi & Autentikasi Pengguna:</strong> Memastikan hanya mahasiswa dan dosen aktif yang memiliki akses resmi ke lingkungan PJBL kampus.</li>
            <li><strong>Rekomendasi Pencocokan Tim Berbasis SPK SAW:</strong> Menghitung matriks normalisasi kriteria kompetensi (r1–r6) secara transparan dan objektif guna mencocokkan profil keahlian mahasiswa dengan kebutuhan lowongan proyek.</li>
            <li><strong>Verifikasi Kelayakan Portofolio:</strong> Memvalidasi rekam jejak prestasi mahasiswa oleh dosen pembina dan admin sistem sebelum dijadikan dasar pembobotan seleksi tim.</li>
            <li><strong>Pelaporan IKU & Akreditasi:</strong> Mengompilasi rekapitulasi keikutsertaan proyek mahasiswa untuk pemenuhan Indikator Kinerja Utama (IKU Perguruan Tinggi) dan akreditasi program studi ke kementerian.</li>
        </ol>
    </section>

    <!-- 4. Dasar Pemrosesan & Persetujuan -->
    <section class="doc-section">
        <h2>4. Dasar Hukum Pemrosesan & Persetujuan</h2>
        <p>
            Pemrosesan data pribadi oleh platform TeamMatch didasarkan pada:
        </p>
        <ul>
            <li><strong>Persetujuan Eksplisit Pengguna:</strong> Persetujuan yang Anda berikan saat masuk (login) dan menggunakan layanan portal.</li>
            <li><strong>Kewajiban Akademik & Kontraktual:</strong> Pelaksanaan kurikulum pembelajaran berbasis proyek (PJBL) yang menjadi bagian wajib dari capaian pembelajaran mata kuliah.</li>
            <li><strong>Kepentingan Sah Institusi:</strong> Menjaga integritas akademik dan pelaporan resmi institusi ke pangkalan data perguruan tinggi.</li>
        </ul>
    </section>

    <!-- 5. Berbagi Data -->
    <section class="doc-section">
        <h2>5. Pembagian & Pengungkapan Data</h2>
        <div class="callout-box" style="border-left-color: #059669; background-color: #F0FDF4;">
            <strong>Prinsip Privasi Utama:</strong> Kami tidak pernah menjual, menyewakan, atau memperdagangkan data pribadi Pengguna kepada pihak ketiga mana pun untuk tujuan komersial atau periklanan.
        </div>
        <p>Data Anda hanya dapat dilihat secara internal oleh:</p>
        <ul>
            <li><strong>Rekan Mahasiswa:</strong> Dalam batasan profil publik (nama, prodi, keahlian, status ketersediaan) untuk keperluan inisiasi dan komunikasi tim proyek.</li>
            <li><strong>Dosen Pembina & Koordinator PJBL:</strong> Untuk keperluan evaluasi tim, bimbingan proyek, dan verifikasi berkas portofolio.</li>
            <li><strong>Pimpinan Akademik Kampus:</strong> Dalam bentuk data agregat (rekapitulasi angka tanpa mengekspos kredensial privat) untuk evaluasi IKU institusi.</li>
        </ul>
    </section>

    <!-- 6. Penyimpanan & Keamanan Data -->
    <section class="doc-section">
        <h2>6. Penyimpanan & Standar Keamanan Data</h2>
        <p>
            Platform TeamMatch menerapkan langkah-langkah keamanan teknis dan organisasi yang ketat, antara lain:
        </p>
        <ul>
            <li>Pengacakan kata sandi menggunakan algoritma <em>Bcrypt hashing</em> yang aman dan tidak dapat dibalik.</li>
            <li>Enkripsi transmisi data menggunakan protokol HTTPS/TLS modern.</li>
            <li>Pembatasan hak akses berbasis peran (<em>Role-Based Access Control / RBAC</em>) antara Mahasiswa dan Admin.</li>
            <li>Perlindungan server dengan <em>rate limiting</em> untuk mencegah serangan brute force dan akses tanpa izin.</li>
        </ul>
    </section>

    <!-- 7. Retensi Data -->
    <section class="doc-section">
        <h2>7. Retensi & Penyimpanan Data</h2>
        <p>
            Data pribadi akan disimpan selama Pengguna berstatus aktif sebagai mahasiswa di <strong>[Nama Perguruan Tinggi / Kampus]</strong> dan selama dokumen portofolio diperlukan untuk arsip akreditasi program studi. Data akun yang telah non-aktif atau telah lulus akan diarsipkan sesuai regulasi retensi arsip akademik universitas.
        </p>
    </section>

    <!-- 8. Hak Pengguna (UU PDP) -->
    <section class="doc-section">
        <h2>8. Hak-Hak Pengguna Berdasarkan UU PDP</h2>
        <p>Sesuai dengan ketentuan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, Anda berhak untuk:</p>
        <ul>
            <li><strong>Hak Akses:</strong> Melihat dan memperoleh salinan informasi profil serta data portofolio yang tersimpan di platform.</li>
            <li><strong>Hak Koreksi:</strong> Memperbarui atau membetulkan data profil, tautan eksternal, dan keahlian melalui fitur <em>Edit Profil</em>.</li>
            <li><strong>Hak Penarikan Persetujuan:</strong> Menarik kembali portofolio yang diajukan selama belum diverifikasi atau disetujui dalam proyek resmi.</li>
            <li><strong>Hak Pengaduan:</strong> Menyampaikan pengaduan kepada Unit Koordinator apabila mendapati adanya ketidaksesuaian pemrosesan data.</li>
        </ul>
    </section>

    <!-- 9. Cookie & Pengelolaan Sesi -->
    <section class="doc-section">
        <h2>9. Cookie & Pengelolaan Sesi</h2>
        <p>
            Platform TeamMatch hanya menggunakan <em>first-party cookies</em> dan token sesi yang bersifat esensial (seperti token CSRF dan pengingat login sesi) untuk menjaga autentikasi Anda tetap aman selama berselancar di dalam sistem. Kami tidak menggunakan cookie pelacak pihak ketiga (<em>third-party tracking cookies</em>).
        </p>
    </section>

    <!-- 10. Perubahan Kebijakan -->
    <section class="doc-section">
        <h2>10. Perubahan Kebijakan Privasi</h2>
        <p>
            Kebijakan Privasi ini dapat ditinjau dan diperbarui secara berkala. Segala perubahan akan diumumkan secara transparan pada halaman ini dengan mencantumkan tanggal revisi terbaru di bagian atas dokumen.
        </p>
    </section>

    <!-- 11. Kontak Pejabat Pelindungan Data -->
    <section class="doc-section">
        <h2>11. Kontak Tim Pelindungan Data</h2>
        <p>
            Untuk mengajukan pertanyaan, permintaan hak akses data, atau masukan mengenai Kebijakan Privasi ini, silakan menghubungi:
        </p>
        <ul>
            <li><strong>Koordinator:</strong> Unit Pengelola & Pelindungan Data PJBL Kampus</li>
            <li><strong>Institusi:</strong> <strong>[Nama Perguruan Tinggi / Kampus]</strong></li>
            <li><strong>Surat Elektronik:</strong> <a href="mailto:privacy-pjbl@kampus.ac.id" class="cross-link">privacy-pjbl@kampus.ac.id</a></li>
        </ul>
    </section>
@endsection

@section('cross_link')
    <span>Pelajari aturan penggunaan platform kami di: <a href="{{ route('terms') }}" class="cross-link">Ketentuan Layanan &rarr;</a></span>
@endsection
