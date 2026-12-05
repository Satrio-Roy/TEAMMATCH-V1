<style>
    .chat-container-layout {
        display: grid;
        grid-template-columns: 34% 66%;
        min-height: 580px;
        height: calc(100vh - 215px);
        max-height: calc(100vh - 215px);
        border-radius: 20px;
        border: 1px solid #E2E8F0;
        box-shadow: 0 8px 24px -4px rgba(15, 23, 42, 0.06);
        background-color: #FFFFFF;
        overflow: hidden;
    }
    .chat-mobile-back {
        display: none;
    }
    @media (max-width: 900px) {
        .chat-container-layout {
            display: flex;
            flex-direction: column;
            height: calc(100vh - 180px);
            min-height: 460px;
            max-height: calc(100vh - 180px);
        }
        .chat-sidebar-col {
            display: {{ $activeChatPartner ? 'none' : 'flex' }} !important;
            width: 100% !important;
            height: 100% !important;
            border-right: none !important;
        }
        .chat-main-col {
            display: {{ $activeChatPartner ? 'flex' : 'none' }} !important;
            width: 100% !important;
            height: 100% !important;
        }
        .chat-mobile-back {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            width: 34px;
            height: 34px;
            border-radius: 10px;
            border: 1px solid #E2E8F0;
            background-color: #FFFFFF;
            color: #0F172A;
            cursor: pointer;
            flex-shrink: 0;
        }
    }
</style>

