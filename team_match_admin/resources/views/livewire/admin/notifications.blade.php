<div class="space-y-8">
    <!-- Header -->
    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <h1 class="text-2xl font-bold text-slate-800">Pusat Siaran & Notifikasi Pengumuman</h1>
            <p class="text-sm text-slate-500 mt-1">Kirimkan broadcast penting kepada seluruh mahasiswa atau leader tim secara serentak.</p>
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

    @if (session()->has('info'))
        <div class="p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-sm flex items-center justify-between">
            <div class="flex items-center gap-2">
                <svg class="w-5 h-5 text-blue-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>{{ session('info') }}</span>
            </div>
            <button type="button" class="text-blue-500 hover:text-blue-700" onclick="this.parentElement.remove()">&times;</button>
        </div>
    @endif

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Form Buat Siaran -->
        <div class="lg:col-span-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 class="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg>
                Kirim Siaran Baru
            </h2>

            <form wire:submit.prevent="sendBroadcast" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Judul Pengumuman</label>
                    <input type="text" wire:model="title" placeholder="Contoh: Pengingat Batas Pendaftaran Gemastik" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500">
                    @error('title') <span class="text-xs text-rose-500 mt-1 block">{{ $message }}</span> @enderror
                </div>

                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Tipe Pesan</label>
                        <select wire:model="type" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                            <option value="info">Informasi</option>
                            <option value="warning">Peringatan</option>
                            <option value="urgent">Mendesak</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Target Penerima</label>
                        <select wire:model="target_role" class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                            <option value="all">Semua Mahasiswa</option>
                            <option value="leader">Leader Tim Saja</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Isi Pesan Siaran</label>
                    <textarea wire:model="message" rows="4" placeholder="Tuliskan instruksi atau pengumuman secara rinci..." class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                    @error('message') <span class="text-xs text-rose-500 mt-1 block">{{ $message }}</span> @enderror
                </div>

                <button type="submit" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm shadow-blue-500/20 transition-colors">
                    Kirimkan Sekarang
                </button>
            </form>
        </div>

        <!-- Daftar Riwayat Siaran -->
        <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 class="text-lg font-bold text-slate-800 mb-4">Riwayat Siaran Terkirim ({{ $broadcasts->count() }})</h2>

            <div class="space-y-4">
                @forelse($broadcasts as $bc)
                    <div class="p-4 rounded-xl border {{ ($bc->priority ?? 'normal') === 'urgent' ? 'border-rose-200 bg-rose-50/20' : (($bc->priority ?? 'normal') === 'warning' ? 'border-amber-200 bg-amber-50/20' : 'border-slate-100 bg-slate-50/60') }} flex items-start justify-between gap-4">
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1">
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider {{ ($bc->priority ?? 'normal') === 'urgent' ? 'bg-rose-100 text-rose-700' : (($bc->priority ?? 'normal') === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700') }}">
                                    {{ $bc->priority ?? 'info' }}
                                </span>
                                <span class="text-xs text-slate-400">• {{ $bc->created_at->diffForHumans() }}</span>
                                <span class="text-xs text-slate-500">Target: <strong class="text-slate-700">{{ $bc->target ?? 'Semua' }}</strong></span>
                            </div>

                            <h4 class="font-bold text-slate-800 text-sm">{{ $bc->title }}</h4>
                            <p class="text-xs text-slate-600 mt-1 leading-relaxed whitespace-pre-line">{{ $bc->message }}</p>
                        </div>

                        <button wire:click="deleteBroadcast({{ $bc->id }})" class="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-slate-100 transition-colors" title="Hapus Siaran">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                    </div>
                @empty
                    <div class="text-center py-12 text-slate-400 text-sm">
                        Belum ada siaran pengumuman yang dikirim.
                    </div>
                @endforelse
            </div>
        </div>
    </div>
</div>
