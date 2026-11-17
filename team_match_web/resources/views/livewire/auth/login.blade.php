<div class="min-h-screen w-full flex items-center justify-center p-4 md:p-8 bg-gradient-to-br from-blue-50/60 via-slate-50 to-indigo-50/40">
    <div class="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <!-- Left Column: Value Proposition & Brand -->
        <div class="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-600 rounded-3xl p-8 md:p-10 text-white shadow-2xl flex flex-col justify-between min-h-[580px]">
            <div>
                <!-- Brand Header -->
                <div class="flex items-center gap-3 mb-8">
                    <div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 font-black text-xl shadow-md">
                        TM
                    </div>
                    <div>
                        <h1 class="text-2xl font-black tracking-tight leading-none">TeamMatch</h1>
                        <span class="text-[11px] font-bold uppercase tracking-wider text-blue-200">
                            {{ $activeRoleTab === 'dosen' ? 'Portal Dosen & Koordinator PJBL' : 'Portal Mahasiswa Kolaboratif' }}
                        </span>
                    </div>
                </div>

                <h2 class="text-2xl md:text-3xl font-black leading-tight mb-4 tracking-tight">
                    Sistem Pembentukan Tim PJBL & Rekomendasi Berbasis SPK SAW.
                </h2>
                <p class="text-xs text-blue-100 leading-relaxed mb-8">
                    Solusi terpadu pencocokan mahasiswa lintas prodi dengan kalkulasi matematis objektif, peninjauan berkas karya resmi, dan moderasi dosen pembimbing.
                </p>

                <!-- Value Bullets -->
                <div class="space-y-4">
                    <div class="flex items-start gap-3 bg-white/10 rounded-2xl p-3 border border-white/10">
                        <i data-lucide="sparkles" class="w-5 h-5 text-yellow-300 mt-0.5 flex-shrink-0"></i>
                        <div>
                            <h4 class="text-xs font-bold">Algoritma SPK SAW 6 Kriteria</h4>
                            <p class="text-[11px] text-blue-200">Perankingan matematis benefit C1–C6 secara transparan.</p>
                        </div>
                    </div>

                    <div class="flex items-start gap-3 bg-white/10 rounded-2xl p-3 border border-white/10">
                        <i data-lucide="shield-check" class="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0"></i>
                        <div>
                            <h4 class="text-xs font-bold">Validasi Portofolio Dosen (ACC)</h4>
                            <p class="text-[11px] text-blue-200">Karya terverifikasi otomatis mendongkrak skor pengalaman (C5) ke nilai 1.0.</p>
                        </div>
                    </div>

                    <div class="flex items-start gap-3 bg-white/10 rounded-2xl p-3 border border-white/10">
                        <i data-lucide="play-circle" class="w-5 h-5 text-sky-300 mt-0.5 flex-shrink-0"></i>
                        <div>
                            <h4 class="text-xs font-bold">Mode Demo Siap Uji (Zero-Setup)</h4>
                            <p class="text-[11px] text-blue-200">Data dummy interaktif sudah terpasang otomatis tanpa perlu instalasi database server.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Footer Meta -->
            <div class="pt-6 border-t border-white/15 flex justify-between items-center text-[11px] text-blue-200">
                <span>Teknologi: Laravel 11 + Livewire 3</span>
                <span>Semester Ganjil 2026/2027</span>
            </div>
        </div>

        <!-- Right Column: Login Card & Demo Quick Access -->
        <div class="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-slate-200">
            <!-- Role Toggle Switch -->
            <div class="flex p-1 bg-slate-100 rounded-2xl mb-6">
                <button
                    type="button"
                    wire:click="setRoleTab('mahasiswa')"
                    class="flex-1 py-2 text-xs font-extrabold rounded-xl transition-all {{ $activeRoleTab === 'mahasiswa' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800' }}"
                >
                    👨‍🎓 Portal Mahasiswa
                </button>
                <button
                    type="button"
                    wire:click="setRoleTab('dosen')"
                    class="flex-1 py-2 text-xs font-extrabold rounded-xl transition-all {{ $activeRoleTab === 'dosen' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800' }}"
                >
                    👨‍🏫 Portal Dosen / Admin
                </button>
            </div>

            <div class="mb-6">
                <h3 class="text-xl font-extrabold text-slate-900 tracking-tight">
                    {{ $activeRoleTab === 'dosen' ? 'Login Dosen & Koordinator' : 'Login Akun Mahasiswa' }}
                </h3>
                <p class="text-xs text-slate-500 mt-1">
                    {{ $activeRoleTab === 'dosen' ? 'Masukkan NIP atau Email Dosen resmi Anda.' : 'Masukkan NIM atau Email mahasiswa kampus Anda.' }}
                </p>
            </div>

            @if($errorMessage)
                <div class="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 font-semibold">
                    {{ $errorMessage }}
                </div>
            @endif

            <!-- Login Form -->
            <form wire:submit.prevent="submitLogin" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1.5">
                        {{ $activeRoleTab === 'dosen' ? 'NIP atau Email Dosen' : 'NIM atau Email Mahasiswa' }}
                    </label>
                    <div class="relative">
                        <i data-lucide="mail" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
                        <input
                            type="text"
                            wire:model="identifier"
                            placeholder="{{ $activeRoleTab === 'dosen' ? 'Contoh: hendra@dosen.ac.id' : 'Contoh: 220101045 atau siti@student.ac.id' }}"
                            class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            required
                        >
                    </div>
                </div>

                <div>
                    <div class="flex items-center justify-between mb-1.5">
                        <label class="text-xs font-bold text-slate-700">Kata Sandi</label>
                        <span class="text-[11px] font-bold text-blue-600">Password Demo: {{ $activeRoleTab === 'dosen' ? 'admin12345' : 'demo12345' }}</span>
                    </div>
                    <div class="relative">
                        <i data-lucide="lock" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
                        <input
                            type="password"
                            wire:model="password"
                            class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            required
                        >
                    </div>
                </div>

                <button
                    type="submit"
                    class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                >
                    <span>Masuk Sekarang</span>
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
            </form>

            <!-- Quick Demo 1-Click Login -->
            <div class="mt-6 pt-5 border-t border-slate-100">
                <div class="flex items-center justify-between mb-3">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {{ $activeRoleTab === 'dosen' ? 'Pilih Akun Demo Dosen (1-Klik)' : 'Pilih Akun Demo Mahasiswa (1-Klik)' }}
                    </span>
                    <span class="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                        Quick Testing
                    </span>
                </div>

                <div class="space-y-2">
                    @if($activeRoleTab === 'dosen')
                        @foreach($admins as $adm)
                            <button
                                type="button"
                                wire:click="quickLogin('{{ $adm->email }}')"
                                class="w-full flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/60 transition-all text-left cursor-pointer group"
                            >
                                <div class="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0 group-hover:scale-105 transition-transform">
                                    {{ strtoupper(substr($adm->name, 0, 2)) }}
                                </div>
                                <div class="min-w-0 flex-1">
                                    <p class="text-xs font-bold text-slate-800 truncate">{{ $adm->name }}</p>
                                    <p class="text-[10px] text-slate-500 truncate">NIP: {{ $adm->identifier ?? '1985...' }} • Dosen PJBL</p>
                                </div>
                            </button>
                        @endforeach
                    @else
                        @foreach($students as $st)
                            <button
                                type="button"
                                wire:click="quickLogin('{{ $st->email }}')"
                                class="w-full flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/60 transition-all text-left cursor-pointer group"
                            >
                                <div class="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                                    @if($st->studentProfile && $st->studentProfile->avatar_url)
                                        <img src="{{ $st->studentProfile->avatar_url }}" alt="{{ $st->name }}" class="w-full h-full object-cover">
                                    @else
                                        {{ strtoupper(substr($st->name, 0, 1)) }}
                                    @endif
                                </div>
                                <div class="min-w-0 flex-1">
                                    <div class="flex items-center gap-1.5">
                                        <p class="text-xs font-bold text-slate-800 truncate">{{ $st->name }}</p>
                                        @if($st->studentProfile && $st->studentProfile->portfolioVerification && $st->studentProfile->portfolioVerification->status === 'verified')
                                            <span class="text-[9px] font-bold bg-emerald-100 text-emerald-800 px-1 rounded">ACC</span>
                                        @endif
                                    </div>
                                    <p class="text-[10px] text-slate-500 truncate">{{ $st->studentProfile->study_program ?? 'Informatika' }} • NIM {{ $st->identifier }}</p>
                                </div>
                            </button>
                        @endforeach
                    @endif
                </div>
            </div>
        </div>
    </div>
</div>