<div style="padding: 20px 0 40px;">
    <!-- 1. HEADER HALAMAN -->
    <div style="margin-bottom: 18px;">
        <div style="display: flex; align-items: center; gap: 6px; color: #2563EB; font-weight: 700; font-size: 12.5px; margin-bottom: 4px;">
            <i data-lucide="message-square" style="width: 15px; height: 15px;"></i>
            <span>Komunikasi & Kolaborasi Tim</span>
        </div>
        <h1 style="font-size: 24px; font-weight: 800; color: #0F172A; letter-spacing: -0.4px; margin: 0;">
            Pesan & Diskusi Privat (1-on-1 Chat)
        </h1>
        <p style="font-size: 13px; color: #64748B; margin-top: 4px; margin-bottom: 0;">
            Koordinasikan pembagian peran, ketersediaan jadwal, dan detail pengerjaan proyek  secara langsung.
        </p>
    </div>

    <!-- 2. LAYOUT: 2 PANEL DALAM SATU CARD PUTIH -->
    <div class="chat-container-layout" wire:poll.5s.visible>
        <!-- 3. PANEL KIRI: DAFTAR PERCAKAPAN -->
        <div class="chat-sidebar-col" style="border-right: 1px solid #E2E8F0; display: flex; flex-direction: column; background-color: #FFFFFF; height: 100%; min-height: 0; overflow: hidden;">
            <!-- Header & Search Bar -->
            <div style="padding: 16px 16px 12px; border-bottom: 1px solid #F1F5F9; flex-shrink: 0;">
                <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #64748B; margin-bottom: 10px;">
                    DAFTAR PERCAKAPAN ({{ count($chatPartners) }})
                </div>
                <div style="position: relative;">
                    <i data-lucide="search" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 14px; height: 14px; color: #94A3B8;"></i>
                    <input
                        type="text"
                        wire:model.live.debounce.250ms="chatSearchQuery"
                        placeholder="Cari rekan mahasiswa..."
                        class="input-field"
                        style="height: 38px; padding-left: 34px; font-size: 12.5px; border-radius: 12px; background-color: #F8FAFC; border: 1px solid #E2E8F0;"
                    />
                </div>
            </div>

            <!-- List Percakapan -->
            <div style="flex: 1 1 0%; min-height: 0; overflow-y: auto; overflow-x: hidden;">
                @forelse($chatPartners as $item)
                    @php
                        $p = $item['student'];
                        $isActive = $activeChatPartnerId === (string) $p->id;
                        $initial = mb_strtoupper(mb_substr(trim($p->name ?? 'M'), 0, 1));
                        $avail = strtolower(trim($p->availability ?? 'tersedia'));
                        $isBusy = str_contains($avail, 'sibuk') || str_contains($avail, 'penuh');
                        $dotColor = $isBusy ? '#F59E0B' : '#16A34A';
                        $statusText = $p->availability ?? 'Tersedia';
                    @endphp
                    <div
                        wire:click="selectChatPartner('{{ $p->id }}')"
                        style="display: flex; align-items: flex-start; gap: 12px; padding: 13px 16px; border-bottom: 1px solid #F1F5F9; cursor: pointer; transition: background 0.15s ease; background-color: {{ $isActive ? '#EFF6FF' : '#FFFFFF' }}; border-left: {{ $isActive ? '3.5px solid #2563EB' : '3.5px solid transparent' }};"
                    >
                        <!-- Avatar Inisial -->
                        <div style="width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 800; flex-shrink: 0; background-color: {{ $isActive ? '#2563EB' : '#E2E8F0' }}; color: {{ $isActive ? '#FFFFFF' : '#475569' }};">
                            {{ $initial }}
                        </div>

                        <!-- Info Percakapan -->
                        <div style="min-width: 0; flex: 1;">
                            <!-- Baris 1: Nama + Pin + Jam -->
                            <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px;">
                                <div style="display: flex; align-items: center; gap: 5px; min-width: 0; flex: 1;">
                                    <span style="font-size: 13px; font-weight: 700; color: #0F172A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                        {{ $p->name }}
                                    </span>
                                    @if($item['isPinned'])
                                        <i data-lucide="pin" style="width: 12px; height: 12px; color: #2563EB; flex-shrink: 0;"></i>
                                    @endif
                                </div>
                                <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                                    @if($item['unreadCount'] > 0)
                                        <span style="background-color: #EF4444; color: #FFFFFF; font-size: 10px; font-weight: 700; border-radius: 999px; padding: 1px 6px;">
                                            {{ $item['unreadCount'] }}
                                        </span>
                                    @endif
                                    @if($item['lastMessage'] && $item['lastMessage']->waktu)
                                        <span style="font-size: 10.5px; color: #94A3B8;">
                                            {{ \Carbon\Carbon::parse($item['lastMessage']->waktu, 'Asia/Jakarta')->isToday()
                                                ? \Carbon\Carbon::parse($item['lastMessage']->waktu, 'Asia/Jakarta')->format('H:i')
                                                : \Carbon\Carbon::parse($item['lastMessage']->waktu, 'Asia/Jakarta')->format('d/m') }}
                                        </span>
                                    @endif
                                </div>
                            </div>

                            <!-- Baris 2: Prodi · ● Status -->
                            <div style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: #64748B; margin-top: 2px;">
                                <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ $p->prodi }}</span>
                                <span>·</span>
                                <span style="display: inline-flex; align-items: center; gap: 4px; color: {{ $dotColor }}; font-weight: 600; flex-shrink: 0;">
                                    <span style="width: 6px; height: 6px; border-radius: 50%; background-color: {{ $dotColor }};"></span>
                                    <span>{{ $statusText }}</span>
                                </span>
                            </div>

                            <!-- Baris 3: Preview Pesan Terakhir -->
                            <div style="font-size: 11.5px; color: #64748B; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                @if($item['lastMessage'])
                                    @php
                                        $lastSenderId = (int) ($item['lastMessage']->pengirim_id ?? $item['lastMessage']->sender_id);
                                        $isLastMe = ($lastSenderId === (int) (auth()->id() ?? $currentStudentId));
                                    @endphp
                                    {{ $isLastMe ? 'Anda: ' : '' }}{{ $item['lastMessage']->pesan ?? $item['lastMessage']->body }}
                                @else
                                    <span style="font-style: italic; color: #94A3B8;">Mulai percakapan baru...</span>
                                @endif
                            </div>
                        </div>
                    </div>
                @empty
                    <div style="padding: 40px 20px; text-align: center; color: #94A3B8;">
                        <div style="width: 44px; height: 44px; border-radius: 50%; background: #EFF6FF; color: #2563EB; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">
                            <i data-lucide="message-square" style="width: 20px; height: 20px;"></i>
                        </div>
                        <div style="font-size: 13px; font-weight: 700; color: #0F172A; margin-bottom: 4px;">
                            {{ $chatSearchQuery !== '' ? 'Percakapan Tidak Ditemukan' : 'Belum Ada Percakapan' }}
                        </div>
                        <p style="font-size: 12px; margin: 0 auto; max-width: 220px; line-height: 1.45;">
                            {{ $chatSearchQuery !== '' ? 'Tidak ada mahasiswa yang cocok dengan kata kunci "' . $chatSearchQuery . '".' : 'Belum ada riwayat obrolan dengan mahasiswa lain.' }}
                        </p>
                    </div>
                @endforelse
            </div>
        </div>

        <!-- 4. PANEL KANAN: AREA CHAT -->
        <div class="chat-main-col" style="display: flex; flex-direction: column; height: 100%; min-height: 0; overflow: hidden; background-color: #FFFFFF;">
            @if($activeChatPartner)
                @php
                    $partnerInitial = mb_strtoupper(mb_substr(trim($activeChatPartner->name ?? 'M'), 0, 1));
                    $partnerAvail = strtolower(trim($activeChatPartner->availability ?? 'tersedia'));
                    $partnerBusy = str_contains($partnerAvail, 'sibuk') || str_contains($partnerAvail, 'penuh');
                    $partnerDotColor = $partnerBusy ? '#F59E0B' : '#16A34A';
                    $activePartnerMeta = collect($chatPartners)->firstWhere('student.id', $activeChatPartner->id);
                    $isPartnerPinned = $activePartnerMeta['isPinned'] ?? false;
                @endphp

                <!-- Header Area Chat -->
                <div style="padding: 14px 20px; border-bottom: 1px solid #E2E8F0; display: flex; align-items: center; justify-content: space-between; gap: 12px; background-color: #FFFFFF; flex-shrink: 0;">
                    <div style="display: flex; align-items: center; gap: 12px; min-width: 0;">
                        <button
                            type="button"
                            wire:click="closeChat"
                            class="chat-mobile-back"
                            title="Kembali ke Daftar Percakapan"
                        >
                            <i data-lucide="arrow-left" style="width: 16px; height: 16px;"></i>
                        </button>
                        <div style="width: 42px; height: 42px; border-radius: 50%; background-color: #2563EB; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 800; flex-shrink: 0;">
                            {{ $partnerInitial }}
                        </div>
                        <div style="min-width: 0;">
                            <h3 style="font-size: 15px; font-weight: 800; color: #0F172A; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                {{ $activeChatPartner->name }}
                            </h3>
                            <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: #64748B; margin-top: 2px; flex-wrap: wrap;">
                                <span>{{ $activeChatPartner->prodi }} (IPK {{ number_format($activeChatPartner->gpa, 2) }})</span>
                                <span style="display: inline-flex; align-items: center; gap: 4px; color: {{ $partnerDotColor }}; font-weight: 600;">
                                    <span style="width: 7px; height: 7px; border-radius: 50%; background-color: {{ $partnerDotColor }};"></span>
                                    <span>{{ $activeChatPartner->availability ?? 'Tersedia' }}</span>
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Tombol Aksi Header Kanan: Pin, Hapus, Lihat Profil -->
                    <div style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
                        <button
                            type="button"
                            wire:click="togglePinChat('{{ $activeChatPartner->id }}')"
                            title="{{ $isPartnerPinned ? 'Lepas Sematan' : 'Sematkan Obrolan' }}"
                            style="width: 34px; height: 34px; border-radius: 10px; border: 1px solid #BFDBFE; background-color: {{ $isPartnerPinned ? '#DBEAFE' : '#EFF6FF' }}; color: #2563EB; display: flex; align-items: center; justify-content: center; cursor: pointer;"
                        >
                            <i data-lucide="pin" style="width: 15px; height: 15px;"></i>
                        </button>
                        <button
                            type="button"
                            wire:click="deleteChatHistory('{{ $activeChatPartner->id }}')"
                            onclick="confirm('Hapus seluruh riwayat percakapan dengan mahasiswa ini?') || event.stopImmediatePropagation()"
                            title="Hapus Percakapan"
                            style="width: 34px; height: 34px; border-radius: 10px; border: 1px solid #FECACA; background-color: #FEF2F2; color: #EF4444; display: flex; align-items: center; justify-content: center; cursor: pointer;"
                        >
                            <i data-lucide="trash-2" style="width: 15px; height: 15px;"></i>
                        </button>
                        <button
                            type="button"
                            wire:click="openCandidateDetail('{{ $activeChatPartner->id }}')"
                            style="height: 34px; padding: 0 12px; border-radius: 10px; border: 1px solid #E2E8F0; background-color: #FFFFFF; color: #0F172A; font-size: 12px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; cursor: pointer;"
                        >
                            <i data-lucide="user" style="width: 14px; height: 14px; color: #64748B;"></i>
                            <span>Lihat Profil</span>
                        </button>
                    </div>
                </div>

                <!-- Banner Simulasi -->
                <div style="padding: 12px 20px 4px; display: flex; justify-content: center; background-color: #FFFFFF; flex-shrink: 0;">
                    <div style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 999px; background-color: #EFF6FF; border: 1px solid #DBEAFE; color: #2563EB; font-size: 11.5px; font-weight: 600;">
                        <i data-lucide="sparkles" style="width: 13px; height: 13px;"></i>
                        <span>Simulasi Obrolan 1-on-1 • Pesan otomatis dibalas oleh simulasi AI partner</span>
                    </div>
                </div>

                <!-- Area Pesan -->
                <div
                    id="chatMessagesContainer"
                    x-data="{
                        scrollToBottom() {
                            $nextTick(() => {
                                this.$el.scrollTop = this.$el.scrollHeight;
                            });
                        }
                    }"
                    x-init="scrollToBottom()"
                    @message-sent.window="scrollToBottom()"
                    x-effect="scrollToBottom()"
                    style="flex: 1 1 0%; min-height: 0; padding: 16px 20px; overflow-y: auto; overflow-x: hidden; display: flex; flex-direction: column; gap: 12px; background-color: #FFFFFF;"
                >
                    @if(empty($currentChatMessages) || count($currentChatMessages) === 0)
                        <div style="text-align: center; margin: auto; padding: 30px 20px;">
                            <h4 style="font-size: 14px; font-weight: 700; color: #0F172A; margin: 0 0 4px 0;">
                                Belum ada percakapan dengan {{ $activeChatPartner->name }}.
                            </h4>
                            <p style="font-size: 12.5px; color: #64748B; margin: 0;">
                                Gunakan pintasan balasan cepat di bawah untuk menyapa!
                            </p>
                        </div>
                    @else
                        @php
                            $loggedInUserId = (int) (auth()->id() ?? $currentStudentId);
                        @endphp
                        @foreach($currentChatMessages as $msg)
                            @php
                                $senderId = (int) ($msg->pengirim_id ?? $msg->sender_id);
                                $isMe = ($senderId === $loggedInUserId);
                            @endphp
                            <div
                                x-data="{ openMenu: false }"
                                style="display: flex; align-items: center; gap: 6px; justify-content: {{ $isMe ? 'flex-end' : 'flex-start' }}; position: relative;"
                            >
                                @if($isMe)
                                    <div style="position: relative;" @click.away="openMenu = false">
                                        <button
                                            type="button"
                                            @click="openMenu = !openMenu"
                                            title="Opsi Pesan"
                                            style="background: transparent; border: none; cursor: pointer; color: #94A3B8; padding: 4px; border-radius: 6px; display: flex; align-items: center; justify-content: center;"
                                        >
                                            <i data-lucide="more-vertical" style="width: 14px; height: 14px;"></i>
                                        </button>
                                        <div
                                            x-show="openMenu"
                                            x-cloak
                                            style="position: absolute; right: 0; bottom: 100%; margin-bottom: 4px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); z-index: 10; min-width: 120px; padding: 4px 0;"
                                        >
                                            <button
                                                type="button"
                                                @click="openMenu = false; if (confirm('Apakah Anda yakin ingin menghapus pesan ini?')) { $wire.deleteMessage({{ $msg->id }}) }"
                                                style="width: 100%; display: flex; align-items: center; gap: 8px; padding: 6px 12px; font-size: 12px; font-weight: 600; color: #DC2626; background: transparent; border: none; cursor: pointer; text-align: left;"
                                            >
                                                <i data-lucide="trash-2" style="width: 13px; height: 13px;"></i>
                                                <span>Hapus</span>
                                            </button>
                                        </div>
                                    </div>
                                @endif

                                <div
                                    style="max-width: 70%; padding: 10px 14px; border-radius: 16px; font-size: 13px; line-height: 1.45; box-shadow: 0 1px 2px rgba(0,0,0,0.05); {{ $isMe ? 'background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%); color: #FFFFFF; border-bottom-right-radius: 4px;' : 'background-color: #F8FAFC; color: #0F172A; border: 1px solid #E2E8F0; border-bottom-left-radius: 4px;' }}"
                                >
                                    <div>{{ $msg->pesan ?? $msg->body }}</div>
                                    <div style="display: flex; align-items: center; justify-content: flex-end; gap: 4px; font-size: 10px; margin-top: 4px; opacity: 0.75;">
                                        <span>{{ \Carbon\Carbon::parse($msg->waktu ?? $msg->created_at, 'Asia/Jakarta')->format('H:i') }}</span>
                                        @if($isMe)
                                            <i data-lucide="{{ !empty($msg->dibaca) ? 'check-check' : 'check' }}" style="width: 12px; height: 12px;"></i>
                                        @endif
                                    </div>
                                </div>
                            </div>
                        @endforeach
                    @endif
                </div>

                <!-- Template Balasan Cepat (Pill Biru Muda, Wrap) -->
                <div style="padding: 8px 20px 10px; background-color: #FFFFFF; display: flex; flex-wrap: wrap; gap: 8px; flex-shrink: 0;">
                    <button
                        type="button"
                        wire:click="sendQuickReply('Halo! Tertarik kolaborasi di proyek ini?')"
                        style="font-size: 11.5px; font-weight: 600; color: #2563EB; background-color: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 999px; padding: 6px 12px; cursor: pointer;"
                    >
                        "Halo! Tertarik kolaborasi di proyek ini?"
                    </button>
                    <button
                        type="button"
                        wire:click="sendQuickReply('Bisa diskusi singkat mengenai role & jadwal?')"
                        style="font-size: 11.5px; font-weight: 600; color: #2563EB; background-color: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 999px; padding: 6px 12px; cursor: pointer;"
                    >
                        "Bisa diskusi singkat mengenai role & jadwal?"
                    </button>
                    <button
                        type="button"
                        wire:click="sendQuickReply('Portofolio kamu sangat pas dengan kriteria tim kami.')"
                        style="font-size: 11.5px; font-weight: 600; color: #2563EB; background-color: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 999px; padding: 6px 12px; cursor: pointer;"
                    >
                        "Portofolio kamu sangat pas dengan kriteria tim kami."
                    </button>
                </div>

                <!-- Input Pesan Bawah -->
                <div style="padding: 12px 20px 16px; border-top: 1px solid #F1F5F9; background-color: #FFFFFF; flex-shrink: 0;">
                    <form wire:submit.prevent="sendMessage" style="display: flex; align-items: center; gap: 10px;">
                        <input
                            type="text"
                            wire:model="messageText"
                            placeholder="Tulis pesan untuk {{ $activeChatPartner->name }}..."
                            class="input-field"
                            style="height: 42px; border-radius: 999px; font-size: 13px; padding: 0 18px; background-color: #F8FAFC; border: 1px solid #E2E8F0;"
                            autocomplete="off"
                        />
                        <button
                            type="submit"
                            title="Kirim Pesan"
                            style="width: 42px; height: 42px; border-radius: 12px; border: 1px solid #E2E8F0; background-color: #FFFFFF; color: #64748B; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer;"
                        >
                            <i data-lucide="send" style="width: 16px; height: 16px;"></i>
                        </button>
                    </form>
                </div>
            @else
                <div style="margin: auto; text-align: center; color: #64748B; padding: 40px 20px;">
                    <div style="width: 56px; height: 56px; border-radius: 50%; background: #EFF6FF; color: #2563EB; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
                        <i data-lucide="message-square" style="width: 28px; height: 28px;"></i>
                    </div>
                    <h3 style="font-size: 16px; font-weight: 700; color: #0F172A; margin-bottom: 6px;">
                        Pilih Percakapan
                    </h3>
                    <p style="font-size: 13px; max-width: 340px; margin: 0 auto; line-height: 1.5;">
                        Pilih salah satu obrolan dari daftar di sebelah kiri untuk melihat riwayat pesan dan mengirim pesan baru.
                    </p>
                </div>
            @endif
        </div>
    </div>
</div>
