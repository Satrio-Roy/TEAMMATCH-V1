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
                        NIM: <strong style="color: #0F172A; font-weight: 700;">{{ $currentStudent->nim }}</strong>  Program Studi <strong style="color: #0F172A; font-weight: 700;">{{ $currentStudent->prodi }}</strong> (Angkatan {{ $currentStudent->cohort }})
                    </div>

                    <!-- Baris Info: IPK & Email -->
                    <div style="font-size: 12px; color: #64748B; margin-top: 3px;">
                        IPK: <strong style="color: #2563EB; font-weight: 800;">{{ number_format($currentStudent->gpa, 2) }}</strong>  Email: {{ $currentStudent->email ?? 'student@ac.id' }}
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
            style="display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;
            background-color: {{ $profileSubTab === 'saved' ? '#EFF6FF' : '#FFFFFF' }};
            border: 1.5px solid {{ $profileSubTab === 'saved' ? '#2563EB' : '#E2E8F0' }};
            color: {{ $profileSubTab === 'saved' ? '#2563EB' : '#475569' }};"
            @if($profileSubTab !== 'saved')
                onmouseenter="this.style.backgroundColor='#F8FAFC'; this.style.borderColor='#CBD5E1';"
                onmouseleave="this.style.backgroundColor='#FFFFFF'; this.style.borderColor='#E2E8F0';"
            @endif
        >
            <i data-lucide="bookmark" style="width: 14px; height: 14px; color: {{ $profileSubTab === 'saved' ? '#2563EB' : '#64748B' }}; fill: {{ $profileSubTab === 'saved' ? 'currentColor' : 'none' }};"></i>
            <span>Tersimpan ({{ $bookmarkedProjects->count() }})</span>
        </button>
    </div>

    <!-- 3. PANEL KONTEN: TENTANG & KEAHLIAN -->
    @if($profileSubTab === 'about')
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
        </div>

    <!-- 4. PANEL KONTEN: PORTOFOLIO & SERTIFIKAT -->
    @elseif($profileSubTab === 'portfolio')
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

    <!-- 5. PANEL KONTEN: LOWONGAN PROYEK TERSIMPAN -->
    @elseif($profileSubTab === 'saved')
        <div style="background: #FFFFFF; border-radius: 12px; border: 1px solid #E5E9F2; box-shadow: 0 2px 8px -1px rgba(15, 23, 42, 0.03); padding: 18px 20px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
                <div>
                    <h3 style="font-size: 15px; font-weight: 800; color: #0F172A; margin: 0; display: flex; align-items: center; gap: 8px;">
                        <i data-lucide="bookmark" style="width: 17px; height: 17px; color: #2563EB; fill: currentColor;"></i>
                        <span>Lowongan Proyek yang Disimpan ({{ $bookmarkedProjects->count() }})</span>
                    </h3>
                    <p style="font-size: 12.5px; color: #64748B; margin-top: 3px;">
                        Daftar lowongan proyek favorit yang telah Anda tandai untuk dipantau atau dilamar.
                    </p>
                </div>
            </div>

            @if($bookmarkedProjects->isEmpty())
                <div style="padding: 40px 20px; text-align: center; color: var(--color-text-muted);">
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: #EFF6FF; color: #2563EB; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
                        <i data-lucide="bookmark" style="width: 22px; height: 22px;"></i>
                    </div>
                    <h4 style="font-size: 14.5px; font-weight: 700; color: #0F172A; margin-bottom: 4px;">
                        Belum Ada Proyek Tersimpan
                    </h4>
                    <p style="font-size: 12.5px; color: #64748B; margin-bottom: 14px; max-width: 380px; margin-left: auto; margin-right: auto;">
                        Buka menu Beranda atau Jelajah Proyek dan klik ikon bookmark pada kartu lowongan untuk menyimpannya di sini.
                    </p>
                    <button type="button" wire:click="setTab('discovery')" class="btn btn-sm btn-primary">
                        <i data-lucide="compass" style="width: 14px; height: 14px;"></i>
                        <span>Jelajah Lowongan Proyek</span>
                    </button>
                </div>
            @else
                <div class="projects-grid">
                    @foreach($bookmarkedProjects as $project)
                        @include('livewire.student.partials.project-card', ['project' => $project])
                    @endforeach
                </div>
            @endif
        </div>
    @endif
</div>
