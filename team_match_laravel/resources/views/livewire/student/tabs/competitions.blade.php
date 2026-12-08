<div style="padding: 16px 0 60px;">
    <!-- Header -->
    <div style="margin-bottom: 18px;">
        <h1 style="font-size: 22px; font-weight: 800; color: var(--color-text-primary); letter-spacing: -0.4px; line-height: 1.25;">
            Pusat Informasi Lomba
        </h1>
        <p style="font-size: 13px; color: var(--color-text-secondary); margin-top: 2px;">
            Katalog Terpusat &amp; Pengingat Deadline
        </p>
    </div>

    <!-- Search Bar (Pill Rounded) -->
    <div style="position: relative; margin-bottom: 14px;">
        <i data-lucide="search" style="position: absolute; left: 16px; top: 50%; transform: translateY(-50%); width: 17px; height: 17px; color: var(--color-text-muted);"></i>
        <input
            type="text"
            wire:model.live.debounce.250ms="compSearchQuery"
            placeholder="Cari lomba, penyelenggara, atau keahlian"
            class="input-field"
            style="height: 46px; padding-left: 44px; padding-right: 40px; border-radius: 9999px; font-size: 13.5px; background-color: #FFFFFF;"
        />
        @if($compSearchQuery !== '')
            <button
                type="button"
                wire:click="$set('compSearchQuery', '')"
                style="position: absolute; right: 14px; top: 50%; transform: translateY(-50%); background: transparent; border: none; cursor: pointer; color: var(--color-text-muted); display: inline-flex; align-items: center;"
            >
                <i data-lucide="x" style="width: 16px; height: 16px;"></i>
            </button>
        @endif
    </div>

    <!-- Row 1: Deadline Filter Chips -->
    <div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 4px;">
        <button
            type="button"
            wire:click="setCompDeadlineFilter('semua')"
            style="display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; white-space: nowrap; cursor: pointer; transition: all 0.15s ease; border: 1.5px solid {{ $compDeadlineFilter === 'semua' ? '#93C5FD' : '#E2E8F0' }}; background-color: {{ $compDeadlineFilter === 'semua' ? '#EFF6FF' : '#FFFFFF' }}; color: {{ $compDeadlineFilter === 'semua' ? '#1D4ED8' : 'var(--color-text-secondary)' }};"
        >
            <span>Semua</span>
        </button>

        <button
            type="button"
            wire:click="setCompDeadlineFilter('urgent')"
            style="display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; white-space: nowrap; cursor: pointer; transition: all 0.15s ease; border: 1.5px solid {{ $compDeadlineFilter === 'urgent' ? '#FCA5A5' : '#E2E8F0' }}; background-color: {{ $compDeadlineFilter === 'urgent' ? '#FEE2E2' : '#FFFFFF' }}; color: {{ $compDeadlineFilter === 'urgent' ? '#DC2626' : 'var(--color-text-primary)' }};"
        >
            <i data-lucide="bell-ring" style="width: 14px; height: 14px; color: #EF4444;"></i>
            <span>Mendesak (&lt;7 Hari)</span>
        </button>

        <button
            type="button"
            wire:click="setCompDeadlineFilter('thisMonth')"
            style="display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; white-space: nowrap; cursor: pointer; transition: all 0.15s ease; border: 1.5px solid {{ $compDeadlineFilter === 'thisMonth' ? '#93C5FD' : '#E2E8F0' }}; background-color: {{ $compDeadlineFilter === 'thisMonth' ? '#DBEAFE' : '#FFFFFF' }}; color: {{ $compDeadlineFilter === 'thisMonth' ? '#1D4ED8' : 'var(--color-text-primary)' }};"
        >
            <i data-lucide="calendar" style="width: 14px; height: 14px;"></i>
            <span>Bulan Ini (&lt;30 Hari)</span>
        </button>

        <button
            type="button"
            wire:click="setCompDeadlineFilter('saved')"
            style="display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; white-space: nowrap; cursor: pointer; transition: all 0.15s ease; border: 1.5px solid {{ $compDeadlineFilter === 'saved' ? '#93C5FD' : '#E2E8F0' }}; background-color: {{ $compDeadlineFilter === 'saved' ? '#DBEAFE' : '#FFFFFF' }}; color: {{ $compDeadlineFilter === 'saved' ? '#1D4ED8' : 'var(--color-text-primary)' }};"
        >
            <i data-lucide="bookmark" style="width: 14px; height: 14px;"></i>
            <span>Tersimpan</span>
        </button>
    </div>

    <!-- Row 2: Category Filter Chips -->
    <div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 10px; margin-bottom: 10px;">
        @php
            $compCategories = ['Semua', 'UI/UX Design', 'Software Dev', 'Data Science', 'IoT & Smart City', 'Business', 'KTI'];
        @endphp
        @foreach($compCategories as $cat)
            @php $isCatSelected = $compCategoryFilter === $cat; @endphp
            <button
                type="button"
                wire:key="comp-cat-{{ $loop->index }}"
                wire:click="setCompCategoryFilter('{{ $cat }}')"
                style="padding: 6px 14px; border-radius: 9999px; font-size: 12.5px; font-weight: {{ $isCatSelected ? '700' : '500' }}; white-space: nowrap; cursor: pointer; transition: all 0.15s ease; border: 1.5px solid {{ $isCatSelected ? '#6EE7B7' : '#E2E8F0' }}; background-color: {{ $isCatSelected ? '#ECFDF5' : '#FFFFFF' }}; color: {{ $isCatSelected ? '#059669' : 'var(--color-text-secondary)' }};"
            >
                {{ $cat }}
            </button>
        @endforeach
    </div>

    <!-- Row 3: Counter & Filter & Urutkan Button -->
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; flex-wrap: wrap;">
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 13px; font-weight: 700; color: var(--color-text-primary);">
                Menampilkan {{ $competitions->count() }} Lomba
            </span>
            @if($compSearchQuery !== '' || $compCategoryFilter !== 'Semua' || $compDeadlineFilter !== 'semua' || $compLevelFilter !== 'Semua' || $compOnlyFree)
                <button
                    type="button"
                    wire:click="resetCompFilters"
                    style="background: transparent; border: none; color: var(--color-primary); font-size: 12px; font-weight: 700; cursor: pointer; text-decoration: underline;"
                >
                    Reset
                </button>
            @endif
        </div>

        <button
            type="button"
            wire:click="toggleCompFilterModal"
            style="display: inline-flex; align-items: center; gap: 7px; padding: 7px 14px; border-radius: 9999px; background-color: #FFFFFF; border: 1px solid #CBD5E1; font-size: 12.5px; font-weight: 700; color: var(--color-text-primary); cursor: pointer; box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);"
        >
            <i data-lucide="sliders-horizontal" style="width: 14px; height: 14px;"></i>
            <span>Filter &amp; Urutkan</span>
        </button>
    </div>

    <!-- Urgent Alert Banner (Coral-Pink Card) -->
    @if($urgentCompCount > 0 && $compDeadlineFilter !== 'urgent')
        <div
            style="padding: 16px 18px; background-color: #FFF1F2; border: 1px solid #FECDD3; border-radius: 20px; margin-bottom: 18px; display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;"
        >
            <div style="display: flex; align-items: center; gap: 14px; min-width: 0; flex: 1;">
                <div style="width: 42px; height: 42px; border-radius: 50%; background-color: #FFFFFF; color: #F43F5E; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 2px 8px rgba(244, 63, 94, 0.12);">
                    <i data-lucide="alert-circle" style="width: 22px; height: 22px;"></i>
                </div>
                <div style="min-width: 0;">
                    <div style="font-size: 14px; font-weight: 800; color: #E11D48; line-height: 1.3;">
                        Perhatian: {{ $urgentCompCount }} Lomba Segera Ditutup!
                    </div>
                    <div style="font-size: 12px; color: var(--color-text-primary); margin-top: 2px;">
                        Deadline kurang dari 7 hari. Jangan sampai terlambat mendaftar!
                    </div>
                </div>
            </div>

            <button
                type="button"
                wire:click="setCompDeadlineFilter('urgent')"
                style="padding: 9px 18px; border-radius: 9999px; background-color: #F43F5E; color: #FFFFFF; border: none; font-size: 12.5px; font-weight: 700; cursor: pointer; white-space: nowrap; box-shadow: 0 4px 12px rgba(244, 63, 94, 0.25);"
            >
                Lihat Lomba
            </button>
        </div>
    @endif

    <!-- Competitions Grid -->
    <div class="projects-grid">
        @forelse($competitions as $c)
            @php
                $nowTs = strtotime(date('Y-m-d'));
                $diff = !empty($c->deadline) ? (int) ceil((strtotime($c->deadline) - $nowTs) / 86400) : 30;
                $isExpired = $diff < 0;
                $isCritical = !$isExpired && $diff <= 3;
                $isUrgent = !$isExpired && $diff <= 7;
                $isBookmarked = in_array($c->id, $bookmarkedCompIds);
                $hasReminder = in_array($c->id, $reminderCompIds);
                $feeInt = (int) ($c->biaya_pendaftaran ?? 0);
                $isFree = $feeInt <= 0;
                $prizeText = !empty($c->total_hadiah)
                    ? (is_numeric($c->total_hadiah) ? 'RP ' . number_format((float) $c->total_hadiah, 0, ',', '.') : $c->total_hadiah)
                    : null;
                if ($isExpired) {
                    $urgencyText = 'Pendaftaran Ditutup';
                } elseif ($diff === 0) {
                    $urgencyText = 'Tutup Hari Ini';
                } elseif ($diff === 1) {
                    $urgencyText = 'Tutup Besok (H-1)';
                } elseif ($diff <= 3) {
                    $urgencyText = "Tersisa {$diff} Hari (Mendesak)";
                } elseif ($diff <= 7) {
                    $urgencyText = "Tersisa {$diff} Hari";
                } else {
                    $urgencyText = 'Buka s/d ' . date('d M Y', strtotime($c->deadline));
                }
            @endphp

            <div
                wire:key="comp-card-{{ $c->id }}"
                wire:click="openCompetitionDetail('{{ $c->id }}')"
                class="tm-card tm-card-interactive"
                style="border-radius: 22px; background-color: #FFFFFF; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; border: {{ $isCritical ? '1.5px solid rgba(244, 63, 94, 0.35)' : '1px solid var(--color-border)' }};"
            >
                <div>
                    <!-- Header Badges: Category, Level, & Urgency -->
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
                        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                            <span style="padding: 4px 10px; border-radius: 9999px; background-color: var(--color-primary-pale); border: 1px solid var(--color-primary-light); color: var(--color-primary); font-size: 11px; font-weight: 700;">
                                {{ $c->category }}
                            </span>
                            <span style="padding: 4px 10px; border-radius: 9999px; background-color: var(--color-surface-variant); border: 1px solid var(--color-border); color: var(--color-text-secondary); font-size: 10.5px; font-weight: 600;">
                                {{ $c->level ?? 'Nasional' }}
                            </span>
                        </div>

                        <span
                            style="display: inline-flex; align-items: center; gap: 4px; padding: 4px 10px; border-radius: 9999px; font-size: 11px; font-weight: 700; background-color: {{ $isUrgent ? '#FFF1F2' : '#EFF6FF' }}; border: 1px solid {{ $isUrgent ? '#FECDD3' : '#BFDBFE' }}; color: {{ $isUrgent ? '#E11D48' : '#1D4ED8' }};"
                        >
                            @if($isUrgent)
                                <i data-lucide="alert-triangle" style="width: 12px; height: 12px;"></i>
                            @endif
                            <span>{{ $urgencyText }}</span>
                        </span>
                    </div>

                    <!-- Title -->
                    <h3 style="font-size: 16.5px; font-weight: 800; color: var(--color-text-primary); line-height: 1.35; margin-bottom: 6px;">
                        {{ $c->title }}
                    </h3>

                    <!-- Organizer -->
                    <div style="display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--color-text-secondary); margin-bottom: 12px;">
                        <i data-lucide="landmark" style="width: 14px; height: 14px; color: var(--color-text-muted); flex-shrink: 0;"></i>
                        <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">{{ $c->organizer }}</span>
                    </div>

                    <!-- Prize & Registration Fee Pills -->
                    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">
                        @if($prizeText)
                            <span style="display: inline-flex; align-items: center; gap: 5px; padding: 4px 11px; border-radius: 9999px; background-color: #FEF3C7; border: 1px solid #FDE68A; color: #B45309; font-size: 11.5px; font-weight: 700;">
                                <i data-lucide="trophy" style="width: 13px; height: 13px;"></i>
                                <span>{{ $prizeText }}</span>
                            </span>
                        @endif

                        <span style="display: inline-flex; align-items: center; padding: 4px 11px; border-radius: 9999px; font-size: 11.5px; font-weight: 700; background-color: {{ $isFree ? '#DCFCE7' : '#EFF6FF' }}; border: 1px solid {{ $isFree ? '#BBF7D0' : '#BFDBFE' }}; color: {{ $isFree ? '#15803D' : '#1D4ED8' }};">
                            {{ $isFree ? 'Gratis' : 'Rp ' . number_format($feeInt, 0, ',', '.') }}
                        </span>
                    </div>
                </div>

                <!-- Footer -->
                @php
                    $deadlineText = !empty($c->deadline) ? date('d M Y', strtotime($c->deadline)) : '-';
                @endphp
                <div style="border-top: 1px solid var(--color-border-subtle); padding-top: 12px; display: flex; align-items: center; justify-content: space-between;">
                    <div style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: {{ $hasReminder ? 'var(--color-primary)' : 'var(--color-text-muted)' }}; font-weight: 600;">
                        <i data-lucide="{{ $hasReminder ? 'bell-ring' : 'clock' }}" style="width: 14px; height: 14px;"></i>
                        <span>{{ $hasReminder ? 'Pengingat Aktif • ' . $deadlineText : 'Batas Pendaftaran: ' . $deadlineText }}</span>
                    </div>

                    <div style="display: flex; align-items: center; gap: 6px;">
                        <button
                            type="button"
                            wire:click.stop="toggleCompetitionBookmark('{{ $c->id }}')"
                            class="btn-icon"
                            title="{{ $isBookmarked ? 'Hapus Simpanan' : 'Simpan Lomba' }}"
                            style="width: 32px; height: 32px; border: none; background: transparent; color: {{ $isBookmarked ? 'var(--color-primary)' : 'var(--color-text-muted)' }};"
                        >
                            <i data-lucide="bookmark" style="width: 16px; height: 16px; {{ $isBookmarked ? 'fill: currentColor;' : '' }}"></i>
                        </button>
                        <i data-lucide="chevron-right" style="width: 15px; height: 15px; color: var(--color-text-muted);"></i>
                    </div>
                </div>
            </div>
        @empty
            <div class="tm-card" style="padding: 48px; text-align: center; color: var(--color-text-muted); grid-column: 1 / -1; background-color: #FFFFFF;">
                <p style="font-size: 14px; font-weight: 600;">Tidak ada kompetisi yang cocok dengan filter Anda.</p>
            </div>
        @endforelse
    </div>

    <!-- Filter & Urutkan Modal -->
    @if($isCompFilterModalOpen)
        <div class="modal-overlay" wire:click.self="toggleCompFilterModal" style="z-index: 1050;">
            <div class="modal-content" style="max-width: 440px; padding: 24px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
                    <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary);">Filter &amp; Urutkan Lomba</h3>
                    <button type="button" wire:click="toggleCompFilterModal" class="btn-icon" style="width: 32px; height: 32px;">
                        <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                    </button>
                </div>

                <div style="display: flex; flex-direction: column; gap: 14px;">
                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                            Urutkan Berdasarkan
                        </label>
                        <select wire:model.live="compSortBy" class="input-field">
                            <option value="deadlineAsc">Batas Pendaftaran Terdekat</option>
                            <option value="prizeDesc">Total Hadiah Terbesar</option>
                            <option value="newest">Terbaru Ditambahkan</option>
                        </select>
                    </div>

                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                            Tingkat Kompetisi
                        </label>
                        <select wire:model.live="compLevelFilter" class="input-field">
                            <option value="Semua">Semua Tingkat</option>
                            <option value="Nasional">Nasional</option>
                            <option value="Internasional">Internasional</option>
                            <option value="Regional">Regional</option>
                            <option value="Universitas">Universitas</option>
                        </select>
                    </div>

                    <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; cursor: pointer;">
                        <input type="checkbox" wire:model.live="compOnlyFree" />
                        <span>Hanya Tampilkan Lomba Gratis</span>
                    </label>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 20px;">
                    <button type="button" wire:click="resetCompFilters" class="btn btn-sm btn-outline">Reset</button>
                    <button type="button" wire:click="toggleCompFilterModal" class="btn btn-sm btn-primary">Terapkan</button>
                </div>
            </div>
        </div>
    @endif
</div>
