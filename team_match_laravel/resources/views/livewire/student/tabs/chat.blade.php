<div style="padding: 24px 0 60px;">
    <!-- Header -->
    <div style="margin-bottom: 20px;">
        <div style="display: flex; align-items: center; gap: 8px; color: var(--color-primary); font-weight: 700; font-size: 13px; margin-bottom: 4px;">
            <i data-lucide="message-square" style="width: 16px; height: 16px;"></i>
            <span>Pesan Instan Kolaboratif</span>
        </div>
        <h1 style="font-size: 26px; font-weight: 800; letter-spacing: -0.5px;">
            Pesan Chat Mahasiswa
        </h1>
        <p style="font-size: 13.5px; color: var(--color-text-secondary); margin-top: 2px;">
            Diskusikan pembagian role, kesiapan jadwal, dan teknis proyek PJBL langsung dengan calon rekan tim.
        </p>
    </div>

    <!-- Chat Container (2 Columns) -->
    <div class="tm-card tm-card-blue-stroke" wire:poll.3s style="background-color: #FFFFFF; overflow: hidden; display: grid; grid-template-columns: 320px 1fr; min-height: 620px; height: calc(100vh - 220px);">
        <!-- Column 1: Conversations List -->
        <div style="border-right: 1px solid var(--color-border); display: flex; flex-direction: column; background-color: #FAFAFA;">
            <!-- Search & Filters -->
            <div style="padding: 14px 16px; border-bottom: 1px solid var(--color-border); background-color: #FFFFFF;">
                <div style="position: relative; margin-bottom: 10px;">
                    <i data-lucide="search" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); width: 14px; height: 14px; color: var(--color-text-muted);"></i>
                    <input
                        type="text"
                        wire:model.live.debounce.250ms="chatSearchQuery"
                        placeholder="Cari mahasiswa / prodi..."
                        class="input-field"
                        style="height: 36px; padding-left: 32px; font-size: 12px; border-radius: 10px;"
                    />
                </div>

                <div style="display: flex; gap: 6px;">
                    <button
                        type="button"
                        wire:click="$set('chatFilter', 'all')"
                        style="flex: 1; padding: 5px 8px; border-radius: 8px; border: 1px solid {{ $chatFilter === 'all' ? 'var(--color-primary)' : 'var(--color-border)' }}; font-size: 11px; font-weight: 700; cursor: pointer; background: {{ $chatFilter === 'all' ? 'var(--color-primary-pale)' : '#FFF' }}; color: {{ $chatFilter === 'all' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
                    >
                        Semua
                    </button>
                    <button
                        type="button"
                        wire:click="$set('chatFilter', 'unread')"
                        style="flex: 1; padding: 5px 8px; border-radius: 8px; border: 1px solid {{ $chatFilter === 'unread' ? 'var(--color-primary)' : 'var(--color-border)' }}; font-size: 11px; font-weight: 700; cursor: pointer; background: {{ $chatFilter === 'unread' ? 'var(--color-primary-pale)' : '#FFF' }}; color: {{ $chatFilter === 'unread' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
                    >
                        Belum Baca
                    </button>
                    <button
                        type="button"
                        wire:click="$set('chatFilter', 'pinned')"
                        style="flex: 1; padding: 5px 8px; border-radius: 8px; border: 1px solid {{ $chatFilter === 'pinned' ? 'var(--color-primary)' : 'var(--color-border)' }}; font-size: 11px; font-weight: 700; cursor: pointer; background: {{ $chatFilter === 'pinned' ? 'var(--color-primary-pale)' : '#FFF' }}; color: {{ $chatFilter === 'pinned' ? 'var(--color-primary)' : 'var(--color-text-secondary)' }};"
                    >
                        Disematkan
                    </button>
                </div>
            </div>

            <!-- Partners List Stream -->
            <div style="flex: 1; overflow-y: auto;">
                @forelse($chatPartners as $item)
                    @php
                        $p = $item['student'];
                        $isActive = $activeChatPartnerId === $p->id;
                    @endphp
                    <div
                        wire:click="selectChatPartner('{{ $p->id }}')"
                        style="display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; border-bottom: 1px solid var(--color-border-subtle); cursor: pointer; transition: background 0.15s ease; background-color: {{ $isActive ? '#EFF6FF' : '#FFFFFF' }}; border-left: {{ $isActive ? '3px solid var(--color-primary)' : '3px solid transparent' }};"
                    >
                        <div style="display: flex; align-items: center; gap: 10px; overflow: hidden; flex: 1;">
                            <div style="position: relative; flex-shrink: 0;">
                                <img
                                    src="{{ $p->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                                    alt="{{ $p->name }}"
                                    style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;"
                                />
                                @if($p->availability === 'Tersedia')
                                    <span style="position: absolute; bottom: 0; right: 0; width: 10px; height: 10px; border-radius: 50%; background-color: var(--color-success); border: 2px solid #FFF;"></span>
                                @endif
                            </div>

                            <div style="min-width: 0; flex: 1;">
                                <div style="display: flex; align-items: center; justify-content: space-between;">
                                    <div style="font-size: 13px; font-weight: 700; color: var(--color-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                        {{ $p->name }}
                                    </div>
                                    @if($item['isPinned'])
                                        <i data-lucide="pin" style="width: 12px; height: 12px; color: var(--color-primary); flex-shrink: 0;"></i>
                                    @endif
                                </div>
                                <div style="font-size: 11px; color: var(--color-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 1px;">
                                    @if($item['lastMessage'])
                                        {{ $item['lastMessage']->sender_id === $currentStudentId ? 'Anda: ' : '' }}{{ $item['lastMessage']->body }}
                                    @else
                                        {{ $p->prodi }}
                                    @endif
                                </div>
                            </div>
                        </div>

                        <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px; margin-left: 6px;">
                            @if($item['unreadCount'] > 0)
                                <span style="background-color: var(--color-primary); color: #FFF; font-size: 10px; font-weight: 800; border-radius: 999px; padding: 1px 6px;">
                                    {{ $item['unreadCount'] }}
                                </span>
                            @endif

                            <div style="display: flex; align-items: center; gap: 2px;" onclick="event.stopPropagation();">
                                <button
                                    type="button"
                                    wire:click="togglePinChat('{{ $p->id }}')"
                                    title="{{ $item['isPinned'] ? 'Lepas Sematan' : 'Sematkan Obrolan' }}"
                                    class="btn-icon"
                                    style="width: 22px; height: 22px; border: none; color: {{ $item['isPinned'] ? 'var(--color-primary)' : 'var(--color-text-muted)' }};"
                                >
                                    <i data-lucide="pin" style="width: 12px; height: 12px;"></i>
                                </button>
                                <button
                                    type="button"
                                    wire:click="deleteChatHistory('{{ $p->id }}')"
                                    onclick="confirm('Hapus seluruh riwayat percakapan dengan mahasiswa ini?') || event.stopImmediatePropagation()"
                                    title="Hapus Percakapan"
                                    class="btn-icon"
                                    style="width: 22px; height: 22px; border: none; color: var(--color-text-muted);"
                                >
                                    <i data-lucide="trash-2" style="width: 12px; height: 12px;"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                @empty
                    <div style="padding: 30px 16px; text-align: center; color: var(--color-text-muted); font-size: 12px;">
                        Tidak ada mahasiswa yang cocok.
                    </div>
                @endforelse
            </div>
        </div>

        <!-- Column 2: Active Chat Room -->
        <div style="display: flex; flex-direction: column; height: 100%; background-color: #FFFFFF;">
            @if($activeChatPartner)
                <!-- Chat Room Top Header -->
                <div style="padding: 12px 20px; border-bottom: 1px solid var(--color-border); display: flex; align-items: center; justify-content: space-between; background: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%);">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <img
                            src="{{ $activeChatPartner->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                            alt="{{ $activeChatPartner->name }}"
                            style="width: 42px; height: 42px; border-radius: 50%; object-fit: cover; border: 2px solid #FFFFFF;"
                        />
                        <div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <h3 style="font-size: 15px; font-weight: 800; color: var(--color-text-primary);">
                                    {{ $activeChatPartner->name }}
                                </h3>
                                <span class="badge badge-success" style="font-size: 10px;">
                                    {{ $activeChatPartner->availability }}
                                </span>
                            </div>
                            <div style="font-size: 11.5px; color: var(--color-text-secondary); margin-top: 1px;">
                                {{ $activeChatPartner->prodi }} • NIM: {{ $activeChatPartner->nim }} • IPK: {{ number_format($activeChatPartner->gpa, 2) }}
                            </div>
                        </div>
                    </div>

                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button
                            type="button"
                            wire:click="openCandidateDetail('{{ $activeChatPartner->id }}')"
                            class="btn btn-sm btn-outline"
                            style="font-size: 12px; background: #FFFFFF;"
                        >
                            <i data-lucide="user" style="width: 14px; height: 14px;"></i>
                            <span>Lihat Profil Lengkap</span>
                        </button>
                    </div>
                </div>

                <!-- Messages Stream -->
                <div
                    id="chatMessagesContainer"
                    style="flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; background-color: #F8FAFC;"
                >
                    @if(empty($currentChatMessages) || count($currentChatMessages) === 0)
                        <div style="text-align: center; margin: auto; padding: 30px; color: var(--color-text-muted);">
                            <div style="width: 44px; height: 44px; border-radius: 50%; background: #EFF6FF; color: var(--color-primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">
                                <i data-lucide="message-square" style="width: 20px; height: 20px;"></i>
                            </div>
                            <h4 style="font-size: 14px; font-weight: 700; color: var(--color-text-primary); margin-bottom: 4px;">
                                Belum Ada Pesan
                            </h4>
                            <p style="font-size: 12px; max-width: 320px; margin: 0 auto;">
                                Mulai percakapan dengan menyapa {{ $activeChatPartner->name }} atau gunakan salah satu template pesan instan di bawah.
                            </p>
                        </div>
                    @else
                        @foreach($currentChatMessages as $msg)
                            @php
                                $isMe = $msg->sender_id === $currentStudentId;
                            @endphp
                            <div style="display: flex; justify-content: {{ $isMe ? 'flex-end' : 'flex-start' }};">
                                <div
                                    style="max-width: 70%; padding: 10px 14px; border-radius: 16px; font-size: 13px; line-height: 1.45; box-shadow: 0 1px 2px rgba(0,0,0,0.05); {{ $isMe ? 'background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%); color: #FFFFFF; border-bottom-right-radius: 4px;' : 'background-color: #FFFFFF; color: var(--color-text-primary); border: 1px solid var(--color-border); border-bottom-left-radius: 4px;' }}"
                                >
                                    <div>{{ $msg->body }}</div>
                                    <div style="display: flex; align-items: center; justify-content: flex-end; gap: 4px; font-size: 10px; margin-top: 4px; opacity: 0.75;">
                                        <span>{{ date('H:i', strtotime($msg->created_at)) }}</span>
                                        @if($isMe)
                                            <i data-lucide="check-check" style="width: 12px; height: 12px;"></i>
                                        @endif
                                    </div>
                                </div>
                            </div>
                        @endforeach
                    @endif
                </div>

                <!-- Quick Reply Chips -->
                <div style="padding: 8px 16px; background-color: #FFFFFF; border-top: 1px solid var(--color-border); display: flex; align-items: center; gap: 8px; overflow-x: auto;">
                    <span style="font-size: 11px; font-weight: 700; color: var(--color-text-muted); flex-shrink: 0;">Template:</span>
                    <button
                        type="button"
                        wire:click="sendQuickReply('Halo! Tertarik kolaborasi di proyek ini?')"
                        class="btn btn-sm btn-outline"
                        style="font-size: 11px; border-radius: 999px; padding: 4px 10px; flex-shrink: 0;"
                    >
                        "Halo! Tertarik kolaborasi di proyek ini?"
                    </button>
                    <button
                        type="button"
                        wire:click="sendQuickReply('Bisa diskusi singkat mengenai role & jadwal?')"
                        class="btn btn-sm btn-outline"
                        style="font-size: 11px; border-radius: 999px; padding: 4px 10px; flex-shrink: 0;"
                    >
                        "Bisa diskusi singkat mengenai role & jadwal?"
                    </button>
                    <button
                        type="button"
                        wire:click="sendQuickReply('Portofolio kamu sangat pas dengan kriteria tim kami.')"
                        class="btn btn-sm btn-outline"
                        style="font-size: 11px; border-radius: 999px; padding: 4px 10px; flex-shrink: 0;"
                    >
                        "Portofolio kamu sangat pas dengan kriteria kami"
                    </button>
                </div>

                <!-- Message Input Form -->
                <div style="padding: 14px 18px; border-top: 1px solid var(--color-border); background-color: #FFFFFF;">
                    <form wire:submit.prevent="sendMessage" style="display: flex; align-items: center; gap: 10px;">
                        <input
                            type="text"
                            wire:model="messageText"
                            placeholder="Tulis pesan untuk {{ $activeChatPartner->name }}..."
                            class="input-field"
                            style="height: 42px; border-radius: 12px; font-size: 13px;"
                            autocomplete="off"
                        />
                        <button
                            type="submit"
                            class="btn btn-primary"
                            style="height: 42px; padding: 0 18px; border-radius: 12px; font-size: 13px; font-weight: 700; display: flex; align-items: center; gap: 6px; flex-shrink: 0;"
                        >
                            <i data-lucide="send" style="width: 15px; height: 15px;"></i>
                            <span>Kirim</span>
                        </button>
                    </form>
                </div>
            @else
                <div style="margin: auto; text-align: center; color: var(--color-text-muted);">
                    <p>Pilih salah satu mahasiswa dari daftar di sebelah kiri untuk membuka obrolan.</p>
                </div>
            @endif
        </div>
    </div>
</div>
