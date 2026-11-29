<div style="padding: 10px 0 50px; font-family: 'Inter', system-ui, sans-serif;">
    <!-- 0. Tombol Pojok Kanan Atas: Informasi Sandi & Badge Keamanan -->
    <div style="display: flex; justify-content: flex-end; margin-bottom: 12px;">
        <button
            type="button"
            id="openPasswordModalBtn"
            onclick="openPasswordModal()"
            style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; background: #FFFFFF; border: 1px solid #E5E9F2; border-radius: 8px; font-size: 11.5px; font-weight: 600; color: #475569; cursor: pointer; box-shadow: 0 1px 3px rgba(0,0,0,0.03); transition: all 0.15s ease;"
            onmouseenter="this.style.borderColor='#CBD5E1'; this.style.backgroundColor='#F8FAFC';"
            onmouseleave="this.style.borderColor='#E5E9F2'; this.style.backgroundColor='#FFFFFF';"
        >
            <i data-lucide="key" style="width: 13px; height: 13px; color: #64748B;"></i>
            <span>Informasi Sandi</span>
            <span style="font-size: 10px; font-weight: 500; color: #94A3B8; background: #F1F5F9; padding: 1px 6px; border-radius: 4px; margin-left: 2px;">
                Keamanan
            </span>
        </button>
    </div>

    <!-- 1. KARTU HEADER PROFIL -->
    <div
        style="background: #FFFFFF; border-radius: 14px; border: 1px solid #E5E9F2; box-shadow: 0 4px 16px -2px rgba(15, 23, 42, 0.04); padding: 22px 24px; margin-bottom: 16px;"
    >
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
            <!-- Kiri: Foto Profil & Identitas -->
            <div style="display: flex; align-items: center; gap: 20px;">
                <!-- Foto Profil Bulat dengan Border Kuning/Emas Tebal -->
                <div style="position: relative; flex-shrink: 0;">
                    <img
                        src="{{ $currentStudent->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                        alt="{{ $currentStudent->name }}"
                        style="width: 68px; height: 68px; border-radius: 50%; object-fit: cover; border: 3px solid #F5B800; display: block; box-shadow: 0 2px 8px rgba(245, 184, 0, 0.25);"
                    />
                </div>

                <!-- Info Identitas Mahasiswa -->
                <div>
                    <!-- Nama & Badges -->
                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                        <h2 style="font-size: 20px; font-weight: 800; color: #0F172A; letter-spacing: -0.3px; margin: 0;">
                            {{ $currentStudent->name }}
                        </h2>

                        <!-- Badge Status Waktu: Merah Muda jika Sibuk, Hijau/Kuning jika Tersedia/Terbatas -->
                        @php
                            $isSibuk = strtolower(trim($currentStudent->availability ?? '')) === 'sibuk';
                            $isTerbatas = strtolower(trim($currentStudent->availability ?? '')) === 'terbatas';
                        @endphp
                        <span
                            style="display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; line-height: 1.2;
                            @if($isSibuk)
                                background-color: #FEE2E2; color: #DC2626; border: 1px solid #FECACA;
                            @elseif($isTerbatas)
                                background-color: #FEF3C7; color: #D97706; border: 1px solid #FDE68A;
                            @else
                                background-color: #DCFCE7; color: #16A34A; border: 1px solid #BBF7D0;
                            @endif"
                        >
                            <i data-lucide="clock" style="width: 11px; height: 11px;"></i>
                            <span>{{ $currentStudent->availability ?? 'Tersedia' }}</span>
                        </span>

                        <!-- Badge Status Tim: Biru Muda jika Ketua Tim, Hijau jika Anggota, Oranye jika Belum Ada -->
                        <span
                            style="display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; line-height: 1.2;
                            @if($currentStudent->status_team === 'Ketua Tim')
                                background-color: #DBEAFE; color: #2563EB; border: 1px solid #BFDBFE;
                            @elseif($currentStudent->status_team === 'Anggota Tim')
                                background-color: #DCFCE7; color: #16A34A; border: 1px solid #BBF7D0;
                            @else
                                background-color: #FEF3C7; color: #D97706; border: 1px solid #FDE68A;
                            @endif"
                        >
                            <span>{{ $currentStudent->status_team ?? 'Belum Ada Tim' }}</span>
                        </span>
                    </div>

                    <!-- Baris Info: NIM & Program Studi -->
                    <div style="font-size: 12px; color: #64748B; margin-top: 5px;">
                        NIM: <strong style="color: #0F172A; font-weight: 700;">{{ $currentStudent->nim }}</strong> • Program Studi <strong style="color: #0F172A; font-weight: 700;">{{ $currentStudent->prodi }}</strong> (Angkatan {{ $currentStudent->cohort }})
                    </div>

                    <!-- Baris Info: IPK & Email -->
                    <div style="font-size: 12px; color: #64748B; margin-top: 3px;">
                        IPK: <strong style="color: #2563EB; font-weight: 800;">{{ number_format($currentStudent->gpa, 2) }}</strong> • Email: {{ $currentStudent->email ?? 'student@ac.id' }}
                    </div>
                </div>
            </div>

            <!-- Kanan: Tombol Edit Profil Mahasiswa -->
            <button
                type="button"
                wire:click="openEditProfileModal"
                style="display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; font-size: 12px; font-weight: 600; color: #1E293B; cursor: pointer; transition: all 0.15s ease;"
                onmouseenter="this.style.backgroundColor='#F8FAFC'; this.style.borderColor='#CBD5E1';"
                onmouseleave="this.style.backgroundColor='#FFFFFF'; this.style.borderColor='#E2E8F0';"
            >
                <i data-lucide="edit-3" style="width: 14px; height: 14px; color: #475569;"></i>
                <span>Edit Profil Mahasiswa</span>
            </button>
        </div>
    </div>

    <!-- 2. TAB NAVIGASI & TOMBOL TERSIMPAN -->
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
        <!-- Tab Kiri -->
        <div style="display: flex; align-items: center; gap: 8px;">
            <!-- Tab 1: Tentang & Keahlian -->
            <button
                type="button"
                wire:click="setProfileSubTab('about')"
                style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 8px; border: none; font-size: 12.5px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;
                background-color: {{ $profileSubTab === 'about' ? '#2563EB' : 'transparent' }};
                color: {{ $profileSubTab === 'about' ? '#FFFFFF' : '#64748B' }};"
                @if($profileSubTab !== 'about')
                    onmouseenter="this.style.backgroundColor='#F1F5F9';"
                    onmouseleave="this.style.backgroundColor='transparent';"
                @endif
            >
                <i data-lucide="user" style="width: 14px; height: 14px;"></i>
                <span>Tentang & Keahlian</span>
            </button>

            <!-- Tab 2: Portofolio & Sertifikat (Jumlah) -->
            @php
                $portoCount = count($currentStudent->portfolio_items ?? []);
            @endphp
            <button
                type="button"
                wire:click="setProfileSubTab('portfolio')"
                style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 8px; border: none; font-size: 12.5px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;
                background-color: {{ $profileSubTab === 'portfolio' ? '#2563EB' : 'transparent' }};
                color: {{ $profileSubTab === 'portfolio' ? '#FFFFFF' : '#64748B' }};"
                @if($profileSubTab !== 'portfolio')
                    onmouseenter="this.style.backgroundColor='#F1F5F9';"
                    onmouseleave="this.style.backgroundColor='transparent';"
                @endif
            >
                <i data-lucide="file-text" style="width: 14px; height: 14px;"></i>
                <span>Portofolio & Sertifikat ({{ $portoCount }})</span>
            </button>
        </div>

        <!-- Tombol Kanan: Tersimpan (Bookmark) -->
        <button
            type="button"
            wire:click="setProfileSubTab('saved')"
            style="display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; font-size: 12px; font-weight: 600; color: #475569; cursor: pointer; transition: all 0.15s ease;"
            onmouseenter="this.style.backgroundColor='#F8FAFC'; this.style.borderColor='#CBD5E1';"
            onmouseleave="this.style.backgroundColor='#FFFFFF'; this.style.borderColor='#E2E8F0';"
        >
            <i data-lucide="bookmark" style="width: 14px; height: 14px; color: #64748B;"></i>
            <span>Tersimpan</span>
        </button>
    </div>

    <!-- 3. KONTEN TAB TENTANG & KEAHLIAN -->
    @if($profileSubTab === 'about' || $profileSubTab === 'saved')
        <div style="display: flex; flex-direction: column; gap: 16px;">
            <!-- KARTU 1: Bio & Deskripsi Diri -->
            <div style="background: #FFFFFF; border-radius: 12px; border: 1px solid #E5E9F2; box-shadow: 0 2px 8px -1px rgba(15, 23, 42, 0.03); padding: 18px 20px;">
                <h3 style="font-size: 13.5px; font-weight: 700; color: #0F172A; margin: 0 0 8px 0;">
                    Bio & Deskripsi Diri
                </h3>
                <p style="font-size: 12.5px; color: #64748B; line-height: 1.65; margin: 0;">
                    {{ $currentStudent->bio ?? 'Belum ada bio perkenalan diri. Klik Edit Profil Mahasiswa untuk melengkapi.' }}
                </p>
            </div>

            <!-- KARTU 2: Keahlian Utama (Technical Skills) -->
            <div style="background: #FFFFFF; border-radius: 12px; border: 1px solid #E5E9F2; box-shadow: 0 2px 8px -1px rgba(15, 23, 42, 0.03); padding: 18px 20px;">
                <h3 style="font-size: 13.5px; font-weight: 700; color: #0F172A; margin: 0 0 10px 0;">
                    Keahlian Utama (Technical Skills)
                </h3>
                <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                    @forelse($currentStudent->skills ?? [] as $sk)
                        <span style="display: inline-block; padding: 4px 10px; background-color: #EAF1FF; color: #2563EB; border: 1px solid #BFDBFE; border-radius: 6px; font-size: 11.5px; font-weight: 600;">
                            {{ $sk }}
                        </span>
                    @empty
                        <span style="font-size: 12px; color: #94A3B8;">Belum ada keahlian ditambahkan.</span>
                    @endforelse
                </div>
            </div>

            <!-- KARTU 3: Tautan Eksternal & Jejaring Profesional -->
            @php
                $externalLinks = $currentStudent->portfolio_links ?? [];
                // Sort/separate long document/pdf links vs short links (GitHub, LinkedIn)
                $longLinks = [];
                $shortLinks = [];
                foreach ($externalLinks as $link) {
                    if (str_contains(strtolower($link), '.pdf') || strlen($link) > 60) {
                        $longLinks[] = $link;
                    } else {
                        $shortLinks[] = $link;
                    }
                }
            @endphp
            <div style="background: #FFFFFF; border-radius: 12px; border: 1px solid #E5E9F2; box-shadow: 0 2px 8px -1px rgba(15, 23, 42, 0.03); padding: 18px 20px;">
                <h3 style="font-size: 13.5px; font-weight: 700; color: #0F172A; margin: 0 0 12px 0;">
                    Tautan Eksternal & Jejaring Profesional
                </h3>

                @if(empty($externalLinks))
                    <p style="font-size: 12px; color: #94A3B8; margin: 0;">
                        Belum ada tautan eksternal yang dicantumkan.
                    </p>
                @else
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <!-- Tautan Panjang (Full Width per Pill) -->
                        @foreach($longLinks as $link)
                            <a
                                href="{{ $link }}"
                                target="_blank"
                                rel="noopener noreferrer"
                                style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; text-decoration: none; color: #475569; font-size: 11.5px; font-family: monospace, Courier, sans-serif; transition: all 0.15s ease;"
                                onmouseenter="this.style.borderColor='#CBD5E1'; this.style.backgroundColor='#F8FAFC';"
                                onmouseleave="this.style.borderColor='#E2E8F0'; this.style.backgroundColor='#FFFFFF';"
                            >
                                <div style="display: flex; align-items: center; gap: 8px; min-width: 0;">
                                    <i data-lucide="globe" style="width: 14px; height: 14px; color: #64748B; flex-shrink: 0;"></i>
                                    <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                        {{ $link }}
                                    </span>
                                </div>
                                <i data-lucide="external-link" style="width: 12px; height: 12px; color: #94A3B8; flex-shrink: 0;"></i>
                            </a>
                        @endforeach

                        <!-- Tautan Pendek (Berdampingan dalam flex-wrap) -->
                        @if(!empty($shortLinks))
                            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                @foreach($shortLinks as $link)
                                    <a
                                        href="{{ $link }}"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style="display: inline-flex; align-items: center; gap: 8px; padding: 7px 12px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; text-decoration: none; color: #475569; font-size: 11.5px; font-family: monospace, Courier, sans-serif; transition: all 0.15s ease;"
                                        onmouseenter="this.style.borderColor='#CBD5E1'; this.style.backgroundColor='#F8FAFC';"
                                        onmouseleave="this.style.borderColor='#E2E8F0'; this.style.backgroundColor='#FFFFFF';"
                                    >
                                        <i data-lucide="globe" style="width: 14px; height: 14px; color: #64748B; flex-shrink: 0;"></i>
                                        <span>{{ $link }}</span>
                                        <i data-lucide="external-link" style="width: 12px; height: 12px; color: #94A3B8;"></i>
                                    </a>
                                @endforeach
                            </div>
                        @endif
                    </div>
                @endif
            </div>

            <!-- Proyek Disimpan jika Tab 'saved' aktif -->
            @if($profileSubTab === 'saved')
                <div style="background: #FFFFFF; border-radius: 12px; border: 1px solid #E5E9F2; box-shadow: 0 2px 8px -1px rgba(15, 23, 42, 0.03); padding: 18px 20px; margin-top: 4px;">
                    <h3 style="font-size: 13.5px; font-weight: 700; color: #0F172A; margin: 0 0 10px 0;">
                        Lowongan Proyek yang Disimpan ({{ $bookmarkedProjects->count() }})
                    </h3>
                    @if($bookmarkedProjects->isEmpty())
                        <p style="font-size: 12px; color: #94A3B8; margin: 0;">
                            Belum ada proyek yang Anda simpan. Buka menu Jelajah Proyek untuk menemukan dan menyimpan proyek favorit.
                        </p>
                    @else
                        <div class="projects-grid">
                            @foreach($bookmarkedProjects as $proj)
                                <div style="padding: 12px; border-radius: 8px; border: 1px solid #E2E8F0; background-color: #F8FAFC;">
                                    <span style="display: inline-block; padding: 2px 6px; background-color: #E0F2FE; color: #0284C7; font-size: 10px; font-weight: 700; border-radius: 4px; margin-bottom: 4px;">
                                        {{ $proj->category }}
                                    </span>
                                    <h4 style="font-size: 13px; font-weight: 700; color: #0F172A; margin: 0 0 4px 0;">
                                        {{ $proj->title }}
                                    </h4>
                                    <div style="font-size: 11px; color: #64748B; margin-bottom: 8px;">
                                        Inisiator: {{ $proj->owner_name }}
                                    </div>
                                    <button
                                        type="button"
                                        wire:click="openProjectDetail('{{ $proj->id }}')"
                                        style="width: 100%; padding: 5px 10px; border-radius: 6px; border: 1px solid #CBD5E1; background: #FFFFFF; font-size: 11px; font-weight: 600; color: #0F172A; cursor: pointer;"
                                    >
                                        Lihat Detail Lowongan
                                    </button>
                                </div>
                            @endforeach
                        </div>
                    @endif
                </div>
            @endif
        </div>
    @else
        <!-- KONTEN TAB PORTOFOLIO & SERTIFIKAT -->
        <div>
            @php
                $portfolioItems = $currentStudent->portfolio_items ?? [];
            @endphp
            @if(empty($portfolioItems) || count($portfolioItems) === 0)
                <div style="background: #FFFFFF; border-radius: 12px; border: 1px solid #E5E9F2; padding: 48px 24px; text-align: center;">
                    <div style="width: 44px; height: 44px; border-radius: 50%; background: #EFF6FF; color: #2563EB; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
                        <i data-lucide="file-text" style="width: 20px; height: 20px;"></i>
                    </div>
                    <h3 style="font-size: 15px; font-weight: 700; color: #0F172A; margin: 0 0 4px 0;">
                        Belum Ada Portofolio Tersimpan
                    </h3>
                    <p style="font-size: 12.5px; color: #64748B; margin: 0;">
                        Unggah bukti sertifikat atau tautan berkas proyek untuk memperkuat rekomendasi SPK SAW.
                    </p>
                </div>
            @else
                <div class="projects-grid">
                    @foreach($portfolioItems as $item)
                        <div style="background: #FFFFFF; border-radius: 12px; border: 1px solid #E5E9F2; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 2px 8px -1px rgba(15, 23, 42, 0.03);">
                            <div>
                                @if(!empty($item['imageUrl']))
                                    <div
                                        wire:click="openCertificateModal('{{ $item['id'] }}')"
                                        style="height: 150px; overflow: hidden; position: relative; cursor: pointer; background: #0F172A;"
                                    >
                                        <img src="{{ $item['imageUrl'] }}" alt="{{ $item['title'] }}" style="width: 100%; height: 100%; object-fit: cover;" />
                                        <div style="position: absolute; bottom: 8px; right: 8px; background: rgba(0,0,0,0.65); color: #FFF; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">
                                            Klik Perbesar
                                        </div>
                                    </div>
                                @endif

                                <div style="padding: 16px;">
                                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                                        <span style="font-size: 10px; font-weight: 700; background: #EAF1FF; color: #2563EB; padding: 2px 6px; border-radius: 4px;">
                                            Sertifikat Prestasi
                                        </span>
                                        <span style="font-size: 10.5px; color: #94A3B8;">{{ $item['date'] ?? '' }}</span>
                                    </div>
                                    <h4 style="font-size: 14px; font-weight: 700; color: #0F172A; margin: 0 0 6px 0; line-height: 1.35;">
                                        {{ $item['title'] }}
                                    </h4>
                                    <p style="font-size: 12px; color: #64748B; line-height: 1.45; margin: 0;">
                                        {{ $item['description'] ?? '' }}
                                    </p>
                                </div>
                            </div>

                            <div style="padding: 10px 16px; border-top: 1px solid #F1F5F9; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
                                @if(!empty($item['link']))
                                    <a
                                        href="{{ $item['link'] }}"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style="display: inline-flex; align-items: center; gap: 4px; font-size: 11px; color: #2563EB; text-decoration: none; font-weight: 600;"
                                    >
                                        <i data-lucide="external-link" style="width: 12px; height: 12px;"></i>
                                        <span>Buka Berkas</span>
                                    </a>
                                @endif
                                <button
                                    type="button"
                                    wire:click="openCertificateModal('{{ $item['id'] }}')"
                                    style="padding: 5px 12px; border-radius: 6px; background-color: #2563EB; color: #FFFFFF; font-size: 11px; font-weight: 600; border: none; cursor: pointer; margin-left: auto;"
                                >
                                    Lihat Sertifikat
                                </button>
                            </div>
                        </div>
                    @endforeach
                </div>
            @endif
        </div>
    @endif
