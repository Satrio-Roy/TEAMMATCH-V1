@php
    $remainingSlots = max(0, $project->member_slots - $project->filled_slots);
    $isOpen = ($project->status ?? 'open') === 'open';
    $isBookmarked = in_array($project->id, $bookmarkedProjectIds ?? []);
    $showShare = $showShare ?? true;
    $variant = $variant ?? 'default';
    $deadlineFormatted = !empty($project->deadline) && strtotime((string) $project->deadline)
        ? date('d/m/Y', strtotime((string) $project->deadline))
        : ($project->deadline ?? '-');
    $deadlineIso = !empty($project->deadline) && strtotime((string) $project->deadline)
        ? date('Y-m-d', strtotime((string) $project->deadline))
        : ($project->deadline ?: 'Fleksibel');
    $ownerName = trim((string) ($project->owner_name ?: 'Inisiator Proyek'));
    $ownerInitial = mb_strtoupper(mb_substr($ownerName, 0, 1));
    $skillSlots = is_array($project->skill_slots ?? null) ? $project->skill_slots : [];
    $categoryColors = match ($project->category) {
        'Healthcare' => ['bg' => '#FEF3C7', 'border' => '#FDE68A', 'text' => '#B45309'],
        'IoT & Lingkungan' => ['bg' => '#DCFCE7', 'border' => '#BBF7D0', 'text' => '#15803D'],
        'Artificial Intelligence' => ['bg' => '#F3E8FF', 'border' => '#E9D5FF', 'text' => '#7E22CE'],
        default => ['bg' => '#EFF6FF', 'border' => '#BFDBFE', 'text' => '#1D4ED8'],
    };
@endphp

@if($variant === 'home_v2')
<div
    wire:click="openProjectDetail('{{ $project->id }}')"
    class="tm-card tm-card-interactive"
    style="cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; height: 100%; position: relative; background-color: #FFFFFF; overflow: hidden; border-radius: 20px; border: 1.25px solid #E2E8F0; box-shadow: 0 5px 16px rgba(15, 23, 42, 0.04), 0 2px 4px rgba(0, 0, 0, 0.02);"
