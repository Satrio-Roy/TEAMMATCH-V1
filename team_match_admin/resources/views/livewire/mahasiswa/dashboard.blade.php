<div class="space-y-6">
    <!-- 1. Hero Identity Banner -->
    <div class="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-3xl p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="flex items-center gap-5">
            <div class="w-20 h-20 rounded-2xl bg-white/20 border-2 border-white/30 text-white flex items-center justify-center font-black text-3xl shadow-inner flex-shrink-0 overflow-hidden">
                @if($profile && $profile->avatar_url)
                    <img src="{{ $profile->avatar_url }}" alt="{{ $user->name }}" class="w-full h-full object-cover">
                @else
                    {{ strtoupper(substr($user->name, 0, 1)) }}
                @endif
            </div>
            <div>
                <div class="flex items-center gap-2 flex-wrap">
                    <h1 class="text-2xl font-black tracking-tight text-white">{{ $user->name }}</h1>
                    @if($verif && $verif->status === 'verified')
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 flex items-center gap-1">
                            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-300"></i>
                            <span>Portofolio ACC</span>
                        </span>
                    @elseif($verif && $verif->status === 'pending')
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400/20 text-amber-200 border border-amber-300/30 flex items-center gap-1">
                            <i data-lucide="clock" class="w-3.5 h-3.5 text-amber-300"></i>
                            <span>Menunggu Validasi</span>
                        </span>
                    @elseif($verif && $verif->status === 'revision')
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-400/20 text-rose-200 border border-rose-300/30 flex items-center gap-1">
                            <i data-lucide="alert-circle" class="w-3.5 h-3.5 text-rose-300"></i>
                            <span>Perlu Revisi</span>
                        </span>
                    @else
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/10 text-blue-200 border border-white/20">
                            Portofolio Belum Diajukan
                        </span>
                    @endif
                </div>
                <p class="text-xs text-blue-100 mt-1">
                    NIM: <strong class="text-white">{{ $profile->nim ?? $user->identifier }}</strong> • {{ $profile->study_program ?? 'Teknik Informatika' }} (Angkatan {{ $profile->cohort ?? 2022 }})
                </p>
                <div class="flex items-center gap-2 mt-3">
                    <span class="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-white/20 text-white">
                        IPK: {{ $profile->gpa ?? '3.75' }}
                    </span>
                    <span class="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-white/20 text-white">
                        Status: {{ $profile->team_status ?? 'Tersedia' }}
                    </span>
                </div>
            </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-3">
            <a href="{{ route('mahasiswa.profile') }}" class="px-4 py-2.5 bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2">
                <i data-lucide="file-check" class="w-4 h-4"></i>
                <span>Ajukan / Cek Portofolio</span>
            </a>
            <a href="{{ route('mahasiswa.recommendations') }}" class="px-4 py-2.5 bg-blue-800/80 hover:bg-blue-900 text-white font-bold text-xs rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2">
                <i data-lucide="sparkles" class="w-4 h-4 text-yellow-300"></i>
                <span>Cari Rekan SAW</span>
            </a>
        </div>
    </div>

    <!-- 2. Grid Overview: Proyek Aktif & Rekomendasi Teratas -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left: Proyek PJBL Aktif (2 Cols) -->
        <div class="lg:col-span-2 space-y-4">
            <div class="flex items-center justify-between">
                <div>
                    <h3 class="text-base font-extrabold text-slate-900 tracking-tight">Proyek Kolaborasi Terbuka</h3>
                    <p class="text-xs text-slate-500">Inisiasi proyek PJBL yang sedang membuka lowongan anggota tim</p>
                </div>
                <a href="{{ route('mahasiswa.discovery') }}" class="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
                    <span>Lihat Semua</span>
                    <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                </a>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                @foreach($projects as $p)
                    <div class="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 shadow-xs transition-all space-y-3">
                        <div class="flex items-center justify-between">
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-600 border border-blue-100">
                                {{ $p->category }}
                            </span>
                            <span class="text-[11px] font-bold text-slate-500">
                                {{ $p->filled_slots }}/{{ $p->member_slots }} Anggota
                            </span>
                        </div>
                        <h4 class="text-sm font-bold text-slate-900 line-clamp-2">{{ $p->title }}</h4>
                        <p class="text-xs text-slate-500 line-clamp-2 leading-relaxed">{{ $p->description }}</p>
                        
                        <div class="flex flex-wrap gap-1 pt-1">
                            @foreach(array_slice($p->required_skills ?? [], 0, 3) as $sk)
                                <span class="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-medium">{{ $sk }}</span>
                            @endforeach
                        </div>

                        <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                            <span class="text-slate-400 text-[11px]">Batas: {{ $p->deadline ? $p->deadline->format('d M Y') : '30 Nov 2026' }}</span>
                            <a href="{{ route('mahasiswa.discovery') }}" class="font-bold text-blue-600 hover:underline">Detail →</a>
                        </div>
                    </div>
                @endforeach
            </div>
        </div>

        <!-- Right: Top Candidates SAW Match (1 Col) -->
        <div class="space-y-4">
            <div class="flex items-center justify-between">
                <div>
                    <h3 class="text-base font-extrabold text-slate-900 tracking-tight">Kandidat Terbaik (SAW)</h3>
                    <p class="text-xs text-slate-500">Kandidat dengan skor kecocokan tertinggi</p>
                </div>
                <a href="{{ route('mahasiswa.recommendations') }}" class="text-xs font-bold text-blue-600 hover:underline">Selengkapnya</a>
            </div>

            <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
                @forelse($topRecommendations as $idx => $r)
                    <div class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors border border-slate-100">
                        <div class="w-8 h-8 rounded-full bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center flex-shrink-0">
                            #{{ $idx + 1 }}
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-1.5">
                                <p class="text-xs font-bold text-slate-900 truncate">{{ $r['candidate']->full_name }}</p>
                                @if($r['candidate']->portfolioVerification && $r['candidate']->portfolioVerification->status === 'verified')
                                    <span class="px-1 text-[9px] font-bold bg-emerald-100 text-emerald-800 rounded">ACC</span>
                                @endif
                            </div>
                            <p class="text-[10px] text-slate-500 truncate">{{ $r['candidate']->study_program }}</p>
                        </div>
                        <div class="text-right">
                            <span class="text-xs font-black text-blue-600">{{ $r['scorePercent'] }}%</span>
                            <p class="text-[9px] text-slate-400">Match</p>
                        </div>
                    </div>
                @empty
                    <p class="text-xs text-slate-400 text-center py-4">Belum ada rekomendasi aktif.</p>
                @endforelse
            </div>

            <!-- Kompetisi Highlight -->
            <div class="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl p-4 space-y-3">
                <div class="flex items-center gap-2">
                    <i data-lucide="trophy" class="w-4 h-4 text-indigo-600"></i>
                    <h4 class="text-xs font-extrabold text-indigo-900">Info Lomba Unggulan Kampus</h4>
                </div>
                @if(isset($competitions[0]))
                    <p class="text-xs font-bold text-slate-800">{{ $competitions[0]->title }}</p>
                    <p class="text-[11px] text-slate-500">Tenggat Pendaftaran: {{ $competitions[0]->deadline ? $competitions[0]->deadline->format('d M Y') : 'Segera' }}</p>
                    <a href="{{ route('mahasiswa.competitions') }}" class="inline-block text-[11px] font-bold text-indigo-600 hover:underline">
                        Lihat Panduan & Syarat Tim →
                    </a>
                @endif
            </div>
        </div>
    </div>
</div>
