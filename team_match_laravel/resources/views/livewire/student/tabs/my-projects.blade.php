<div style="padding: 24px 0 60px;">
    <!-- Top Header & Breadcrumb -->
    <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 22px; flex-wrap: wrap; gap: 14px;">
        <div>
            <div style="font-size: 12.5px; font-weight: 700; color: #2563EB; display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
                <i data-lucide="folder-kanban" style="width: 15px; height: 15px;"></i>
                <span>Manajemen Portofolio & Proyek</span>
            </div>
            <h1 style="font-size: 26px; font-weight: 800; color: #0F172A; letter-spacing: -0.5px; line-height: 1.2;">
                Proyek Saya
            </h1>
            <p style="font-size: 13.5px; color: var(--color-text-secondary); margin-top: 4px;">
                Kelola lowongan proyek yang Anda inisiasi dan pantau proyek tim yang sedang Anda ikuti.
            </p>
        </div>

        <button
            type="button"
            wire:click="openProjectForm"
            class="btn btn-primary"
            style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; padding: 10px 18px; border-radius: 12px; box-shadow: 0 4px 14px rgba(37, 99, 235, 0.28);"
        >
            <i data-lucide="plus" style="width: 16px; height: 16px;"></i>
            <span>Buat Proyek Baru</span>
        </button>
    </div>

    <!-- Segmented TabBar -->
    <div
        style="display: flex; gap: 8px; padding: 4px; background-color: #FFFFFF; border-radius: 16px; border: 1px solid var(--color-border); margin-bottom: 22px; max-width: 620px; box-shadow: var(--shadow-subtle);"
    >
        <button
            type="button"
            wire:click="setMyProjectsSubTab('initiated')"
            style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 16px; border-radius: 12px; border: none; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s ease; background-color: {{ $myProjectsSubTab === 'initiated' ? 'var(--color-primary-pale)' : 'transparent' }}; color: {{ $myProjectsSubTab === 'initiated' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
        >
            <i data-lucide="folder-kanban" style="width: 15px; height: 15px;"></i>
            <span>Inisiasi Saya ({{ $myInitiated->count() }})</span>
        </button>

        <button
            type="button"
            wire:click="setMyProjectsSubTab('joined')"
            style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 16px; border-radius: 12px; border: none; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s ease; background-color: {{ $myProjectsSubTab === 'joined' ? 'var(--color-primary-pale)' : 'transparent' }}; color: {{ $myProjectsSubTab === 'joined' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
        >
            <i data-lucide="users" style="width: 15px; height: 15px;"></i>
            <span>Proyek yang Diikuti ({{ $myJoined->count() }})</span>
        </button>
    </div>

    <!-- Subtab 1: Proyek yang Saya Inisiasi -->
    @if($myProjectsSubTab === 'initiated')
        <div style="display: flex; flex-direction: column; gap: 18px;">
            @forelse($myInitiated as $p)
                @php
                    $reqCount = isset($p->pending_join_requests_count)
                        ? (int) $p->pending_join_requests_count
                        : \App\Models\JoinRequest::where('proyek_id', $p->id)
                            ->where('jenis_pengajuan', 'lamaran')
                            ->whereIn('status', ['menunggu', 'pending'])
                            ->count();
                @endphp
                <div class="tm-card" style="padding: 24px; background-color: #FFFFFF; border: 1px solid var(--color-border); border-radius: 16px; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04); overflow: hidden;">
                    @if($p->poster_url)
                        <div
                            wire:click="openProjectDetail('{{ $p->id }}')"
                            style="position: relative; height: 180px; margin: -24px -24px 18px -24px; overflow: hidden; background-color: #F1F5F9; cursor: pointer;"
                        >
                            <img
                                src="{{ $p->poster_url }}"
                                alt="{{ $p->title }}"
                                style="width: 100%; height: 100%; object-fit: cover; display: block;"
                            />
                            <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(15, 23, 42, 0.45) 0%, transparent 60%);"></div>
                            <div style="position: absolute; top: 12px; right: 12px; background-color: rgba(15, 23, 42, 0.7); backdrop-filter: blur(4px); color: #FFFFFF; font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 9999px; display: flex; align-items: center; gap: 4px;">
                                <i data-lucide="image" style="width: 11px; height: 11px;"></i>
                                <span>Pamflet Proyek</span>
                            </div>
                        </div>
                    @endif
                    <!-- Category & Status Badge Row -->
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                        <span style="background-color: #EEF2FF; color: #4F46E5; font-size: 11.5px; font-weight: 700; padding: 4px 12px; border-radius: 999px;">
                            {{ $p->category }}
                        </span>
                        <span style="background-color: {{ $p->status === 'open' ? '#DCFCE7' : '#F1F5F9' }}; color: {{ $p->status === 'open' ? '#16A34A' : '#64748B' }}; font-size: 11.5px; font-weight: 700; padding: 4px 14px; border-radius: 999px;">
                            {{ $p->status === 'open' ? 'Buka' : 'Tutup' }}
                        </span>
                    </div>

                    <!-- Project Title -->
                    <h3 wire:click="openProjectDetail('{{ $p->id }}')" style="font-size: 18px; font-weight: 800; color: #0F172A; margin: 0 0 10px 0; cursor: pointer; line-height: 1.35;">
                        {{ $p->title }}
                    </h3>

                    <!-- Meta Information (Quota & Deadline) -->
                    <div style="display: flex; align-items: center; gap: 18px; font-size: 12.5px; color: #64748B; margin-bottom: 16px; flex-wrap: wrap;">
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <i data-lucide="users" style="width: 15px; height: 15px; color: #64748B;"></i>
                            <span>{{ $p->filled_slots }}/{{ $p->member_slots }} Anggota Terisi</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <i data-lucide="calendar" style="width: 15px; height: 15px; color: #64748B;"></i>
                            <span>Deadline: {{ $p->deadline ?? '2026-11-30' }}</span>
                        </div>
                    </div>

                    <!-- Anggota Tim Bergabung Box -->
                    @php $teamMembers = $p->team_members_list; @endphp
                    <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 12px 16px; margin-bottom: 14px;">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                            <span style="font-size: 12px; font-weight: 700; color: #475569;">Anggota Tim Bergabung:</span>
                            <span style="font-size: 11.5px; color: #64748B;">{{ count($teamMembers) }} Orang</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                            @forelse($teamMembers as $m)
                                <div style="display: flex; align-items: center; gap: 8px; background: #FFFFFF; border: 1px solid #E2E8F0; padding: 4px 12px 4px 6px; border-radius: 999px;">
                                    <div style="width: 24px; height: 24px; border-radius: 50%; background-color: #2563EB; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800;">
                                        {{ strtoupper(substr($m['name'] ?? 'M', 0, 1)) }}
                                    </div>
                                    <span style="font-size: 12px; font-weight: 700; color: #0F172A;">{{ $m['name'] }}</span>
                                    <span style="font-size: 11px; color: #64748B;">({{ $m['role'] }})</span>
                                </div>
                            @empty
                                <span style="font-size: 12px; color: #94A3B8; font-style: italic;">Belum ada anggota tambahan yang bergabung</span>
                            @endforelse
                        </div>
                    </div>

                    <!-- Pelamar Menunggu Respon Konfirmasi Bar -->
                    <div
                        wire:click="setTab('join-requests')"
                        style="background-color: #FFFFFF; border: 1.5px solid #E2E8F0; border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; cursor: pointer; transition: all 0.15s ease;"
                        onmouseenter="this.style.borderColor='#2563EB'; this.style.backgroundColor='#F8FAFC';"
                        onmouseleave="this.style.borderColor='#E2E8F0'; this.style.backgroundColor='#FFFFFF';"
                        title="Buka Permintaan Bergabung"
                    >
                        <div style="display: flex; align-items: center; gap: 8px; color: #0F172A; font-size: 13px; font-weight: 600;">
                            <i data-lucide="users" style="width: 16px; height: 16px; color: #2563EB;"></i>
                            <span>
                                @if($reqCount > 0)
                                    <strong>{{ $reqCount }} pelamar</strong> menunggu respon konfirmasi
                                @else
                                    Kelola pelamar & permohonan bergabung tim
                                @endif
                            </span>
                        </div>
                        <i data-lucide="arrow-right" style="width: 16px; height: 16px; color: #2563EB;"></i>
                    </div>

                    <!-- Card Bottom Action Row -->
                    <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #F1F5F9; padding-top: 14px; flex-wrap: wrap; gap: 10px;">
                        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            <button
                                type="button"
                                wire:click="openProjectDetail('{{ $p->id }}')"
                                class="btn btn-sm btn-outline"
                                style="font-size: 12px; padding: 7px 14px; border-radius: 10px; display: flex; align-items: center; gap: 6px;"
                            >
                                <i data-lucide="eye" style="width: 14px; height: 14px;"></i>
                                <span>Detail Proyek</span>
                            </button>

                            <!-- Rekomendasi SAW Button (Dimasukkan ke Proyek Saya) -->
                            <button
                                type="button"
                                wire:click="openSawForProject('{{ $p->id }}')"
                                class="btn btn-sm btn-primary"
                                style="font-size: 12px; padding: 7px 16px; border-radius: 10px; background-color: #2563EB; display: flex; align-items: center; gap: 6px; box-shadow: 0 2px 8px rgba(37,99,235,0.25);"
                                title="Lihat Rekomendasi Kandidat Mahasiswa Berdasarkan Algoritma SPK SAW"
                            >
                                <i data-lucide="sparkles" style="width: 15px; height: 15px;"></i>
                                <span>Lihat Rekomendasi Anggota </span>
                            </button>
                        </div>

                        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            <button
                                type="button"
                                wire:click="openProjectForm('{{ $p->id }}')"
                                class="btn btn-sm btn-outline"
                                style="font-size: 12px; padding: 7px 12px; border-radius: 10px; display: flex; align-items: center; gap: 5px;"
                                title="Edit Informasi Proyek"
                            >
                                <i data-lucide="edit" style="width: 13px; height: 13px;"></i>
                                <span>Edit</span>
                            </button>

                            <button
                                type="button"
                                wire:click="toggleCloseProject('{{ $p->id }}')"
                                class="btn btn-sm btn-outline"
                                style="font-size: 12px; padding: 7px 12px; border-radius: 10px; color: #D97706; border-color: #FDE68A; display: flex; align-items: center; gap: 5px;"
                            >
                                <i data-lucide="{{ $p->status === 'open' ? 'lock' : 'unlock' }}" style="width: 13px; height: 13px;"></i>
                                <span>{{ $p->status === 'open' ? 'Tutup Lowongan' : 'Buka Lowongan' }}</span>
                            </button>

                            <button
                                type="button"
                                wire:click="deleteProject('{{ $p->id }}')"
                                onclick="confirm('Hapus proyek ini secara permanen?') || event.stopImmediatePropagation()"
                                class="btn btn-sm btn-outline"
                                style="font-size: 12px; padding: 7px 12px; border-radius: 10px; color: #DC2626; border-color: #FECACA; display: flex; align-items: center; gap: 5px;"
                                title="Hapus Proyek"
                            >
                                <i data-lucide="trash-2" style="width: 13px; height: 13px;"></i>
                                <span>Hapus</span>
                            </button>
                        </div>
                    </div>
                </div>
            @empty
                <div class="tm-card" style="padding: 48px; text-align: center; color: var(--color-text-muted); grid-column: 1 / -1; background-color: #FFFFFF;">
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--color-primary-pale); color: var(--color-primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
                        <i data-lucide="folder-plus" style="width: 24px; height: 24px;"></i>
                    </div>
                    <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 4px;">
                        Belum Menginisiasi Proyek
                    </h3>
                    <p style="font-size: 13px; max-width: 360px; margin: 0 auto 16px;">
                        Punya ide proyek menarik? Inisiasi proyek sekarang dan rekrut rekan tim dengan bantuan rekomendasi SPK SAW!
                    </p>
                    <button type="button" wire:click="openProjectForm" class="btn btn-primary btn-sm">
                        <i data-lucide="plus-circle" style="width: 15px; height: 15px;"></i>
                        <span>Buat Proyek Baru Sekarang</span>
                    </button>
                </div>
            @endforelse
        </div>
    @else
        <!-- Subtab 2: Proyek yang Saya Ikuti -->
        <div class="projects-grid">
            @forelse($myJoined as $p)
                <div class="tm-card tm-card-blue-stroke" style="padding: 22px; background-color: #FFFFFF; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden;">
                    <div>
                        @if($p->poster_url)
                            <div
                                wire:click="openProjectDetail('{{ $p->id }}')"
                                style="position: relative; height: 140px; margin: -22px -22px 16px -22px; overflow: hidden; background-color: #F1F5F9; cursor: pointer;"
                            >
                                <img
                                    src="{{ $p->poster_url }}"
                                    alt="{{ $p->title }}"
                                    style="width: 100%; height: 100%; object-fit: cover; display: block;"
                                />
                                <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(15, 23, 42, 0.45) 0%, transparent 60%);"></div>
                                <div style="position: absolute; top: 10px; right: 10px; background-color: rgba(15, 23, 42, 0.7); backdrop-filter: blur(4px); color: #FFFFFF; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 9999px; display: flex; align-items: center; gap: 4px;">
                                    <i data-lucide="image" style="width: 11px; height: 11px;"></i>
                                    <span>Pamflet Proyek</span>
                                </div>
                            </div>
                        @endif
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                            <span class="badge badge-sky" style="font-size: 11px;">{{ $p->category }}</span>
                            <span class="badge badge-success" style="font-size: 11px;">
                                Anggota Aktif
                            </span>
                        </div>

                        <h3 wire:click="openProjectDetail('{{ $p->id }}')" style="font-size: 17px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 8px; cursor: pointer; line-height: 1.35;">
                            {{ $p->title }}
                        </h3>

                        <p style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.5; margin-bottom: 14px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                            {{ $p->description }}
                        </p>

                        <div style="font-size: 12.5px; color: var(--color-text-muted); margin-bottom: 16px;">
                            Ketua Proyek: <strong>{{ $p->owner_name }}</strong> ({{ $p->prodi }})
                        </div>
                    </div>

                    <div style="border-top: 1px solid var(--color-border-subtle); padding-top: 14px; display: flex; align-items: center; justify-content: space-between;">
                        <button
                            type="button"
                            wire:click="openChatWith('{{ $p->owner_id }}')"
                            class="btn btn-sm btn-outline"
                            style="font-size: 12px;"
                        >
                            <i data-lucide="message-square" style="width: 14px; height: 14px;"></i>
                            <span>Chat Ketua</span>
                        </button>

                        <button
                            type="button"
                            wire:click="openProjectDetail('{{ $p->id }}')"
                            class="btn btn-sm btn-primary"
                            style="font-size: 12px;"
                        >
                            <span>Detail Tim</span>
                        </button>
                    </div>
                </div>
            @empty
                <div class="tm-card" style="padding: 48px; text-align: center; color: var(--color-text-muted); grid-column: 1 / -1; background-color: #FFFFFF;">
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--color-primary-pale); color: var(--color-primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
                        <i data-lucide="users" style="width: 24px; height: 24px;"></i>
                    </div>
                    <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 4px;">
                        Belum Bergabung di Tim Lain
                    </h3>
                    <p style="font-size: 13px; max-width: 360px; margin: 0 auto 16px;">
                        Anda belum terdaftar sebagai anggota di proyek mahasiswa lain. Jelajahi lowongan proyek dan kirimkan lamaran!
                    </p>
                    <button type="button" wire:click="setTab('discovery')" class="btn btn-primary btn-sm">
                        <i data-lucide="compass" style="width: 15px; height: 15px;"></i>
                        <span>Jelajah Lowongan Proyek</span>
                    </button>
                </div>
            @endforelse
        </div>
    @endif

    <!-- Subtab 3: Proyek yang Saya Simpan (Bookmark) -->
    @if($myProjectsSubTab === 'saved')
        <div class="projects-grid">
            @forelse($bookmarkedProjects as $project)
                @include('livewire.student.partials.project-card', ['project' => $project])
            @empty
                <div class="tm-card" style="padding: 48px; text-align: center; color: var(--color-text-muted); grid-column: 1 / -1; background-color: #FFFFFF;">
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--color-primary-pale); color: var(--color-primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
                        <i data-lucide="bookmark" style="width: 24px; height: 24px;"></i>
                    </div>
                    <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 4px;">
                        Belum Ada Proyek Tersimpan
                    </h3>
                    <p style="font-size: 13px; max-width: 360px; margin: 0 auto 16px;">
                        Klik ikon bookmark pada kartu proyek di Beranda atau Jelajah Proyek untuk menyimpannya di sini.
                    </p>
                    <button type="button" wire:click="setTab('discovery')" class="btn btn-primary btn-sm">
                        <i data-lucide="compass" style="width: 15px; height: 15px;"></i>
                        <span>Jelajah Lowongan Proyek</span>
                    </button>
                </div>
            @endforelse
        </div>
    @endif
</div>
