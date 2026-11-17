<div class="space-y-8">
    <!-- Stat KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Mahasiswa</p>
                <h3 class="text-3xl font-extrabold text-slate-800 mt-2">{{ $totalStudents }}</h3>
                <span class="text-xs font-semibold text-emerald-600 mt-1 inline-block">Aktif terdaftar di sistem</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            </div>
        </div>

        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-wider">Tim & Proyek PJBL</p>
                <h3 class="text-3xl font-extrabold text-slate-800 mt-2">{{ $totalProjects }}</h3>
                <span class="text-xs font-semibold text-blue-600 mt-1 inline-block">Tersebar di berbagai lomba</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
            </div>
        </div>

        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-wider">Verifikasi Portofolio</p>
                <h3 class="text-3xl font-extrabold text-amber-600 mt-2">{{ $pendingPortfolios }}</h3>
                <span class="text-xs font-semibold text-amber-600 mt-1 inline-block">Menunggu ACC Dosen</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
        </div>

        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-wider">Kompetisi Terdaftar</p>
                <h3 class="text-3xl font-extrabold text-slate-800 mt-2">{{ $totalCompetitions }}</h3>
                <span class="text-xs font-semibold text-purple-600 mt-1 inline-block">Ajang Resmi Terverifikasi</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>
            </div>
        </div>
    </div>

    <!-- Urgent Intervention & Pending Verification Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Urgent Teams (Deadline Dekat, Kurang Anggota) -->
        <div class="bg-white rounded-2xl border border-rose-100 shadow-sm p-6">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2">
                    <span class="p-1.5 rounded-lg bg-rose-100 text-rose-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                    </span>
                    <h2 class="text-lg font-bold text-slate-800">Intervensi Tim Mendekati Deadline</h2>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold">{{ $urgentProjects->count() }} Tim</span>
            </div>

            <p class="text-xs text-slate-500 mb-4">Tim yang belum lengkap dan tanggal pendaftarannya hampir berakhir. Dosen dapat membantu mencarikan kandidat rekomendasi.</p>

            <div class="space-y-3">
                @forelse($urgentProjects as $proj)
                    <div class="p-4 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4">
                        <div>
                            <h4 class="font-bold text-slate-800 text-sm">{{ $proj->title }}</h4>
                            <p class="text-xs text-slate-500 mt-0.5">Leader: <span class="font-semibold text-slate-700">{{ $proj->owner_name }}</span> | Slot: <span class="text-rose-600 font-bold">{{ $proj->filled_slots }}/{{ $proj->total_slots }}</span></p>
                            <p class="text-xs text-slate-400 mt-1">Deadline: {{ \Carbon\Carbon::parse($proj->deadline)->format('d M Y') }}</p>
                        </div>
                        <a href="{{ route('admin.projects') }}" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors shrink-0">
                            Intervensi &rarr;
                        </a>
                    </div>
                @empty
                    <div class="text-center py-8 text-slate-400 text-sm">Semua tim saat ini dalam kondisi aman / kuota terpenuhi.</div>
                @endforelse
            </div>
        </div>

        <!-- Recent Portfolios Pending Review -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2">
                    <span class="p-1.5 rounded-lg bg-amber-100 text-amber-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                    </span>
                    <h2 class="text-lg font-bold text-slate-800">Antrean Verifikasi Portofolio</h2>
                </div>
                <a href="{{ route('admin.students') }}" class="text-xs font-semibold text-blue-600 hover:underline">Lihat Semua</a>
            </div>

            <p class="text-xs text-slate-500 mb-4">Portofolio mahasiswa yang membutuhkan validasi sertifikat dan link bukti prestasi.</p>

            <div class="space-y-3">
                @forelse($recentVerifications as $verif)
                    <div class="p-4 rounded-xl border border-slate-100 bg-slate-50/60 flex items-center justify-between gap-4">
                        <div>
                            <div class="flex items-center gap-2">
                                <h4 class="font-bold text-slate-800 text-sm">{{ $verif->user->name }}</h4>
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider {{ $verif->status === 'verified' ? 'bg-emerald-50 text-emerald-700' : ($verif->status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700') }}">
                                    {{ $verif->status }}
                                </span>
                            </div>
                            <p class="text-xs text-slate-500 mt-1 line-clamp-1">{{ $verif->portfolio_link ?: 'Belum melampirkan link' }}</p>
                        </div>
                        <a href="{{ route('admin.students') }}" class="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-white text-slate-700 text-xs font-semibold transition-colors shrink-0">
                            Review
                        </a>
                    </div>
                @empty
                    <div class="text-center py-8 text-slate-400 text-sm">Tidak ada antrean verifikasi saat ini.</div>
                @endforelse
            </div>
        </div>
    </div>
</div>