</div>

<!-- ================= MODAL: KEAMANAN AKUN & GANTI KATA SANDI ================= -->
<div
    id="passwordChangeModalOverlay"
    role="dialog"
    aria-modal="true"
    aria-labelledby="passwordModalTitle"
    style="display: none; position: fixed; inset: 0; z-index: 9999; background: rgba(15, 23, 42, 0.65); backdrop-filter: blur(6px); align-items: center; justify-content: center; padding: 16px; opacity: 0; transition: opacity 0.2s ease;"
    onclick="handleModalBackdropClick(event)"
>
    <div
        id="passwordChangeModalCard"
        style="width: 100%; max-width: 380px; background: #FFFFFF; border-radius: 14px; box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(15, 23, 42, 0.08); overflow: hidden; transform: scale(0.95); transition: transform 0.2s ease; display: flex; flex-direction: column;"
        onclick="event.stopPropagation()"
    >
        <!-- Modal Header -->
        <div style="padding: 18px 20px 14px; border-bottom: 1px solid #F1F5F9; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;">
            <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 38px; height: 38px; border-radius: 10px; background-color: #E3EEFF; display: flex; align-items: center; justify-content: center; color: #2563EB; flex-shrink: 0;">
                    <i data-lucide="shield-check" style="width: 20px; height: 20px; stroke-width: 2.2;"></i>
                </div>
                <div>
                    <h3 id="passwordModalTitle" style="font-size: 14.5px; font-weight: 700; color: #0F172A; margin: 0; line-height: 1.3;">
                        Keamanan Akun & Ganti Kata Sandi
                    </h3>
                    <p style="font-size: 11px; color: #64748B; margin: 2px 0 0 0; line-height: 1.3;">
                        Perbarui kata sandi akun mahasiswa Anda secara berkala.
                    </p>
                </div>
            </div>

            <!-- Close Button -->
            <button
                type="button"
                onclick="closePasswordModal()"
                title="Tutup Modal"
                style="width: 28px; height: 28px; border-radius: 6px; border: none; background: transparent; color: #94A3B8; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s ease;"
                onmouseenter="this.style.backgroundColor='#F1F5F9'; this.style.color='#0F172A';"
                onmouseleave="this.style.backgroundColor='transparent'; this.style.color='#94A3B8';"
            >
                <i data-lucide="x" style="width: 16px; height: 16px;"></i>
            </button>
        </div>

        <!-- Modal Form Body -->
        <form id="passwordChangeForm" onsubmit="handlePasswordSubmit(event)" style="margin: 0; display: flex; flex-direction: column;">
            <div style="padding: 18px 20px; display: flex; flex-direction: column; gap: 14px;">
                <!-- Global Error Message Box -->
                <div id="pwdGlobalError" style="display: none; padding: 8px 12px; background-color: #FEF2F2; border: 1px solid #FECACA; border-radius: 8px; font-size: 11.5px; color: #DC2626; line-height: 1.4;">
                </div>

                <!-- Input 1: Kata Sandi Saat Ini -->
                <div>
                    <label for="current_password" style="display: block; font-size: 11.5px; font-weight: 600; color: #0F172A; margin-bottom: 5px;">
                        Kata Sandi Saat Ini <span style="color: #EF4444;">*</span>
                    </label>
                    <div style="position: relative;">
                        <input
                            type="password"
                            id="current_password"
                            name="current_password"
                            required
                            autocomplete="current-password"
                            placeholder="Masukkan kata sandi lama"
                            class="pwd-modal-input"
                            oninput="clearFieldError('current_password')"
                            style="width: 100%; height: 36px; padding: 0 36px 0 12px; border-radius: 8px; border: 1px solid #CBD5E1; font-size: 12px; color: #0F172A; background-color: #FFFFFF; outline: none; box-sizing: border-box; transition: border-color 0.15s ease, box-shadow 0.15s ease;"
                            onfocus="this.style.borderColor='#2563EB'; this.style.boxShadow='0 0 0 3px rgba(37, 99, 235, 0.18)';"
                            onblur="this.style.borderColor='#CBD5E1'; this.style.boxShadow='none';"
                        />
                        <button
                            type="button"
                            onclick="togglePasswordVisibility('current_password', 'eyeCurrent')"
                            tabindex="-1"
                            style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #94A3B8; padding: 2px; display: flex; align-items: center;"
                            title="Tampilkan / Sembunyikan"
                        >
                            <i id="eyeCurrent" data-lucide="eye" style="width: 15px; height: 15px;"></i>
                        </button>
                    </div>
                    <div id="err_current_password" style="display: none; font-size: 11px; color: #EF4444; margin-top: 4px; line-height: 1.3;"></div>
                </div>

                <!-- Input 2: Kata Sandi Baru -->
                <div>
                    <label for="new_password" style="display: block; font-size: 11.5px; font-weight: 600; color: #0F172A; margin-bottom: 5px;">
                        Kata Sandi Baru <span style="color: #EF4444;">*</span>
                        <span style="font-weight: 400; color: #64748B; font-size: 10.5px;">(Minimal {{ \App\Http\Controllers\ProfilePasswordController::PASSWORD_MIN_LENGTH }} karakter)</span>
                    </label>
                    <div style="position: relative;">
                        <input
                            type="password"
                            id="new_password"
                            name="new_password"
                            required
                            minlength="{{ \App\Http\Controllers\ProfilePasswordController::PASSWORD_MIN_LENGTH }}"
                            autocomplete="new-password"
                            placeholder="Masukkan kata sandi baru"
                            class="pwd-modal-input"
                            oninput="clearFieldError('new_password')"
                            style="width: 100%; height: 36px; padding: 0 36px 0 12px; border-radius: 8px; border: 1px solid #CBD5E1; font-size: 12px; color: #0F172A; background-color: #FFFFFF; outline: none; box-sizing: border-box; transition: border-color 0.15s ease, box-shadow 0.15s ease;"
                            onfocus="this.style.borderColor='#2563EB'; this.style.boxShadow='0 0 0 3px rgba(37, 99, 235, 0.18)';"
                            onblur="this.style.borderColor='#CBD5E1'; this.style.boxShadow='none';"
                        />
                        <button
                            type="button"
                            onclick="togglePasswordVisibility('new_password', 'eyeNew')"
                            tabindex="-1"
                            style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #94A3B8; padding: 2px; display: flex; align-items: center;"
                            title="Tampilkan / Sembunyikan"
                        >
                            <i id="eyeNew" data-lucide="eye" style="width: 15px; height: 15px;"></i>
                        </button>
                    </div>
                    <div id="err_new_password" style="display: none; font-size: 11px; color: #EF4444; margin-top: 4px; line-height: 1.3;"></div>
                </div>

                <!-- Input 3: Konfirmasi Kata Sandi Baru -->
                <div>
                    <label for="new_password_confirmation" style="display: block; font-size: 11.5px; font-weight: 600; color: #0F172A; margin-bottom: 5px;">
                        Konfirmasi Kata Sandi Baru <span style="color: #EF4444;">*</span>
                    </label>
                    <div style="position: relative;">
                        <input
                            type="password"
                            id="new_password_confirmation"
                            name="new_password_confirmation"
                            required
                            minlength="{{ \App\Http\Controllers\ProfilePasswordController::PASSWORD_MIN_LENGTH }}"
                            autocomplete="new-password"
                            placeholder="Ulangi kata sandi baru"
                            class="pwd-modal-input"
                            oninput="clearFieldError('new_password_confirmation')"
                            style="width: 100%; height: 36px; padding: 0 36px 0 12px; border-radius: 8px; border: 1px solid #CBD5E1; font-size: 12px; color: #0F172A; background-color: #FFFFFF; outline: none; box-sizing: border-box; transition: border-color 0.15s ease, box-shadow 0.15s ease;"
                            onfocus="this.style.borderColor='#2563EB'; this.style.boxShadow='0 0 0 3px rgba(37, 99, 235, 0.18)';"
                            onblur="this.style.borderColor='#CBD5E1'; this.style.boxShadow='none';"
                        />
                        <button
                            type="button"
                            onclick="togglePasswordVisibility('new_password_confirmation', 'eyeConfirm')"
                            tabindex="-1"
                            style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #94A3B8; padding: 2px; display: flex; align-items: center;"
                            title="Tampilkan / Sembunyikan"
                        >
                            <i id="eyeConfirm" data-lucide="eye" style="width: 15px; height: 15px;"></i>
                        </button>
                    </div>
                    <div id="err_new_password_confirmation" style="display: none; font-size: 11px; color: #EF4444; margin-top: 4px; line-height: 1.3;"></div>
                </div>
            </div>

            <!-- Modal Footer Buttons -->
            <div style="padding: 14px 20px; background-color: #F8FAFC; border-top: 1px solid #F1F5F9; display: flex; align-items: center; justify-content: flex-end; gap: 8px;">
                <button
                    type="button"
                    onclick="closePasswordModal()"
                    id="pwdCancelBtn"
                    style="padding: 7px 14px; border-radius: 8px; border: 1px solid #CBD5E1; background: #FFFFFF; color: #475569; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;"
                    onmouseenter="this.style.backgroundColor='#F1F5F9'; this.style.borderColor='#94A3B8';"
                    onmouseleave="this.style.backgroundColor='#FFFFFF'; this.style.borderColor='#CBD5E1';"
                >
                    Batal
                </button>

                <button
                    type="submit"
                    id="pwdSubmitBtn"
                    style="padding: 7px 16px; border-radius: 8px; border: none; background-color: #2563EB; color: #FFFFFF; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25); transition: background-color 0.15s ease;"
                    onmouseenter="if(!this.disabled) this.style.backgroundColor='#1D4ED8';"
                    onmouseleave="if(!this.disabled) this.style.backgroundColor='#2563EB';"
                >
                    <span id="pwdSubmitSpinner" style="display: none; width: 13px; height: 13px; border: 2px solid #FFFFFF; border-top-color: transparent; border-radius: 50%; animation: pwdSpin 0.7s linear infinite;"></span>
                    <i id="pwdSubmitIcon" data-lucide="check" style="width: 14px; height: 14px; stroke-width: 2.5;"></i>
                    <span id="pwdSubmitText">Simpan Kata Sandi Baru</span>
                </button>
            </div>
        </form>
    </div>
