<div class="space-y-6">
    <!-- Header Action Bar -->
    <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 class="text-xl font-black text-slate-900 tracking-tight">Katalog Proyek PJBL</h2>
            <p class="text-xs text-slate-500 mt-1">Cari dan lamar posisi anggota dalam tim proyek inisiasi mahasiswa lintas prodi.</p>
        </div>
        <button
            wire:click="openCreateModal"
            class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm shadow-blue-500/20 transition-all cursor-pointer"
        >
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Inisiasi Proyek Baru</span>
        </button>
    </div>

    @if($successMessage)
        <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-bold flex items-center justify-between">
            <span>{{ $successMessage }}</span>
            <button wire:click="$set('successMessage', '')" class="text-emerald-600 hover:text-emerald-900">&times;</button>
        </div>
    @endif

    <!-- Search & Filter Controls -->
    <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div class="relative w-full md:w-96">
            <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
            <input
                type="text"
                wire:model.live.debounce.300ms="search"
                placeholder="Cari judul proyek, topik, atau ketua..."
                class="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
            >
        </div>

        <div class="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1">
            @foreach(['all' => 'Semua', 'IoT' => 'IoT & Lingkungan', 'Healthcare' => 'Healthcare', 'Creative' => 'Creative & DKV', 'FinTech' => 'FinTech'] as $catKey => $catLabel)
                <button
                    wire:click="$set('selectedCategory', '{{ $catKey }}')"
                    class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer {{ $selectedCategory === $catKey ? 'bg-blue-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50' }}"
                >
                    {{ $catLabel }}
                </button>
            @endforeach
        </div>
    </div>

    <!-- Projects Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @forelse($projects as $p)
            <div class="bg-white border border-slate-200 hover:border-blue-400 rounded-3xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                <div class="space-y-3">
                    <div class="flex items-center justify-between">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-50 text-blue-700 border border-blue-100">
                            {{ $p->category }}
                        </span>
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-bold {{ $p->filled_slots >= $p->member_slots ? 'bg-slate-100 text-slate-600' : 'bg-emerald-50 text-emerald-700' }}">
                            {{ $p->filled_slots }}/{{ $p->member_slots }} Slot
                        </span>
                    </div>

                    <h3 class="text-base font-extrabold text-slate-900 leading-snug">{{ $p->title }}</h3>
                    <p class="text-xs text-slate-500 leading-relaxed line-clamp-3">{{ $p->description }}</p>

                    <div class="pt-2">
                        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Keahlian Dicari:</p>
                        <div class="flex flex-wrap gap-1">
                            @foreach($p->required_skills ?? [] as $sk)
                                <span class="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[10px] font-semibold">{{ $sk }}</span>
                            @endforeach
                        </div>
                    </div>
                </div>

                <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                        <p class="text-xs font-bold text-slate-800">{{ $p->owner_name }}</p>
                        <p class="text-[10px] text-slate-400">Tenggat: {{ $p->deadline ? $p->deadline->format('d M Y') : '30 Nov 2026' }}</p>
                    </div>

                    @if($p->owner_id === auth()->id())
                        <span class="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold">Proyek Anda</span>
                    @else
                        <button
                            wire:click="applyToProject({{ $p->id }})"
                            class="px-3.5 py-1.5 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                        >
                            Lamar Tim
                        </button>
                    @endif
                </div>
            </div>
        @empty
            <div class="col-span-full py-16 text-center bg-white border border-slate-200 rounded-3xl p-8">
                <i data-lucide="folder-search" class="w-12 h-12 text-slate-300 mx-auto mb-3"></i>
                <h4 class="text-sm font-bold text-slate-800">Tidak ada proyek yang sesuai</h4>
                <p class="text-xs text-slate-400 mt-1">Coba ubah kata kunci pencarian atau filter kategori Anda.</p>
            </div>
        @endforelse
    </div>

    <!-- Create Project Modal (Livewire-controlled) -->
    @if($showCreateModal)
        <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div class="bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 class="text-base font-extrabold text-slate-900">Inisiasi Judul Proyek PJBL Baru</h3>
                    <button wire:click="closeCreateModal" class="text-slate-400 hover:text-slate-700 text-xl font-bold">&times;</button>
                </div>

                <form wire:submit.prevent="createProject" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Judul Proyek *</label>
                        <input type="text" wire:model="newTitle" placeholder="Contoh: Sistem Deteksi Hama Tanaman Menggunakan AI" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">Kategori *</label>
                            <select wire:model="newCategory" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800">
                                <option value="IoT & Lingkungan">IoT & Lingkungan</option>
                                <option value="Healthcare & Mobile">Healthcare & Mobile</option>
                                <option value="Creative & Social Tech">Creative & Social Tech</option>
                                <option value="AI & Smart Farming">AI & Smart Farming</option>
                                <option value="FinTech">FinTech & Inklusif</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">Total Slot Anggota *</label>
                            <input type="number" min="2" max="6" wire:model="newMemberSlots" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800">
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Deskripsi Proyek *</label>
                        <textarea rows="3" wire:model="newDescription" placeholder="Jelaskan tujuan proyek, teknologi yang akan digunakan, dan target luaran..." class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Keahlian yang Dibutuhkan (Pisahkan dengan Koma)</label>
                        <input type="text" wire:model="newSkills" placeholder="Contoh: Flutter, Python, UI/UX, Firebase" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Tenggat Waktu Perekrutan Tim *</label>
                        <input type="date" wire:model="newDeadline" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800" required>
                    </div>

                    <div class="flex justify-end gap-3 pt-3 border-t border-slate-100">
                        <button type="button" wire:click="closeCreateModal" class="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50">Batal</button>
                        <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm shadow-blue-500/20">Publikasikan Proyek</button>
                    </div>
                </form>
            </div>
        </div>
    @endif
</div>
