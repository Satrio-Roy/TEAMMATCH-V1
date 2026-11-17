<div style="padding: 24px 0 60px;">
    <!-- 1. Header Profile Hero Card -->
    <div
        class="tm-card tm-card-blue-stroke"
        style="padding: 28px; background: linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%); margin-bottom: 20px;"
    >
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 18px;">
            <!-- Avatar & Identity -->
            <div style="display: flex; align-items: center; gap: 18px;">
                <img
                    src="{{ $currentStudent->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                    alt="{{ $currentStudent->name }}"
                    style="width: 76px; height: 76px; border-radius: 50%; object-fit: cover; border: 3px solid #FFFFFF; box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3); flex-shrink: 0;"
                />

                <div>
                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                        <h2 style="font-size: 22px; font-weight: 900; color: var(--color-text-primary);">
                            {{ $currentStudent->name }}
                        </h2>
                        <span class="badge badge-success">
                            <i data-lucide="clock" style="width: 12px; height: 12px;"></i>
                            <span>{{ $currentStudent->availability }}</span>
                        </span>
                        <span class="badge {{ $currentStudent->status_team === 'Ketua Tim' ? 'badge-primary' : ($currentStudent->status_team === 'Anggota Tim' ? 'badge-success' : 'badge-warning') }}">
                            {{ $currentStudent->status_team }}
                        </span>
                    </div>

                    <div style="font-size: 13px; color: var(--color-text-secondary); margin-top: 4px;">
                        NIM: <strong>{{ $currentStudent->nim }}</strong> • Program Studi <strong>{{ $currentStudent->prodi }}</strong> (Angkatan {{ $currentStudent->cohort }})
                    </div>

                    <div style="display: flex; align-items: center; gap: 14px; margin-top: 6px; font-size: 12px; color: var(--color-text-muted); flex-wrap: wrap;">
                        <span>IPK: <strong style="color: var(--color-primary); font-size: 13px;">{{ number_format($currentStudent->gpa, 2) }}</strong></span>
                        <span>•</span>
                        <span>Komitmen: <strong>{{ $currentStudent->hours_available ?? 15 }} jam/minggu</strong></span>
                        <span>•</span>
                        <span>Email: <strong>{{ $currentStudent->email ?? 'student@ac.id' }}</strong></span>
                    </div>
                </div>
            </div>

            <!-- Action Button -->
            <button
                type="button"
                wire:click="openEditProfileModal"
                class="btn btn-outline"
                style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; border-radius: 12px;"
            >
                <i data-lucide="edit" style="width: 15px; height: 15px;"></i>
                <span>Edit Profil Mahasiswa</span>
            </button>
        </div>
    </div>

    <!-- 2. Segmented SubTabBar -->
    <div
        style="display: flex; gap: 8px; padding: 4px; background-color: #FFFFFF; border-radius: 16px; border: 1px solid var(--color-border); margin-bottom: 22px; max-width: 480px; box-shadow: var(--shadow-subtle);"
    >
        <button
            type="button"
            wire:click="setProfileSubTab('about')"
            style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 16px; border-radius: 12px; border: none; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s ease; background-color: {{ $profileSubTab === 'about' ? 'var(--color-primary)' : 'transparent' }}; color: {{ $profileSubTab === 'about' ? '#FFFFFF' : 'var(--color-text-secondary)' }};"
        >
            <i data-lucide="user" style="width: 15px; height: 15px;"></i>
            <span>Tentang & Keahlian</span>
        </button>

        <button
            type="button"
            wire:click="setProfileSubTab('portfolio')"
            style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 16px; border-radius: 12px; border: none; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s ease; background-color: {{ $profileSubTab === 'portfolio' ? 'var(--color-primary)' : 'transparent' }}; color: {{ $profileSubTab === 'portfolio' ? '#FFFFFF' : 'var(--color-text-secondary)' }};"
        >
            <i data-lucide="award" style="width: 15px; height: 15px;"></i>
            <span>Portofolio & Sertifikat</span>
            <span style="font-size: 11px; opacity: 0.8;">({{ count($currentStudent->portfolio_items ?? []) }})</span>
        </button>
    </div>

    <!-- 3. Sub-tab Content -->
    @if($profileSubTab === 'about')
        <div style="display: flex; flex-direction: column; gap: 20px;">
            <!-- Bio Card -->
            <div class="tm-card" style="padding: 22px; background-color: #FFFFFF;">
                <h3 style="font-size: 15px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 8px;">
                    Bio & Deskripsi Diri
                </h3>
                <p style="font-size: 13.5px; color: var(--color-text-secondary); line-height: 1.6;">
                    {{ $currentStudent->bio ?? 'Belum ada bio perkenalan diri. Klik Edit Profil untuk melengkapi.' }}
                </p>
            </div>

            <!-- Skills & Interests Grid -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px;">
                <div class="tm-card" style="padding: 20px; background-color: #FFFFFF;">
                    <h3 style="font-size: 14.5px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 10px;">
                        Keahlian Utama (Technical Skills)
                    </h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                        @foreach($currentStudent->skills ?? [] as $sk)
                            <span class="badge badge-primary" style="font-size: 11.5px; padding: 5px 12px;">
                                {{ $sk }}
                            </span>
                        @endforeach
                    </div>
                </div>

                <div class="tm-card" style="padding: 20px; background-color: #FFFFFF;">
                    <h3 style="font-size: 14.5px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 10px;">
                        Minat Topik & Riset (Interests)
                    </h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                        @foreach($currentStudent->interests ?? [] as $int)
                            <span class="badge badge-sky" style="font-size: 11.5px; padding: 5px 12px;">
                                {{ $int }}
                            </span>
                        @endforeach
                    </div>
                </div>
            </div>

            <!-- Bookmarked Projects Section -->
            <div class="tm-card" style="padding: 22px; background-color: #FFFFFF;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
                    <h3 style="font-size: 15px; font-weight: 800; color: var(--color-text-primary);">
                        Lowongan Proyek yang Disimpan ({{ $bookmarkedProjects->count() }})
                    </h3>
                </div>

                @if($bookmarkedProjects->isEmpty())
                    <p style="font-size: 13px; color: var(--color-text-muted);">
                        Anda belum menyimpan lowongan proyek apapun. Buka menu Jelajah Proyek dan klik ikon bookmark untuk menyimpan lowongan favorit.
                    </p>
                @else
                    <div class="projects-grid">
                        @foreach($bookmarkedProjects as $proj)
                            <div style="padding: 14px; border-radius: 12px; border: 1px solid var(--color-border); background-color: var(--color-surface-variant);">
                                <span class="badge badge-sky" style="font-size: 10px; margin-bottom: 4px;">{{ $proj->category }}</span>
                                <h4 style="font-size: 14px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 6px;">
                                    {{ $proj->title }}
                                </h4>
                                <div style="font-size: 11.5px; color: var(--color-text-secondary); margin-bottom: 10px;">
                                    Inisiator: {{ $proj->owner_name }}
                                </div>
                                <button
                                    type="button"
                                    wire:click="openProjectDetail('{{ $proj->id }}')"
                                    class="btn btn-sm btn-outline"
                                    style="width: 100%; font-size: 11.5px;"
                                >
                                    Lihat Detail Lowongan
                                </button>
                            </div>
                        @endforeach
                    </div>
                @endif
            </div>
        </div>
    @else
        <!-- Portfolio Tab -->
        <div>
            @php
                $portfolioItems = $currentStudent->portfolio_items ?? [];
            @endphp
            @if(empty($portfolioItems) || count($portfolioItems) === 0)
                <div class="tm-card" style="padding: 48px; text-align: center; background-color: #FFFFFF;">
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--color-primary-pale); color: var(--color-primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 14px;">
                        <i data-lucide="award" style="width: 24px; height: 24px;"></i>
                    </div>
                    <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 4px;">
                        Belum Ada Portofolio Tersimpan
                    </h3>
                    <p style="font-size: 13px; color: var(--color-text-secondary);">
                        Unggah bukti sertifikat atau tautan repositori proyek untuk memperkuat rekomendasi SPK SAW.
                    </p>
                </div>
            @else
                <div class="projects-grid">
                    @foreach($portfolioItems as $item)
                        <div class="tm-card tm-card-blue-stroke" style="background-color: #FFFFFF; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between;">
                            <div>
                                @if(!empty($item['imageUrl']))
                                    <div
                                        wire:click="openCertificateModal('{{ $item['id'] }}')"
                                        style="height: 160px; overflow: hidden; position: relative; cursor: pointer; background: #000;"
                                    >
                                        <img src="{{ $item['imageUrl'] }}" alt="{{ $item['title'] }}" style="width: 100%; height: 100%; object-fit: cover;" />
                                        <div style="position: absolute; bottom: 8px; right: 8px; background: rgba(0,0,0,0.6); color: #FFF; padding: 2px 8px; border-radius: 6px; font-size: 10.5px; font-weight: 700;">
                                            Klik Perbesar
                                        </div>
                                    </div>
                                @endif

                                <div style="padding: 16px;">
                                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                                        <span class="badge badge-primary" style="font-size: 10px;">Sertifikat Prestasi</span>
                                        <span style="font-size: 11px; color: var(--color-text-muted);">{{ $item['date'] ?? '' }}</span>
                                    </div>
                                    <h4 style="font-size: 15px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 8px; line-height: 1.35;">
                                        {{ $item['title'] }}
                                    </h4>
                                    <p style="font-size: 12.5px; color: var(--color-text-secondary); line-height: 1.45;">
                                        {{ $item['description'] ?? '' }}
                                    </p>
                                </div>
                            </div>

                            <div style="padding: 12px 16px; border-top: 1px solid var(--color-border-subtle); display: flex; align-items: center; justify-content: space-between;">
                                @if(!empty($item['link']))
                                    <a
                                        href="{{ $item['link'] }}"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="btn btn-sm btn-outline"
                                        style="font-size: 11.5px; display: flex; align-items: center; gap: 6px;"
                                    >
                                        <i data-lucide="external-link" style="width: 13px; height: 13px;"></i>
                                        <span>Buka Tautan Portofolio</span>
                                    </a>
                                @endif
                                <button
                                    type="button"
                                    wire:click="openCertificateModal('{{ $item['id'] }}')"
                                    class="btn btn-sm btn-primary"
                                    style="font-size: 11.5px;"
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