>
    <div>
        {{-- Poster / Pamflet Proyek (Opsional, tanpa overlay) --}}
        @if($project->poster_url)
            <div style="height: 155px; overflow: hidden; background-color: #F1F5F9;">
                <img
                    src="{{ $project->poster_url }}"
                    alt="{{ $project->title }}"
                    style="width: 100%; height: 100%; object-fit: cover; display: block;"
                />
            </div>
        @endif

        <div style="padding: 18px 20px 0 20px;">
            {{-- Top Row: Kategori & Sisa Slot --}}
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 14px; flex-wrap: wrap;">
                <span style="padding: 5px 12px; border-radius: 9999px; background-color: {{ $categoryColors['bg'] }}; border: 1px solid {{ $categoryColors['border'] }}; font-size: 11.5px; font-weight: 700; color: {{ $categoryColors['text'] }};">
                    {{ $project->category ?: 'Umum' }}
                </span>

                <span style="display: inline-flex; align-items: center; gap: 5px; padding: 5px 12px; border-radius: 9999px; background-color: #EFF6FF; border: 1px solid #BFDBFE; font-size: 11.5px; font-weight: 700; color: #1D4ED8;">
                    <i data-lucide="users" style="width: 13px; height: 13px;"></i>
                    <span>{{ $remainingSlots > 0 ? "Sisa {$remainingSlots} dari {$project->member_slots} Slot" : 'Kuota Penuh' }}</span>
                </span>
            </div>

            {{-- Title --}}
            <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary); line-height: 1.35; letter-spacing: -0.25px; margin: 0 0 8px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                {{ $project->title }}
            </h3>

            {{-- Description --}}
            <p style="font-size: 13px; color: #64748B; line-height: 1.55; margin: 0 0 14px 0; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                {{ $project->description ?: 'Belum ada deskripsi proyek.' }}
            </p>

            {{-- Role / Skill Badges --}}
            @if(!empty($skillSlots))
                <div style="display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 16px;">
                    @foreach(array_slice($skillSlots, 0, 4, true) as $skillName => $slotCount)
                        <span style="font-size: 11.5px; font-weight: 600; color: #334155; background-color: #F8FAFC; padding: 5px 11px; border-radius: 10px; border: 1px solid #E2E8F0;">
                            {{ $skillName }} ({{ $slotCount }} Org)
                        </span>
                    @endforeach
                </div>
            @elseif(!empty($project->required_skills))
                <div style="display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 16px;">
                    @foreach(array_slice($project->required_skills, 0, 4) as $skill)
                        <span style="font-size: 11.5px; font-weight: 600; color: #334155; background-color: #F8FAFC; padding: 5px 11px; border-radius: 10px; border: 1px solid #E2E8F0;">
                            {{ $skill }}
                        </span>
                    @endforeach
                </div>
            @endif
        </div>
    </div>

    {{-- Bottom Footer: Owner + Batas, Share + Bookmark + Chevron --}}
    <div style="padding: 13px 20px 16px 20px; border-top: 1px solid #F1F5F9; display: flex; align-items: center; justify-content: space-between; gap: 10px;">
        <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
            <div style="width: 34px; height: 34px; border-radius: 50%; background-color: #EFF6FF; color: #1D4ED8; font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                {{ $ownerInitial }}
            </div>
            <div style="min-width: 0;">
                <div style="font-size: 13px; font-weight: 700; color: var(--color-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    {{ $ownerName }}
                </div>
                <div style="display: flex; align-items: center; gap: 4px; font-size: 11.5px; color: #64748B; margin-top: 1px;">
                    <i data-lucide="calendar" style="width: 12px; height: 12px; flex-shrink: 0;"></i>
                    <span>Batas {{ $deadlineIso }}</span>
                </div>
            </div>
        </div>

        <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
            @if($showShare)
                <button
                    type="button"
                    wire:click.stop="shareProject('{{ $project->id }}')"
                    style="width: 32px; height: 32px; border-radius: 8px; border: none; background: transparent; color: #64748B; display: inline-flex; align-items: center; justify-content: center; cursor: pointer;"
                    title="Bagikan Lowongan Proyek"
                >
                    <i data-lucide="share-2" style="width: 15px; height: 15px;"></i>
                </button>
            @endif

            <button
                type="button"
                wire:click.stop="toggleProjectBookmark('{{ $project->id }}')"
                style="width: 32px; height: 32px; border-radius: 8px; border: none; background: transparent; color: {{ $isBookmarked ? '#2563EB' : '#64748B' }}; display: inline-flex; align-items: center; justify-content: center; cursor: pointer;"
                title="{{ $isBookmarked ? 'Hapus dari Tersimpan' : 'Simpan Proyek' }}"
            >
                <i data-lucide="bookmark" style="width: 15px; height: 15px; fill: {{ $isBookmarked ? 'currentColor' : 'none' }};"></i>
            </button>

            <button
                type="button"
                wire:click.stop="openProjectDetail('{{ $project->id }}')"
                style="width: 32px; height: 32px; border-radius: 50%; border: none; background-color: #EFF6FF; color: #2563EB; display: inline-flex; align-items: center; justify-content: center; cursor: pointer;"
                title="Lihat Detail Proyek"
            >
                <i data-lucide="chevron-right" style="width: 16px; height: 16px;"></i>
            </button>
        </div>
    </div>
</div>
@else

<div
    wire:click="openProjectDetail('{{ $project->id }}')"
    class="tm-card tm-card-interactive"
    style="cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; height: 100%; position: relative; background-color: #FFFFFF; overflow: hidden; border-radius: 20px; border: 1.25px solid #BFDBFE; box-shadow: 0 5px 16px rgba(29, 78, 216, 0.05), 0 2px 4px rgba(0, 0, 0, 0.02);"
