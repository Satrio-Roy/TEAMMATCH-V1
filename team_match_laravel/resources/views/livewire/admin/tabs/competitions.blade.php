<div style="display: flex; flex-direction: column; gap: 20px;">
    <!-- Header -->
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
        <div>
            <h2 style="font-size: 20px; font-weight: 900; color: var(--color-text-primary); letter-spacing: -0.3px;">
                Katalog Lomba & Delegasi Prestasi
            </h2>
            <p style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 2px;">
                Kelola kompetisi mahasiswa nasional/internasional dan monitor pembentukan tim delegasi kampus.
            </p>
        </div>

        <button
            wire:click="openAddCompetitionModal"
            class="btn btn-primary btn-sm"
            style="height: 38px;"
        >
            <i data-lucide="plus" style="width: 16px; height: 16px;"></i>
            <span>Tambah Kompetisi Baru</span>
        </button>
    </div>

    <!-- Grid -->
    <div class="projects-grid">
        @forelse($competitions as $c)
            @php
                $statusColor = match($c->status) {
                    'Mendesak' => '#EF4444',
                    'Aktif' => '#10B981',
                    default => '#3B82F6',
                };
            @endphp
            <div
                class="tm-card tm-card-interactive tm-card-blue-stroke"
                style="border-radius: 20px; overflow: hidden; display: flex; flex-direction: column;"
            >
                <!-- Clickable Poster Cover -->
                <div
                    wire:click="openCompetitionDetailModal('{{ $c->id }}')"
                    style="height: 160px; position: relative; overflow: hidden; background-color: #F1F5F9; cursor: pointer;"
                    title="Klik untuk lihat detail lengkap lomba"
                >
                    <img
                        src="{{ $c->poster_url }}"
                        alt="{{ $c->title }}"
                        style="width: 100%; height: 100%; object-fit: cover;"
                    />
                    <span
                        style="position: absolute; top: 12px; right: 12px; padding: 4px 10px; background-color: rgba(255, 255, 255, 0.92); backdrop-filter: blur(4px); border-radius: 999px; font-size: 11px; font-weight: 700; color: {{ $statusColor }}; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);"
                    >
                        {{ $c->status }}
                    </span>
                    <span
                        style="position: absolute; bottom: 12px; left: 12px; padding: 4px 10px; background-color: rgba(15, 23, 42, 0.75); backdrop-filter: blur(4px); border-radius: 6px; font-size: 11px; font-weight: 600; color: #FFFFFF;"
                    >
                        {{ $c->category }}
                    </span>
                </div>

                <!-- Card Content -->
                <div style="padding: 20px; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 14px;">
                    <div>
                        <h3
                            wire:click="openCompetitionDetailModal('{{ $c->id }}')"
                            style="font-size: 16.5px; font-weight: 800; color: var(--color-text-primary); cursor: pointer; line-height: 1.35; margin-bottom: 6px;"
                        >
                            {{ $c->title }}
                        </h3>

                        <p style="font-size: 12.5px; color: var(--color-text-secondary); margin-bottom: 12px;">
                            Penyelenggara: <strong>{{ $c->organizer }}</strong>
                        </p>

                        <!-- Biaya Pendaftaran & Total Hadiah -->
                        <div>
                            <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; margin-bottom: 4px;">
                                <span style="color: var(--color-text-secondary);">Biaya Pendaftaran:</span>
                                <span style="color: var(--color-primary); font-weight: 800;">
                                    {{ (int) ($c->biaya_pendaftaran ?? 0) <= 0 ? 'Gratis' : 'Rp ' . number_format((int) $c->biaya_pendaftaran, 0, ',', '.') }}
                                </span>
                            </div>
                            @if(!empty($c->total_hadiah))
                                <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 600;">
                                    <span style="color: var(--color-text-secondary);">Total Hadiah:</span>
                                    <span style="color: var(--color-text-primary); font-weight: 700;">
                                        {{ is_numeric($c->total_hadiah) ? 'Rp ' . number_format((float) $c->total_hadiah, 0, ',', '.') : $c->total_hadiah }}
                                    </span>
                                </div>
                            @endif
                        </div>

                        <!-- Deadline -->
                        <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 10px;">
                            Batas Pendaftaran: <strong style="color: var(--color-text-primary);">{{ date('d M Y', strtotime($c->deadline)) }}</strong>
                        </div>
                    </div>

                    <!-- Footer Actions -->
                    <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--color-border-subtle); padding-top: 14px;">
                        <button
                            wire:click="openCompetitionDetailModal('{{ $c->id }}')"
                            class="btn btn-primary btn-sm"
                        >
                            <i data-lucide="eye" style="width: 14px; height: 14px;"></i>
                            <span>Detail & Delegasi ({{ $c->registered_teams }})</span>
                        </button>

                        <div style="display: flex; align-items: center; gap: 6px;">
                            <button
                                wire:click="openEditCompetitionModal('{{ $c->id }}')"
                                class="btn-icon"
                                title="Edit Lomba"
                                style="width: 32px; height: 32px;"
                            >
                                <i data-lucide="pencil" style="width: 14px; height: 14px;"></i>
                            </button>
                            <button
                                wire:click="openDeleteCompetitionModal('{{ $c->id }}')"
                                class="btn-icon"
                                title="Hapus Lomba"
                                style="width: 32px; height: 32px; color: var(--color-error);"
                            >
                                <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        @empty
            <div class="tm-card" style="padding: 48px; text-align: center; color: var(--color-text-muted); grid-column: 1 / -1;">
                <i data-lucide="trophy" style="width: 48px; height: 48px; margin: 0 auto 10px; opacity: 0.3;"></i>
                <p style="font-size: 14px; font-weight: 600;">Belum ada kompetisi yang dipublikasikan.</p>
                <button
                    wire:click="openAddCompetitionModal"
                    class="btn btn-primary btn-sm"
                    style="margin-top: 12px;"
                >
                    Tambah Kompetisi
                </button>
            </div>
        @endforelse
    </div>
</div>
