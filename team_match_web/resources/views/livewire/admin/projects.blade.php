<div class="space-y-8">
    <!-- Header with Search & Filter -->
    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-2xl font-bold text-slate-800">Monitoring Seluruh Tim & Proyek PJBL</h1>
            <p class="text-sm text-slate-500 mt-1">Pantau perkembangan tim, komposisi anggota, dan lakukan intervensi menggunakan rekomendasi SAW.</p>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-3">
            <div class="relative w-full sm:w-64">
                <input type="text" wire:model.live.debounce.300ms="search" placeholder="Cari judul atau leader..." class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>

            <select wire:model.live="statusFilter" class="w-full sm:w-44 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                <option value="all">Semua Status</option>
                <option value="recruiting">Merekrut Anggota</option>
                <option value="full">Tim Penuh</option>
            </select>
        </div>
    </div>

    @if (session()->has('success'))
        <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center justify-between">
            <div class="flex items-center gap-2">
                <svg class="w-5 h-5 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span>{{ session('success') }}</span>
            </div>
            <button type="button" class="text-emerald-500 hover:text-emerald-700" onclick="this.parentElement.remove()">&times;</button>
        </div>
    @endif

    <!-- Projects List Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        @forelse($projects as $proj)
            @php
                $isUnderstaffed = $proj->filled_slots < $proj->total_slots;
                $pct = min(100, round(($proj->filled_slots / max(1, $proj->total_slots)) * 100));
            @endphp
            <div class="bg-white rounded-2xl border {{ $isUnderstaffed ? 'border-amber-200/80 bg-amber-50/10' : 'border-slate-100' }} shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                    <div class="flex items-start justify-between gap-3 mb-2">
                        <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                            {{ $proj->category }}
                        </span>
                        <span class="px-2.5 py-1 rounded-full text-xs font-semibold {{ $proj->status === 'recruiting' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700' }}">
                            {{ $proj->status === 'recruiting' ? 'Kurang Anggota' : 'Tim Lengkap' }}
                        </span>
                    </div>

                    <h3 class="text-lg font-bold text-slate-800 mt-2">{{ $proj->title }}</h3>
                    <p class="text-xs text-slate-500 mt-0.5">Leader: <span class="font-semibold text-slate-700">{{ $proj->owner_name }}</span></p>

                    <!-- Slots Progress -->
                    <div class="mt-4">
                        <div class="flex items-center justify-between text-xs font-semibold mb-1">
                            <span class="text-slate-600">Kapasitas Tim</span>
                            <span class="{{ $isUnderstaffed ? 'text-amber-600' : 'text-emerald-600' }}">{{ $proj->filled_slots }}/{{ $proj->total_slots }} Anggota</span>
                        </div>
                        <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div class="{{ $isUnderstaffed ? 'bg-amber-500' : 'bg-emerald-500' }} h-2 rounded-full" style="width: {{ $pct }}%"></div>
                        </div>
                    </div>

                    <!-- Members list -->
                    <div class="mt-4 pt-3 border-t border-slate-100">
                        <p class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Anggota Saat Ini:</p>
                        <div class="space-y-1.5">
                            @foreach($proj->members as $mem)
                                <div class="flex items-center justify-between text-xs py-1 px-2.5 rounded-lg bg-slate-50">
                                    <span class="font-medium text-slate-800">{{ $mem->student_name }}</span>
                                    <span class="text-[11px] text-slate-500">{{ $mem->role_name }}</span>
                                </div>
                            @endforeach
                        </div>
                    </div>

                    <!-- Skills -->
                    @if(is_array($proj->required_skills))
                        <div class="mt-4 flex flex-wrap gap-1.5">
                            @foreach($proj->required_skills as $sk)
                                <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-medium">{{ $sk }}</span>
                            @endforeach
                        </div>
                    @endif
                </div>

                <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span class="text-xs text-slate-400">Deadline: {{ \Carbon\Carbon::parse($proj->deadline)->format('d M Y') }}</span>
                    @if($isUnderstaffed)
                        <button wire:click="openIntervention({{ $proj->id }})" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition-colors">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                            Intervensi SAW
                        </button>
                    @else
                        <span class="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                            Kebutuhan Terpenuhi
                        </span>
                    @endif
                </div>
            </div>
        @empty
            <div class="col-span-2 py-12 text-center text-slate-400 bg-white rounded-2xl border border-slate-100">
                Tidak ada tim yang ditemukan.
            </div>
        @endforelse
    </div>

    <!-- Intervention Modal (SAW Recommendations) -->
    @if($showInterventionModal && $selectedProject)
        <div class="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div class="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl">
                <div class="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-wider">Algoritma SPK SAW</span>
                            <h3 class="text-lg font-bold text-slate-800">Rekomendasi Kandidat Mahasiswa</h3>
                        </div>
                        <p class="text-xs text-slate-500 mt-1">Untuk Proyek: <span class="font-semibold text-slate-800">{{ $selectedProject->title }}</span></p>
                    </div>
                    <button wire:click="$set('showInterventionModal', false)" class="text-slate-400 hover:text-slate-600">&times;</button>
                </div>

                <div class="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                    @forelse($recommendations as $rec)
                        <div class="p-4 rounded-xl border border-slate-200/80 bg-slate-50/60 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4">
                            <div class="flex-1">
                                <div class="flex items-center gap-3">
                                    <div class="w-9 h-9 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-xs shrink-0">
                                        #{{ $rec['rank'] }}
                                    </div>
                                    <div>
                                        <div class="flex items-center gap-2">
                                            <h4 class="font-bold text-slate-800 text-sm">{{ $rec['user']->name }}</h4>
                                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700">
                                                Skor: {{ number_format($rec['saw_score'] * 100, 1) }}%
                                            </span>
                                        </div>
                                        <p class="text-xs text-slate-500">{{ $rec['user']->identifier }} | IPK {{ number_format($rec['profile']->gpa ?? 3.5, 2) }} | Sem {{ $rec['profile']->semester ?? 5 }}</p>
                                    </div>
                                </div>

                                <div class="mt-2.5 flex flex-wrap gap-1">
                                    @if(is_array($rec['profile']->skills))
                                        @foreach(array_slice($rec['profile']->skills, 0, 4) as $sk)
                                            <span class="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-[10px] font-medium">{{ $sk }}</span>
                                        @endforeach
                                    @endif
                                </div>
                            </div>

                            <button wire:click="assignStudent({{ $rec['user']->id }}, 'Anggota Rekomendasi SAW')" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition-colors shrink-0">
                                Pasangkan ke Tim
                            </button>
                        </div>
                    @empty
                        <p class="text-center py-6 text-slate-400 text-xs">Semua kandidat mahasiswa sudah terdaftar di tim lain.</p>
                    @endforelse
                </div>

                <div class="pt-4 border-t border-slate-100 flex justify-end mt-4">
                    <button wire:click="$set('showInterventionModal', false)" class="px-5 py-2.5 rounded-xl text-slate-600 font-semibold text-xs hover:bg-slate-100">
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    @endif
</div>