>
    <div>
        {{-- Top Subtle Accent Strip (Sama dengan Mobile) --}}
        <div style="height: 3.5px; background: linear-gradient(90deg, #1D4ED8 0%, #2563EB 50%, #60A5FA 100%);"></div>

        {{-- Poster / Pamflet Proyek (Opsional) --}}
        @if($project->poster_url)
            <div style="position: relative; height: 150px; overflow: hidden; background-color: #F1F5F9;">
                <img
                    src="{{ $project->poster_url }}"
                    alt="{{ $project->title }}"
                    style="width: 100%; height: 100%; object-fit: cover; display: block;"
                />
                <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(15, 23, 42, 0.45) 0%, transparent 60%);"></div>
                <div style="position: absolute; top: 8px; right: 10px; background-color: rgba(15, 23, 42, 0.65); backdrop-filter: blur(4px); color: #FFFFFF; font-size: 10px; font-weight: 700; padding: 3.5px 8px; border-radius: 9999px; border: 0.8px solid rgba(255, 255, 255, 0.4); display: flex; align-items: center; gap: 4px;">
                    <i data-lucide="image" style="width: 11px; height: 11px;"></i>
                    <span>Pamflet</span>
                </div>
            </div>
        @endif

        <div style="padding: 16px 18px 0 18px;">
            {{-- Top Badges: Kategori & Status Buka/Tutup --}}
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 11px; flex-wrap: wrap;">
                <span style="padding: 4.5px 10px; border-radius: 9999px; background-color: #EFF6FF; border: 0.9px solid #BFDBFE; font-size: 11px; font-weight: 700; color: #1D4ED8;">
                    {{ $project->category }}
                </span>

                <span style="display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 9999px; font-size: 11px; font-weight: 700; background-color: {{ $isOpen ? '#DCFCE7' : '#F1F5F9' }}; color: {{ $isOpen ? '#15803D' : '#64748B' }};">
                    <span style="width: 6px; height: 6px; border-radius: 50%; background-color: {{ $isOpen ? '#16A34A' : '#94A3B8' }};"></span>
                    <span>{{ $isOpen ? 'Buka' : 'Tutup' }}</span>
                </span>
            </div>

            {{-- Title --}}
            <h3 style="font-size: 15.5px; font-weight: 800; color: var(--color-text-primary); line-height: 1.3; letter-spacing: -0.3px; margin: 0 0 10px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                {{ $project->title }}
            </h3>

            {{-- Skill Badges --}}
            @if(!empty($project->required_skills))
                <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px;">
                    @foreach(array_slice($project->required_skills, 0, 3) as $skill)
                        <span style="font-size: 11px; font-weight: 600; color: #334155; background-color: #F8FAFC; padding: 4px 10px; border-radius: 8px; border: 1px solid #E2E8F0;">
                            {{ $skill }}
                        </span>
                    @endforeach
                </div>
            @endif

            {{-- Info Box: Slot Anggota & Tenggat --}}
            <div style="display: flex; align-items: center; padding: 9px 12px; background-color: #F8FAFC; border-radius: 12px; border: 1px solid #EDF2F7; margin-bottom: 14px;">
                <div style="flex: 1; display: flex; align-items: center; gap: 8px; min-width: 0;">
                    <div style="padding: 5px; border-radius: 7px; background-color: {{ $isOpen ? '#EFF6FF' : '#F1F5F9' }}; color: {{ $isOpen ? '#2563EB' : 'var(--color-text-muted)' }}; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                        <i data-lucide="users" style="width: 15px; height: 15px;"></i>
                    </div>
                    <div style="min-width: 0;">
                        <div style="font-size: 10px; color: var(--color-text-muted); font-weight: 500;">Slot Anggota</div>
                        <div style="font-size: 11.5px; font-weight: 700; color: {{ $isOpen && $remainingSlots > 0 ? '#1E293B' : 'var(--color-text-muted)' }}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                            {{ $remainingSlots > 0 ? "{$remainingSlots} dari {$project->member_slots} tersisa" : 'Kuota Penuh' }}
                        </div>
                    </div>
                </div>

                <div style="width: 1px; height: 26px; background-color: #E2E8F0; margin: 0 10px; flex-shrink: 0;"></div>

                <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                    <div style="padding: 5px; border-radius: 7px; background-color: #EFF6FF; color: #2563EB; display: flex; align-items: center; justify-content: center;">
                        <i data-lucide="calendar" style="width: 14px; height: 14px;"></i>
                    </div>
                    <div>
                        <div style="font-size: 10px; color: var(--color-text-muted); font-weight: 500;">Tenggat</div>
                        <div style="font-size: 11.5px; font-weight: 700; color: #1E293B;">{{ $deadlineFormatted }}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    {{-- Bottom Action Row: Share, Bookmark, & Detail Proyek --}}
    <div style="padding: 0 18px 15px 18px; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px;">
            @if($showShare)
                <button
                    type="button"
                    wire:click.stop="shareProject('{{ $project->id }}')"
                    class="btn-icon"
                    style="width: 36px; height: 36px; border-radius: 10px;"
                    title="Bagikan Lowongan Proyek"
                >
                    <i data-lucide="share-2" style="width: 15px; height: 15px;"></i>
                </button>
            @endif

            <button
                type="button"
                wire:click.stop="toggleProjectBookmark('{{ $project->id }}')"
                class="btn-icon"
                style="width: 36px; height: 36px; border-radius: 10px; color: {{ $isBookmarked ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}; background-color: {{ $isBookmarked ? 'var(--color-primary-pale)' : 'var(--color-surface)' }}; border-color: {{ $isBookmarked ? 'var(--color-primary-light)' : 'var(--color-border)' }};"
                title="{{ $isBookmarked ? 'Hapus dari Tersimpan' : 'Simpan Proyek' }}"
            >
                <i data-lucide="bookmark" style="width: 15px; height: 15px; fill: {{ $isBookmarked ? 'currentColor' : 'none' }};"></i>
            </button>
        </div>

        <button
            type="button"
            wire:click.stop="openProjectDetail('{{ $project->id }}')"
            style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 9999px; background-color: #2563EB; color: #FFFFFF; border: none; font-size: 12.5px; font-weight: 700; cursor: pointer; box-shadow: 0 3px 10px rgba(37, 99, 235, 0.25);"
        >
            <span>Detail Proyek</span>
            <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i>
        </button>
    </div>
</div>
@endif
