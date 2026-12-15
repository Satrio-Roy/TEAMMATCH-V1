<div style="padding-bottom: 60px;">
    <!-- 1. Header Greeting -->
    <div style="margin-bottom: 20px;">
        <h1 style="font-size: 26px; font-weight: 800; color: var(--color-text-primary); letter-spacing: -0.5px; line-height: 1.25;">
            Selamat Datang,<br />
            Temukan <span style="color: var(--color-primary);">Tim Terbaikmu</span>
        </h1>
    </div>

    <!-- 2. Pusat Informasi Lomba & Leaderboard Pemenang (2 Kolom Berdampingan) -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 18px; align-items: stretch; margin-bottom: 22px;">
        <!-- Kolom Kiri: Pusat Informasi Lomba Banner -->
        <div
            class="tm-card tm-card-blue-stroke"
            style="padding: 20px 24px; background: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #EFF6FF 100%); border-radius: 24px; border: 1.5px solid #BFDBFE; box-shadow: 0 4px 20px -2px rgba(37, 99, 235, 0.08); display: flex; flex-direction: column; justify-content: space-between;"
        >
            <div>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; gap: 8px;">
                    <div style="display: flex; align-items: center; gap: 12px; min-width: 0;">
                        <div style="width: 42px; height: 42px; border-radius: 50%; background-color: var(--color-primary); color: #FFFFFF; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25); flex-shrink: 0;">
                            <i data-lucide="trophy" style="width: 20px; height: 20px;"></i>
                        </div>
                        <div style="min-width: 0;">
                            <h3 style="font-size: 16.5px; font-weight: 800; color: var(--color-text-primary); margin: 0;">
                                Pusat Informasi Lomba
                            </h3>
                            <p style="font-size: 12px; color: var(--color-text-secondary); margin: 2px 0 0 0;">
                                Katalog lomba terpusat & pengingat deadline
                            </p>
                        </div>
                    </div>

                    <span style="padding: 4px 12px; background-color: #2563EB; color: #FFFFFF; border-radius: 9999px; font-size: 11.5px; font-weight: 700; white-space: nowrap; flex-shrink: 0;">
                        {{ $urgentCompetitions->count() }} Mendesak
                    </span>
                </div>

                @if($urgentCompetitions->isNotEmpty())
                    @php $topComp = $urgentCompetitions->first(); @endphp
                    <div
                        wire:click="openCompetitionDetail('{{ $topComp->id }}')"
                        style="background-color: #FFFFFF; border-radius: 16px; padding: 12px 16px; border: 1px solid #BFDBFE; display: flex; align-items: center; justify-content: space-between; cursor: pointer; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);"
                    >
                        <div style="display: flex; align-items: center; gap: 12px; min-width: 0;">
                            <div style="width: 36px; height: 36px; border-radius: 10px; background-color: #FEE2E2; color: #DC2626; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                                <i data-lucide="clock" style="width: 18px; height: 18px;"></i>
                            </div>
                            <div style="min-width: 0;">
                                <div style="font-size: 13.5px; font-weight: 700; color: var(--color-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                    {{ $topComp->title }}
                                </div>
                                <div style="font-size: 11.5px; color: var(--color-text-secondary); margin-top: 2px;">
                                    Sisa {{ ceil((strtotime($topComp->deadline) - time()) / 86400) }} hari lagi • {{ $topComp->category }}
                                </div>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" style="width: 18px; height: 18px; color: var(--color-text-muted); flex-shrink: 0; margin-left: 8px;"></i>
                    </div>
                @endif
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
                <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; background-color: #FFFFFF; border-radius: 9999px; border: 1px solid #BFDBFE; font-size: 12px; font-weight: 700; color: var(--color-primary);">
                    <i data-lucide="sparkles" style="width: 13px; height: 13px;"></i>
                    <span>{{ $competitions->count() }} Lomba Tersedia</span>
                </div>

                <div wire:click="setTab('competitions')" style="display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 700; color: var(--color-primary); cursor: pointer;">
                    <span>Buka Katalog</span>
                    <i data-lucide="chevron-right" style="width: 16px; height: 16px;"></i>
                </div>
            </div>
        </div>

        <!-- Kolom Kanan: Leaderboard Pemenang (Pill Rows gaya referensi, tema biru-putih TeamMatch) -->
        <div
            class="tm-card tm-card-blue-stroke"
            style="padding: 20px 22px; background: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #EFF6FF 100%); border-radius: 24px; border: 1.5px solid #BFDBFE; box-shadow: 0 4px 20px -2px rgba(37, 99, 235, 0.08); display: flex; flex-direction: column; justify-content: space-between;"
        >
            <div style="text-align: center; margin-bottom: 14px;">
                <h3 style="font-size: 17px; font-weight: 800; color: var(--color-text-primary); margin: 0; letter-spacing: -0.3px;">
                    Leaderboard Pemenang
                </h3>
                <p style="font-size: 11.5px; color: var(--color-text-secondary); margin: 3px 0 0 0;">
                    Total gabungan juara 1 sampai 3 &amp; keikutsertaan lomba
                </p>
            </div>

            <div style="display: flex; flex-direction: column; gap: 9px;">
                @forelse(($achievementLeaderboard ?? collect())->take(4) as $idx => $row)
                    @php
                        $rank = $idx + 1;
                        $isTop = $rank === 1;
                        $isMe = $currentStudent && (int) $currentStudent->id === (int) $row['id'];
                        $firstName = explode(' ', trim((string) $row['name']))[0] ?? $row['name'];
                    @endphp
                    <div
                        title="{{ $row['name'] }} ({{ $row['prodi'] }})"
                        style="display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 6px 16px 6px 7px; border-radius: 9999px; background: {{ $isTop ? 'linear-gradient(90deg, #EFF6FF 0%, #FFFFFF 50%, #EFF6FF 100%)' : '#FFFFFF' }}; border: {{ $isTop ? '1.5px solid #60A5FA' : '1px solid #E2E8F0' }}; box-shadow: {{ $isTop ? '0 4px 14px rgba(37, 99, 235, 0.14)' : '0 1px 4px rgba(15, 23, 42, 0.04)' }};"
                    >
                        <!-- Avatar + Nama Singkat -->
                        <div style="display: flex; align-items: center; gap: 8px; min-width: 0; flex: 0 1 118px;">
                            <div style="width: 38px; height: 38px; border-radius: 50%; padding: 2px; background: {{ $isTop ? 'linear-gradient(135deg, #2563EB 0%, #38BDF8 100%)' : 'linear-gradient(135deg, #93C5FD 0%, #CBD5E1 100%)' }}; flex-shrink: 0;">
                                @if(!empty($row['avatar_url']))
                                    <img
                                        src="{{ $row['avatar_url'] }}"
                                        alt="{{ $row['name'] }}"
                                        style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; background-color: #FFFFFF;"
                                    />
                                @else
                                    <div style="width: 100%; height: 100%; border-radius: 50%; background-color: #EFF6FF; color: #1D4ED8; font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center;">
                                        {{ $row['initial'] }}
                                    </div>
                                @endif
                            </div>
                            <div style="min-width: 0;">
                                <div style="font-size: 12px; font-weight: 700; color: var(--color-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                    {{ $firstName }}
                                </div>
                                <div style="font-size: 10px; font-weight: 600; color: {{ $isMe ? '#2563EB' : 'var(--color-text-muted)' }};">
                                    {{ $isMe ? 'Kamu' : '#' . $rank }}
                                </div>
                            </div>
                        </div>

                        <!-- Kolom Angka: Juara 1 | Juara 2 | Juara 3 | Total | Lomba -->
                        <div style="display: grid; grid-template-columns: repeat(5, minmax(36px, 1fr)); gap: 4px; flex: 1; text-align: center; align-items: center;">
                            <div>
                                <div style="font-size: 13.5px; font-weight: 800; color: var(--color-text-primary); line-height: 1.1;">{{ $row['juara1'] }}</div>
                                <div style="font-size: 9.5px; font-weight: 600; color: var(--color-text-muted); margin-top: 2px;">Juara 1</div>
                            </div>
                            <div>
                                <div style="font-size: 13.5px; font-weight: 800; color: var(--color-text-primary); line-height: 1.1;">{{ $row['juara2'] }}</div>
                                <div style="font-size: 9.5px; font-weight: 600; color: var(--color-text-muted); margin-top: 2px;">Juara 2</div>
                            </div>
                            <div>
                                <div style="font-size: 13.5px; font-weight: 800; color: var(--color-text-primary); line-height: 1.1;">{{ $row['juara3'] }}</div>
                                <div style="font-size: 9.5px; font-weight: 600; color: var(--color-text-muted); margin-top: 2px;">Juara 3</div>
                            </div>
                            <div>
                                <div style="font-size: 14px; font-weight: 900; color: var(--color-primary); line-height: 1.1;">{{ $row['total_prestasi'] }}</div>
                                <div style="font-size: 9.5px; font-weight: 700; color: var(--color-primary); margin-top: 2px;">Total</div>
                            </div>
                            <div>
                                <div style="font-size: 13.5px; font-weight: 800; color: #0F172A; line-height: 1.1;">{{ $row['total_lomba'] }}</div>
                                <div style="font-size: 9.5px; font-weight: 600; color: var(--color-text-muted); margin-top: 2px;">Lomba</div>
                            </div>
                        </div>
                    </div>
                @empty
                    <div style="text-align: center; padding: 20px; font-size: 12.5px; color: var(--color-text-muted);">
                        Belum ada data pemenang lomba.
                    </div>
                @endforelse
            </div>
        </div>
    </div>

    <!-- 3. Quick Action Pills (Sama dengan style pill di Jelajah Proyek) -->
    <div style="margin-bottom: 28px;">
        <div
            class="quick-actions-scroll"
            role="region"
            aria-label="Aksi cepat proyek"
            style="display: flex; align-items: center; gap: 8px; overflow-x: auto; padding-bottom: 4px;"
            x-data="{
                isDown: false,
                dragged: false,
                startX: 0,
                startScrollLeft: 0,
                startDrag(e) {
                    if (e.button !== 0 || this.$el.scrollWidth <= this.$el.clientWidth) return;
                    this.isDown = true;
                    this.dragged = false;
                    this.startX = e.pageX;
                    this.startScrollLeft = this.$el.scrollLeft;
                },
                onDrag(e) {
                    if (!this.isDown) return;
                    const dx = e.pageX - this.startX;
                    if (Math.abs(dx) > 5) {
                        this.dragged = true;
                        this.$el.classList.add('is-dragging');
                        this.$el.scrollLeft = this.startScrollLeft - dx;
                    }
                },
                endDrag() {
                    if (!this.isDown) return;
                    this.isDown = false;
                    this.$el.classList.remove('is-dragging');
                    if (this.dragged) {
                        setTimeout(() => { this.dragged = false; }, 0);
                    }
                }
            }"
            @mousedown="startDrag($event)"
            @mousemove.window="onDrag($event)"
            @mouseup.window="endDrag()"
            @click.capture="if (dragged) { $event.stopImmediatePropagation(); $event.preventDefault(); }"
        >
            <!-- 1. Buat Proyek -->
            <button
                type="button"
                wire:click="openProjectForm"
                style="display: inline-flex; align-items: center; gap: 7px; padding: 8px 16px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; white-space: nowrap; border: 1.5px solid var(--color-primary); background-color: var(--color-primary); color: #FFFFFF; cursor: pointer; transition: all 0.15s ease; flex-shrink: 0;"
            >
                <i data-lucide="plus-circle" style="width: 15px; height: 15px; flex-shrink: 0;"></i>
                <span>Buat Proyek</span>
            </button>

            <!-- 2. Proyek Saya -->
            <button
                type="button"
                wire:click="setTab('my-projects')"
                style="display: inline-flex; align-items: center; gap: 7px; padding: 8px 16px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; white-space: nowrap; border: 1.5px solid #BFDBFE; background-color: #FFFFFF; color: #1E3A8A; cursor: pointer; transition: all 0.15s ease; flex-shrink: 0;"
            >
                <i data-lucide="folder" style="width: 15px; height: 15px; flex-shrink: 0;"></i>
                <span>Proyek Saya</span>
            </button>

            <!-- 3. Undangan Bergabung -->
            <button
                type="button"
                wire:click="setTab('invitations')"
                style="display: inline-flex; align-items: center; gap: 7px; padding: 8px 16px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; white-space: nowrap; border: 1.5px solid #BFDBFE; background-color: #FFFFFF; color: #1E3A8A; cursor: pointer; transition: all 0.15s ease; flex-shrink: 0;"
            >
                <i data-lucide="mail" style="width: 15px; height: 15px; flex-shrink: 0;"></i>
                <span>Undangan Bergabung</span>
                @if($pendingInvitationCount > 0)
                    <span style="background-color: #2563EB; color: #FFFFFF; font-size: 10px; font-weight: 700; border-radius: 9999px; padding: 1px 6px; line-height: 1.4;">
                        {{ $pendingInvitationCount }}
                    </span>
                @endif
            </button>

            <!-- 4. Permintaan Bergabung -->
            <button
                type="button"
                wire:click="setTab('join-requests')"
                style="display: inline-flex; align-items: center; gap: 7px; padding: 8px 16px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; white-space: nowrap; border: 1.5px solid #BFDBFE; background-color: #FFFFFF; color: #1E3A8A; cursor: pointer; transition: all 0.15s ease; flex-shrink: 0;"
            >
                <i data-lucide="user-plus" style="width: 15px; height: 15px; flex-shrink: 0;"></i>
                <span>Permintaan Bergabung</span>
                @if($incomingJoinRequestCount > 0)
                    <span style="background-color: #EF4444; color: #FFFFFF; font-size: 10px; font-weight: 700; border-radius: 9999px; padding: 1px 6px; line-height: 1.4;">
                        {{ $incomingJoinRequestCount }}
                    </span>
                @endif
            </button>
        </div>
    </div>

    <!-- 4. Rekomendasi Lowongan Proyek (Identik 1:1 ProjectCard) -->
    <div>
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
            <div>
                <h2 style="font-size: 20px; font-weight: 800; color: var(--color-text-primary);">Rekomendasi Proyek</h2>
                <p style="font-size: 13px; color: var(--color-text-secondary); margin-top: 2px;">
                    Disesuaikan dengan keahlian & profilmu
                </p>
            </div>

            <span wire:click="setTab('discovery')" style="font-size: 13.5px; font-weight: 700; color: var(--color-primary); cursor: pointer;">
                Lihat Semua
            </span>
        </div>

        <div class="projects-grid">
            @forelse($recommendedProjects->take(4) as $project)
                @include('livewire.student.partials.project-card', ['project' => $project, 'showShare' => true, 'variant' => 'home_v2'])
            @empty
                <div class="tm-card" style="padding: 36px; text-align: center; color: var(--color-text-muted); grid-column: 1 / -1; background-color: #FFFFFF;">
                    <div style="width: 44px; height: 44px; border-radius: 50%; background: var(--color-primary-pale); color: var(--color-primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">
                        <i data-lucide="sparkles" style="width: 22px; height: 22px;"></i>
                    </div>
                    <h3 style="font-size: 15px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 4px;">
                        Belum Ada Rekomendasi Proyek Lain
                    </h3>
                    <p style="font-size: 12.5px; max-width: 360px; margin: 0 auto 12px;">
                        Saat ini semua lowongan proyek yang tersedia adalah inisiasi Anda sendiri atau sudah Anda ikuti.
                    </p>
                    <button type="button" wire:click="setTab('discovery')" class="btn btn-sm btn-outline">
                        Jelajah Seluruh Proyek
                    </button>
                </div>
            @endforelse
        </div>
    </div>
</div>
