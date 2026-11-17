<div class="space-y-8">
    <!-- Header Action Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
            <h1 class="text-2xl font-bold text-slate-800">Manajemen Tim & Proyek Saya</h1>
            <p class="text-sm text-slate-500 mt-1">Kelola proyek yang Anda buat, pantau pelamar tim, dan respon undangan kolaborasi.</p>
        </div>
        <button wire:click="$set('showCreateModal', true)" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 shadow-sm transition-all shadow-blue-500/20">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
            Buat Proyek Baru
        </button>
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

    @if (session()->has('info'))
        <div class="p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-sm flex items-center justify-between">
            <div class="flex items-center gap-2">
                <svg class="w-5 h-5 text-blue-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>{{ session('info') }}</span>
            </div>
            <button type="button" class="text-blue-500 hover:text-blue-700" onclick="this.parentElement.remove()">&times;</button>
        </div>
    @endif

    <!-- Incoming Join Requests & Invitations Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Incoming Join Requests -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2.5">
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                    <h2 class="text-lg font-bold text-slate-800">Permintaan Masuk Pelamar</h2>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">{{ $incomingRequests->count() }} Menunggu</span>
            </div>

            @if($incomingRequests->isEmpty())
                <div class="py-12 text-center text-slate-400">
                    <svg class="w-12 h-12 mx-auto mb-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
                    <p class="text-sm font-medium">Belum ada permintaan bergabung baru.</p>
                </div>
            @else
                <div class="space-y-4">
                    @foreach($incomingRequests as $req)
                        <div class="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                            <div class="flex items-start justify-between gap-3">
                                <div>
                                    <h3 class="font-bold text-slate-800 text-sm">{{ $req->user->name }}</h3>
                                    <p class="text-xs text-blue-600 font-medium">Melamar peran: {{ $req->role_applied ?: 'Anggota' }}</p>
                                    <p class="text-xs text-slate-500 mt-1">Pada Proyek: <span class="font-semibold text-slate-700">{{ $req->project->title }}</span></p>
                                </div>
                                <span class="text-[11px] text-slate-400">{{ $req->created_at->diffForHumans() }}</span>
                            </div>
                            @if($req->message)
                                <p class="text-xs text-slate-600 mt-2 p-2.5 rounded-lg bg-white border border-slate-200/60 italic">
                                    "{{ $req->message }}"
                                </p>
                            @endif
                            <div class="flex items-center gap-2 mt-3 pt-3 border-t border-slate-200/60">
                                <button wire:click="acceptJoinRequest({{ $req->id }})" class="flex-1 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors text-center">
                                    Terima Anggota
                                </button>
                                <button wire:click="rejectJoinRequest({{ $req->id }})" class="py-1.5 px-3 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold transition-colors">
                                    Tolak
                                </button>
                            </div>
                        </div>
                    @endforeach
                </div>
            @endif
        </div>

        <!-- Invitations Received -->
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2.5">
                    <span class="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                    <h2 class="text-lg font-bold text-slate-800">Undangan Untuk Anda</h2>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">{{ $myInvitations->count() }} Undangan</span>
            </div>

            @if($myInvitations->isEmpty())
                <div class="py-12 text-center text-slate-400">
                    <svg class="w-12 h-12 mx-auto mb-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    <p class="text-sm font-medium">Belum ada undangan proyek baru untuk Anda.</p>
                </div>
            @else
                <div class="space-y-4">
                    @foreach($myInvitations as $inv)
                        <div class="p-4 rounded-xl border border-blue-100 bg-blue-50/30">
                            <div class="flex items-start justify-between gap-3">
                                <div>
                                    <h3 class="font-bold text-slate-800 text-sm">{{ $inv->project->title }}</h3>
                                    <p class="text-xs text-slate-600 mt-0.5">Pemilik: <span class="font-medium text-slate-700">{{ $inv->project->owner_name }}</span></p>
                                    <p class="text-xs text-blue-600 font-semibold mt-1">Ditawarkan sebagai: {{ $inv->role_offered ?: 'Anggota' }}</p>
                                </div>
                                <span class="text-[11px] text-slate-400">{{ $inv->created_at->diffForHumans() }}</span>
                            </div>
                            <div class="flex items-center gap-2 mt-3 pt-3 border-t border-blue-100">
                                <button wire:click="acceptInvitation({{ $inv->id }})" class="flex-1 py-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors text-center">
                                    Gabung Tim Ini
                                </button>
                                <button wire:click="rejectInvitation({{ $inv->id }})" class="py-1.5 px-3 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold transition-colors">
                                    Tolak
                                </button>
                            </div>
                        </div>
                    @endforeach
                </div>
            @endif
        </div>
    </div>

    <!-- Section: Proyek yang Dikelola -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <h2 class="text-lg font-bold text-slate-800 mb-6">Proyek yang Anda Pimpin & Kelola ({{ $ownedProjects->count() }})</h2>

        @if($ownedProjects->isEmpty())
            <div class="py-16 text-center text-slate-400 border border-dashed border-slate-200 rounded-xl">
                <svg class="w-12 h-12 mx-auto mb-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                <p class="text-sm font-medium text-slate-600">Anda belum membuat proyek kompetisi apapun.</p>
                <p class="text-xs text-slate-400 mt-1">Klik tombol "Buat Proyek Baru" di atas untuk mulai membentuk tim impian Anda.</p>
            </div>
        @else
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                @foreach($ownedProjects as $project)
                    <div class="border border-slate-200/80 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
                        <div>
                            <div class="flex items-start justify-between gap-3 mb-2">
                                <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                                    {{ $project->category }}
                                </span>
                                <span class="px-2.5 py-1 rounded-full text-xs font-semibold {{ $project->status === 'recruiting' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700' }}">
                                    {{ $project->status === 'recruiting' ? 'Merekrut Anggota' : 'Tim Penuh' }}
                                </span>
                            </div>

                            <h3 class="text-lg font-bold text-slate-800 mt-2">{{ $project->title }}</h3>
                            <p class="text-xs text-slate-500 mt-1 line-clamp-2">{{ $project->description }}</p>

                            <!-- Slots Bar -->
                            <div class="mt-4">
                                <div class="flex items-center justify-between text-xs font-semibold mb-1">
                                    <span class="text-slate-600">Kapasitas Anggota</span>
                                    <span class="text-blue-600">{{ $project->filled_slots }}/{{ $project->total_slots }} Orang</span>
                                </div>
                                <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                    @php $pct = min(100, round(($project->filled_slots / max(1, $project->total_slots)) * 100)); @endphp
                                    <div class="bg-blue-600 h-2 rounded-full" style="width: {{ $pct }}%"></div>
                                </div>
                            </div>

                            <!-- Members Roster -->
                            <div class="mt-5 pt-4 border-t border-slate-100">
                                <h4 class="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Daftar Anggota Tim ({{ $project->members->count() }})</h4>
                                <div class="space-y-2">
                                    @foreach($project->members as $mem)
                                        <div class="flex items-center justify-between text-xs py-1 px-2.5 rounded-lg bg-slate-50">
                                            <span class="font-semibold text-slate-800">{{ $mem->student_name }}</span>
                                            <span class="text-slate-500 font-medium">{{ $mem->role_name }}</span>
                                        </div>
                                    @endforeach
                                </div>
                            </div>

                            <!-- Required Skills -->
                            @if(is_array($project->required_skills))
                                <div class="mt-4 flex flex-wrap gap-1.5">
                                    @foreach($project->required_skills as $sk)
                                        <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">{{ $sk }}</span>
                                    @endforeach
                                </div>
                            @endif
                        </div>

                        <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                            <span>Batas: {{ \Carbon\Carbon::parse($project->deadline)->format('d M Y') }}</span>
                            <span class="text-blue-600 font-semibold hover:underline cursor-pointer">Lihat Detail Tim &rarr;</span>
                        </div>
                    </div>
                @endforeach
            </div>
        @endif
    </div>

    <!-- Modal Create Project -->
    @if($showCreateModal)
        <div class="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div class="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl">
                <div class="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                    <h3 class="text-lg font-bold text-slate-800">Buat Proyek Kompetisi Baru</h3>
                    <button wire:click="$set('showCreateModal', false)" class="text-slate-400 hover:text-slate-600">&times;</button>
                </div>

                <form wire:submit.prevent="createProject" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Judul Proyek / Ide Kompetisi</label>
                        <input type="text" wire:model="title" placeholder="Contoh: Platform AI Pencocokan Tim PJBL" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                        @error('title') <span class="text-xs text-rose-500 mt-1 block">{{ $message }}</span> @enderror
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Deskripsi & Tujuan Proyek</label>
                        <textarea wire:model="description" rows="3" placeholder="Jelaskan gambaran ide, lomba yang dituju, dan target luaran..." class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                        @error('description') <span class="text-xs text-rose-500 mt-1 block">{{ $message }}</span> @enderror
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Target Anggota (Slot)</label>
                            <input type="number" wire:model="total_slots" min="2" max="10" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                            @error('total_slots') <span class="text-xs text-rose-500 mt-1 block">{{ $message }}</span> @enderror
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Batas Pendaftaran Tim</label>
                            <input type="date" wire:model="deadline" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                            @error('deadline') <span class="text-xs text-rose-500 mt-1 block">{{ $message }}</span> @enderror
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Keahlian yang Dibutuhkan (Pisahkan Koma)</label>
                        <input type="text" wire:model="required_skills" placeholder="Contoh: Laravel, Tailwind CSS, PostgreSQL, UI/UX" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                        @error('required_skills') <span class="text-xs text-rose-500 mt-1 block">{{ $message }}</span> @enderror
                    </div>

                    <div class="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                        <button type="button" wire:click="$set('showCreateModal', false)" class="px-5 py-2.5 rounded-xl text-slate-600 font-semibold text-sm hover:bg-slate-100">Batal</button>
                        <button type="submit" class="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 shadow-sm shadow-blue-500/20">Publikasikan Proyek</button>
                    </div>
                </form>
            </div>
        </div>
    @endif
</div>
