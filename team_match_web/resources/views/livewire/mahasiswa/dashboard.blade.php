<div class="space-y-6">
    <!-- 1. Header Greeting (Identik Desain Awal Mobile/Web) -->
    <div>
        <h1 class="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            Selamat Datang,<br />
            Temukan <span class="text-blue-600">Tim Terbaikmu</span>
        </h1>
    </div>

    <!-- 2. Pusat Informasi Lomba Banner (Bentuk & Gradasi Memanjang) -->
    <div class="p-5 md:p-6 bg-gradient-to-r from-blue-50 via-sky-50 to-blue-50 rounded-3xl border border-blue-200/80 shadow-sm">
        <!-- Top Row: Trophy Icon + Title + Subtitle + Badge -->
        <div class="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
                    <i data-lucide="trophy" class="w-5 h-5"></i>
                </div>
                <div>
                    <h3 class="text-base font-extrabold text-slate-900">Pusat Informasi Lomba</h3>
                    <p class="text-xs text-slate-500">Katalog lomba terpusat & pengingat deadline pendaftaran</p>
                </div>
            </div>
            <span class="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-bold shadow-sm">
                {{ $competitions->count() }} Lomba Aktif
            </span>
        </div>

        <!-- Middle Row: Urgent Competition Inner Card -->
        @if($competitions->isNotEmpty())
            @php $urgentComp = $competitions->first(); @endphp
            <a href="{{ route('mahasiswa.competitions') }}" class="bg-white rounded-2xl p-4 border border-blue-200/70 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 hover:shadow-md transition-shadow group">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                        <i data-lucide="clock" class="w-5 h-5"></i>
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-2">
                            <span class="text-[10px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">Mendekati Deadline</span>
                            <h4 class="text-xs font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors">{{ $urgentComp->title }}</h4>
                        </div>
                        <p class="text-[11px] text-slate-500 mt-0.5">Batas: {{ \Carbon\Carbon::parse($urgentComp->deadline)->format('d M Y') }} • Penyelenggara: {{ $urgentComp->organizer }}</p>
                    </div>
                </div>
                <span class="text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform shrink-0">Lihat Detail Lomba &rarr;</span>
            </a>
        @endif

        <!-- Bottom Row: Link to Full Catalog -->
        <div class="flex justify-end">
            <a href="{{ route('mahasiswa.competitions') }}" class="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                Buka Seluruh Katalog Lomba &rarr;
            </a>
        </div>
    </div>

    <!-- 3. Pusat Kolaborasi Tim (Quick Action Pills) -->
    <div>
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Pusat Kolaborasi Tim</h2>
        <div class="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            <!-- 1. Buat Tim Baru Button -->
            <a href="{{ route('mahasiswa.my-projects') }}" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all shrink-0">
                <i data-lucide="plus-circle" class="w-4 h-4"></i>
                <span>+ Buat Tim Baru</span>
            </a>

            <!-- 2. Proyek Saya -->
            <a href="{{ route('mahasiswa.my-projects') }}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-blue-50/60 border border-blue-200 text-slate-700 font-bold text-xs shadow-xs transition-all shrink-0">
                <i data-lucide="folder-kanban" class="w-4 h-4 text-blue-600"></i>
                <span>Proyek Saya</span>
            </a>

            <!-- 3. Rekomendasi Rekan (SAW) -->
            <a href="{{ route('mahasiswa.recommendations') }}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-blue-50/60 border border-blue-200 text-slate-700 font-bold text-xs shadow-xs transition-all shrink-0">
                <i data-lucide="sparkles" class="w-4 h-4 text-blue-600"></i>
                <span>Rekomendasi Rekan (SAW)</span>
            </a>

            <!-- 4. Undangan Bergabung -->
            <a href="{{ route('mahasiswa.my-projects') }}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-blue-50/60 border border-blue-200 text-slate-700 font-bold text-xs shadow-xs transition-all shrink-0">
                <i data-lucide="mail" class="w-4 h-4 text-blue-600"></i>
                <span>Undangan Bergabung</span>
            </a>

            <!-- 5. Permintaan Bergabung -->
            <a href="{{ route('mahasiswa.my-projects') }}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-blue-50/60 border border-blue-200 text-slate-700 font-bold text-xs shadow-xs transition-all shrink-0">
                <i data-lucide="user-plus" class="w-4 h-4 text-blue-600"></i>
                <span>Permintaan Bergabung</span>
            </a>
        </div>
    </div>

    <!-- 4. Rekomendasi Proyek Section (Matching Original React & Mobile) -->
    <div>
        <div class="flex items-center justify-between mb-4">
            <div>
                <h2 class="text-xl font-extrabold text-slate-900 tracking-tight">Rekomendasi Proyek</h2>
                <p class="text-xs text-slate-500">Disesuaikan dengan keahlian & profilmu (SPK SAW)</p>
            </div>
            <a href="{{ route('mahasiswa.discovery') }}" class="text-xs font-bold text-blue-600 hover:underline">
                Lihat Semua &rarr;
            </a>
        </div>

        <!-- Project Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            @forelse($projects as $p)
                <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-2">
                            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700">
                                {{ $p->category }}
                            </span>
                            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold {{ $p->status === 'recruiting' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700' }}">
                                {{ $p->status === 'recruiting' ? 'Merekrut Anggota' : 'Buka Lowongan' }}
                            </span>
                        </div>
                        <h3 class="text-base font-extrabold text-slate-900 mt-1 line-clamp-1">{{ $p->title }}</h3>
                        <p class="text-xs text-slate-500 mt-0.5">Leader: <span class="font-semibold text-slate-700">{{ $p->owner_name }}</span></p>
                        <p class="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">{{ $p->description }}</p>

                        <!-- Slots Bar -->
                        <div class="mt-4">
                            <div class="flex items-center justify-between text-xs font-semibold mb-1">
                                <span class="text-slate-500">Kapasitas Anggota</span>
                                <span class="text-blue-600 font-bold">{{ $p->filled_slots }}/{{ $p->total_slots }} Orang</span>
                            </div>
                            <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                <div class="bg-blue-600 h-1.5 rounded-full" style="width: {{ min(100, round(($p->filled_slots / max(1, $p->total_slots)) * 100)) }}%"></div>
                            </div>
                        </div>

                        <!-- Skill tags -->
                        @if(is_array($p->required_skills))
                            <div class="mt-3 flex flex-wrap gap-1">
                                @foreach(array_slice($p->required_skills, 0, 3) as $sk)
                                    <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-medium">{{ $sk }}</span>
                                @endforeach
                            </div>
                        @endif
                    </div>

                    <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span class="text-slate-400">Deadline: {{ \Carbon\Carbon::parse($p->deadline)->format('d M Y') }}</span>
                        <a href="{{ route('mahasiswa.discovery') }}" class="font-bold text-blue-600 hover:text-blue-700">
                            Detail Tim &rarr;
                        </a>
                    </div>
                </div>
            @empty
                <div class="col-span-3 py-12 text-center text-slate-400 bg-white rounded-2xl border border-slate-200">
                    Belum ada rekomendasi proyek yang tersedia.
                </div>
            @endforelse
        </div>
    </div>
</div>
