<div class="space-y-8">
    <!-- Header with Search & Filter -->
    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-2xl font-bold text-slate-800">Katalog Kompetisi Prestasi</h1>
            <p class="text-sm text-slate-500 mt-1">Eksplorasi ajang bergengsi nasional & internasional untuk diikuti bersama tim Anda.</p>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-3">
            <div class="relative w-full sm:w-64">
                <input type="text" wire:model.live.debounce.300ms="search" placeholder="Cari lomba atau organizer..." class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>

            <select wire:model.live="category" class="w-full sm:w-44 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                <option value="all">Semua Kategori</option>
                @foreach($categories as $cat)
                    <option value="{{ $cat }}">{{ $cat }}</option>
                @endforeach
            </select>
        </div>
    </div>

    <!-- Competitions Grid -->
    @if($competitions->isEmpty())
        <div class="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-400">
            <svg class="w-12 h-12 mx-auto mb-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>
            <p class="text-sm font-medium">Tidak ada kompetisi yang cocok dengan pencarian Anda.</p>
        </div>
    @else
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            @foreach($competitions as $comp)
                <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div class="p-6">
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                                {{ $comp->category }}
                            </span>
                            @php
                                $daysLeft = \Carbon\Carbon::now()->diffInDays(\Carbon\Carbon::parse($comp->deadline), false);
                            @endphp
                            <span class="px-2.5 py-1 rounded-full text-xs font-semibold {{ $daysLeft > 7 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700' }}">
                                {{ $daysLeft > 0 ? $daysLeft . ' hari lagi' : 'Tutup' }}
                            </span>
                        </div>

                        <h3 class="text-lg font-bold text-slate-800">{{ $comp->title }}</h3>
                        <p class="text-xs text-blue-600 font-medium mt-1">Penyelenggara: {{ $comp->organizer }}</p>

                        <p class="text-xs text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                            {{ $comp->description }}
                        </p>

                        <div class="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                            <div>
                                <span class="text-slate-400 block">Batas Registrasi</span>
                                <span class="font-semibold text-slate-700">{{ \Carbon\Carbon::parse($comp->deadline)->format('d M Y') }}</span>
                            </div>
                            <div>
                                <span class="text-slate-400 block">Total Hadiah</span>
                                <span class="font-semibold text-emerald-600">{{ $comp->reward ?: 'Sertifikat & Pembinaan' }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="p-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                        <a href="{{ route('mahasiswa.my-projects') }}" class="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                            Buat Tim Untuk Lomba Ini &rarr;
                        </a>
                        <span class="text-[11px] text-slate-400 font-mono">Resmi Kemendikbud/Mitra</span>
                    </div>
                </div>
            @endforeach
        </div>
    @endif
</div>
