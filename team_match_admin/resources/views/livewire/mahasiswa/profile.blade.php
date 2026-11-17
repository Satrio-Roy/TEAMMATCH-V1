<div class="space-y-6">
    <!-- 1. Profile Hero Card -->
    <div class="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="flex items-center gap-5">
            <div class="w-20 h-20 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-3xl shadow-md overflow-hidden flex-shrink-0">
                @if($profile && $profile->avatar_url)
                    <img src="{{ $profile->avatar_url }}" alt="{{ $user->name }}" class="w-full h-full object-cover">
                @else
                    {{ strtoupper(substr($user->name, 0, 1)) }}
                @endif
            </div>

            <div class="space-y-1">
                <div class="flex items-center gap-2 flex-wrap">
                    <h2 class="text-2xl font-black text-slate-900 tracking-tight">{{ $user->name }}</h2>
                    @if($verif && $verif->status === 'verified')
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-700"></i>
                            <span>✓ Portofolio Terverifikasi</span>
                        </span>
                    @elseif($verif && $verif->status === 'pending')
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1">
                            <i data-lucide="clock" class="w-3.5 h-3.5 text-amber-700"></i>
                            <span>⏳ Menunggu Verifikasi Dosen</span>
                        </span>
                    @elseif($verif && $verif->status === 'revision')
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200 flex items-center gap-1">
                            <i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-rose-700"></i>
                            <span>⚠️ Perlu Revisi</span>
                        </span>
                    @else
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                            Belum Mengajukan Portofolio
                        </span>
                    @endif
                </div>

                <p class="text-xs text-slate-500">
                    NIM: <strong>{{ $profile->nim ?? $user->identifier }}</strong> • {{ $profile->study_program ?? 'Teknik Informatika' }} (Angkatan {{ $profile->cohort ?? 2022 }})
                </p>

                <div class="flex items-center gap-3 pt-2">
                    <span class="text-xs font-bold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                        IPK: <strong>{{ $profile->gpa ?? '3.75' }}</strong>
                    </span>
                    <span class="text-xs font-bold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                        Ketersediaan: <strong>{{ $profile->availability ?? 'Tersedia' }}</strong>
                    </span>
                    <span class="text-xs font-bold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                        Status: <strong>{{ $profile->team_status ?? 'Tersedia' }}</strong>
                    </span>
                </div>
            </div>
        </div>

        <button
            wire:click="openSubmitModal"
            class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm shadow-blue-500/20 cursor-pointer self-start md:self-center"
        >
            <i data-lucide="upload" class="w-4 h-4"></i>
            <span>{{ $verif && $verif->status === 'revision' ? 'Ajukan Ulang Portofolio' : 'Ajukan Verifikasi Portofolio' }}</span>
        </button>
    </div>

    @if($flashMessage)
        <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 font-bold flex items-center justify-between">
            <span>{{ $flashMessage }}</span>
            <button wire:click="$set('flashMessage', '')" class="text-emerald-600 hover:text-emerald-900">&times;</button>
        </div>
    @endif

    <!-- 2. Portfolio Status & Verification Banner Card -->
    <div class="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
        <div class="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
                <h3 class="text-base font-extrabold text-slate-900">Validasi Portofolio & Karya Resmi</h3>
                <p class="text-xs text-slate-500">Bukti keabsahan karya yang diajukan ke Dosen / Koordinator untuk mendongkrak skor SPK SAW C5.</p>
            </div>
            @if($verif && $verif->status === 'verified')
                <span class="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-extrabold flex items-center gap-1.5">
                    <i data-lucide="check-circle" class="w-4 h-4"></i>
                    <span>Tervalidasi Resmi (Skor C5 = 1.00)</span>
                </span>
            @endif
        </div>

        <!-- Revision Alert Banner if Status is revision -->
        @if($verif && $verif->status === 'revision')
            <div class="p-4 bg-rose-50 border border-rose-200 rounded-2xl space-y-2">
                <div class="flex items-center gap-2 text-rose-800 font-bold text-xs">
                    <i data-lucide="alert-triangle" class="w-4 h-4 text-rose-600"></i>
                    <span>Catatan Perbaikan dari Dosen Reviewer:</span>
                </div>
                <p class="text-xs text-rose-700 leading-relaxed pl-6">
                    "{{ $verif->reviewer_notes ?? 'Mohon perbaiki tautan berkas atau unggah bukti sertifikat yang lebih jelas.' }}"
                </p>
            </div>
        @endif

        @if($verif && $verif->title)
            <!-- Existing Portfolio Showcase -->
            <div class="border border-slate-200 rounded-2xl p-5 space-y-3 bg-slate-50/50">
                <div class="flex items-center justify-between">
                    <h4 class="text-sm font-extrabold text-slate-900">{{ $verif->title }}</h4>
                    <a href="{{ $verif->link }}" target="_blank" class="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
                        <span>Buka Tautan Karya</span>
                        <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                    </a>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">{{ $verif->description }}</p>
                <div class="flex items-center gap-4 text-[11px] text-slate-400 pt-2 border-t border-slate-200/60">
                    <span>Diajukan: {{ $verif->submitted_at ? $verif->submitted_at->format('d M Y H:i') : '-' }}</span>
                    @if($verif->verified_at)
                        <span class="text-emerald-600 font-bold">Diverifikasi: {{ $verif->verified_at->format('d M Y') }}</span>
                    @endif
                </div>
            </div>
        @else
            <div class="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl p-6">
                <i data-lucide="file-plus" class="w-10 h-10 text-slate-300 mx-auto mb-2"></i>
                <h4 class="text-xs font-bold text-slate-700">Belum ada portofolio yang diajukan</h4>
                <p class="text-[11px] text-slate-400 mt-1 max-w-sm mx-auto">
                    Unggah link GitHub, Google Drive, Figma, atau berkas sertifikat Anda agar mendapat verifikasi dosen dan nilai maksimal dalam rekomendasi tim!
                </p>
                <button
                    wire:click="openSubmitModal"
                    class="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                    Ajukan Sekarang
                </button>
            </div>
        @endif
    </div>

    <!-- Submit Portfolio Modal -->
    @if($showSubmitModal)
        <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div class="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-4">
                <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 class="text-base font-extrabold text-slate-900">Form Pengajuan Validasi Portofolio</h3>
                    <button wire:click="closeSubmitModal" class="text-slate-400 hover:text-slate-700 text-xl font-bold">&times;</button>
                </div>

                <form wire:submit.prevent="submitPortfolio" class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Judul Karya / Proyek / Sertifikat *</label>
                        <input
                            type="text"
                            wire:model="portTitle"
                            placeholder="Contoh: Aplikasi Smart Trash IoT & Flutter"
                            class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        >
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Tautan Portofolio (GitHub / GDrive / Figma) *</label>
                        <input
                            type="url"
                            wire:model="portLink"
                            placeholder="https://github.com/username/project"
                            class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        >
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">Deskripsi Singkat Karya & Kontribusi Anda *</label>
                        <textarea
                            rows="3"
                            wire:model="portDescription"
                            placeholder="Jelaskan peran Anda, arsitektur, atau sertifikasi yang diperoleh..."
                            class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        ></textarea>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 mb-1">URL Gambar / Poster Mockup (Opsional)</label>
                        <input
                            type="text"
                            wire:model="portFileUrl"
                            placeholder="https://images.unsplash.com/..."
                            class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                    </div>

                    <div class="flex justify-end gap-3 pt-3 border-t border-slate-100">
                        <button type="button" wire:click="closeSubmitModal" class="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50">Batal</button>
                        <button type="submit" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm shadow-blue-500/20">Kirim ke Dosen Reviewer</button>
                    </div>
                </form>
            </div>
        </div>
    @endif
</div>
