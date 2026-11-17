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
                        'primary-light': '#EFF6FF',
                    }
                }
            }
        }
    </script>
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .nav-active {
            background-color: #EFF6FF;
            color: #2563EB;
            font-weight: 700;
            border-left: 3px solid #2563EB;
        }
    </style>
    @livewireStyles
</head>
<body class="bg-slate-50 text-slate-800 antialiased h-screen flex overflow-hidden">
    <!-- 1. Left Sidebar -->
    <aside class="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col flex-shrink-0 z-20 select-none">
        <!-- Brand Header -->
        <div class="h-16 px-6 border-b border-slate-100 flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-sm">
                TM
            </div>
            <div>
                <h1 class="text-sm font-extrabold tracking-tight text-slate-900 leading-none">TeamMatch</h1>
                <span class="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded mt-0.5 inline-block">
                    Portal Mahasiswa
                </span>
            </div>
        </div>

        <!-- Navigation Menu -->
        <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            <div class="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Menu Utama</div>

            <a href="{{ route('mahasiswa.dashboard') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.dashboard') ? 'nav-active' : '' }}">
                <i data-lucide="layout-dashboard" class="w-4 h-4"></i>
                <span>Beranda</span>
            </a>

            <a href="{{ route('mahasiswa.discovery') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.discovery') ? 'nav-active' : '' }}">
                <i data-lucide="compass" class="w-4 h-4"></i>
                <span>Jelajah Proyek</span>
            </a>

            <a href="{{ route('mahasiswa.recommendations') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.recommendations') ? 'nav-active' : '' }}">
                <i data-lucide="sparkles" class="w-4 h-4 text-blue-600"></i>
                <span class="font-bold text-blue-700">Rekomendasi Rekan (SAW)</span>
            </a>

            <div class="pt-4 px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Kolaborasi & Tim</div>

            <a href="{{ route('mahasiswa.my-projects') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.my-projects') ? 'nav-active' : '' }}">
                <i data-lucide="folder-kanban" class="w-4 h-4"></i>
                <span>Proyek Saya</span>
            </a>

            <a href="{{ route('mahasiswa.competitions') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.competitions') ? 'nav-active' : '' }}">
                <i data-lucide="trophy" class="w-4 h-4"></i>
                <span>Pusat Info Lomba</span>
            </a>

            <div class="pt-4 px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Akun Mahasiswa</div>

            <a href="{{ route('mahasiswa.profile') }}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-50 {{ request()->routeIs('mahasiswa.profile') ? 'nav-active' : '' }}">
                <i data-lucide="user" class="w-4 h-4"></i>
                <span>Profil & Portofolio</span>
            </a>
        </nav>

        <!-- Profile & Logout Footer -->
        <div class="p-3 border-t border-slate-100 bg-slate-50/50">
            <div class="flex items-center gap-3 p-2 rounded-xl bg-white border border-slate-200/80 shadow-xs mb-2">
                <div class="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {{ strtoupper(substr(auth()->user()->name ?? 'M', 0, 1)) }}
                </div>
                <div class="min-w-0 flex-1">
                    <p class="text-xs font-bold text-slate-800 truncate">{{ auth()->user()->name ?? 'Mahasiswa' }}</p>
                    <p class="text-[10px] text-slate-500 truncate">{{ auth()->user()->identifier ?? 'NIM' }}</p>
                </div>
                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button type="submit" title="Keluar (Logout)" class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer">
                        <i data-lucide="log-out" class="w-4 h-4"></i>
                    </button>
                </form>
            </div>
            <div class="text-[11px] px-1 text-slate-400 flex justify-between items-center">
                <span>Laravel Livewire 3</span>
                <a href="http://localhost:8001" target="_blank" class="text-blue-600 hover:underline font-bold text-[10px]">Portal Admin (8001) ↗</a>
            </div>
        </div>
    </aside>

    <!-- 2. Main Content Wrapper -->
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        <!-- Top Header -->
        <header class="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-4 z-10 flex-shrink-0">
            <div class="flex items-center gap-2">
                <h2 class="text-base font-black text-slate-900 tracking-tight">{{ $headerTitle ?? 'Portal Mahasiswa' }}</h2>
            </div>
            <div class="flex items-center gap-3">
                <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl text-xs font-medium text-slate-700">
                    <i data-lucide="calendar" class="w-3.5 h-3.5 text-slate-500"></i>
                    <span>Semester Ganjil 2026/2027</span>
                </div>
                <a href="{{ route('mahasiswa.profile') }}" class="flex items-center gap-2 pl-2 pr-3 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full transition-colors">
                    <div class="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-[10px]">
                        {{ strtoupper(substr(auth()->user()->name ?? 'M', 0, 1)) }}
                    </div>
                    <span class="text-xs font-bold text-slate-700">{{ explode(' ', auth()->user()->name ?? 'Mahasiswa')[0] }}</span>
                </a>
            </div>
        </header>

        <!-- Dynamic Content Body -->
        <main class="flex-1 overflow-y-auto p-6">
            {{ $slot }}
        </main>
    </div>

    @livewireScripts
    <script>
        document.addEventListener('DOMContentLoaded', () => { if (window.lucide) lucide.createIcons(); });
        document.addEventListener('livewire:navigated', () => { if (window.lucide) lucide.createIcons(); });
    </script>
</body>
</html>
