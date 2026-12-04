@php
    $pageTitles = [
        'home' => ['title' => 'Beranda Mahasiswa', 'breadcrumb' => 'TEAMMATCH / BERANDA'],
        'discovery' => ['title' => 'Jelajah Proyek Kolaborasi', 'breadcrumb' => 'PROYEK / EKSPLORASI'],
        'recommendations' => ['title' => 'SPK Rekomendasi Rekan Tim (SAW)', 'breadcrumb' => 'KECERDASAN TIM / REKOMENDASI SAW'],
        'competitions' => ['title' => 'Pusat Informasi Kompetisi & Lomba', 'breadcrumb' => 'PRESTASI / KATALOG LOMBA'],
        'my-projects' => ['title' => 'Proyek Saya & Kelola Pelamar', 'breadcrumb' => 'AKTIVITAS / PROYEK TIM'],
        'join-requests' => ['title' => 'Permintaan Bergabung', 'breadcrumb' => 'AKTIVITAS / PERMINTAAN BERGABUNG'],
        'invitations' => ['title' => 'Undangan Bergabung', 'breadcrumb' => 'AKTIVITAS / UNDANGAN BERGABUNG'],
        'chat' => ['title' => 'Pesan & Diskusi Privat', 'breadcrumb' => 'KOMUNIKASI / CHAT'],
        'profile' => ['title' => 'Profil Mahasiswa', 'breadcrumb' => 'AKUN / PROFIL SAYA'],
        'settings' => ['title' => 'Pengaturan & Demo Switcher', 'breadcrumb' => 'SISTEM / PENGATURAN'],
        'notifications' => ['title' => 'Pusat Notifikasi', 'breadcrumb' => 'AKUN / NOTIFIKASI'],
    ];
    $currentInfo = $pageTitles[$activeTab] ?? ['title' => 'Portal Mahasiswa', 'breadcrumb' => 'TEAMMATCH'];
    $totalNotifs = ($unreadNotificationCount ?? 0) + $urgentCompCount + $pendingInvitationCount + $incomingJoinRequestCount;
@endphp

<style>
    .mobile-menu-btn {
        display: none;
    }
    @media (max-width: 1024px) {
        .mobile-menu-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 36px;
            border-radius: 10px;
            border: 1px solid #E2E8F0;
            background: #FFFFFF;
            color: #0F172A;
            cursor: pointer;
            flex-shrink: 0;
        }
        .app-topheader {
            padding: 0 14px !important;
        }
    }
</style>

<header
    class="app-topheader"
    style="position: sticky; top: 0; z-index: 900; background-color: rgba(255, 255, 255, 0.94); backdrop-filter: blur(16px); border-bottom: 1px solid #E5E9F2; height: 64px; display: flex; align-items: center; justify-content: space-between; padding: 0 28px;"
>
    <!-- Left: Hamburger (Mobile) + Breadcrumb & Title -->
    <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
        <button
            type="button"
            class="mobile-menu-btn"
            @click="mobileSidebarOpen = !mobileSidebarOpen"
            title="Buka Menu"
        >
            <i data-lucide="menu" style="width: 18px; height: 18px;"></i>
        </button>
        <div style="min-width: 0;">
            <div style="font-size: 10px; font-weight: 700; color: #2563EB; text-transform: uppercase; letter-spacing: 0.05em; line-height: 1;">
                {{ $currentInfo['breadcrumb'] }}
            </div>
            <h1 style="font-size: 19px; font-weight: 800; color: #0F172A; margin-top: 3px; letter-spacing: -0.4px; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                {{ $currentInfo['title'] }}
            </h1>
        </div>
    </div>

    <!-- Right: Action Icons & Profile Chip -->
    <div style="display: flex; align-items: center; gap: 10px;">
        <!-- Buat Proyek Button -->
        <button
            type="button"
            wire:click="openProjectForm"
            title="Buat Proyek Baru"
            style="height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid #E2E8F0; background: #FFFFFF; display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; color: #0F172A; font-size: 12.5px; font-weight: 600; transition: all 0.15s ease; white-space: nowrap;"
            onmouseenter="this.style.borderColor='#CBD5E1'; this.style.backgroundColor='#F8FAFC';"
            onmouseleave="this.style.borderColor='#E2E8F0'; this.style.backgroundColor='#FFFFFF';"
        >
            <i data-lucide="plus" style="width: 14px; height: 14px; color: #2563EB; stroke-width: 2.5;"></i>
            <span>Buat Proyek</span>
        </button>

        <!-- Chat Icon Button -->
        <button
            type="button"
            wire:click="setTab('chat')"
            class="btn-icon"
            title="Buka Chat"
            style="width: 34px; height: 34px; border-radius: 50%; border: 1px solid #E2E8F0; background: #FFFFFF; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #64748B; transition: all 0.15s ease;"
        >
            <i data-lucide="message-circle" style="width: 16px; height: 16px;"></i>
        </button>

        <!-- Notifications Icon Button with Red Badge -->
        <button
            type="button"
            wire:click="setTab('notifications')"
            class="btn-icon"
            title="Notifikasi"
            style="position: relative; width: 34px; height: 34px; border-radius: 50%; border: 1px solid #E2E8F0; background: #FFFFFF; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #64748B; transition: all 0.15s ease;"
        >
            <i data-lucide="bell" style="width: 16px; height: 16px;"></i>
            <span style="position: absolute; top: -2px; right: -2px; min-width: 15px; height: 15px; border-radius: 999px; background-color: #EF4444; color: #FFFFFF; font-size: 9px; font-weight: 700; display: flex; align-items: center; justify-content: center; padding: 0 4px; border: 1.5px solid #FFFFFF;">
                {{ $totalNotifs > 0 ? $totalNotifs : 1 }}
            </span>
        </button>

        <!-- Current Student Avatar Direct Link to Profile -->
        <div
            wire:click="setTab('profile')"
            style="display: flex; align-items: center; gap: 8px; padding: 3px 10px 3px 4px; border-radius: 999px; background: #FFFFFF; border: 1px solid #E2E8F0; cursor: pointer; transition: all 0.15s ease;"
            title="Buka Profil Mahasiswa"
            onmouseenter="this.style.borderColor='#CBD5E1'; this.style.backgroundColor='#F8FAFC';"
            onmouseleave="this.style.borderColor='#E2E8F0'; this.style.backgroundColor='#FFFFFF';"
        >
            <img
                src="{{ $currentStudent->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                alt="{{ $currentStudent->name }}"
                style="width: 26px; height: 26px; border-radius: 50%; object-fit: cover; flex-shrink: 0;"
            />
            <span style="font-size: 12px; font-weight: 600; color: #0F172A; max-width: 110px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                {{ $currentStudent->name }}
            </span>
            <i data-lucide="chevron-right" style="width: 14px; height: 14px; color: #94A3B8;"></i>
        </div>
    </div>
</header>
