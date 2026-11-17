<div class="space-y-8">
    <!-- Header with description -->
    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">Metode SPK</span>
                <h1 class="text-2xl font-bold text-slate-800">Konfigurasi Bobot SAW (Simple Additive Weighting)</h1>
            </div>
            <p class="text-sm text-slate-500 mt-1">Sesuaikan bobot prioritas 6 kriteria matching tim PJBL. Total seluruh bobot harus bernilai 1.0 (100%).</p>
        </div>

        <div class="flex items-center gap-2">
            <button wire:click="resetDefault" class="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition-colors">
                Reset Standar
            </button>
            <button wire:click="saveWeights" class="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm shadow-blue-500/20 transition-colors">
                Simpan Perubahan
            </button>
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

    @if (session()->has('error'))
        <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center justify-between">
            <div class="flex items-center gap-2">
                <svg class="w-5 h-5 text-rose-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                <span>{{ session('error') }}</span>
            </div>
            <button type="button" class="text-rose-500 hover:text-rose-700" onclick="this.parentElement.remove()">&times;</button>
        </div>
    @endif

    <!-- Total Weight Calculation Banner -->
    @php
        $sum = 0;
        foreach($weights as $w) { $sum += (float) ($w['weight'] ?? 0); }
        $isBalanced = abs($sum - 1.0) <= 0.01;
    @endphp
    <div class="p-5 rounded-2xl border {{ $isBalanced ? 'bg-emerald-50/60 border-emerald-200' : 'bg-rose-50/60 border-rose-200' }} flex items-center justify-between">
        <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl {{ $isBalanced ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700' }} flex items-center justify-center font-bold">
                {{ round($sum * 100) }}%
            </div>
            <div>
                <h4 class="font-bold {{ $isBalanced ? 'text-emerald-900' : 'text-rose-900' }} text-sm">
                    {{ $isBalanced ? 'Total Bobot Seimbang (100%)' : 'Total Bobot Belum Mencapai 100%' }}
                </h4>
                <p class="text-xs {{ $isBalanced ? 'text-emerald-700' : 'text-rose-700' }}">
                    {{ $isBalanced ? 'Formula normalisasi SAW siap diterapkan secara valid.' : 'Harap sesuaikan bobot setiap kriteria hingga akumulasinya tepat 1.0.' }}
                </p>
            </div>
        </div>
        <span class="font-mono font-bold text-lg {{ $isBalanced ? 'text-emerald-700' : 'text-rose-700' }}">
            {{ number_format($sum, 2) }} / 1.00
        </span>
    </div>

    <!-- Criteria Table & Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @foreach($weights as $code => $crit)
            <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-700 font-mono font-bold text-xs">
                            {{ $code }}
                        </span>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600 uppercase">
                            {{ $crit['type'] }}
                        </span>
                    </div>

                    <h3 class="text-base font-bold text-slate-800 mt-2">{{ $crit['name'] }}</h3>
                    <p class="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {{ $crit['description'] }}
                    </p>
                </div>

                <div class="mt-6 pt-4 border-t border-slate-100">
                    <label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Bobot Prioritas (0.00 - 1.00)</label>
                    <div class="flex items-center gap-3">
                        <input type="number" step="0.05" min="0" max="1" wire:model.live="weights.{{ $code }}.weight" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <span class="text-xs font-bold text-slate-600 font-mono w-14 text-right">
                            {{ round(((float)($weights[$code]['weight'] ?? 0)) * 100) }}%
                        </span>
                    </div>
                </div>
            </div>
        @endforeach
    </div>
</div>
