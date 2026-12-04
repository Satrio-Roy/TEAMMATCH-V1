<div style="padding: 24px 0 60px; max-width: 780px; margin: 0 auto;">
    <!-- Header -->
    <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; margin-bottom: 22px; flex-wrap: wrap;">
        <div>
            <div style="display: flex; align-items: center; gap: 8px; color: var(--color-primary); font-weight: 700; font-size: 13px; margin-bottom: 4px;">
                <i data-lucide="bell" style="width: 16px; height: 16px;"></i>
                <span>Pemberitahuan Sistem</span>
            </div>
            <h1 style="font-size: 26px; font-weight: 800; letter-spacing: -0.5px; margin: 0;">
                Aktivitas & Notifikasi
            </h1>
            <p style="font-size: 13.5px; color: var(--color-text-secondary); margin-top: 2px; margin-bottom: 0;">
                Pantau pembaruan status proposal, lamaran masuk, dan batas waktu lomba penting.
            </p>
        </div>

        @if(($unreadNotificationCount ?? 0) > 0)
            <button
                type="button"
                wire:click="markAllNotificationsAsRead"
                class="btn btn-sm btn-outline"
                style="font-size: 12px; font-weight: 600; background: #FFFFFF;"
            >
                <i data-lucide="check-check" style="width: 14px; height: 14px;"></i>
                <span>Tandai Semua Dibaca</span>
            </button>
        @endif
    </div>

    <!-- Notification Feed -->
    <div class="tm-card tm-card-blue-stroke" style="background-color: #FFFFFF; padding: 20px;">
        <div style="display: flex; flex-direction: column; gap: 12px;">
            @if(($incomingJoinRequestCount ?? 0) > 0)
                <div
                    wire:click="setTab('join-requests')"
                    style="display: flex; align-items: flex-start; gap: 14px; padding: 14px; border-radius: 12px; background-color: #FFFBEB; border: 1px solid #FDE68A; cursor: pointer;"
                >
                    <div style="width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; background-color: #FEF3C7; color: #D97706;">
                        <i data-lucide="user-plus" style="width: 20px; height: 20px;"></i>
                    </div>
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px;">
                            <h4 style="font-size: 14px; font-weight: 800; color: #0F172A; margin: 0;">
                                {{ $incomingJoinRequestCount }} Permintaan Bergabung Menunggu
                            </h4>
                            <span style="font-size: 11px; font-weight: 700; color: #D97706;">Perlu Tindakan →</span>
                        </div>
                        <p style="font-size: 12.5px; color: #64748B; margin: 0; line-height: 1.45;">
                            Ada pelamar baru yang menunggu persetujuan Anda di halaman Permintaan Bergabung.
                        </p>
                    </div>
                </div>
            @endif

            @if(($pendingInvitationCount ?? 0) > 0)
                <div
                    wire:click="setTab('invitations')"
                    style="display: flex; align-items: flex-start; gap: 14px; padding: 14px; border-radius: 12px; background-color: #EFF6FF; border: 1px solid #BFDBFE; cursor: pointer;"
                >
                    <div style="width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; background-color: #DBEAFE; color: #2563EB;">
                        <i data-lucide="mail" style="width: 20px; height: 20px;"></i>
                    </div>
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px;">
                            <h4 style="font-size: 14px; font-weight: 800; color: #0F172A; margin: 0;">
                                {{ $pendingInvitationCount }} Undangan Bergabung Masuk
                            </h4>
                            <span style="font-size: 11px; font-weight: 700; color: #2563EB;">Lihat Undangan →</span>
                        </div>
                        <p style="font-size: 12.5px; color: #64748B; margin: 0; line-height: 1.45;">
                            Anda menerima undangan kolaborasi tim baru. Klik untuk meninjau dan merespon.
                        </p>
                    </div>
                </div>
            @endif

            @forelse($notifications as $notif)
                @php
                    $isUnread = ($notif->status ?? '') === 'belum_dibaca';
                    $nType = $notif->tipe ?? $notif->type ?? 'info';
                    $nTitle = $notif->judul ?? $notif->action ?? 'Notifikasi';
                    $nBody = $notif->pesan ?? $notif->detail ?? '';
                    $nTime = !empty($notif->waktu)
                        ? \Carbon\Carbon::parse($notif->waktu, 'Asia/Jakarta')->diffForHumans()
                        : ($notif->time ?? '');
                @endphp
                <div
                    wire:click="openNotification({{ $notif->id }})"
                    style="display: flex; align-items: flex-start; gap: 14px; padding: 14px; border-radius: 12px; cursor: pointer; transition: background 0.15s; background-color: {{ $isUnread ? '#EFF6FF' : '#F8FAFC' }}; border: 1px solid {{ $isUnread ? '#BFDBFE' : '#E2E8F0' }};"
                >
                    <div
                        style="width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; background-color: {{ $nType === 'success' ? '#DCFCE7' : ($nType === 'warning' ? '#FEF3C7' : ($nType === 'error' ? '#FEE2E2' : '#DBEAFE')) }}; color: {{ $nType === 'success' ? '#166534' : ($nType === 'warning' ? '#92400E' : ($nType === 'error' ? '#DC2626' : '#2563EB')) }};"
                    >
                        @if($nType === 'success')
                            <i data-lucide="check-circle" style="width: 20px; height: 20px;"></i>
                        @elseif($nType === 'warning' || $nType === 'error')
                            <i data-lucide="alert-triangle" style="width: 20px; height: 20px;"></i>
                        @else
                            <i data-lucide="bell" style="width: 20px; height: 20px;"></i>
                        @endif
                    </div>

                    <div style="flex: 1; min-width: 0;">
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 3px;">
                            <div style="display: flex; align-items: center; gap: 6px;">
                                @if($isUnread)
                                    <span style="width: 8px; height: 8px; border-radius: 50%; background-color: #2563EB; flex-shrink: 0;"></span>
                                @endif
                                <h4 style="font-size: 14px; font-weight: 800; color: #0F172A; margin: 0;">
                                    {{ $nTitle }}
                                </h4>
                            </div>
                            <span style="font-size: 11px; color: #64748B; flex-shrink: 0;">
                                {{ $nTime }}
                            </span>
                        </div>
                        <p style="font-size: 12.5px; color: #475569; line-height: 1.45; margin: 0;">
                            {{ $nBody }}
                        </p>
                    </div>
                </div>
            @empty
                @if(($incomingJoinRequestCount ?? 0) === 0 && ($pendingInvitationCount ?? 0) === 0)
                    <div style="text-align: center; padding: 30px; color: var(--color-text-muted);">
                        Tidak ada notifikasi baru saat ini.
                    </div>
                @endif
            @endforelse
        </div>
    </div>
</div>