</div>

<style>
    @keyframes pwdSpin {
        to { transform: rotate(360deg); }
    }
</style>

<script>
    function openPasswordModal() {
        const overlay = document.getElementById('passwordChangeModalOverlay');
        const card = document.getElementById('passwordChangeModalCard');
        if (!overlay || !card) return;

        resetPasswordForm();

        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        setTimeout(() => {
            overlay.style.opacity = '1';
            card.style.transform = 'scale(1)';
            const firstInput = document.getElementById('current_password');
            if (firstInput) firstInput.focus();
        }, 10);

        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }

    function closePasswordModal() {
        const overlay = document.getElementById('passwordChangeModalOverlay');
        const card = document.getElementById('passwordChangeModalCard');
        if (!overlay || !card) return;

        overlay.style.opacity = '0';
        card.style.transform = 'scale(0.95)';

        setTimeout(() => {
            overlay.style.display = 'none';
            document.body.style.overflow = '';
            resetPasswordForm();
        }, 200);
    }

    function handleModalBackdropClick(e) {
        if (e.target.id === 'passwordChangeModalOverlay') {
            closePasswordModal();
        }
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const overlay = document.getElementById('passwordChangeModalOverlay');
            if (overlay && overlay.style.display === 'flex') {
                closePasswordModal();
            }
        }
    });

    function togglePasswordVisibility(inputId, iconId) {
        const input = document.getElementById(inputId);
        const icon = document.getElementById(iconId);
        if (!input || !icon) return;

        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        icon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');

        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }

    function clearFieldError(fieldName) {
        const errEl = document.getElementById('err_' + fieldName);
        if (errEl) {
            errEl.style.display = 'none';
            errEl.textContent = '';
        }
        const globalErr = document.getElementById('pwdGlobalError');
        if (globalErr) {
            globalErr.style.display = 'none';
            globalErr.textContent = '';
        }
    }

    function resetPasswordForm() {
        const form = document.getElementById('passwordChangeForm');
        if (form) form.reset();

        ['current_password', 'new_password', 'new_password_confirmation'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.type = 'password';
            clearFieldError(id);
        });

        const icons = [
            { id: 'eyeCurrent', attr: 'eye' },
            { id: 'eyeNew', attr: 'eye' },
            { id: 'eyeConfirm', attr: 'eye' }
        ];
        icons.forEach(i => {
            const el = document.getElementById(i.id);
            if (el) el.setAttribute('data-lucide', i.attr);
        });

        const submitBtn = document.getElementById('pwdSubmitBtn');
        const spinner = document.getElementById('pwdSubmitSpinner');
        const icon = document.getElementById('pwdSubmitIcon');
        const text = document.getElementById('pwdSubmitText');
        const cancelBtn = document.getElementById('pwdCancelBtn');

        if (submitBtn) submitBtn.disabled = false;
        if (cancelBtn) cancelBtn.disabled = false;
        if (spinner) spinner.style.display = 'none';
        if (icon) icon.style.display = 'inline-block';
        if (text) text.textContent = 'Simpan Kata Sandi Baru';

        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }

    function setFormLoading(isLoading) {
        const submitBtn = document.getElementById('pwdSubmitBtn');
        const spinner = document.getElementById('pwdSubmitSpinner');
        const icon = document.getElementById('pwdSubmitIcon');
        const text = document.getElementById('pwdSubmitText');
        const cancelBtn = document.getElementById('pwdCancelBtn');

        if (submitBtn) submitBtn.disabled = isLoading;
        if (cancelBtn) cancelBtn.disabled = isLoading;
        if (spinner) spinner.style.display = isLoading ? 'inline-block' : 'none';
        if (icon) icon.style.display = isLoading ? 'none' : 'inline-block';
        if (text) text.textContent = isLoading ? 'Menyimpan...' : 'Simpan Kata Sandi Baru';
    }

    async function handlePasswordSubmit(e) {
        e.preventDefault();

        const currentPassword = document.getElementById('current_password')?.value || '';
        const newPassword = document.getElementById('new_password')?.value || '';
        const newPasswordConfirmation = document.getElementById('new_password_confirmation')?.value || '';

        const minLength = {{ \App\Http\Controllers\ProfilePasswordController::PASSWORD_MIN_LENGTH }};

        // Client-side quick validations
        if (newPassword.length < minLength) {
            const errEl = document.getElementById('err_new_password');
            if (errEl) {
                errEl.textContent = `Kata sandi baru minimal ${minLength} karakter.`;
                errEl.style.display = 'block';
            }
            return;
        }

        if (newPassword !== newPasswordConfirmation) {
            const errEl = document.getElementById('err_new_password_confirmation');
            if (errEl) {
                errEl.textContent = 'Konfirmasi kata sandi tidak cocok dengan kata sandi baru.';
                errEl.style.display = 'block';
            }
            return;
        }

        if (currentPassword === newPassword) {
            const errEl = document.getElementById('err_new_password');
            if (errEl) {
                errEl.textContent = 'Kata sandi baru tidak boleh sama dengan kata sandi lama.';
                errEl.style.display = 'block';
            }
            return;
        }

        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
            || '{{ csrf_token() }}';

        setFormLoading(true);

        try {
            const response = await fetch('{{ route('profile.change-password') }}', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: JSON.stringify({
                    current_password: currentPassword,
                    new_password: newPassword,
                    new_password_confirmation: newPasswordConfirmation
                })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                closePasswordModal();

                // Trigger Livewire toast if available
                if (window.Livewire && typeof Livewire.dispatch === 'function') {
                    // Try dispatching or calling Livewire component method
                    const lwComponent = Livewire.find(document.querySelector('[wire\\:id]')?.getAttribute('wire:id'));
                    if (lwComponent && typeof lwComponent.call === 'function') {
                        lwComponent.call('showToast', data.message || 'Kata sandi berhasil diperbarui.');
                    } else {
                        showFloatingSuccessToast(data.message || 'Kata sandi berhasil diperbarui.');
                    }
                } else {
                    showFloatingSuccessToast(data.message || 'Kata sandi berhasil diperbarui.');
                }
            } else if (response.status === 422) {
                // Validation errors from server
                if (data.errors) {
                    for (const [key, msgs] of Object.entries(data.errors)) {
                        const errEl = document.getElementById('err_' + key);
                        if (errEl && msgs && msgs.length > 0) {
                            errEl.textContent = msgs[0];
                            errEl.style.display = 'block';
                        }
                    }
                } else if (data.message) {
                    const globalErr = document.getElementById('pwdGlobalError');
                    if (globalErr) {
                        globalErr.textContent = data.message;
                        globalErr.style.display = 'block';
                    }
                }
            } else if (response.status === 429) {
                const globalErr = document.getElementById('pwdGlobalError');
                if (globalErr) {
                    globalErr.textContent = 'Terlalu banyak percobaan. Harap tunggu beberapa saat lagi.';
                    globalErr.style.display = 'block';
                }
            } else {
                const globalErr = document.getElementById('pwdGlobalError');
                if (globalErr) {
                    globalErr.textContent = data.message || 'Terjadi kesalahan sistem saat memperbarui kata sandi.';
                    globalErr.style.display = 'block';
                }
            }
        } catch (err) {
            const globalErr = document.getElementById('pwdGlobalError');
            if (globalErr) {
                globalErr.textContent = 'Koneksi ke server gagal. Pastikan jaringan Anda terhubung.';
                globalErr.style.display = 'block';
            }
        } finally {
            setFormLoading(false);
        }
    }

    function showFloatingSuccessToast(msg) {
        let toast = document.getElementById('pwdSuccessToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'pwdSuccessToast';
            toast.style.cssText = 'position: fixed; bottom: 24px; right: 24px; z-index: 10000; background: #16A34A; color: #FFFFFF; padding: 12px 20px; border-radius: 10px; font-size: 13px; font-weight: 600; box-shadow: 0 10px 25px rgba(0,0,0,0.2); display: flex; align-items: center; gap: 8px; transition: opacity 0.3s ease; opacity: 0;';
            toast.innerHTML = '<i data-lucide="check-circle" style="width: 16px; height: 16px;"></i><span>' + msg + '</span>';
            document.body.appendChild(toast);
        } else {
            toast.querySelector('span').textContent = msg;
        }

        toast.style.opacity = '1';
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }

        setTimeout(() => {
            toast.style.opacity = '0';
        }, 4000);
    }
</script>
