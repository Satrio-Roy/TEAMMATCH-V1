<div style="padding: 24px 0 60px;">
    <!-- Back to Proyek Saya Navigation -->
    <div style="margin-bottom: 16px;">
        <button
            type="button"
            wire:click="setTab('my-projects')"
            class="btn btn-sm btn-outline"
            style="display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; padding: 6px 14px; border-radius: 10px; background: #FFFFFF;"
        >
            <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i>
            <span>Kembali ke Proyek Saya</span>
        </button>
    </div>

    <!-- Top Section -->
    <div style="margin-bottom: 20px;">
        <div style="display: flex; align-items: center; gap: 8px; color: var(--color-primary); font-weight: 700; font-size: 13px; margin-bottom: 4px;">
            <i data-lucide="sparkles" style="width: 16px; height: 16px;"></i>
            <span>Sistem Pendukung Keputusan (SPK) SAW</span>
        </div>
        <h1 style="font-size: 26px; font-weight: 800; letter-spacing: -0.5px;">
            Rekomendasi Rekan Tim Terbimbing Algoritma
        </h1>
        <p style="font-size: 13.5px; color: var(--color-text-secondary); margin-top: 2px;">
            Peringkat kandidat dihitung otomatis berdasarkan normalisasi matriks keputusan dan bobot kriteria proyek Anda
        </p>
    </div>

    <!-- Project Selector Bar -->
    <div class="tm-card" style="padding: 16px 20px; background-color: #FFFFFF; margin-bottom: 16px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
        <div style="display: flex; align-items: center; gap: 12px; flex: 1; min-width: 280px;">
            <div style="width: 36px; height: 36px; border-radius: 10px; background-color: var(--color-primary-pale); color: var(--color-primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i data-lucide="layers" style="width: 18px; height: 18px;"></i>
            </div>
            <div style="flex: 1;">
                <div style="font-size: 11px; color: var(--color-text-muted); font-weight: 700;">
                    PILIH PROYEK YANG SEDANG DIHITUNG:
                </div>
                <select wire:model.live="sawProjectId" style="width: 100%; border: none; background: transparent; font-weight: 800; font-size: 15px; color: var(--color-text-primary); cursor: pointer; outline: none; padding: 2px 0;">
                    @foreach($projects as $p)
                        <option value="{{ $p->id }}">{{ $p->title }} ({{ $p->pembuat_id === (int)$currentStudentId ? 'Inisiasi Saya' : 'Proyek Publik' }})</option>
                    @endforeach
                </select>
            </div>
        </div>

        <button wire:click="openProjectForm" class="btn btn-secondary btn-sm" style="font-size: 12.5px;">
            <i data-lucide="plus-circle" style="width: 15px; height: 15px;"></i>
            <span>Buat Proyek Lain</span>
        </button>
    </div>

    <!-- Presets Bar -->
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; background: #FFFFFF; padding: 12px 18px; border-radius: 16px; border: 1.5px solid #BFDBFE; margin-bottom: 20px;">
        <div style="display: flex; align-items: center; gap: 8px;">
            <i data-lucide="sparkles" style="width: 16px; height: 16px; color: var(--color-primary);"></i>
            <span style="font-size: 12.5px; font-weight: 800; color: var(--color-text-primary);">Preset Bobot Kriteria:</span>
        </div>
        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
            <button
                type="button"
                wire:click="setSawPreset('standar')"
                class="btn btn-sm {{ $sawWeightPreset === 'standar' ? 'btn-primary' : 'btn-outline' }}"
                style="font-size: 11px; font-weight: 700; border-radius: 999px; padding: 5px 12px;"
            >
                Standar Berimbang
            </button>
            <button
                type="button"
                wire:click="setSawPreset('akademik')"
                class="btn btn-sm {{ $sawWeightPreset === 'akademik' ? 'btn-primary' : 'btn-outline' }}"
                style="font-size: 11px; font-weight: 700; border-radius: 999px; padding: 5px 12px;"
            >
                Fokus Akademik & IPK
            </button>
            <button
                type="button"
                wire:click="setSawPreset('pengalaman')"
                class="btn btn-sm {{ $sawWeightPreset === 'pengalaman' ? 'btn-primary' : 'btn-outline' }}"
                style="font-size: 11px; font-weight: 700; border-radius: 999px; padding: 5px 12px;"
            >
                Fokus Portofolio & Pengalaman
            </button>
            <button
                type="button"
                wire:click="setSawPreset('teknis')"
                class="btn btn-sm {{ $sawWeightPreset === 'teknis' ? 'btn-primary' : 'btn-outline' }}"
                style="font-size: 11px; font-weight: 700; border-radius: 999px; padding: 5px 12px;"
            >
                Fokus Keahlian Teknis (Skill 40%)
            </button>
        </div>
    </div>

    <!-- Recommendations Feed -->
    <div style="display: flex; flex-direction: column; gap: 14px;">
        @foreach($recommendations as $index => $rec)
            @php
                $rank = $index + 1;
                $isTop = $rank === 1;
                $stu = $rec['student'];
            @endphp
            <div
                class="tm-card tm-card-interactive tm-card-blue-stroke"
                style="padding: 20px; background-color: #FFFFFF; border: {{ $isTop ? '2px solid var(--color-primary)' : '1.5px solid #BFDBFE' }}; box-shadow: {{ $isTop ? '0 8px 24px rgba(37, 99, 235, 0.12)' : 'var(--shadow-card)' }}; border-radius: 20px;"
            >
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin-bottom: 14px;">
                    <div style="display: flex; align-items: center; gap: 14px;">
                        <div style="width: 44px; height: 44px; border-radius: 14px; background-color: {{ $isTop ? 'var(--color-primary)' : 'var(--color-surface-variant)' }}; color: {{ $isTop ? '#FFFFFF' : 'var(--color-text-primary)' }}; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 900; flex-shrink: 0;">
                            #{{ $rank }}
                        </div>
                        <img
                            src="{{ $stu->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                            alt="{{ $stu->name }}"
                            style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 2px solid var(--color-border);"
                        />
                        <div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <h4 style="font-size: 16.5px; font-weight: 800; color: var(--color-text-primary);">
                                    {{ $stu->name }}
                                </h4>
                                @if($isTop)
                                    <span class="badge badge-success" style="font-size: 10.5px;">Rekomendasi Utama</span>
                                @endif
                            </div>
                            <div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px;">
                                {{ $stu->prodi }} • Angkatan {{ $stu->cohort }} • IPK {{ number_format($stu->gpa, 2) }} • {{ $stu->availability }}
                            </div>
                        </div>
                    </div>

                    <!-- Match Score Badge -->
                    <div style="padding: 8px 16px; border-radius: 9999px; background-color: {{ $isTop ? 'var(--color-primary-pale)' : 'var(--color-surface-variant)' }}; border: 1.5px solid {{ $isTop ? 'var(--color-primary-light)' : 'var(--color-border)' }}; text-align: right;">
                        <div style="font-size: 20px; font-weight: 900; color: var(--color-primary); line-height: 1;">
                            {{ $rec['matchPercentage'] }}%
                        </div>
                        <div style="font-size: 10.5px; font-weight: 600; color: var(--color-text-muted);">
                            Skor V: {{ number_format($rec['score'], 4) }}
                        </div>
                    </div>
                </div>

                <!-- Contributions Bars -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; background-color: var(--color-surface-variant); border-radius: 12px; padding: 12px; margin-bottom: 14px;">
                    @php
                        $critLabels = [
                            'skill_match' => 'Skill',
                            'study_program_match' => 'Prodi',
                            'availability' => 'Waktu',
                            'experience' => 'Portofolio',
                            'gpa' => 'IPK',
                        ];
                    @endphp
                    @foreach($critLabels as $key => $lbl)
                        @php
                            $rVal = (float) ($rec['normalizedValues'][$key] ?? 0.0);
                            $pct = (int) round($rVal * 100);
                        @endphp
                        <div>
                            <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 3px;">
                                <span style="color: var(--color-text-secondary); font-weight: 600;">{{ $lbl }}</span>
                                <span style="font-weight: 700; color: var(--color-primary);">{{ $pct }}%</span>
                            </div>
                            <div style="height: 4px; background-color: #E2E8F0; border-radius: 999px; overflow: hidden;">
                                <div style="height: 100%; width: {{ $pct }}%; background-color: var(--color-primary); border-radius: 999px;"></div>
                            </div>
                        </div>
                    @endforeach
                </div>

                <!-- Actions -->
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; border-top: 1px solid var(--color-border-subtle); padding-top: 12px;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button
                            type="button"
                            wire:click="openSawBreakdown('{{ $stu->id }}', '{{ $sawProject->id }}')"
                            class="btn btn-sm btn-outline"
                            style="font-size: 12px; color: var(--color-primary); border-color: #BFDBFE;"
                        >
                            <i data-lucide="calculator" style="width: 14px; height: 14px;"></i>
                            <span>Rincian Hitung (Matriks)</span>
                        </button>
                        <button
                            type="button"
                            wire:click="openCandidateDetail('{{ $stu->id }}')"
                            class="btn btn-sm btn-outline"
                            style="font-size: 12px;"
                        >
                            <i data-lucide="user" style="width: 14px; height: 14px;"></i>
                            <span>Profil Lengkap</span>
                        </button>
                        <button
                            type="button"
                            wire:click="openChatWith('{{ $stu->id }}')"
                            class="btn btn-sm btn-outline"
                            style="font-size: 12px;"
                        >
                            <i data-lucide="message-square" style="width: 14px; height: 14px;"></i>
                            <span>Kirim Chat</span>
                        </button>
                    </div>

                    @php
                        $activeProjId = (string) ($sawProject?->id ?? '');
                        $pendingInv = $sentInvitations->first(function ($inv) use ($stu, $activeProjId) {
                            $sameCandidate = (string) $inv->user_id === (string) $stu->id;
                            $sameProject = $activeProjId === '' || (string) $inv->proyek_id === $activeProjId;
                            return $sameCandidate && $sameProject && in_array($inv->status, ['pending', 'menunggu'], true);
                        });
                        $hasPendingInvite = $pendingInv !== null;
                        $hasAcceptedInvite = $sentInvitations->contains(function ($inv) use ($stu, $activeProjId) {
                            $sameCandidate = (string) $inv->user_id === (string) $stu->id;
                            $sameProject = $activeProjId === '' || (string) $inv->proyek_id === $activeProjId;
                            return $sameCandidate && $sameProject && in_array($inv->status, ['accepted', 'diterima'], true);
                        });
                    @endphp

                    @if($hasAcceptedInvite)
                        <button
                            type="button"
                            disabled
                            class="btn btn-sm btn-outline"
                            style="font-size: 12.5px; opacity: 0.7; cursor: not-allowed;"
                        >
                            <i data-lucide="check-circle" style="width: 14px; height: 14px;"></i>
                            <span>Sudah Bergabung di Tim</span>
                        </button>
                    @elseif($hasPendingInvite)
                        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            <button
                                type="button"
                                disabled
                                class="btn btn-sm btn-outline"
                                style="font-size: 12.5px; background-color: #E2E8F0; border-color: #CBD5E1; color: #64748B; cursor: not-allowed;"
                            >
                                <i data-lucide="hourglass" style="width: 14px; height: 14px; color: #2563EB;"></i>
                                <span>Status Pengajuan: Menunggu</span>
                            </button>
                            <button
                                type="button"
                                wire:click="cancelInvitation('{{ $pendingInv->id }}')"
                                style="background: transparent; border: none; color: #2563EB; font-size: 12.5px; font-weight: 700; cursor: pointer; padding: 4px 6px;"
                            >
                                Batalkan Pengajuan
                            </button>
                        </div>
                    @else
                        <button
                            type="button"
                            wire:click="openInviteCandidateModal('{{ $stu->id }}')"
                            class="btn btn-sm btn-primary"
                            style="font-size: 12.5px;"
                        >
                            <i data-lucide="send" style="width: 14px; height: 14px;"></i>
                            <span>Undang ke Tim</span>
                        </button>
                    @endif
                </div>
            </div>
        @endforeach
    </div>
</div>
