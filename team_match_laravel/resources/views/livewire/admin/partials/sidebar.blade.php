<aside class="app-sidebar">
    <!-- Brand Header -->
    <div style="height: 68px; padding: 0 20px; border-bottom: 1px solid var(--color-border); display: flex; alignItems: center; justifyContent: space-between;">
        <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 38px; height: 38px; border-radius: 12px; background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%); display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-weight: 900; font-size: 18px; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);">
                TM
            </div>
            <div>
                <h1 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary); line-height: 1.1;">
                    TeamMatch
                </h1>
                <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--color-primary); background-color: var(--color-primary-pale); padding: 2px 6px; border-radius: 4px; display: inline-block; margin-top: 2px;">
                    Portal Tata Kelola
                </span>
            </div>
        </div>
    </div>

    <!-- Navigation Groups -->
    <div style="flex: 1; padding: 18px 14px; overflow-y: auto; display: flex; flex-direction: column; gap: 20px;">
        <!-- Group 1: Monitoring & Verifikasi -->
        <div>
            <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-muted); padding: 0 10px; margin-bottom: 8px;">
                Tata Kelola Utama
            </div>
            <nav style="display: flex; flex-direction: column; gap: 4px;">
                <!-- Dashboard -->
                <button
                    wire:click="setTab('dashboard')"
                    style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-radius: 12px; border: none; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'dashboard' ? 'var(--color-primary-pale)' : 'transparent' }}; color: {{ $activeTab === 'dashboard' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
                >
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i data-lucide="layout-dashboard" style="width: 18px; height: 18px; color: {{ $activeTab === 'dashboard' ? 'var(--color-primary)' : 'inherit' }};"></i>
                        <span>Dashboard Ekosistem</span>
                    </div>
                </button>

                <!-- Moderasi Proyek -->
                <button
                    wire:click="setTab('projects')"
                    style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-radius: 12px; border: none; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'projects' ? 'var(--color-primary-pale)' : 'transparent' }}; color: {{ $activeTab === 'projects' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
                >
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i data-lucide="folder-kanban" style="width: 18px; height: 18px; color: {{ $activeTab === 'projects' ? 'var(--color-primary)' : 'inherit' }};"></i>
                        <span>Moderasi Proyek</span>
                    </div>
                    @php $pendingCount = \App\Models\Project::where('status', 'menunggu')->count(); @endphp
                    @if($pendingCount > 0)
                        <span style="background-color: #EF4444; color: #FFFFFF; font-size: 11px; font-weight: 800; border-radius: 999px; padding: 1px 7px; box-shadow: 0 1px 3px rgba(239, 68, 68, 0.35);">
                            {{ $pendingCount }}
                        </span>
                    @endif
                </button>

                <!-- Basis Data Mahasiswa -->
                <button
                    wire:click="setTab('students')"
                    style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-radius: 12px; border: none; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'students' ? 'var(--color-primary-pale)' : 'transparent' }}; color: {{ $activeTab === 'students' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
                >
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i data-lucide="users" style="width: 18px; height: 18px; color: {{ $activeTab === 'students' ? 'var(--color-primary)' : 'inherit' }};"></i>
                        <span>Basis Data Mahasiswa</span>
                    </div>
                    @php $studentCount = \App\Models\Student::count(); @endphp
                    @if($studentCount > 0)
                        <span style="background-color: #FEF3C7; color: #B45309; font-size: 11px; font-weight: 800; border-radius: 999px; padding: 1px 7px;">
                            {{ $studentCount }}
                        </span>
                    @endif
                </button>
            </nav>
        </div>

        <!-- Group 2: Program & Prestasi -->
        <div>
            <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-muted); padding: 0 10px; margin-bottom: 8px;">
                Prestasi & Algoritma
            </div>
            <nav style="display: flex; flex-direction: column; gap: 4px;">
                <!-- Katalog Lomba -->
                <button
                    wire:click="setTab('competitions')"
                    style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-radius: 12px; border: none; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'competitions' ? 'var(--color-primary-pale)' : 'transparent' }}; color: {{ $activeTab === 'competitions' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
                >
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i data-lucide="trophy" style="width: 18px; height: 18px; color: {{ $activeTab === 'competitions' ? 'var(--color-primary)' : 'inherit' }};"></i>
                        <span>Katalog Lomba</span>
                    </div>
                </button>

                <!-- Konfigurasi SAW -->
                <button
                    wire:click="setTab('saw')"
                    style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-radius: 12px; border: none; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'saw' ? 'var(--color-primary-pale)' : 'transparent' }}; color: {{ $activeTab === 'saw' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
                >
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i data-lucide="sliders" style="width: 18px; height: 18px; color: {{ $activeTab === 'saw' ? 'var(--color-primary)' : 'inherit' }};"></i>
                        <span>Konfigurasi SPK SAW</span>
                    </div>
                    <span style="background-color: var(--color-secondary-light); color: #166534; font-size: 10.5px; font-weight: 800; border-radius: 6px; padding: 1px 6px;">
                        Aktif
                    </span>
                </button>

                <!-- Laporan & IKU -->
                <button
                    wire:click="setTab('reports')"
                    style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-radius: 12px; border: none; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'reports' ? 'var(--color-primary-pale)' : 'transparent' }}; color: {{ $activeTab === 'reports' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
                >
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i data-lucide="file-text" style="width: 18px; height: 18px; color: {{ $activeTab === 'reports' ? 'var(--color-primary)' : 'inherit' }};"></i>
                        <span>Laporan Capaian IKU</span>
                    </div>
                </button>
            </nav>
        </div>
    </div>

    <!-- Bottom User Profile Card (Unified with Logout) -->
    <div style="flex-shrink: 0; border-top: 1px solid var(--color-border); padding: 12px 14px max(12px, env(safe-area-inset-bottom)); background-color: #FFFFFF;">
        <div
            style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; border-radius: 14px; background-color: var(--color-surface-variant); border: 1px solid var(--color-border);"
        >
            <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
                <img
                    src="{{ auth()->user()->avatar ?? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' }}"
                    alt="{{ auth()->user()->name }}"
                    style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--color-primary); flex-shrink: 0;"
                />
                <div style="min-width: 0; flex: 1;">
                    <div style="font-size: 12.5px; font-weight: 800; color: var(--color-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        {{ auth()->user()->name }}
                    </div>
                    <div style="font-size: 11px; color: var(--color-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        Koordinator  Kampus
                    </div>
                </div>
            </div>

            <form method="POST" action="{{ route('logout') }}" style="margin: 0; flex-shrink: 0;">
                @csrf
                <button
                    type="submit"
                    title="Keluar dari sesi Admin"
                    style="width: 34px; height: 34px; border-radius: 10px; border: 1px solid var(--color-border); background: #FFFFFF; color: #64748B; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s ease; box-shadow: 0 1px 2px rgba(0,0,0,0.05);"
                    onmouseenter="this.style.backgroundColor='#F1F5F9'; this.style.borderColor='#CBD5E1'; this.style.color='#334155';"
                    onmouseleave="this.style.backgroundColor='#FFFFFF'; this.style.borderColor='var(--color-border)'; this.style.color='#64748B';"
                >
                    <i data-lucide="log-out" style="width: 15px; height: 15px;"></i>
                </button>
            </form>
        </div>
    </div>
</aside>
