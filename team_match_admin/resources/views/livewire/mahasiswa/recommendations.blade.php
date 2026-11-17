<div class="space-y-6">
    <!-- Header Banner -->
    <div class="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 rounded-3xl p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
            <div class="flex items-center gap-2 mb-2">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white flex items-center gap-1.5">
                    <i data-lucide="sparkles" class="w-3.5 h-3.5 text-yellow-300"></i>
                    <span>Simple Additive Weighting (SAW) Engine</span>
                </span>
            </div>
            <h2 class="text-2xl font-black tracking-tight">Rekomendasi Kandidat Rekan Tim</h2>
            <p class="text-xs text-blue-100 mt-1 max-w-xl">
                Kalkulasi kecocokan objektif berbasis 6 kriteria: Keahlian (C1), Minat (C2), Prodi (C3), Ketersediaan (C4), Portofolio Terverifikasi (C5), dan IPK (C6).
            </p>
        </div>

        <!-- Project Selector Dropdown -->
        <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 min-w-[280px]">
            <label class="block text-[11px] font-bold text-blue-200 mb-1">Pilih Proyek Target:</label>
            <select
                wire:change="selectProject($event.target.value)"
                class="w-full px-3 py-2 bg-white text-slate-800 rounded-xl text-xs font-bold focus:outline-none cursor-pointer"
            >
                @foreach($projects as $p)
                    <option value="{{ $p->id }}" {{ $targetProject && $targetProject->id === $p->id ? 'selected' : '' }}>
                        {{ $p->title }} ({{ $p->category }})
                    </option>
                @endforeach
            </select>
        </div>
    </div>

    @if($inviteSuccessMessage)
        <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-bold flex items-center justify-between">
            <span>{{ $inviteSuccessMessage }}</span>
            <button wire:click="$set('inviteSuccessMessage', '')" class="text-emerald-600 hover:text-emerald-900">&times;</button>
        </div>
    @endif

    <!-- Target Project Info Card -->
    @if($targetProject)
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Proyek Aktif</span>
                <h3 class="text-base font-extrabold text-slate-900 mt-1">{{ $targetProject->title }}</h3>
                <p class="text-xs text-slate-500 mt-0.5">Kategori: {{ $targetProject->category }} • Ketua: {{ $targetProject->owner_name }} • Target Prodi: {{ implode(', ', $targetProject->target_programs ?? [$targetProject->prodi]) }}</p>
            </div>
            <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-slate-600">Keahlian Dibutuhkan:</span>
                <div class="flex flex-wrap gap-1">
                    @foreach($targetProject->required_skills ?? [] as $sk)
                        <span class="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-md text-[10px] font-bold">{{ $sk }}</span>
                    @endforeach
                </div>
            </div>
        </div>
    @endif

    <!-- Candidates Ranking Cards -->
    <div class="space-y-4">
        @foreach($rankings as $idx => $r)
            @php $cand = $r['candidate']; @endphp
            <div class="bg-white border {{ $idx === 0 ? 'border-blue-400 ring-2 ring-blue-500/10' : 'border-slate-200' }} rounded-3xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                <!-- Left: Rank & Avatar & Info -->
                <div class="flex items-start gap-4 min-w-0">
                    <div class="w-12 h-12 rounded-2xl {{ $idx === 0 ? 'bg-blue-600 text-white' : ($idx === 1 ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700') }} flex items-center justify-center font-black text-lg flex-shrink-0 shadow-sm">
                        #{{ $idx + 1 }}
                    </div>

                    <div class="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-black text-lg flex-shrink-0 overflow-hidden">
                        @if($cand->avatar_url)
                            <img src="{{ $cand->avatar_url }}" alt="{{ $cand->full_name }}" class="w-full h-full object-cover">
                        @else
                            {{ strtoupper(substr($cand->full_name, 0, 1)) }}
                        @endif
                    </div>

                    <div class="min-w-0 space-y-1">
                        <div class="flex items-center gap-2 flex-wrap">
                            <h4 class="text-base font-extrabold text-slate-900 truncate">{{ $cand->full_name }}</h4>
                            @if($cand->portfolioVerification && $cand->portfolioVerification->status === 'verified')
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                                    <i data-lucide="shield-check" class="w-3 h-3 text-emerald-700"></i>
                                    <span>Portofolio ACC</span>
                                </span>
                            @endif
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                                {{ $cand->availability }}
                            </span>
                        </div>

                        <p class="text-xs font-semibold text-slate-500">
                            {{ $cand->study_program }} (Angkatan {{ $cand->cohort }}) • IPK {{ $cand->gpa }}
                        </p>

                        <!-- Skills -->
                        <div class="flex flex-wrap gap-1 pt-1">
                            @foreach($cand->skills ?? [] as $sk)
                                <span class="px-2 py-0.5 bg-slate-50 text-slate-700 border border-slate-200 rounded text-[10px] font-medium">{{ $sk }}</span>
                            @endforeach
                        </div>
                    </div>
                </div>

                <!-- Right: SAW Score Metric & Action -->
                <div class="flex items-center gap-6 flex-shrink-0 self-end md:self-center">
                    <div class="text-right">
                        <span class="text-2xl font-black text-blue-600">{{ $r['scorePercent'] }}%</span>
                        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Skor SAW ({{ $r['score'] }})</p>
                    </div>

                    <button
                        wire:click="inviteCandidate({{ $cand->user_id }}, '{{ $cand->full_name }}')"
                        class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-blue-500/20 transition-all cursor-pointer"
                    >
                        <i data-lucide="user-plus" class="w-4 h-4"></i>
                        <span>Undang Rekan</span>
                    </button>
                </div>
            </div>
        @endforeach
    </div>
</div>
