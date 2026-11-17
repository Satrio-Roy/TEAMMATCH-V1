<header class="app-topheader">
    <div style="display: flex; align-items: center; gap: 14px; flex: 1; max-width: 480px;">
        <div style="position: relative; width: 100%;">
            <i data-lucide="search" style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: var(--color-text-muted);"></i>
            <input
                type="text"
                wire:model.live.debounce.250ms="globalSearch"
                placeholder="Cari proposal proyek, NIM mahasiswa, atau lomba..."
                class="input-field"
                style="padding-left: 38px; padding-right: 60px; height: 40px; font-size: 13px;"
            />
            <span style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); font-size: 10.5px; font-weight: 700; color: var(--color-text-muted); background: var(--color-surface-variant); padding: 2px 6px; border-radius: 4px; border: 1px solid var(--color-border);">
                ⌘K
            </span>
        </div>
    </div>

    <div style="display: flex; align-items: center; gap: 14px;">
        <!-- Semester Pill -->
        <div style="padding: 6px 14px; background-color: #FFFFFF; border: 1px solid #BFDBFE; border-radius: 9999px; display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; color: var(--color-primary); box-shadow: 0 1px 4px rgba(37, 99, 235, 0.06);">
            <i data-lucide="calendar" style="width: 13px; height: 13px;"></i>
            <span>Ganjil 2026/2027</span>
        </div>

        <!-- Sync SIAKAD Button -->
        <button
            wire:click="simulateSiakadSync"
            class="btn btn-outline btn-sm"
            style="height: 38px; gap: 6px;"
            title="Sinkronisasi SIAKAD"
        >
            <i data-lucide="refresh-cw" style="width: 14px; height: 14px; color: var(--color-primary);"></i>
            <span>Sinkron SIAKAD</span>
        </button>

        <!-- Tambah Lomba Button -->
        <button
            wire:click="openAddCompetitionModal"
            class="btn btn-primary btn-sm"
            style="height: 38px;"
        >
            <i data-lucide="plus" style="width: 15px; height: 15px;"></i>
            <span>Tambah Lomba</span>
        </button>
    </div>
</header>
