<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title ?? 'Portal Mahasiswa' }} - TeamMatch PJBL</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#2563EB',
                        'primary-dark': '#1D4ED8',
                        'primary-light': '#DBEAFE',
                        'primary-pale': '#EFF6FF',
                    },
                    borderRadius: {
                        'pill': '9999px',
                        'card': '20px',
                    }
                }
            }
        }
    </script>
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #93C5FD 0%, #BAE6FD 18%, #E0F2FE 45%, #F4F7FB 85%);
            background-attachment: fixed;
            background-repeat: no-repeat;
            background-size: cover;
            min-height: 100vh;
        }
        .nav-item-active {
            background-color: #EFF6FF;
            color: #2563EB;
            font-weight: 700;
            border-left: 3.5px solid #2563EB;
        }
    </style>
    @livewireStyles
</head>
<body class="text-slate-800 antialiased h-screen flex overflow-hidden">
    <!-- 1. Left Sidebar (Identik React TeamMatch) -->
    <aside class="w-64 bg-white/95 backdrop-blur-md border-r border-slate-200 hidden md:flex flex-col flex-shrink-0 z-20 select-none shadow-sm">
        <!-- Top Header & Brand -->
        <div class="h-18 px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <a href="{{ route('mahasiswa.dashboard') }}" class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-white border-1.5 border-blue-200 flex items-center justify-center shadow-md shadow-blue-500/10 shrink-0 p-1">
                    <div class="w-full h-full rounded-lg bg-blue-600 text-white font-black text-xs flex items-center justify-center">
                        TM
                    </div>
                </div>
                <div>
                    <div class="flex items-center gap-1.5">
                        <span class="text-base font-extrabold tracking-tight text-slate-900 leading-none">TeamMatch</span>
                        <span class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 text-[10px] font-bold">PJBL</span>
                    </div>
                    <span class="text-[11px] font-medium text-slate-500 mt-0.5 block">Portal Mahasiswa</span>
                </div>
            </a>
        </div>

        <!-- Navigation Menu -->
        <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            <div class="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Menu Utama</div>

            <a href="{{ route('mahasiswa.dashboard') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.dashboard') ? 'nav-item-active' : '' }}">
                <i data-lucide="home" class="w-4 h-4"></i>
                <span>Beranda</span>
            </a>

            <a href="{{ route('mahasiswa.discovery') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.discovery') ? 'nav-item-active' : '' }}">
                <i data-lucide="compass" class="w-4 h-4"></i>
                <span>Jelajah Proyek</span>
            </a>

            <a href="{{ route('mahasiswa.competitions') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.competitions') ? 'nav-item-active' : '' }}">
                <i data-lucide="trophy" class="w-4 h-4"></i>
                <span>Pusat Info Lomba</span>
            </a>

            <div class="pt-4 px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Kolaborasi & Tim</div>

            <a href="{{ route('mahasiswa.my-projects') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.my-projects') ? 'nav-item-active' : '' }}">
                <i data-lucide="folder-kanban" class="w-4 h-4"></i>
                <span>Proyek Saya</span>
            </a>

            <a href="{{ route('mahasiswa.recommendations') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.recommendations') ? 'nav-item-active' : '' }}">
                <i data-lucide="sparkles" class="w-4 h-4 text-blue-600"></i>
                <span class="font-bold text-blue-700">Rekomendasi Rekan (SAW)</span>
            </a>

            <div class="pt-4 px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Akun Mahasiswa</div>

            <a href="{{ route('mahasiswa.profile') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.profile') ? 'nav-item-active' : '' }}">
                <i data-lucide="user" class="w-4 h-4"></i>
                <span>Profil & Portofolio</span>
            </a>
        </nav>

        <!-- Profile & Logout Footer -->
        <div class="p-3 border-t border-slate-100 bg-slate-50/60">
            <div class="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200 shadow-xs mb-2">
                <div class="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {{ strtoupper(substr(auth()->user()->name ?? 'M', 0, 1)) }}
                </div>
                <div class="min-w-0 flex-1">
                    <p class="text-xs font-bold text-slate-800 truncate">{{ auth()->user()->name ?? 'Mahasiswa' }}</p>
                    <p class="text-[10px] text-slate-500 truncate">NIM: {{ auth()->user()->identifier ?? '220101...' }}</p>
                </div>
                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button type="submit" title="Keluar (Logout)" class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer">
                        <i data-lucide="log-out" class="w-4 h-4"></i>
                    </button>
                </form>
            </div>
            <div class="text-[10px] px-1 text-slate-400 flex justify-between items-center">
                <span>TeamMatch v1.0</span>
                <a href="http://localhost:8001" target="_blank" class="text-blue-600 hover:underline font-bold text-[10px]">Portal Admin (8001) ↗</a>
            </div>
        </div>
    </aside>

    <!-- 2. Main Content Wrapper -->
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        <!-- Top Header (Identik React TopHeader) -->
        <header class="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 flex items-center justify-between gap-4 z-10 flex-shrink-0">
            <div class="flex items-center gap-3 flex-1 max-w-md">
                <div class="relative w-full">
                    <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
                    <input
                        type="text"
                        placeholder="Cari proyek, keahlian, atau kompetisi..."
                        class="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    >
                </div>
            </div>

            <div class="flex items-center gap-3">
                <a href="{{ route('mahasiswa.my-projects') }}" class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm shadow-blue-500/20 transition-all">
                    <i data-lucide="plus-circle" class="w-3.5 h-3.5"></i>
                    <span>+ Buat Tim</span>
                </a>

                <a href="{{ route('mahasiswa.profile') }}" class="flex items-center gap-2 pl-1.5 pr-3 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full transition-colors">
                    <div class="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                        {{ strtoupper(substr(auth()->user()->name ?? 'M', 0, 1)) }}
                    </div>
                    <span class="text-xs font-bold text-slate-700">{{ explode(' ', auth()->user()->name ?? 'Mahasiswa')[0] }}</span>
                </a>
            </div>
        </header>

        <!-- Dynamic Content Body with Atmospheric Backdrop -->
        <main class="flex-1 overflow-y-auto p-4 md:p-8">
            <div class="max-w-6xl mx-auto">
                {{ $slot }}
            </div>
        </main>
    </div>

    @livewireScripts
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            if (window.lucide) lucide.createIcons();
        });
        document.addEventListener('livewire:navigated', () => {
            if (window.lucide) lucide.createIcons();
        });
    </script>
</body>
</html>
