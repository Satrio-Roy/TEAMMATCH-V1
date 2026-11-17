<div class="space-y-8">
    <!-- Header with Search & Filter -->
    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-2xl font-bold text-slate-800">Direktori Mahasiswa & Review Prestasi</h1>
            <p class="text-sm text-slate-500 mt-1">Verifikasi portofolio mahasiswa untuk memastikan validitas prestasi dalam algoritma SAW.</p>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-3">
            <div class="relative w-full sm:w-64">
                <input type="text" wire:model.live.debounce.300ms="search" placeholder="Cari nama atau NIM..." class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>

            <select wire:model.live="statusFilter" class="w-full sm:w-44 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                <option value="all">Semua Status</option>
                <option value="pending">Menunggu Review</option>
                <option value="verified">Sudah Disetujui (ACC)</option>
                <option value="rejected">Perlu Revisi</option>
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

    @if (session()->has('info'))
        <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-center justify-between">
            <div class="flex items-center gap-2">
                <svg class="w-5 h-5 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                <span>{{ session('info') }}</span>
            </div>
            <button type="button" class="text-amber-500 hover:text-amber-700" onclick="this.parentElement.remove()">&times;</button>
        </div>
    @endif

    <!-- Students Table -->
    <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        <th class="py-4 px-6">Mahasiswa</th>
                        <th class="py-4 px-6">NIM / Prodi</th>
                        <th class="py-4 px-6 text-center">IPK</th>
                        <th class="py-4 px-6">Keahlian Utama</th>
                        <th class="py-4 px-6 text-center">Status Portofolio</th>
                        <th class="py-4 px-6 text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-xs">
                    @forelse($students as $st)
                        @php
                            $verif = $st->portfolioVerification;
                            $status = $verif ? $verif->status : 'unsubmitted';
                        @endphp
                        <tr class="hover:bg-slate-50/60 transition-colors">
                            <td class="py-4 px-6">
                                <div class="flex items-center gap-3">
                                    <div class="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs shrink-0">
                                        {{ substr($st->name, 0, 2) }}
                                    </div>
                                    <div>
                                        <p class="font-bold text-slate-800 text-sm">{{ $st->name }}</p>
                                        <p class="text-slate-400 text-[11px]">{{ $st->email }}</p>
                                    </div>
                                </div>
                            </td>
                            <td class="py-4 px-6">
                                <p class="font-mono font-medium text-slate-700">{{ $st->identifier ?: 'NIM -' }}</p>
                                <p class="text-slate-400 text-[11px]">{{ $st->studentProfile->major ?? 'Teknik Informatika' }}</p>
                            </td>
                            <td class="py-4 px-6 text-center">
                                <span class="font-bold text-slate-800">{{ number_format($st->studentProfile->gpa ?? 3.5, 2) }}</span>
                            </td>
                            <td class="py-4 px-6">
                                <div class="flex flex-wrap gap-1 max-w-xs">
                                    @if($st->studentProfile && is_array($st->studentProfile->skills))
                                        @foreach(array_slice($st->studentProfile->skills, 0, 3) as $sk)
                                            <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-medium">{{ $sk }}</span>
                                        @endforeach
                                    @else
                                        <span class="text-slate-400 text-[11px]">-</span>
                                    @endif
                                </div>
                            </td>
                            <td class="py-4 px-6 text-center">
                                @if($status === 'verified')
                                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Disetujui (ACC)
                                    </span>
                                @elseif($status === 'pending')
                                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700">
                                        <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Butuh Review
                                    </span>
                                @elseif($status === 'rejected')
                                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700">
                                        <span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span> Perlu Revisi
                                    </span>
                                @else
                                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-500">
                                        Belum Mengajukan
                                    </span>
                                @endif
                            </td>
                            <td class="py-4 px-6 text-right">
                                @if($verif)
                                    <button wire:click="openReview({{ $st->id }})" class="px-3 py-1.5 rounded-xl {{ $status === 'pending' ? 'bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm' : 'border border-slate-200 text-slate-700 hover:bg-slate-50' }} text-xs transition-colors">
                                        {{ $status === 'pending' ? 'Review Sekarang' : 'Detail & Edit' }}
                                    </button>
                                @else
                                    <span class="text-slate-400 text-xs italic">Tidak ada berkas</span>
                                @endif
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="6" class="py-12 text-center text-slate-400">Tidak ada mahasiswa yang sesuai filter.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>

    <!-- Review Portfolio Modal -->
    @if($showReviewModal && $selectedStudent)
        <div class="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div class="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl">
                <div class="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                    <div>
                        <h3 class="text-lg font-bold text-slate-800">Review Portofolio Mahasiswa</h3>
                        <p class="text-xs text-slate-500">{{ $selectedStudent->name }} (NIM: {{ $selectedStudent->identifier }})</p>
                    </div>
                    <button wire:click="$set('showReviewModal', false)" class="text-slate-400 hover:text-slate-600">&times;</button>
                </div>

                <div class="space-y-4">
                    <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Tautan Portofolio / GitHub / Drive</label>
                        @if($selectedVerification && $selectedVerification->portfolio_link)
                            <a href="{{ $selectedVerification->portfolio_link }}" target="_blank" class="text-xs font-semibold text-blue-600 hover:underline break-all flex items-center gap-1.5">
                                {{ $selectedVerification->portfolio_link }}
                                <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                            </a>
                        @else
                            <p class="text-xs text-slate-400 italic">Tidak ada tautan terlampir.</p>
                        @endif
                    </div>

                    <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Keterangan / Deskripsi Prestasi</label>
                        <p class="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                            {{ $selectedVerification->notes ?: 'Mahasiswa tidak menyertakan catatan tambahan.' }}
                        </p>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Catatan Evaluasi / Instruksi Revisi (Jika Ada)</label>
                        <textarea wire:model="revisionNotes" rows="3" placeholder="Tuliskan catatan perbaikan jika ada dokumen atau sertifikat yang belum lengkap..." class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                        @error('revisionNotes') <span class="text-xs text-rose-500 mt-1 block">{{ $message }}</span> @enderror
                    </div>

                    <div class="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                        <button type="button" wire:click="requestRevision" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs transition-colors">
                            Kirim Catatan Revisi
                        </button>
                        <div class="flex items-center gap-2 w-full sm:w-auto justify-end">
                            <button type="button" wire:click="$set('showReviewModal', false)" class="px-4 py-2.5 rounded-xl text-slate-600 font-semibold text-xs hover:bg-slate-100">
                                Batal
                            </button>
                            <button type="button" wire:click="approveVerification" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm shadow-emerald-500/20 transition-colors">
                                Setujui (ACC Portofolio)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    @endif
</div>
