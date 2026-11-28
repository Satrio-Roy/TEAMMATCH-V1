@extends('layouts.legal')

@section('title', 'Ketentuan Layanan')

@section('content')
    <div class="doc-category-badge">
        <i data-lucide="file-text" style="width: 13px; height: 13px;"></i>
        <span>Dokumen Resmi Tata Kelola</span>
    </div>

    <h1 class="doc-title">Ketentuan Layanan Platform TeamMatch</h1>

    <div class="doc-meta">
        <i data-lucide="calendar" style="width: 14px; height: 14px; color: #94A3B8;"></i>
        <span>Terakhir diperbarui: <strong>28 November 2026</strong></span>
        <span style="margin: 0 4px;">•</span>
        <span>Versi Dokumen: <strong>2.1 (Resmi)</strong></span>
    </div>

    <hr class="doc-divider">

    <!-- 1. Pendahuluan -->
    <section class="doc-section">
        <h2>1. Pendahuluan & Penerimaan Ketentuan</h2>
        <p>
            Selamat datang di <strong>TeamMatch</strong>, platform cerdas kolaborasi dan tata kelola Proyek Berbasis Pembelajaran (<em>Project-Based Learning / PJBL</em>) bagi civitas akademika di lingkungan <strong>[Nama Perguruan Tinggi / Kampus]</strong>.
        </p>
        <p>
            Dengan mengakses, mendaftarkan diri, atau masuk ke dalam platform TeamMatch, Anda menyatakan telah membaca, memahami, dan menyetujui untuk terikat secara sah oleh seluruh Ketentuan Layanan ini, serta <a href="{{ route('privacy') }}" class="cross-link">Kebijakan Privasi</a> kami. Jika Anda tidak menyetujui bagian mana pun dari ketentuan ini, Anda tidak diperkenankan untuk menggunakan layanan platform TeamMatch.
        </p>
    </section>

    <!-- 2. Definisi -->
    <section class="doc-section">
        <h2>2. Definisi Operasional</h2>
        <p>Dalam dokumen Ketentuan Layanan ini, istilah-istilah berikut memiliki arti sebagaimana didefinisikan di bawah ini:</p>
        <ul>
            <li><strong>Platform:</strong> Seluruh sistem web, aplikasi, basis data, dan antarmuka pemrograman (API) yang dikelola di bawah merek dan domain TeamMatch.</li>
            <li><strong>Pengguna:</strong> Setiap individu terdaftar yang memiliki hak akses resmi ke dalam platform, baik Mahasiswa maupun Dosen/Administrator.</li>
            <li><strong>Mahasiswa:</strong> Pengguna terdaftar dengan Nomor Induk Mahasiswa (NIM) resmi yang berpartisipasi dalam pembentukan tim, pengunggahan portofolio, dan pengerjaan proyek PJBL.</li>
            <li><strong>Dosen / Administrator:</strong> Pendidik atau staf resmi yang ditunjuk oleh Unit Koordinator PJBL Kampus untuk melakukan supervisi proyek, moderasi konten, penilaian, serta verifikasi portofolio.</li>
            <li><strong>Proyek PJBL:</strong> Inisiatif tugas, riset terapan, atau proyek lomba mandiri/kelompok yang diunggah dan dijalankan dalam kerangka pembelajaran kolaboratif.</li>
            <li><strong>Sistem SPK SAW:</strong> Sistem Pendukung Keputusan menggunakan algoritma <em>Simple Additive Weighting</em> baku untuk menyajikan rekomendasi kecocokan anggota tim berdasarkan kriteria kompetensi, keahlian, minat, komitmen waktu, dan portofolio.</li>
        </ul>
    </section>

    <!-- 3. Akun & Keamanan -->
    <section class="doc-section">
        <h2>3. Pendaftaran Akun, Keaslian Data & Keamanan</h2>
        <p>
            Setiap Pengguna bertanggung jawab penuh atas kerahasiaan kredensial akun mereka (alamat email kampus dan kata sandi). Seluruh aktivitas yang terjadi di bawah akun Pengguna merupakan tanggung jawab hukum pemilik akun bersangkutan.
        </p>
        <ul>
            <li>Pengguna wajib memberikan informasi yang akurat, mutakhir, dan benar, termasuk data profil, program studi, angkatan, IPK, serta riwayat keahlian.</li>
            <li>Dilarang keras memindahtangankan, menjual, atau meminjamkan akun kepada pihak lain mana pun di luar pemilik NIM/NIP terdaftar.</li>
            <li>Pengguna wajib segera memberitahukan Unit Koordinator PJBL apabila mencurigai adanya akses tanpa izin atau insiden keamanan pada akunnya.</li>
        </ul>
    </section>

    <!-- 4. Penggunaan Platform -->
    <section class="doc-section">
        <h2>4. Penggunaan Platform & Pembentukan Tim</h2>
        <p>
            Platform TeamMatch ditujukan secara eksklusif untuk mendukung kegiatan akademik, pembentukan tim proyek, persiapan lomba ilmiah, dan peningkatan Indikator Kinerja Utama (IKU) Perguruan Tinggi.
        </p>
        <p>
            Fitur rekomendasi kecocokan berbasis SPK SAW disajikan sebagai alat bantu analitis dan transparansi pemilihan anggota tim. Keputusan akhir perekrutan atau penerimaan anggota tim tetap berada di tangan Ketua Proyek dan Dosen Pembina terkait.
        </p>
    </section>

    <!-- 5. Konten Pengguna & Verifikasi Portofolio -->
    <section class="doc-section">
        <h2>5. Konten Pengguna & Verifikasi Portofolio</h2>
        <p>
            Pengguna dapat mengunggah berkas portofolio, sertifikat kejuaraan, resume proyek, pamflet lomba, dan tautan repositori ke dalam sistem. Terkait konten tersebut:
        </p>
        <ul>
            <li>Pengguna menjamin bahwa berkas dan sertifikat yang diunggah adalah otentik, milik sendiri, dan bukan hasil fabrikasi data atau pemalsuan prestasi.</li>
            <li>Setiap portofolio yang diajukan untuk meningkatkan skor bobot rekomendasi (Kriteria C5 SAW) tunduk pada proses <strong>Verifikasi & ACC</strong> oleh Administrator dan Dosen Pembina PJBL.</li>
            <li>Administrator berhak menolak, menandai revisi, atau menghapus portofolio yang dinilai tidak sah, meragukan, atau melanggar etika akademik.</li>
        </ul>
    </section>

    <!-- 6. Larangan Penggunaan -->
    <section class="doc-section">
        <h2>6. Larangan & Pelanggaran Sistem</h2>
        <p>Selama menggunakan platform TeamMatch, Pengguna dilarang keras untuk:</p>
        <ul>
            <li>Mengunggah berkas yang mengandung virus, malware, script jahat, atau materi berbahaya lainnya.</li>
            <li>Melakukan tindakan peretasan, manipulasi request (seperti SQL injection, XSS), pemalsuan identitas (<em>identity spoofing</em>), atau upaya pembobolan sistem lainnya.</li>
            <li>Mengunggah materi pornografi, ujaran kebencian, perjudian, materi SARA, atau konten yang melanggar peraturan perundang-undangan di Republik Indonesia.</li>
            <li>Melakukan plagiarisme karya proyek milik mahasiswa atau pihak lain tanpa atribusi hak cipta yang sah.</li>
            <li>Menyalahgunakan fitur platform untuk tujuan komersial pribadi yang tidak berkaitan dengan proyek PJBL akademik.</li>
        </ul>
        <div class="callout-box">
            <strong>Peringatan Pelanggaran:</strong> Pelanggaran terhadap poin larangan dapat mengakibatkan pembekuan akun seketika, pembatalan nilai proyek PJBL, hingga pelaporan ke Komisi Etik dan Disiplin Kemahasiswaan <strong>[Nama Perguruan Tinggi / Kampus]</strong>.
        </div>
    </section>

    <!-- 7. Hak Kekayaan Intelektual -->
    <section class="doc-section">
        <h2>7. Hak Kekayaan Intelektual (HAKI)</h2>
        <p>
            Hak cipta atas produk, kode sumber, laporan luaran, dan inovasi yang dihasilkan dalam Proyek PJBL tetap menjadi milik Mahasiswa pembuat karya, dengan atribusi pembimbingan kepada Dosen Pembina sesuai pedoman akademik kampus.
        </p>
        <p>
            Dengan mengunggah konten ke platform TeamMatch, Pengguna memberikan lisensi non-eksklusif dan bebas royalti kepada institusi kampus untuk mendokumentasikan, menampilkan, dan mengekspor rekapitulasi data proyek demi kebutuhan akreditasi program studi dan pemenuhan pelaporan IKU Kemendiktisaintek.
        </p>
    </section>

    <!-- 8. Penghentian Akun -->
    <section class="doc-section">
        <h2>8. Penangguhan & Penghentian Akun</h2>
        <p>
            Unit Pengelola berhak sewaktu-waktu menangguhkan sementara atau menghentikan permanen akses Pengguna terhadap akun TeamMatch apabila Pengguna terbukti melanggar Ketentuan Layanan ini, berstatus non-aktif di pangkalan data SIAKAD, atau telah menyelesaikan masa studi (kelulusan).
        </p>
    </section>

    <!-- 9. Batasan Tanggung Jawab -->
    <section class="doc-section">
        <h2>9. Batasan Tanggung Jawab</h2>
        <p>
            Platform TeamMatch disediakan berdasarkan asas <em>"sebagaimana adanya"</em> (as-is). Pengelola berupaya maksimal menjaga ketersediaan sistem selama 24/7, namun tidak menjamin bahwa operasional sistem akan bebas sepenuhnya dari gangguan teknis berkala, perawatan server terencana, atau keadaan kahar (<em>force majeure</em>).
        </p>
    </section>

    <!-- 10. Perubahan Ketentuan -->
    <section class="doc-section">
        <h2>10. Perubahan & Pembaruan Ketentuan</h2>
        <p>
            Pengelola berhak memperbarui Ketentuan Layanan ini sewaktu-waktu untuk menyesuaikan regulasi kampus atau hukum yang berlaku. Pembaruan yang signifikan akan diberitahukan melalui notifikasi pada platform atau tanggal revisi dokumen di bagian atas halaman ini.
        </p>
    </section>

    <!-- 11. Kontak & Bantuan -->
    <section class="doc-section">
        <h2>11. Kontak & Layanan Pengaduan</h2>
        <p>
            Apabila Anda memiliki pertanyaan, keberatan, atau membutuhkan informasi lebih lanjut mengenai Ketentuan Layanan ini, silakan menghubungi kami melalui:
        </p>
        <ul>
            <li><strong>Unit Pengelola:</strong> Unit Koordinator PJBL Kampus — <strong>[Nama Perguruan Tinggi / Kampus]</strong></li>
            <li><strong>Surat Elektronik:</strong> <a href="mailto:pjbl-support@kampus.ac.id" class="cross-link">pjbl-support@kampus.ac.id</a></li>
            <li><strong>Lokasi Kantor:</strong> Gedung Layanan Akademik & Kemahasiswaan Terpadu Lantai 2, Kampus Terpadu.</li>
        </ul>
    </section>
@endsection

@section('cross_link')
    <span>Pelajari juga bagaimana data Anda dilindungi di: <a href="{{ route('privacy') }}" class="cross-link">Kebijakan Privasi &rarr;</a></span>
@endsection
