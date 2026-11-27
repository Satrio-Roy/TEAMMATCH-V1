<div class="toast-container">
    @foreach($toasts as $t)
        <div
            wire:key="toast-{{ $t['id'] }}"
            x-data="{ show: true }"
            x-show="show"
            x-init="setTimeout(() => { show = false; setTimeout(() => $wire.removeToast('{{ $t['id'] }}'), 350); }, 5000)"
            x-transition.duration.300ms
            class="toast"
            style="border-left: 4px solid {{ $t['type'] === 'warning' ? '#F59E0B' : '#16A34A' }};"
        >
            <i data-lucide="{{ $t['type'] === 'warning' ? 'alert-triangle' : 'check-circle-2' }}" style="color: {{ $t['type'] === 'warning' ? '#D97706' : '#16A34A' }}; width: 18px; height: 18px;"></i>
            <span style="font-size: 13.5px; font-weight: 600;">{{ $t['message'] }}</span>
            <button
                type="button"
                @click="show = false; setTimeout(() => $wire.removeToast('{{ $t['id'] }}'), 350);"
                style="background: none; border: none; cursor: pointer; color: var(--color-text-muted); margin-left: 8px; display: inline-flex; align-items: center;"
            >
                <i data-lucide="x" style="width: 14px; height: 14px;"></i>
            </button>
        </div>
    @endforeach
</div>
