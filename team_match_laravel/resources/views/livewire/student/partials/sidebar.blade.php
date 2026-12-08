<aside class="app-sidebar" :class="{ 'open': mobileSidebarOpen }" style="width: 210px; min-width: 210px; max-width: 210px; background: #FFFFFF; border-right: 1px solid #E5E9F2; font-family: 'Inter', system-ui, sans-serif; z-index: 1000;">
    <!-- Top Fixed: Brand & Quick Action -->
    <div style="flex-shrink: 0;">
        <!-- Brand Header -->
        <div style="padding: 16px 14px 12px; display: flex; align-items: center; justify-content: space-between;">
            <div wire:click="setTab('home')" style="display: flex; align-items: center; gap: 10px; cursor: pointer; user-select: none;">
                <div style="width: 36px; height: 36px; border-radius: 10px; background: #EFF6FF; border: 1px solid #DBEAFE; display: flex; align-items: center; justify-content: center; overflow: hidden; flex-shrink: 0; padding: 3px;">
                    <img
                        src="{{ asset('logorv.png') }}"
                        alt="TeamMatch Logo"
                        onerror="this.onerror=null;this.src='{{ asset('logon.png') }}';"
                        style="width: 100%; height: 100%; object-fit: contain;"
                    />
                </div>
                <div style="min-width: 0;">
                    <div style="font-size: 14.5px; font-weight: 800; color: #0F172A; letter-spacing: -0.3px; line-height: 1.2;">
                        TeamMatch
                    </div>
                    <div style="font-size: 10px; font-weight: 500; color: #64748B; margin-top: 1px; white-space: nowrap;">
                        Portal Mahasiswa
                    </div>
                </div>
            </div>
        </div>

        <!-- Quick CTA: + Buat Proyek Baru -->
        <div style="padding: 4px 12px 10px;">
            <button
                type="button"
                wire:click="openProjectForm"
                style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 6px; background-color: #2563EB; color: #FFFFFF; font-size: 12px; font-weight: 700; padding: 8px 10px; border-radius: 8px; border: none; cursor: pointer; transition: background-color 0.15s ease;"
                onmouseenter="this.style.backgroundColor='#1D4ED8';"
                onmouseleave="this.style.backgroundColor='#2563EB';"
            >
                <i data-lucide="plus" style="width: 14px; height: 14px; stroke-width: 2.5;"></i>
                <span>Buat Proyek Baru</span>
            </button>
        </div>
    </div>

    <!-- Middle Scrollable: Grouped Navigation -->
    <div class="sidebar-nav-scroll" style="scrollbar-width: thin;">
        <nav @click="if (window.innerWidth <= 1024) mobileSidebarOpen = false" style="padding: 4px 8px 16px; display: flex; flex-direction: column; gap: 14px;">
            <!-- Grup 1: MENU UTAMA -->
            <div>
                <div style="font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #94A3B8; padding: 2px 8px 5px;">
                    MENU UTAMA
                </div>
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    <button
                        wire:click="setTab('home')"
                        style="width: 100%; display: flex; align-items: center; gap: 9px; padding: 7px 10px; border-radius: 6px; border: none; font-size: 12px; font-weight: {{ $activeTab === 'home' ? '700' : '500' }}; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'home' ? '#E8F0FE' : 'transparent' }}; color: {{ $activeTab === 'home' ? '#2563EB' : '#475569' }};"
                    >
                        <i data-lucide="home" style="width: 15px; height: 15px; flex-shrink: 0; color: {{ $activeTab === 'home' ? '#2563EB' : '#64748B' }};"></i>
                        <span>Beranda</span>
                    </button>

                    <button
                        wire:click="setTab('discovery')"
                        style="width: 100%; display: flex; align-items: center; gap: 9px; padding: 7px 10px; border-radius: 6px; border: none; font-size: 12px; font-weight: {{ $activeTab === 'discovery' ? '700' : '500' }}; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'discovery' ? '#E8F0FE' : 'transparent' }}; color: {{ $activeTab === 'discovery' ? '#2563EB' : '#475569' }};"
                    >
                        <i data-lucide="compass" style="width: 15px; height: 15px; flex-shrink: 0; color: {{ $activeTab === 'discovery' ? '#2563EB' : '#64748B' }};"></i>
                        <span>Jelajah Proyek</span>
                    </button>

                    <button
                        wire:click="setTab('competitions')"
                        style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 7px 10px; border-radius: 6px; border: none; font-size: 12px; font-weight: {{ $activeTab === 'competitions' ? '700' : '500' }}; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'competitions' ? '#E8F0FE' : 'transparent' }}; color: {{ $activeTab === 'competitions' ? '#2563EB' : '#475569' }};"
                    >
                        <div style="display: flex; align-items: center; gap: 9px;">
                            <i data-lucide="trophy" style="width: 16px; height: 16px;"></i>
                            <span>Pusat Info Lomba</span>
                        </div>
                        @if($urgentCompCount > 0)
                            <span style="background-color: #EF4444; color: #FFFFFF; font-size: 9.5px; font-weight: 700; border-radius: 999px; padding: 1px 6px;">
                                {{ $urgentCompCount }}
                            </span>
                        @endif
                    </button>
                </div>
            </div>

            <!-- Grup 2: KOLABORASI TIM -->
            <div>
                <div style="font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #94A3B8; padding: 2px 8px 5px;">
                    KOLABORASI TIM
                </div>
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    <button
                        wire:click="setTab('my-projects')"
                        style="width: 100%; display: flex; align-items: center; gap: 9px; padding: 7px 10px; border-radius: 6px; border: none; font-size: 12px; font-weight: {{ $activeTab === 'my-projects' ? '700' : '500' }}; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'my-projects' ? '#E8F0FE' : 'transparent' }}; color: {{ $activeTab === 'my-projects' ? '#2563EB' : '#475569' }};"
                    >
                        <i data-lucide="folder-kanban" style="width: 15px; height: 15px;"></i>
                        <span>Proyek Saya</span>
                    </button>

                    <button
                        wire:click="setTab('join-requests')"
                        style="width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 7px 10px; border-radius: 6px; border: none; text-align: left; font-size: 12px; font-weight: {{ $activeTab === 'join-requests' ? '700' : '500' }}; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'join-requests' ? '#E8F0FE' : 'transparent' }}; color: {{ $activeTab === 'join-requests' ? '#2563EB' : '#475569' }};"
                    >
                        <div style="display: flex; align-items: center; gap: 9px; min-width: 0;">
                            <i data-lucide="user-plus" style="width: 15px; height: 15px; flex-shrink: 0; color: {{ $activeTab === 'join-requests' ? '#2563EB' : '#64748B' }};"></i>
                            <span style="white-space: nowrap;">Permintaan Bergabung</span>
                        </div>
                        @if($incomingJoinRequestCount > 0)
                            <span style="flex-shrink: 0; background-color: #F59E0B; color: #FFFFFF; font-size: 9.5px; font-weight: 700; border-radius: 999px; padding: 1px 6px;">
                                {{ $incomingJoinRequestCount }}
                            </span>
                        @endif
                    </button>

                    <button
                        wire:click="setTab('invitations')"
                        style="width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 7px 10px; border-radius: 6px; border: none; text-align: left; font-size: 12px; font-weight: {{ $activeTab === 'invitations' ? '700' : '500' }}; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'invitations' ? '#E8F0FE' : 'transparent' }}; color: {{ $activeTab === 'invitations' ? '#2563EB' : '#475569' }};"
                    >
                        <div style="display: flex; align-items: center; gap: 9px; min-width: 0;">
                            <i data-lucide="mail" style="width: 15px; height: 15px; flex-shrink: 0; color: {{ $activeTab === 'invitations' ? '#2563EB' : '#64748B' }};"></i>
                            <span style="white-space: nowrap;">Undangan Bergabung</span>
                        </div>
                        @if($pendingInvitationCount > 0)
                            <span style="flex-shrink: 0; background-color: #2563EB; color: #FFFFFF; font-size: 9.5px; font-weight: 700; border-radius: 999px; padding: 1px 6px;">
                                {{ $pendingInvitationCount }}
                            </span>
                        @endif
                    </button>
                </div>
            </div>

            <!-- Grup 3: KOMUNIKASI & AKUN -->
            <div>
                <div style="font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #94A3B8; padding: 2px 8px 5px;">
                    KOMUNIKASI & AKUN
                </div>
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    <button
                        wire:click="setTab('chat')"
                        style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 7px 10px; border-radius: 6px; border: none; font-size: 12px; font-weight: {{ $activeTab === 'chat' ? '700' : '500' }}; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'chat' ? '#E8F0FE' : 'transparent' }}; color: {{ $activeTab === 'chat' ? '#2563EB' : '#475569' }};"
                    >
                        <div style="display: flex; align-items: center; gap: 9px;">
                            <i data-lucide="message-circle" style="width: 15px; height: 15px; flex-shrink: 0; color: {{ $activeTab === 'chat' ? '#2563EB' : '#64748B' }};"></i>
                            <span>Pesan Chat</span>
                        </div>
                        @if($unreadMessageCount > 0)
                            <span style="background-color: #EF4444; color: #FFFFFF; font-size: 9.5px; font-weight: 700; border-radius: 999px; padding: 1px 6px; min-width: 18px; text-align: center; box-shadow: 0 1px 3px rgba(239, 68, 68, 0.35);">
                                {{ $unreadMessageCount }}
                            </span>
                        @endif
                    </button>

                    <button
                        wire:click="setTab('profile')"
                        style="width: 100%; display: flex; align-items: center; gap: 9px; padding: 7px 10px; border-radius: 6px; border: none; font-size: 12px; font-weight: {{ $activeTab === 'profile' ? '700' : '500' }}; cursor: pointer; transition: all 0.15s ease; background-color: {{ $activeTab === 'profile' ? '#E8F0FE' : 'transparent' }}; color: {{ $activeTab === 'profile' ? '#2563EB' : '#475569' }};"
                    >
                        <i data-lucide="user" style="width: 15px; height: 15px; flex-shrink: 0; color: {{ $activeTab === 'profile' ? '#2563EB' : '#64748B' }};"></i>
                        <span>Profil Mahasiswa</span>
                    </button>
                </div>
            </div>
        </nav>
    </div>

    <!-- Bottom User Profile Card (Sidebar Footer) -->
    <div style="flex-shrink: 0; border-top: 1px solid #E5E9F2; padding: 10px 10px max(12px, env(safe-area-inset-bottom)); background-color: #FFFFFF;">
        <div style="padding: 6px 8px 6px 6px; border-radius: 14px; background-color: #F8FAFC; border: 1px solid #E5E9F2; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <div
                wire:click="setTab('profile')"
                style="display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; cursor: pointer; padding: 3px 5px; border-radius: 9px; transition: background-color 0.15s ease;"
                title="Buka Profil Mahasiswa"
                onmouseenter="this.style.backgroundColor='#F1F5F9';"
                onmouseleave="this.style.backgroundColor='transparent';"
            >
                <img
                    src="{{ $currentStudent->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                    alt="{{ $currentStudent->name }}"
                    style="width: 34px; height: 34px; border-radius: 50%; object-fit: cover; border: 1.5px solid #3B82F6; flex-shrink: 0;"
                />
                <div style="min-width: 0; flex: 1;">
                    <div style="font-size: 12px; font-weight: 700; color: #0F172A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2;">
                        {{ $currentStudent->name }}
                    </div>
                    <div style="font-size: 10.5px; color: #64748B; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 1px;">
                        {{ $currentStudent->prodi }} (IPK {{ number_format($currentStudent->gpa, 2) }})
                    </div>
                </div>
            </div>

            <form method="POST" action="{{ route('logout') }}" style="margin: 0; flex-shrink: 0;" onclick="event.stopPropagation();">
                @csrf
                <button
                    type="submit"
                    title="Keluar dari Akun"
                    style="width: 32px; height: 32px; border-radius: 10px; border: 1px solid #E2E8F0; background: #FFFFFF; color: #64748B; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s ease; box-shadow: 0 1px 2px rgba(0,0,0,0.05);"
                    onmouseenter="this.style.backgroundColor='#F1F5F9'; this.style.borderColor='#CBD5E1'; this.style.color='#334155';"
                    onmouseleave="this.style.backgroundColor='#FFFFFF'; this.style.borderColor='#E2E8F0'; this.style.color='#64748B';"
                >
                    <i data-lucide="log-out" style="width: 15px; height: 15px; stroke-width: 2.2;"></i>
                </button>
            </form>
        </div>
    </div>
</aside>
