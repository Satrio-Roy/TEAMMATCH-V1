<div style="width: 100%; box-sizing: border-box;">
    <!-- Top Bar: Title & Action -->
    <div
        style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; flex-wrap: wrap; gap: 12px;"
    >
        <div>
            <h1 style="font-size: 26px; font-weight: 800; letter-spacing: -0.5px;">
                Jelajah Proyek
            </h1>
            <p style="font-size: 13.5px; color: var(--color-text-secondary); margin-top: 2px;">
                Temukan lowongan tim yang sedang mencari keahlian Anda atau inisiasi proyek baru
            </p>
        </div>

        <button
            type="button"
            wire:click="openProjectForm"
            class="btn btn-primary"
            style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; padding: 10px 18px; border-radius: 12px; box-shadow: 0 4px 14px rgba(37, 99, 235, 0.28);"
        >
            <i data-lucide="plus-circle" style="width: 17px; height: 17px;"></i>
            <span>Inisiasi Proyek Baru</span>
        </button>
    </div>

    <!-- Search Bar -->
    <div style="margin-bottom: 14px;">
        <div style="position: relative; width: 100%;">
            <i data-lucide="search" style="position: absolute; left: 16px; top: 50%; transform: translateY(-50%); width: 17px; height: 17px; color: var(--color-text-muted);"></i>
            <input
                type="text"
                wire:model.live.debounce.250ms="searchQuery"
                placeholder="Cari proyek, deskripsi, atau keahlian..."
                class="input-field"
                style="height: 46px; padding-left: 44px; padding-right: 40px; border-radius: 9999px; font-size: 13.5px; background-color: #FFFFFF;"
            />
            @if(!empty($searchQuery))
                <button
                    type="button"
                    wire:click="$set('searchQuery', '')"
                    class="btn-icon"
                    style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); width: 24px; height: 24px; border: none;"
                >
                    <i data-lucide="x" style="width: 14px; height: 14px;"></i>
                </button>
            @endif
        </div>
    </div>

    <!-- Category Filter Chips -->
    <div class="category-chips-scroll">
        @php
            $categories = [
                'Semua',
                'IoT & Lingkungan',
                'EdTech',
                'Healthcare',
                'Artificial Intelligence',
                'Mobile App',
                'Sistem Informasi',
                'FinTech',
                'UI/UX Design',
                'Software Dev',
                'Data Science',
                'Business',
                'KTI',
            ];
        @endphp
        @foreach($categories as $cat)
            <button
                type="button"
                wire:click="$set('selectedCategory', '{{ $cat }}')"
                style="padding: 7px 16px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; white-space: nowrap; border: 1.5px solid {{ $selectedCategory === $cat ? 'var(--color-primary)' : '#BFDBFE' }}; background-color: {{ $selectedCategory === $cat ? 'var(--color-primary)' : '#FFFFFF' }}; color: {{ $selectedCategory === $cat ? '#FFFFFF' : '#1E3A8A' }}; cursor: pointer; transition: all 0.15s ease;"
            >
                {{ $cat }}
            </button>
        @endforeach
    </div>

    <!-- Count & Filter Lanjutan Row (Sama dengan Mobile) -->
    @php
        $hasActiveFilters = $filterProgram !== 'Semua' || $filterCohort !== 'Semua' || $filterStatus !== 'Semua';
    @endphp
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px; flex-wrap: wrap;">
        <span style="font-size: 13px; font-weight: 700; color: var(--color-text-primary);">
            Menampilkan {{ $discoveryProjects->count() }} Proyek
        </span>

        <div style="display: flex; align-items: center; gap: 8px;">
            @if($hasActiveFilters)
                <button
                    type="button"
                    wire:click="resetDiscoveryFilters"
                    style="height: 36px; border-radius: 9999px; padding: 0 12px; font-size: 12px; font-weight: 600; color: var(--color-error); border: 1px solid #FECACA; background-color: #FFFFFF; cursor: pointer; display: inline-flex; align-items: center; gap: 5px;"
                >
                    <i data-lucide="rotate-ccw" style="width: 13px; height: 13px;"></i>
                    <span>Reset</span>
                </button>
            @endif

            <button
                type="button"
                wire:click="toggleFilterDrawer"
                style="height: 36px; border-radius: 9999px; padding: 0 14px; display: inline-flex; align-items: center; gap: 7px; font-size: 12.5px; font-weight: 700; cursor: pointer; border: 1px solid {{ $hasActiveFilters ? '#2563EB' : '#CBD5E1' }}; background-color: {{ $hasActiveFilters ? '#EFF6FF' : '#FFFFFF' }}; color: {{ $hasActiveFilters ? '#1D4ED8' : '#0F172A' }};"
            >
                <i data-lucide="sliders-horizontal" style="width: 14px; height: 14px;"></i>
                <span>Filter Lanjutan</span>
                @if($hasActiveFilters)
                    <span style="width: 7px; height: 7px; border-radius: 50%; background-color: #2563EB;"></span>
                @endif
            </button>
        </div>
    </div>

    <!-- Active Filters Summary Tag Bar -->
    @if($hasActiveFilters)
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 18px; flex-wrap: wrap;">
            <span style="font-size: 12px; font-weight: 700; color: var(--color-text-muted);">Filter Terpasang:</span>
            @if($filterProgram !== 'Semua')
                <span class="badge badge-sky" style="font-size: 11px;">Prodi: {{ $filterProgram }}</span>
            @endif
            @if($filterCohort !== 'Semua')
                <span class="badge badge-sky" style="font-size: 11px;">Angkatan: {{ $filterCohort }}</span>
            @endif
            @if($filterStatus !== 'Semua')
                <span class="badge badge-primary" style="font-size: 11px;">Status: {{ $filterStatus }}</span>
            @endif
        </div>
    @endif

    <!-- Projects Grid -->
    <div class="projects-grid">
        @forelse($discoveryProjects as $project)
            @include('livewire.student.partials.project-card', ['project' => $project])
        @empty
            <div class="tm-card" style="padding: 48px; text-align: center; color: var(--color-text-muted); grid-column: 1 / -1; background-color: #FFFFFF;">
                <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--color-primary-pale); color: var(--color-primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
                    <i data-lucide="folder-search" style="width: 24px; height: 24px;"></i>
                </div>
                <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 4px;">
                    Tidak Ada Proyek yang Cocok
                </h3>
                <p style="font-size: 13px; max-width: 380px; margin: 0 auto 14px;">
                    Coba sesuaikan kata kunci pencarian atau reset filter program studi & status Anda.
                </p>
                <button type="button" wire:click="resetDiscoveryFilters" class="btn btn-sm btn-outline">
                    Reset Filter
                </button>
            </div>
        @endforelse
    </div>
</div>
