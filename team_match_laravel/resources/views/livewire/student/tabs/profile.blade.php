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
                        @php
                            $vStatus = strtolower($item['verification_status'] ?? $item['verificationStatus'] ?? $item['status'] ?? 'pending');
                            $revNotes = trim((string) ($item['reviewer_notes'] ?? $item['revisionNotes'] ?? $item['revision_notes'] ?? ''));
                            $isRevision = in_array($vStatus, ['revision_required', 'needs_revision', 'revision', 'revisi', 'perlu_revisi', 'rejected', 'ditolak'], true);
                            $isVerified = in_array($vStatus, ['verified', 'terverifikasi', 'approved'], true);
                            $statusLabel = $isRevision ? 'Perlu Revisi' : ($isVerified ? 'Terverifikasi' : 'Menunggu Verifikasi');
                            $statusBg = $isRevision ? '#FEF2F2' : ($isVerified ? '#ECFDF5' : '#FFFBEB');
                            $statusColor = $isRevision ? '#DC2626' : ($isVerified ? '#059669' : '#D97706');
                            $statusBorder = $isRevision ? '#FECACA' : ($isVerified ? '#A7F3D0' : '#FDE68A');
                            $cardHeaderGrad = $isRevision
                                ? 'linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 100%)'
                                : ($isVerified
                                    ? 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)'
                                    : 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)');
                            $itemFileUrl = $item['file_url'] ?? $item['link'] ?? $item['imageUrl'] ?? '';
                            $isPdfItem = str_ends_with(strtolower((string) $itemFileUrl), '.pdf');
                        @endphp
                        <div style="background: #FFFFFF; border-radius: 12px; border: 1.5px solid {{ $statusBorder }}; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 2px 8px -1px rgba(15, 23, 42, 0.03);">
                            <div>
                                @if($isPdfItem)
                                    <div
                                        wire:click="openCertificateModal('{{ $item['id'] }}')"
                                        style="height: 110px; padding: 14px; cursor: pointer; background: {{ $cardHeaderGrad }}; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid {{ $statusBorder }};"
                                    >
                                        <div style="width: 42px; height: 42px; border-radius: 10px; background: {{ $statusColor }}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                                            <i data-lucide="file-text" style="width: 20px; height: 20px;"></i>
                                        </div>
                                        <div style="min-width: 0; flex: 1;">
                                            <span style="display: inline-block; background: {{ $statusColor }}; color: #FFFFFF; font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 4px; margin-bottom: 4px;">PDF</span>
                                            <div style="font-size: 12.5px; font-weight: 700; color: #0F172A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ $item['title'] }}</div>
                                        </div>
                                    </div>
                                @elseif(!empty($item['imageUrl']))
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
                                    @php
                                        $rawDate = $item['date'] ?? $item['uploaded_at'] ?? '';
                                        $dateTs = $rawDate ? strtotime((string) $rawDate) : false;
                                        $formattedItemDate = $dateTs ? date('d M Y', $dateTs) : (string) $rawDate;
                                    @endphp
                                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                                        <span style="font-size: 11px; font-weight: 700; background: {{ $statusBg }}; color: {{ $statusColor }}; border: 1px solid {{ $statusBorder }}; padding: 3px 10px; border-radius: 999px;">
                                            {{ $statusLabel }}
                                        </span>
                                        <span style="font-size: 10.5px; color: #94A3B8;">{{ $formattedItemDate }}</span>
                                    </div>
                                    <h4 style="font-size: 14.5px; font-weight: 700; color: #0F172A; margin: 0 0 6px 0; line-height: 1.35;">
                                        {{ $item['title'] }}
                                    </h4>
                                    <p style="font-size: 12px; color: #64748B; line-height: 1.45; margin: 0;">
                                        {{ $item['description'] ?? '' }}
                                    </p>

                                    @if($isRevision)
                                        <div style="margin-top: 12px; padding: 12px; border-radius: 10px; background-color: #FEF2F2; border: 1px solid #FECACA; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
                                            <div style="min-width: 0; flex: 1;">
                                                <div style="display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: #DC2626;">
                                                    <i data-lucide="alert-triangle" style="width: 14px; height: 14px;"></i>
                                                    <span>Catatan Revisi Admin:</span>
                                                </div>
                                                <div style="font-size: 12px; color: #B91C1C; margin-top: 4px;">
                                                    {{ $revNotes !== '' ? $revNotes : 'Silakan perbaiki dan unggah ulang berkas portofolio Anda.' }}
                                                </div>
                                            </div>
                                            <button
                                                type="button"
                                                wire:click="openRevisionPortfolioModal('{{ $item['id'] }}')"
                                                style="display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 8px; border: none; background-color: #EF4444; color: #FFFFFF; font-size: 12px; font-weight: 700; cursor: pointer; flex-shrink: 0;"
                                            >
                                                <i data-lucide="upload" style="width: 13px; height: 13px;"></i>
                                                <span>Unggah Revisi</span>
                                            </button>
                                        </div>
                                    @elseif(!$isVerified)
                                        <div style="margin-top: 12px; padding: 12px 14px; border-radius: 10px; background-color: #FFF7ED; border: 1px solid #FED7AA;">
                                            <div style="display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: #EA580C;">
                                                <i data-lucide="clock" style="width: 14px; height: 14px;"></i>
                                                <span>Catatan Admin:</span>
                                            </div>
                                            <div style="font-size: 12px; color: #EA580C; margin-top: 6px;">
                                                Sedang Dalam Peninjauan
                                            </div>
                                        </div>
                                    @endif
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

    <!-- Modal Unggah Revisi Portofolio -->
    @if($revisionPortfolioId)
        <div class="modal-overlay" style="z-index: 1050; padding: 16px;" wire:click.self="closeRevisionPortfolioModal">
            <div class="modal-content" style="max-width: 580px; width: 100%; padding: 0; border-radius: 20px; overflow: hidden; max-height: 92vh; display: flex; flex-direction: column;">
                <!-- Header Modal -->
                <div style="padding: 20px 24px 16px; border-bottom: 1px solid #F1F5F9; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; background: #FFFFFF; flex-shrink: 0;">
                    <div style="display: flex; align-items: flex-start; gap: 14px;">
                        <div style="width: 44px; height: 44px; border-radius: 12px; background-color: #EFF6FF; border: 1px solid #DBEAFE; color: #2563EB; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                            <i data-lucide="external-link" style="width: 20px; height: 20px;"></i>
                        </div>
                        <div>
                            <span style="display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 999px; background-color: #FEF2F2; border: 1px solid #FECACA; color: #DC2626; font-size: 11px; font-weight: 700; margin-bottom: 6px;">
                                <i data-lucide="alert-triangle" style="width: 12px; height: 12px;"></i>
                                <span>Revisi Berkas Mahasiswa</span>
                            </span>
                            <h3 style="font-size: 18px; font-weight: 800; color: #0F172A; margin: 0; line-height: 1.25;">
                                Unggah Revisi Berkas
                            </h3>
                            <p style="font-size: 12.5px; color: #64748B; margin: 4px 0 0 0;">
                                Perbarui berkas sertifikat atau dokumen portofolio Anda sesuai catatan evaluasi admin.
                            </p>
                        </div>
                    </div>
                    <button type="button" wire:click="closeRevisionPortfolioModal" style="background: transparent; border: none; color: #94A3B8; cursor: pointer; padding: 4px; border-radius: 8px;">
                        <i data-lucide="x" style="width: 18px; height: 18px;"></i>
                    </button>
                </div>

                <!-- Body Form (Scrollable) -->
                <form wire:submit.prevent="submitPortfolioRevision" style="display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden;">
                    <div style="padding: 20px 24px; overflow-y: auto; display: flex; flex-direction: column; gap: 16px;">
                        <!-- Kotak Catatan Revisi dari Admin -->
                        <div style="padding: 16px; border-radius: 14px; background-color: #FEF2F2; border: 1px solid #FECACA;">
                            <div style="display: flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 700; color: #DC2626; margin-bottom: 10px;">
                                <i data-lucide="alert-circle" style="width: 16px; height: 16px;"></i>
                                <span>Catatan Revisi dari Admin:</span>
                            </div>
                            <div style="padding: 10px 14px; border-radius: 10px; background-color: #FFFFFF; border: 1px solid #FECACA; color: #DC2626; font-size: 13px; font-weight: 600;">
                                “{{ $revisionAdminNotes !== '' ? $revisionAdminNotes : 'Berkas perlu diperbaiki dan diunggah ulang.' }}”
                            </div>
                            <p style="font-size: 12px; color: #EF4444; margin: 10px 0 0 0; line-height: 1.45;">
                                Pastikan berkas pengganti yang Anda unggah sudah sesuai dengan nama, keabsahan tanda tangan/cap lembaga, dan terbaca dengan jelas.
                            </p>
                        </div>

                        <!-- Judul Berkas / Sertifikat -->
                        <div>
                            <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">
                                Judul Berkas / Sertifikat <span style="color: #EF4444;">*</span>
                            </label>
                            <input
                                type="text"
                                wire:model="revisionPortfolioTitle"
                                required
                                placeholder="Contoh: Sertifikat Juara 1 Gemastik"
                                class="input-field"
                                style="height: 42px; border-radius: 12px; font-size: 13.5px; border: 1px solid #E2E8F0;"
                            />
                            @error('revisionPortfolioTitle')
                                <span style="font-size: 11.5px; color: #DC2626; margin-top: 4px; display: block;">{{ $message }}</span>
                            @enderror
                        </div>

                        <!-- Tautan Bukti Online (Opsional) -->
                        <div>
                            <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">
                                Tautan Bukti Online (Opsional)
                            </label>
                            <input
                                type="url"
                                wire:model="revisionPortfolioUrl"
                                placeholder="https://gemastik.kemdikbud.go.id/..."
                                class="input-field"
                                style="height: 42px; border-radius: 12px; font-size: 13.5px; border: 1px solid #E2E8F0;"
                            />
                            @error('revisionPortfolioUrl')
                                <span style="font-size: 11.5px; color: #DC2626; margin-top: 4px; display: block;">{{ $message }}</span>
                            @enderror
                        </div>

                        <!-- Unggah File Dokumen Pengganti -->
                        <div>
                            <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">
                                Unggah File Dokumen Pengganti (PDF / JPG / PNG) <span style="color: #EF4444;">*</span>
                            </label>
                            <label
                                style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px 16px; border-radius: 14px; border: 1.5px dashed #93C5FD; background-color: #F8FBFF; cursor: pointer; text-align: center; transition: background-color 0.15s;"
                            >
                                <input
                                    type="file"
                                    wire:model="revisionPortfolioFile"
                                    accept=".pdf,.jpg,.jpeg,.png"
                                    style="display: none;"
                                />
                                <div style="width: 44px; height: 44px; border-radius: 12px; background-color: #FFFFFF; box-shadow: 0 2px 8px rgba(37, 99, 235, 0.12); color: #2563EB; display: flex; align-items: center; justify-content: center; margin-bottom: 10px;">
                                    <i data-lucide="upload-cloud" style="width: 22px; height: 22px;"></i>
                                </div>
                                <div style="font-size: 13px; color: #475569;">
                                    <strong style="color: #0F172A;">Klik untuk memilih berkas</strong> atau seret &amp; lepas berkas ke sini
                                </div>
                                <div style="font-size: 11.5px; color: #94A3B8; margin-top: 4px;">
                                    Mendukung format PDF, PNG, atau JPG (Maks. 5 MB)
                                </div>
                            </label>
                            @error('revisionPortfolioFile')
                                <span style="font-size: 11.5px; color: #DC2626; margin-top: 4px; display: block;">{{ $message }}</span>
                            @enderror

                            <!-- Preview File Terpilih -->
                            @if($revisionPortfolioFile)
                                @php
                                    $fileSizeMb = number_format($revisionPortfolioFile->getSize() / 1048576, 1);
                                @endphp
                                <div style="margin-top: 10px; padding: 12px 14px; border-radius: 12px; background-color: #F8FAFC; border: 1px solid #E2E8F0; display: flex; align-items: center; justify-content: space-between; gap: 10px;">
                                    <div style="display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1;">
                                        <div style="width: 38px; height: 38px; border-radius: 10px; background-color: #FEE2E2; color: #DC2626; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                                            <i data-lucide="file-text" style="width: 18px; height: 18px;"></i>
                                        </div>
                                        <div style="min-width: 0; flex: 1;">
                                            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                                                <span style="font-size: 13px; font-weight: 700; color: #0F172A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 240px;">
                                                    {{ $revisionPortfolioFile->getClientOriginalName() }}
                                                </span>
                                                <span style="display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; background-color: #DCFCE7; border: 1px solid #BBF7D0; color: #16A34A; font-size: 11px; font-weight: 700;">
                                                    ✓ Siap diunggah
                                                </span>
                                            </div>
                                            <div style="font-size: 11.5px; color: #64748B; margin-top: 2px;">
                                                {{ $fileSizeMb }} MB • Baru saja dipilih
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        wire:click="clearRevisionFile"
                                        title="Hapus berkas"
                                        style="background: transparent; border: none; color: #94A3B8; cursor: pointer; padding: 6px; border-radius: 8px;"
                                    >
                                        <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
                                    </button>
                                </div>
                            @endif
                        </div>

                        <!-- Catatan Penjelasan Perbaikan untuk Admin -->
                        <div>
                            <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">
                                Catatan Penjelasan Perbaikan untuk Admin (Opsional)
                            </label>
                            <textarea
                                wire:model="revisionStudentNote"
                                rows="3"
                                placeholder="Tuliskan keterangan perbaikan berkas untuk memudahkan verifikasi admin... (contoh: Dokumen sertifikat resmi dengan cap stempel basah dan nama yang telah diperbaiki)"
                                class="textarea-field"
                                style="border-radius: 12px; font-size: 13px; border: 1px solid #E2E8F0; padding: 10px 14px;"
                            ></textarea>
                        </div>
                    </div>

                    <!-- Footer Modal -->
                    <div style="padding: 14px 24px; border-top: 1px solid #F1F5F9; background-color: #FFFFFF; display: flex; justify-content: flex-end; gap: 10px; flex-shrink: 0;">
                        <button
                            type="button"
                            wire:click="closeRevisionPortfolioModal"
                            style="padding: 9px 18px; border-radius: 10px; border: 1px solid #E2E8F0; background-color: #FFFFFF; color: #334155; font-size: 13px; font-weight: 600; cursor: pointer;"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            style="display: inline-flex; align-items: center; gap: 7px; padding: 9px 20px; border-radius: 10px; border: none; background-color: #2563EB; color: #FFFFFF; font-size: 13px; font-weight: 700; cursor: pointer; box-shadow: 0 2px 8px rgba(37, 99, 235, 0.28);"
                        >
                            <i data-lucide="send" style="width: 14px; height: 14px;"></i>
                            <span>Kirim Revisi Berkas</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    @endif
</div>
