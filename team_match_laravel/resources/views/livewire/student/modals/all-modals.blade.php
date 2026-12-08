<!-- ==========================================
     1. PROJECT DETAIL MODAL (Mahasiswa)
     ========================================== -->
@if($selectedProjectId)
    @php
        $selectedProj = \App\Models\Project::with(['members', 'owner.student', 'category', 'memberCriteria'])
            ->withCount(['joinRequests as filled_slots_count' => fn ($q) => $q->whereIn('status', ['diterima', 'accepted'])])
            ->find($selectedProjectId);
    @endphp
    @if($selectedProj)
        @php
            $currentUserId = (int) ($currentStudentId ?: auth()->id());
            $isOwner = (int) $selectedProj->pembuat_id === $currentUserId || (int) $selectedProj->owner_id === $currentUserId;
            $isMember = $selectedProj->members->pluck('student_id')->contains($currentUserId) || $selectedProj->members->pluck('user_id')->contains($currentUserId);
            $isBookmarked = in_array($selectedProj->id, $bookmarkedProjectIds);
            $remainingSlots = max(0, $selectedProj->member_slots - $selectedProj->filled_slots);
            $availableRoles = !empty($selectedProj->required_skills) ? $selectedProj->required_skills : ['Anggota Tim'];
        @endphp
        <div class="modal-overlay" wire:click.self="closeAllModals">
            <div class="modal-content" style="max-width: 680px; padding: 26px; max-height: 92vh; overflow-y: auto;">
                <!-- Header -->
                <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 16px;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px; flex-wrap: wrap;">
                            <span class="badge badge-sky">{{ $selectedProj->category }}</span>
                            <span class="badge {{ $remainingSlots > 0 ? 'badge-primary' : 'badge-warning' }}">
                                {{ $remainingSlots > 0 ? "Sisa {$remainingSlots} Slot" : 'Kuota Penuh' }}
                            </span>
                            @if($isOwner)
                                <span class="badge badge-success">Proyek Anda</span>
                            @elseif($isMember)
                                <span class="badge badge-success">Anda Terdaftar Sebagai Anggota</span>
                            @endif
                        </div>
                        <h2 style="font-size: 20px; font-weight: 900; color: var(--color-text-primary); line-height: 1.3;">
                            {{ $selectedProj->title }}
                        </h2>
                        @php
                            $projDeadlineText = !empty($selectedProj->deadline) && strtotime((string) $selectedProj->deadline)
                                ? date('d M Y', strtotime((string) $selectedProj->deadline))
                                : (!empty($selectedProj->deadline) ? $selectedProj->deadline : 'Fleksibel');
                        @endphp
                        <p style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px;">
                            Inisiator: <strong>{{ $selectedProj->owner_name }}</strong> ({{ $selectedProj->prodi }}) • Batas: {{ $projDeadlineText }}
                        </p>
                    </div>

                    <div style="display: flex; align-items: center; gap: 6px;">
                        <button
                            type="button"
                            wire:click="shareProject('{{ $selectedProj->id }}')"
                            class="btn-icon"
                            title="Bagikan Lowongan Proyek"
                            style="width: 32px; height: 32px;"
                        >
                            <i data-lucide="share-2" style="width: 15px; height: 15px;"></i>
                        </button>
                        <button
                            type="button"
                            wire:click="toggleProjectBookmark('{{ $selectedProj->id }}')"
                            class="btn-icon"
                            title="{{ $isBookmarked ? 'Hapus Simpanan' : 'Simpan Proyek' }}"
                            style="width: 32px; height: 32px; color: {{ $isBookmarked ? 'var(--color-primary)' : 'inherit' }};"
                        >
                            <i data-lucide="bookmark" style="width: 15px; height: 15px; {{ $isBookmarked ? 'fill: currentColor;' : '' }}"></i>
                        </button>
                        <button type="button" wire:click="closeAllModals" class="btn-icon" style="width: 32px; height: 32px;">
                            <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                        </button>
                    </div>
                </div>

                <!-- Poster Image -->
                @if($selectedProj->poster_url)
                    <div style="border-radius: 14px; overflow: hidden; margin-bottom: 18px; max-height: 220px; border: 1px solid var(--color-border);">
                        <img src="{{ $selectedProj->poster_url }}" alt="Poster" style="width: 100%; height: 100%; object-fit: cover;" />
                    </div>
                @endif

                <!-- Description -->
                <div style="margin-bottom: 18px;">
                    <h4 style="font-size: 13.5px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 6px;">
                        Deskripsi & Sasaran Proyek
                    </h4>
                    <p style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.55;">
                        {{ $selectedProj->description }}
                    </p>
                </div>

                <!-- Required Skills -->
                <div style="margin-bottom: 18px;">
                    <h4 style="font-size: 13px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 6px;">
                        Keahlian & Role yang Dibutuhkan:
                    </h4>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                        @foreach($selectedProj->required_skills ?? [] as $sk)
                            <span class="badge badge-primary" style="font-size: 11.5px; padding: 4px 10px;">
                                {{ $sk }}
                            </span>
                        @endforeach
                    </div>
                </div>

                <!-- Current Members -->
                @php $projTeamMembers = $selectedProj->team_members_list; @endphp
                <div style="margin-bottom: 22px;">
                    <h4 style="font-size: 13px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 8px;">
                        Susunan Anggota Tim ({{ count($projTeamMembers) }}/{{ $selectedProj->member_slots }} Terisi):
                    </h4>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        @foreach($projTeamMembers as $m)
                            <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: var(--color-surface-variant); border-radius: 10px; border: 1px solid var(--color-border-subtle);">
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--color-primary); color: #FFF; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800;">
                                        {{ strtoupper(substr($m['name'] ?? 'M', 0, 1)) }}
                                    </div>
                                    <div>
                                        <div style="font-size: 13px; font-weight: 700; color: var(--color-text-primary);">
                                            {{ $m['name'] }}
                                        </div>
                                        <div style="font-size: 11px; color: var(--color-text-muted);">
                                            {{ !empty($m['is_owner']) ? 'Ketua Tim & Inisiator' : 'Anggota Tim' }}
                                        </div>
                                    </div>
                                </div>
                                <span class="badge badge-sky" style="font-size: 11px;">{{ $m['role'] }}</span>
                            </div>
                        @endforeach
                    </div>
                </div>

                <!-- Application Form (Only if not owner and not member and open) -->
                @if(!$isOwner && !$isMember && $remainingSlots > 0 && $selectedProj->status === 'open')
                    @php
                        $pendingApply = $outgoingJoinRequests->first(fn ($r) =>
                            (string) $r->proyek_id === (string) $selectedProj->id
                            && in_array($r->status, ['pending', 'menunggu'], true)
                        );
                    @endphp
                    @if($pendingApply)
                        <div style="background-color: #F8FAFC; border: 1.5px solid #E2E8F0; border-radius: 14px; padding: 18px; margin-bottom: 20px; text-align: center;">
                            <button
                                type="button"
                                disabled
                                class="btn"
                                style="width: 100%; justify-content: center; font-size: 13px; font-weight: 700; height: 42px; background-color: #E2E8F0; color: #64748B; border: none; border-radius: 999px; cursor: not-allowed;"
                            >
                                <i data-lucide="hourglass" style="width: 15px; height: 15px; color: #2563EB;"></i>
                                <span>Status Undangan: Menunggu</span>
                            </button>

                            <button
                                type="button"
                                wire:click="cancelJoinRequest('{{ $pendingApply->id }}')"
                                style="margin-top: 10px; background: transparent; border: none; color: #2563EB; font-size: 13px; font-weight: 700; cursor: pointer; padding: 4px 10px;"
                            >
                                Batalkan Undangan
                            </button>
                        </div>
                    @else
                        <div style="background-color: var(--color-primary-pale); border: 1.5px solid var(--color-primary-light); border-radius: 14px; padding: 18px; margin-bottom: 20px;">
                            <h4 style="font-size: 14.5px; font-weight: 800; color: var(--color-primary-dark); margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
                                <i data-lucide="user-plus" style="width: 16px; height: 16px;"></i>
                                <span>Tertarik Bergabung? Ajukan Lamaran ke Inisiator</span>
                            </h4>

                            <div style="margin-bottom: 12px;">
                                <label style="font-size: 12px; font-weight: 700; color: var(--color-primary-dark); display: block; margin-bottom: 4px;">
                                    Pilih Posisi / Role yang Anda Lamar:
                                </label>
                                <select wire:model="applyRole" class="input-field" style="height: 38px; font-size: 12.5px; background: #FFFFFF;">
                                    @foreach($availableRoles as $role)
                                        <option value="{{ $role }}">{{ $role }}</option>
                                    @endforeach
                                </select>
                            </div>

                            <div style="margin-bottom: 14px;">
                                <label style="font-size: 12px; font-weight: 700; color: var(--color-primary-dark); display: block; margin-bottom: 4px;">
                                    Pesan Perkenalan & Motivasi:
                                </label>
                                <textarea wire:model="applyMessage" rows="2" class="textarea-field" style="font-size: 12.5px; background: #FFFFFF;" placeholder="Ceritakan keahlian dan kontribusi yang bisa Anda berikan..."></textarea>
                            </div>

                            <button
                                type="button"
                                wire:click="submitApply('{{ $selectedProj->id }}')"
                                class="btn btn-primary"
                                style="width: 100%; justify-content: center; font-size: 13px; font-weight: 700; height: 40px;"
                            >
                                <i data-lucide="send" style="width: 15px; height: 15px;"></i>
                                <span>Kirim Pengajuan Lamaran</span>
                            </button>
                        </div>
                    @endif
                @endif

                <!-- Bottom Actions -->
                <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--color-border); padding-top: 16px;">
                    <div>
                        @if(!$isOwner)
                            <button
                                type="button"
                                wire:click="openChatWith('{{ $selectedProj->owner_id }}')"
                                class="btn btn-sm btn-outline"
                                style="font-size: 12px;"
                            >
                                <i data-lucide="message-square" style="width: 14px; height: 14px;"></i>
                                <span>Chat Inisiator</span>
                            </button>
                        @endif
                    </div>

                    <div style="display: flex; align-items: center; gap: 8px;">
                        @if($isOwner)
                            <button
                                type="button"
                                wire:click="openProjectForm('{{ $selectedProj->id }}')"
                                class="btn btn-sm btn-outline"
                                style="font-size: 12px;"
                            >
                                <i data-lucide="edit" style="width: 13px; height: 13px;"></i>
                                <span>Edit Proyek</span>
                            </button>
                        @endif
                        <button type="button" wire:click="closeAllModals" class="btn btn-sm btn-outline" style="font-size: 12px;">
                            Tutup
                        </button>
                    </div>
                </div>
            </div>
        </div>
    @endif
@endif

<!-- ==========================================
     2. PROJECT FORM MODAL (Inisiasi / Edit Proyek)
     ========================================== -->
@if($isProjectFormOpen)
    <div class="modal-overlay" wire:click.self="closeAllModals">
        <div class="modal-content" style="max-width: 660px; padding: 26px; max-height: 92vh; overflow-y: auto;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; padding-bottom: 12px; border-bottom: 1px solid var(--color-border);">
                <div>
                    <h3 style="font-size: 18px; font-weight: 900; color: var(--color-text-primary);">
                        {{ $editingProjectId ? 'Edit Informasi Proyek ' : 'Inisiasi Lowongan Proyek  Baru' }}
                    </h3>
                    <p style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px;">
                        Tentukan target kuota tim, keahlian yang dicari, dan kriteria kecocokan SPK SAW.
                    </p>
                </div>
                <button type="button" wire:click="closeAllModals" class="btn-icon" style="width: 32px; height: 32px;">
                    <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                </button>
            </div>

            <form
                x-data="{
                    presets: {
                        'Standar Berimbang': { skill_match: 30, study_program_match: 25, availability: 15, experience: 25, gpa: 5 },
                        'Fokus Akademik / Lomba Ilmiah': { skill_match: 20, study_program_match: 35, availability: 10, experience: 15, gpa: 20 },
                        'Fokus Pengalaman / Portofolio': { skill_match: 20, study_program_match: 10, availability: 10, experience: 50, gpa: 10 },
                        'Fokus Keahlian Teknis': { skill_match: 50, study_program_match: 15, availability: 15, experience: 15, gpa: 5 }
                    },
                    selectedPreset: '{{ $formSawPreset }}',
                    weights: {
                        skill_match: {{ $formSawPercentages['skill_match'] ?? 30 }},
                        study_program_match: {{ $formSawPercentages['study_program_match'] ?? 25 }},
                        availability: {{ $formSawPercentages['availability'] ?? 15 }},
                        experience: {{ $formSawPercentages['experience'] ?? 25 }},
                        gpa: {{ $formSawPercentages['gpa'] ?? 5 }}
                    },
                    locked: {
                        skill_match: false,
                        study_program_match: false,
                        availability: false,
                        experience: false,
                        gpa: false
                    },
                    criteria: [
                        { key: 'skill_match', label: 'C1: Kecocokan Keahlian' },
                        { key: 'study_program_match', label: 'C2: Kesesuaian Program Studi' },
                        { key: 'availability', label: 'C3: Ketersediaan Waktu' },
                        { key: 'experience', label: 'C4: Pengalaman & Portofolio' },
                        { key: 'gpa', label: 'C5: Indeks Prestasi Kumulatif (IPK)' }
                    ],
                    get totalPercentage() {
                        let sum = 0;
                        for (let c of this.criteria) {
                            sum += Number(this.weights[c.key] || 0);
                        }
                        return sum;
                    },
                    resetLocks() {
                        for (let c of this.criteria) {
                            this.locked[c.key] = false;
                        }
                    },
                    toggleLock(key) {
                        this.selectedPreset = 'Kustom';
                        this.locked[key] = !this.locked[key];
                    },
                    selectPreset(name) {
                        this.selectedPreset = name;
                        if (this.presets[name]) {
                            this.resetLocks();
                            let p = this.presets[name];
                            for (let k in p) {
                                this.weights[k] = p[k];
                            }
                        }
                    },
                    updateWeight(key, val, el = null) {
                        this.selectedPreset = 'Kustom';

                        // Kriteria terkunci tidak dapat diubah atau dikurangi nilainya
                        if (this.locked[key]) {
                            if (el) el.value = this.weights[key];
                            return;
                        }

                        const lockedOtherKeys = this.criteria
                            .map(c => c.key)
                            .filter(k => k !== key && this.locked[k]);
                        const unlockedOtherKeys = this.criteria
                            .map(c => c.key)
                            .filter(k => k !== key && !this.locked[k]);

                        let lockedUnits = 0;
                        for (const k of lockedOtherKeys) {
                            lockedUnits += Math.max(0, Math.round(Number(this.weights[k] || 0) / 5));
                        }

                        // Jika semua kriteria lain dikunci, nilai kriteria ini tidak bisa berubah agar total tetap 100%
                        if (unlockedOtherKeys.length === 0) {
                            const forcedUnits = Math.max(0, 20 - lockedUnits);
                            this.weights[key] = forcedUnits * 5;
                            if (el) el.value = this.weights[key];
                            return;
                        }

                        const maxUnitsForKey = Math.max(0, 20 - lockedUnits);
                        let newUnits = Math.round(Number(val) / 5);
                        newUnits = Math.max(0, Math.min(maxUnitsForKey, newUnits));
                        const remainingUnits = 20 - lockedUnits - newUnits;

                        let currentOtherSum = 0;
                        const currentOther = {};
                        for (const k of unlockedOtherKeys) {
                            const u = Math.max(0, Math.round(Number(this.weights[k] || 0) / 5));
                            currentOther[k] = u;
                            currentOtherSum += u;
                        }

                        const allocated = { [key]: newUnits };
                        for (const k of lockedOtherKeys) {
                            allocated[k] = Math.max(0, Math.round(Number(this.weights[k] || 0) / 5));
                        }

                        if (remainingUnits <= 0) {
                            for (const k of unlockedOtherKeys) allocated[k] = 0;
                        } else if (currentOtherSum === 0) {
                            const base = Math.floor(remainingUnits / unlockedOtherKeys.length);
                            const rem = remainingUnits % unlockedOtherKeys.length;
                            for (let i = 0; i < unlockedOtherKeys.length; i++) {
                                allocated[unlockedOtherKeys[i]] = base + (i < rem ? 1 : 0);
                            }
                        } else {
                            let sumAlloc = 0;
                            let largestKey = unlockedOtherKeys[0];
                            let maxVal = -1;

                            for (const k of unlockedOtherKeys) {
                                const scaled = Math.round((currentOther[k] * remainingUnits) / currentOtherSum);
                                allocated[k] = scaled;
                                sumAlloc += scaled;
                                if (scaled > maxVal) {
                                    maxVal = scaled;
                                    largestKey = k;
                                }
                            }

                            const diff = remainingUnits - sumAlloc;
                            if (diff !== 0) {
                                if (diff > 0) {
                                    allocated[largestKey] = Math.min(20 - lockedUnits, allocated[largestKey] + diff);
                                } else {
                                    let toDeduct = -diff;
                                    const sorted = [...unlockedOtherKeys].sort((a, b) => allocated[b] - allocated[a]);
                                    for (const k of sorted) {
                                        if (toDeduct <= 0) break;
                                        const deduct = Math.min(allocated[k], toDeduct);
                                        allocated[k] -= deduct;
                                        toDeduct -= deduct;
                                    }
                                }
                            }
                        }

                        const totalU = Object.values(allocated).reduce((a, b) => a + b, 0);
                        if (totalU !== 20) {
                            const fix = 20 - totalU;
                            for (const k of unlockedOtherKeys) {
                                if (allocated[k] + fix >= 0 && allocated[k] + fix <= 20) {
                                    allocated[k] += fix;
                                    break;
                                }
                            }
                        }

                        for (const k of Object.keys(allocated)) {
                            this.weights[k] = allocated[k] * 5;
                        }
                        if (el) {
                            el.value = this.weights[key];
                        }
                    }
                }"
                @submit.prevent="$wire.submitProjectForm(weights, selectedPreset)"
                style="display: flex; flex-direction: column; gap: 14px;"
            >
                <div>
                    <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">Judul Proyek:</label>
                    <input type="text" wire:model="formTitle" required placeholder="Contoh: Sistem Cerdas Pemilah Sampah Berbasis IoT & Mobile" class="input-field" style="height: 40px;" />
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <div>
                        <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">Kategori Bidang:</label>
                        <select wire:model="formCategory" class="input-field" style="height: 40px;">
                            <option value="IoT & Lingkungan">IoT & Lingkungan</option>
                            <option value="EdTech">EdTech</option>
                            <option value="Healthcare">Healthcare</option>
                            <option value="Artificial Intelligence">Artificial Intelligence</option>
                            <option value="Mobile App">Mobile App</option>
                            <option value="Sistem Informasi">Sistem Informasi</option>
                            <option value="FinTech">FinTech</option>
                            <option value="UI/UX Design">UI/UX Design</option>
                            <option value="Software Dev">Software Dev</option>
                            <option value="Data Science">Data Science</option>
                            <option value="Business">Business</option>
                            <option value="KTI">KTI</option>
                        </select>
                    </div>

                    <div>
                        <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">Batas Pendaftaran (Deadline):</label>
                        <input type="date" wire:model="formDeadline" required class="input-field" style="height: 40px;" />
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <div>
                        <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">Total Kuota Anggota (Tim):</label>
                        <input type="number" wire:model="formMemberSlots" min="2" max="6" class="input-field" style="height: 40px;" />
                    </div>

                    <div>
                        <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">Gambar Pamflet / Poster Proyek:</label>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            @if($formPosterFile)
                                <img src="{{ $formPosterFile->temporaryUrl() }}" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover; border: 1.5px solid #BFDBFE; flex-shrink: 0;" alt="Preview" />
                            @elseif(!empty($formPosterUrl))
                                <img src="{{ str_starts_with($formPosterUrl, 'http') ? $formPosterUrl : asset($formPosterUrl) }}" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover; border: 1.5px solid #BFDBFE; flex-shrink: 0;" alt="Poster" />
                            @else
                                <div style="width: 40px; height: 40px; border-radius: 8px; background: #F1F5F9; border: 1.5px dashed #CBD5E1; display: flex; align-items: center; justify-content: center; color: #94A3B8; flex-shrink: 0;">
                                    <i data-lucide="image" style="width: 18px; height: 18px;"></i>
                                </div>
                            @endif
                            <div style="flex: 1; min-width: 0;">
                                <input
                                    type="file"
                                    wire:model="formPosterFile"
                                    accept="image/png,image/jpeg,image/webp,image/jpg"
                                    class="input-field"
                                    style="height: 40px; padding: 6px 10px; font-size: 12px; cursor: pointer; width: 100%;"
                                />
                                <div wire:loading wire:target="formPosterFile" style="font-size: 11px; color: var(--color-primary); font-weight: 600; margin-top: 2px;">
                                    Mengunggah gambar...
                                </div>
                                @error('formPosterFile')
                                    <span style="font-size: 11px; color: #DC2626; display: block; margin-top: 2px;">{{ $message }}</span>
                                @enderror
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Suggested Skills -->
                <div>
                    <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">
                        Keahlian yang Dibutuhkan (Ketik dipisah koma):
                    </label>
                    <input type="text" wire:model="formRequiredSkillsInput" class="input-field" style="height: 40px; margin-bottom: 6px;" />
                    <div style="display: flex; flex-wrap: wrap; gap: 5px;">
                        <span style="font-size: 11px; color: var(--color-text-muted); align-self: center;">Saran Cepat:</span>
                        @foreach(['Flutter', 'Python', 'IoT', 'UI/UX', 'Figma', 'Node.js', 'Machine Learning', 'Docker'] as $sg)
                            <button
                                type="button"
                                onclick="let el = document.querySelector('input[wire\\:model=\'formRequiredSkillsInput\']'); if(!el.value.includes('{{ $sg }}')) { el.value = el.value ? el.value + ', {{ $sg }}' : '{{ $sg }}'; el.dispatchEvent(new Event('input')); }"
                                style="font-size: 10.5px; padding: 2px 7px; border-radius: 6px; border: 1px solid var(--color-border); background: #FFF; cursor: pointer;"
                            >
                                + {{ $sg }}
                            </button>
                        @endforeach
                    </div>
                </div>

                <div>
                    <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">Deskripsi Proyek & Luaran yang Diharapkan:</label>
                    <textarea wire:model="formDescription" required rows="3" class="textarea-field" placeholder="Ceritakan tujuan proyek, teknologi yang dipakai, dan pembagian tugas dalam tim..."></textarea>
                </div>

                <!-- Prioritas Rekomendasi (SPK SAW) -->
                <div style="background-color: #EFF6FF; border: 1.5px solid #BFDBFE; border-radius: 16px; padding: 20px; box-sizing: border-box;">
                    <!-- Header -->
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <div style="width: 32px; height: 32px; background-color: rgba(37, 99, 235, 0.12); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #2563EB;">
                                <i data-lucide="sliders" style="width: 18px; height: 18px;"></i>
                            </div>
                            <span style="font-size: 15px; font-weight: 800; color: #0F172A;">
                                Prioritas Rekomendasi
                            </span>
                        </div>

                        <div
                            :style="totalPercentage === 100
                                ? 'border: 1.5px solid #10B981; background-color: rgba(16, 185, 129, 0.12); color: #059669;'
                                : 'border: 1.5px solid #EF4444; background-color: rgba(239, 68, 68, 0.12); color: #DC2626;'"
                            style="padding: 4px 14px; border-radius: 999px; font-size: 12.5px; font-weight: 800; display: flex; align-items: center; gap: 4px;"
                        >
                            <span>Total:</span>
                            <span x-text="totalPercentage + '%'">100%</span>
                        </div>
                    </div>

                    <!-- Subtitle -->
                    <p style="font-size: 12px; color: #64748B; line-height: 1.5; margin: 0 0 14px 0;">
                        Sesuaikan kriteria prioritas calon anggota dengan kelipatan 5% (Total 100%). Misalnya untuk proyek lomba, prioritaskan IPK di atas pengalaman.
                    </p>

                    <!-- Template Cepat -->
                    <div style="margin-bottom: 14px;">
                        <span style="font-size: 12px; font-weight: 700; color: #475569; display: block; margin-bottom: 8px;">
                            Pilih Template Cepat:
                        </span>
                        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                            <template x-for="pName in ['Standar Berimbang', 'Fokus Akademik / Lomba Ilmiah', 'Fokus Pengalaman / Portofolio', 'Fokus Keahlian Teknis', 'Kustom']" :key="pName">
                                <button
                                    type="button"
                                    @click="selectPreset(pName)"
                                    :style="selectedPreset === pName
                                        ? 'background-color: #2563EB; color: #FFFFFF; border: 1.5px solid #2563EB; font-weight: 700; border-radius: 10px; padding: 7px 14px; font-size: 12px; cursor: pointer; transition: all 0.15s ease; box-shadow: 0 2px 4px rgba(37,99,235,0.2);'
                                        : 'background-color: #FFFFFF; color: #0F172A; border: 1.5px solid #CBD5E1; font-weight: 600; border-radius: 10px; padding: 7px 14px; font-size: 12px; cursor: pointer; transition: all 0.15s ease;'"
                                    x-text="pName"
                                ></button>
                            </template>
                        </div>
                    </div>

                    <!-- Criteria Sliders Container -->
                    <div style="background-color: #FFFFFF; border-radius: 14px; border: 1px solid #E2E8F0; padding: 16px 18px; display: flex; flex-direction: column; gap: 14px;">
                        <div
                            x-show="selectedPreset === 'Kustom'"
                            style="display: flex; align-items: center; gap: 6px; padding: 8px 10px; border-radius: 8px; background-color: #FEF3C7; border: 1px solid #FDE68A; color: #92400E; font-size: 11.5px; font-weight: 600;"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">
                                <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                            </svg>
                            <span>Mode Kustom: klik tombol kunci di setiap kriteria agar nilainya tetap dan tidak berkurang saat menggeser kriteria lain.</span>
                        </div>
                        <template x-for="c in criteria" :key="c.key">
                            <div>
                                <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px;">
                                    <span style="font-size: 13px; font-weight: 700; color: #1E293B;" x-text="c.label"></span>
                                    <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                                        <button
                                            type="button"
                                            x-show="selectedPreset === 'Kustom'"
                                            @click="toggleLock(c.key)"
                                            :title="locked[c.key] ? 'Terkunci (klik untuk membuka kunci)' : 'Kunci nilai kriteria agar tidak berkurang'"
                                            :style="locked[c.key]
                                                ? 'display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 6px; border: 1.5px solid #F59E0B; background-color: #FEF3C7; color: #B45309; font-size: 11px; font-weight: 700; cursor: pointer; transition: all 0.15s ease;'
                                                : 'display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 6px; border: 1px solid #CBD5E1; background-color: #F8FAFC; color: #64748B; font-size: 11px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;'"
                                        >
                                            <template x-if="locked[c.key]">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                                                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                                                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                                </svg>
                                            </template>
                                            <template x-if="!locked[c.key]">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                                                    <path d="M7 11V7a5 5 0 0 1 9.9-1"></path>
                                                </svg>
                                            </template>
                                            <span x-text="locked[c.key] ? 'Terkunci' : 'Kunci'"></span>
                                        </button>
                                        <span
                                            :style="locked[c.key]
                                                ? 'padding: 2px 10px; background-color: #FEF3C7; color: #B45309; border-radius: 6px; font-size: 12px; font-weight: 800;'
                                                : 'padding: 2px 10px; background-color: #EFF6FF; color: #2563EB; border-radius: 6px; font-size: 12px; font-weight: 800;'"
                                            x-text="(weights[c.key] || 0) + '%'"
                                        ></span>
                                    </div>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="5"
                                    :disabled="locked[c.key]"
                                    :value="weights[c.key] || 0"
                                    @input="updateWeight(c.key, $event.target.value, $event.target)"
                                    :style="locked[c.key]
                                        ? 'width: 100%; accent-color: #D97706; cursor: not-allowed; opacity: 0.65; height: 5px; display: block;'
                                        : 'width: 100%; accent-color: #2563EB; cursor: pointer; height: 5px; display: block;'"
                                />
                            </div>
                        </template>
                    </div>

                    <!-- Hidden sync inputs for form submission -->
                    <template x-for="c in criteria" :key="'hid-' + c.key">
                        <input type="hidden" :name="'formSawPercentages[' + c.key + ']'" :value="weights[c.key]">
                    </template>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 10px; border-top: 1px solid var(--color-border); padding-top: 16px;">
                    <button type="button" wire:click="closeAllModals" class="btn btn-sm btn-outline">Batal</button>
                    <button type="submit" class="btn btn-sm btn-primary">
                        {{ $editingProjectId ? 'Simpan Perubahan' : 'Publikasikan Lowongan Proyek' }}
                    </button>
                </div>
            </form>
        </div>
    </div>
@endif

<!-- ==========================================
     3. SAW BREAKDOWN MODAL (Matriks Matematis)
     ========================================== -->
@if($breakdownCandidateId && $breakdownData)
    @php
        $candStudent = $breakdownData['student'];
    @endphp
    <div class="modal-overlay" wire:click.self="closeSawBreakdown">
        <div class="modal-content" style="max-width: 680px; padding: 26px; max-height: 90vh; overflow-y: auto;">
            <!-- Header -->
            <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 16px; margin-bottom: 18px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 38px; height: 38px; border-radius: 10px; background: var(--color-primary); color: #FFF; display: flex; align-items: center; justify-content: center;">
                        <i data-lucide="calculator" style="width: 18px; height: 18px;"></i>
                    </div>
                    <div>
                        <h3 style="font-size: 16.5px; font-weight: 800; color: var(--color-text-primary);">
                            Rincian Perhitungan Matematis SPK SAW
                        </h3>
                        <p style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px;">
                            Kandidat: <strong>{{ $candStudent->name }}</strong> • Proyek: <strong>{{ $sawProject->title ?? 'Proyek' }}</strong>
                        </p>
                    </div>
                </div>
                <button type="button" wire:click="closeSawBreakdown" class="btn-icon" style="width: 32px; height: 32px;">
                    <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                </button>
            </div>

            <!-- Formula Box -->
            <div style="padding: 12px 16px; background-color: #F8FAFC; border-radius: 12px; border: 1px solid var(--color-border); margin-bottom: 20px; font-size: 12px; color: var(--color-text-secondary);">
                <div style="font-weight: 700; color: var(--color-text-primary); margin-bottom: 4px;">
                    Formula Simple Additive Weighting (SAW):
                </div>
                <div>1. Normalisasi Atribut Benefit: <code>r_ij = x_ij / max(x_j)</code></div>
                <div>2. Nilai Preferensi Akhir: <code>V_i = ∑ (w_j × r_ij)</code></div>
            </div>

            <!-- Matrix Breakdown Table -->
            <div style="overflow-x: auto; margin-bottom: 20px;">
                <table style="width: 100%; border-collapse: collapse; font-size: 12.5px;">
                    <thead>
                        <tr style="background-color: var(--color-surface-variant); border-bottom: 2px solid var(--color-border);">
                            <th style="text-align: left; padding: 10px 12px; font-weight: 700;">Kriteria (C_j)</th>
                            <th style="text-align: center; padding: 10px; font-weight: 700;">Bobot (w_j)</th>
                            <th style="text-align: center; padding: 10px; font-weight: 700;">Nilai Mentah (x_ij)</th>
                            <th style="text-align: center; padding: 10px; font-weight: 700;">Normalisasi (r_ij)</th>
                            <th style="text-align: right; padding: 10px 12px; font-weight: 700;">Kontribusi (w_j × r_ij)</th>
                        </tr>
                    </thead>
                    <tbody>
                        @php
                            $critInfo = [
                                'skill_match' => 'C1: Kecocokan Keahlian (Skill)',
                                'interest_match' => 'C2: Kecocokan Minat / Topik',
                                'study_program_match' => 'C3: Kesesuaian Program Studi',
                                'availability' => 'C4: Ketersediaan Waktu (Komitmen)',
                                'experience' => 'C5: Pengalaman & Portofolio',
                                'gpa' => 'C6: Prestasi Akademik (IPK)',
                            ];
                        @endphp
                        @foreach($critInfo as $key => $label)
                            @php
                                $w = (float) ($customSawWeights[$key] ?? 0.0);
                                $raw = (float) ($breakdownData['rawValues'][$key] ?? 0.0);
                                $norm = (float) ($breakdownData['normalizedValues'][$key] ?? 0.0);
                                $contrib = (float) ($breakdownData['criterionContributions'][$key] ?? 0.0);
                            @endphp
                            <tr style="border-bottom: 1px solid var(--color-border-subtle);">
                                <td style="padding: 10px 12px; font-weight: 600;">{{ $label }}</td>
                                <td style="text-align: center; padding: 10px; font-weight: 700; color: var(--color-primary);">{{ round($w * 100) }}%</td>
                                <td style="text-align: center; padding: 10px;">{{ number_format($raw, 2) }}</td>
                                <td style="text-align: center; padding: 10px; font-weight: 600;">{{ number_format($norm, 2) }}</td>
                                <td style="text-align: right; padding: 10px 12px; font-weight: 700; color: var(--color-primary-dark);">{{ number_format($contrib, 4) }}</td>
                            </tr>
                        @endforeach
                    </tbody>
                    <tfoot>
                        <tr style="background-color: var(--color-primary-pale); border-top: 2px solid var(--color-primary-light);">
                            <td colspan="4" style="padding: 12px; font-weight: 800; color: var(--color-primary-dark);">
                                Total Nilai Preferensi Akhir (V_i)
                            </td>
                            <td style="padding: 12px; text-align: right; font-weight: 900; font-size: 15px; color: var(--color-primary-dark);">
                                {{ number_format($breakdownData['score'], 4) }} ({{ $breakdownData['matchPercentage'] }}%)
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <div style="display: flex; justify-content: flex-end;">
                <button type="button" wire:click="closeSawBreakdown" class="btn btn-primary btn-sm">
                    Tutup Rincian
                </button>
            </div>
        </div>
    </div>
@endif

<!-- ==========================================
     4. INVITE CANDIDATE MODAL
     ========================================== -->
@if($inviteCandidateTargetId)
    @php
        $targetCandidate = \App\Models\Student::find($inviteCandidateTargetId);
        $myOwnedProjects = \App\Models\Project::where('pembuat_id', (int) ($currentStudentId ?: auth()->id()))->get();
    @endphp
    @if($targetCandidate)
        <div class="modal-overlay" style="z-index: 1050;" wire:click.self="closeAllModals">
            <div class="modal-content" style="max-width: 520px; padding: 26px;">
                <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 14px; margin-bottom: 16px;">
                    <div>
                        <h3 style="font-size: 17px; font-weight: 800; color: var(--color-text-primary);">
                            Kirim Undangan Kolaborasi Tim
                        </h3>
                        <p style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px;">
                            Undang <strong>{{ $targetCandidate->name }}</strong> untuk bergabung ke proyek Anda.
                        </p>
                    </div>
                    <button type="button" wire:click="closeAllModals" class="btn-icon" style="width: 32px; height: 32px;">
                        <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                    </button>
                </div>

                @if($myOwnedProjects->isEmpty())
                    <div style="padding: 20px; text-align: center; background: #FEF2F2; border-radius: 12px; color: #991B1B; font-size: 13px; margin-bottom: 16px;">
                        Anda belum memiliki proyek yang diinisiasi sendiri untuk mengundang anggota. Inisiasi proyek baru terlebih dahulu.
                    </div>
                    <div style="display: flex; justify-content: flex-end;">
                        <button type="button" wire:click="closeAllModals" class="btn btn-sm btn-outline">Tutup</button>
                    </div>
                @else
                    <form wire:submit.prevent="submitInvitation" style="display: flex; flex-direction: column; gap: 14px;">
                        <div>
                            <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">Pilih Proyek:</label>
                            <select wire:model.live="inviteCandidateProjectId" class="input-field" style="height: 40px; font-size: 13px;">
                                @foreach($myOwnedProjects as $proj)
                                    <option value="{{ $proj->id }}">{{ $proj->title }}</option>
                                @endforeach
                            </select>
                        </div>

                        <div>
                            <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">Peran / Role yang Ditawarkan:</label>
                            <input type="text" wire:model="inviteRoleOffered" required class="input-field" style="height: 40px;" placeholder="Contoh: Mobile Developer, UI/UX Designer..." />
                        </div>

                        <div>
                            <label style="font-size: 12px; font-weight: 700; display: block; margin-bottom: 5px;">Pesan Undangan Personal:</label>
                            <textarea wire:model="inviteMessage" rows="3" class="textarea-field" placeholder="Ceritakan kenapa keahlian beliau sangat dibutuhkan di tim..."></textarea>
                        </div>

                        @php
                            $modalPending = $sentInvitations->contains(fn($inv) =>
                                (string) $inv->user_id === (string) $targetCandidate->id
                                && (string) $inv->proyek_id === (string) $inviteCandidateProjectId
                                && in_array($inv->status, ['pending', 'menunggu'], true)
                            );
                            $modalAccepted = $sentInvitations->contains(fn($inv) =>
                                (string) $inv->user_id === (string) $targetCandidate->id
                                && (string) $inv->proyek_id === (string) $inviteCandidateProjectId
                                && in_array($inv->status, ['accepted', 'diterima'], true)
                            );
                        @endphp
                        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 10px;">
                            <button type="button" wire:click="closeAllModals" class="btn btn-sm btn-outline">Batal</button>
                            @if($modalPending)
                                <button type="button" disabled class="btn btn-sm btn-outline" style="background-color: #FEF3C7; border-color: #FDE68A; color: #92400E; cursor: not-allowed;">
                                    <i data-lucide="clock" style="width: 14px; height: 14px;"></i>
                                    <span>Status Undangan: Menunggu</span>
                                </button>
                            @elseif($modalAccepted)
                                <button type="button" disabled class="btn btn-sm btn-outline" style="opacity: 0.7; cursor: not-allowed;">
                                    <i data-lucide="check-circle" style="width: 14px; height: 14px;"></i>
                                    <span>Sudah Bergabung di Tim</span>
                                </button>
                            @else
                                <button type="submit" class="btn btn-sm btn-primary">
                                    <i data-lucide="send" style="width: 14px; height: 14px;"></i>
                                    <span>Kirim Undangan Sekarang</span>
                                </button>
                            @endif
                        </div>
                    </form>
                @endif
            </div>
        </div>
    @endif
@endif

<!-- ==========================================
     5. CANDIDATE PROFILE MODAL
     ========================================== -->
@if($selectedCandidateId)
    @php
        $cand = \App\Models\Student::with(['user', 'profile'])->find($selectedCandidateId);
    @endphp
    @if($cand)
        <div class="modal-overlay" wire:click.self="closeAllModals">
            <div class="modal-content" style="max-width: 540px; padding: 26px; max-height: 90vh; overflow-y: auto;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; padding-bottom: 12px; border-bottom: 1px solid var(--color-border);">
                    <div style="display: flex; align-items: center; gap: 14px;">
                        <img
                            src="{{ $cand->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                            alt="{{ $cand->name }}"
                            onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150';"
                            style="width: 56px; height: 56px; border-radius: 50%; object-fit: cover; border: 2.5px solid var(--color-primary);"
                        />
                        <div>
                            <h3 style="font-size: 17px; font-weight: 800; color: var(--color-text-primary);">
                                {{ $cand->name }}
                            </h3>
                            <p style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px;">
                                NIM: {{ $cand->nim }} • {{ $cand->prodi }} (Angkatan {{ $cand->cohort }})
                            </p>
                        </div>
                    </div>
                    <button type="button" wire:click="closeAllModals" class="btn-icon" style="width: 32px; height: 32px;">
                        <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                    </button>
                </div>

                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 16px;">
                    <div class="tm-card" style="padding: 12px; background: var(--color-surface-variant);">
                        <span style="font-size: 11px; color: var(--color-text-muted);">IPK Kumulatif:</span>
                        <div style="font-size: 18px; font-weight: 900; color: var(--color-primary);">{{ number_format($cand->gpa, 2) }}</div>
                    </div>
                    @php
                        $candAvail = strtolower(trim($cand->availability ?? 'tersedia'));
                        $availLabel = match($candAvail) {
                            'sibuk' => 'Sibuk',
                            'terbatas' => 'Terbatas',
                            default => 'Tersedia',
                        };
                        $availColor = match($candAvail) {
                            'sibuk' => '#DC2626',
                            'terbatas' => '#D97706',
                            default => '#16A34A',
                        };
                        $availBg = match($candAvail) {
                            'sibuk' => '#FEE2E2',
                            'terbatas' => '#FEF3C7',
                            default => '#DCFCE7',
                        };
                        $availBorder = match($candAvail) {
                            'sibuk' => '#FECACA',
                            'terbatas' => '#FDE68A',
                            default => '#BBF7D0',
                        };
                    @endphp
                    <div class="tm-card" style="padding: 12px; background: var(--color-surface-variant);">
                        <span style="font-size: 11px; color: var(--color-text-muted);">Status Waktu:</span>
                        <div style="margin-top: 4px;">
                            <span style="display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background-color: {{ $availBg }}; color: {{ $availColor }}; border: 1px solid {{ $availBorder }};">
                                <i data-lucide="clock" style="width: 12px; height: 12px;"></i>
                                <span>{{ $availLabel }}</span>
                            </span>
                        </div>
                    </div>
                </div>

                @if($cand->bio)
                    <div style="margin-bottom: 16px;">
                        <h5 style="font-size: 12.5px; font-weight: 800; margin-bottom: 4px;">Tentang Kandidat:</h5>
                        <p style="font-size: 12.5px; color: var(--color-text-secondary); line-height: 1.45;">{{ $cand->bio }}</p>
                    </div>
                @endif

                <div style="margin-bottom: 14px;">
                    <h5 style="font-size: 12.5px; font-weight: 800; margin-bottom: 6px;">Keahlian Utama:</h5>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                        @forelse($cand->skills ?? [] as $sk)
                            <span class="badge badge-primary" style="font-size: 11px;">{{ $sk }}</span>
                        @empty
                            <span style="font-size: 12px; color: #94A3B8; font-style: italic;">Belum diisi</span>
                        @endforelse
                    </div>
                </div>

                <div style="margin-bottom: 20px;">
                    <h5 style="font-size: 12.5px; font-weight: 800; margin-bottom: 6px;">Minat Topik:</h5>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                        @forelse($cand->interests ?? [] as $int)
                            <span class="badge badge-sky" style="font-size: 11px;">{{ $int }}</span>
                        @empty
                            <span style="font-size: 12px; color: #94A3B8; font-style: italic;">Belum diisi</span>
                        @endforelse
                    </div>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--color-border); padding-top: 16px;">
                    <button
                        type="button"
                        wire:click="openChatWith('{{ $cand->id }}')"
                        class="btn btn-sm btn-outline"
                        style="font-size: 12px;"
                    >
                        <i data-lucide="message-square" style="width: 14px; height: 14px;"></i>
                        <span>Kirim Chat</span>
                    </button>

                    @php
                        $candActiveProjId = (string) ($sawProject?->id ?? '');
                        $candPending = $sentInvitations->contains(function ($inv) use ($cand, $candActiveProjId) {
                            $sameCand = (string) $inv->user_id === (string) $cand->id;
                            $sameProj = $candActiveProjId === '' || (string) $inv->proyek_id === $candActiveProjId;
                            return $sameCand && $sameProj && in_array($inv->status, ['pending', 'menunggu'], true);
                        });
                        $candAccepted = $sentInvitations->contains(function ($inv) use ($cand, $candActiveProjId) {
                            $sameCand = (string) $inv->user_id === (string) $cand->id;
                            $sameProj = $candActiveProjId === '' || (string) $inv->proyek_id === $candActiveProjId;
                            return $sameCand && $sameProj && in_array($inv->status, ['accepted', 'diterima'], true);
                        });
                    @endphp
                    @if($candAccepted)
                        <button type="button" disabled class="btn btn-sm btn-outline" style="font-size: 12px; opacity: 0.7; cursor: not-allowed;">
                            <i data-lucide="check-circle" style="width: 14px; height: 14px;"></i>
                            <span>Sudah Bergabung di Tim</span>
                        </button>
                    @elseif($candPending)
                        <button type="button" disabled class="btn btn-sm btn-outline" style="font-size: 12px; background-color: #FEF3C7; border-color: #FDE68A; color: #92400E; cursor: not-allowed;">
                            <i data-lucide="clock" style="width: 14px; height: 14px;"></i>
                            <span>Status Undangan: Menunggu</span>
                        </button>
                    @else
                        <button
                            type="button"
                            wire:click="openInviteCandidateModal('{{ $cand->id }}')"
                            class="btn btn-sm btn-primary"
                            style="font-size: 12px;"
                        >
                            <i data-lucide="send" style="width: 14px; height: 14px;"></i>
                            <span>Undang ke Tim</span>
                        </button>
                    @endif
                </div>
            </div>
        </div>
    @endif
@endif

<!-- ==========================================
     6. EDIT PROFILE MODAL
     ========================================== -->
@if($isEditProfileModalOpen)
    <div class="modal-overlay" wire:click.self="closeAllModals">
        <div class="modal-content" style="max-width: 620px; width: 95%; max-height: 90vh; overflow-y: auto; border-radius: 20px; padding: 26px; background: #FFFFFF; box-shadow: 0 20px 40px rgba(0,0,0,0.15);">
            <!-- Modal Header -->
            <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #F1F5F9; padding-bottom: 14px; margin-bottom: 18px;">
                <h3 style="font-size: 18px; font-weight: 800; color: #0F172A; margin: 0;">
                    Edit Profil Mahasiswa
                </h3>
                <button type="button" wire:click="closeAllModals" style="width: 34px; height: 34px; border-radius: 50%; border: 1px solid #E2E8F0; background: #FFFFFF; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #64748B; transition: all 0.2s ease;">
                    <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                </button>
            </div>

            <form wire:submit.prevent="submitEditProfile" style="display: flex; flex-direction: column; gap: 16px;">
                <!-- 1. Foto Profil -->
                <div>
                    <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">Foto Profil:</label>
                    <input type="file" wire:model="editAvatarFile" accept="image/*" class="input-field" style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 7px 12px; height: 42px; background: #FFFFFF; width: 100%; box-sizing: border-box;" />
                    <div style="font-size: 11.5px; color: #94A3B8; margin-top: 4px;">Format: JPG, PNG, WEBP (Maks 5MB)</div>
                    <div wire:loading wire:target="editAvatarFile" style="font-size: 11.5px; color: #2563EB; font-weight: 600; margin-top: 4px;">
                        Mengunggah foto sementara...
                    </div>
                    @error('editAvatarFile')
                        <div style="font-size: 11.5px; color: #DC2626; margin-top: 4px; font-weight: 600;">{{ $message }}</div>
                    @enderror
                    @if ($editAvatarFile)
                        <div style="margin-top: 6px; font-size: 11.5px; color: #16A34A; font-weight: 700;">
                            ✓ Foto baru siap disimpan: {{ $editAvatarFile->getClientOriginalName() }}
                        </div>
                    @endif
                </div>

                <!-- 2. Bio Perkenalan & Deskripsi Diri -->
                <div>
                    <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">Bio Perkenalan & Deskripsi Diri:</label>
                    <textarea wire:model="editBio" rows="3" class="textarea-field" style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 12px 14px; width: 100%; box-sizing: border-box; font-size: 13px; line-height: 1.5; color: #1E293B; background: #FFFFFF; resize: vertical;" placeholder="Mahasiswa berdedikasi tinggi dalam rekayasa perangkat lunak dan arsitektur sistem cloud."></textarea>
                </div>

                <!-- 3. Program Studi & Status Ketersediaan Waktu (2 Kolom) -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                    <div>
                        <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">Program Studi:</label>
                        <select wire:model="editProdi" class="input-field" style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 9px 12px; width: 100%; height: 42px; background: #FFFFFF; font-size: 13px; color: #1E293B; box-sizing: border-box;">
                            <option value="TRPL">Teknologi Rekayasa Perangkat Lunak (TRPL)</option>
                            <option value="TRI">Teknologi Rekayasa Internet (TRI)</option>
                            <option value="TRE">Teknologi Rekayasa Elektronik (TRE)</option>
                            <option value="MI">Manajemen Informatika (MI)</option>
                        </select>
                    </div>

                    <div>
                        <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">Status Ketersediaan Waktu:</label>
                        <select wire:model="editAvailability" class="input-field" style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 9px 12px; width: 100%; height: 42px; background: #FFFFFF; font-size: 13px; color: #1E293B; box-sizing: border-box;">
                            <option value="Tersedia">Tersedia</option>
                            <option value="Terbatas">Terbatas</option>
                            <option value="Sibuk">Sibuk</option>
                        </select>
                    </div>
                </div>

                <!-- 4. IPK Terakhir -->
                <div>
                    <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">IPK Terakhir (Skala 0.00 - 4.00, Interval 0.01):</label>
                    <input type="number" step="0.01" min="0.00" max="4.00" wire:model="editGpa" class="input-field" style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 9px 14px; width: 100%; height: 42px; background: #FFFFFF; font-size: 13px; color: #1E293B; box-sizing: border-box;" placeholder="3.88" />
                    @error('editGpa')
                        <div style="font-size: 11.5px; color: #DC2626; margin-top: 4px; font-weight: 600;">{{ $message }}</div>
                    @enderror
                </div>

                <!-- 5. Keahlian Utama (Pilih dari Keahlian Resmi) -->
                <div>
                    <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 8px;">Keahlian Utama (Pilih dari Keahlian Resmi):</label>
                    
                    <!-- Selected skills badges -->
                    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; min-height: 28px;">
                        @forelse($editSelectedSkills as $sk)
                            <span style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; background-color: #EFF6FF; border: 1px solid #BFDBFE; color: #2563EB; border-radius: 999px; font-size: 12px; font-weight: 700;">
                                <span>{{ $sk }}</span>
                                <button type="button" wire:click="removeEditSkill('{{ $sk }}')" style="background: none; border: none; cursor: pointer; color: #2563EB; font-weight: 900; line-height: 1; padding: 0 2px; font-size: 14px;">×</button>
                            </span>
                        @empty
                            <span style="font-size: 12px; color: #94A3B8; font-style: italic;">Belum ada keahlian yang dipilih</span>
                        @endforelse
                    </div>

                    <!-- Predefined skills container -->
                    <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 14px; padding: 14px; display: flex; flex-wrap: wrap; gap: 8px;">
                        @foreach($officialSkillsList as $skill)
                            @php
                                $isSelected = in_array($skill, $editSelectedSkills, true);
                            @endphp
                            <button
                                type="button"
                                wire:click="toggleEditSkill('{{ $skill }}')"
                                style="display: inline-flex; align-items: center; gap: 5px; padding: 6px 12px; border-radius: 8px; font-size: 12px; cursor: pointer; transition: all 0.15s ease; {{ $isSelected ? 'background-color: #2563EB; border: 1px solid #2563EB; color: #FFFFFF; font-weight: 700;' : 'background-color: #FFFFFF; border: 1px solid #E2E8F0; color: #1E293B; font-weight: 600;' }}"
                            >
                                @if($isSelected)
                                    <span style="font-size: 12px; font-weight: 900;">✓</span>
                                @else
                                    <span style="font-size: 13px; font-weight: 700; color: #64748B;">+</span>
                                @endif
                                <span>{{ $skill }}</span>
                            </button>
                        @endforeach
                    </div>
                </div>

                <!-- 6. Tautan Eksternal -->
                <div>
                    <label style="font-size: 13px; font-weight: 700; color: #0F172A; display: block; margin-bottom: 6px;">Tautan Eksternal (GitHub / LinkedIn / Website, pisahkan koma):</label>
                    <input type="text" wire:model="editExternalLinks" class="input-field" style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 9px 14px; width: 100%; height: 42px; background: #FFFFFF; font-size: 13px; color: #1E293B; box-sizing: border-box;" placeholder="http://localhost/uploads/portfolios/... atau https://github.com/..." />
                </div>

                <!-- 7. Tambah Berkas Portofolio Baru (Opsional) -->
                <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 10px;">
                    <div style="font-size: 13px; font-weight: 700; color: #0F172A;">Tambah Berkas Portofolio Baru (Opsional):</div>
                    
                    <div>
                        <input type="file" wire:model="newPortfolioFile" class="input-field" style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 6px 12px; height: 40px; background: #FFFFFF; width: 100%; box-sizing: border-box;" />
                        <div style="font-size: 11.5px; color: #94A3B8; margin-top: 4px;">Format: PDF, DOCX, ZIP, JPG, PNG (Maks 10MB)</div>
                        <div wire:loading wire:target="newPortfolioFile" style="font-size: 11.5px; color: #2563EB; font-weight: 600; margin-top: 4px;">
                            Mengunggah berkas portofolio...
                        </div>
                        @error('newPortfolioFile')
                            <div style="font-size: 11.5px; color: #DC2626; margin-top: 4px; font-weight: 600;">{{ $message }}</div>
                        @enderror
                        @if ($newPortfolioFile)
                            <div style="margin-top: 4px; font-size: 11.5px; color: #16A34A; font-weight: 700;">
                                ✓ Berkas baru dipilih: {{ $newPortfolioFile->getClientOriginalName() }}
                            </div>
                        @endif
                    </div>

                    <div>
                        <input type="text" wire:model="newPortfolioTitle" placeholder="Judul Portofolio / Proyek" style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 9px 14px; width: 100%; height: 40px; background: #FFFFFF; font-size: 13px; color: #1E293B; box-sizing: border-box;" />
                    </div>

                    <div>
                        <input type="text" wire:model="newPortfolioUrl" placeholder="Atau cantumkan URL Tautan (opsional jika upload berkas)" style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 9px 14px; width: 100%; height: 40px; background: #FFFFFF; font-size: 13px; color: #1E293B; box-sizing: border-box;" />
                    </div>

                    <div>
                        <input type="text" wire:model="newPortfolioDesc" placeholder="Keterangan singkat luaran portofolio..." style="border: 1px solid #E2E8F0; border-radius: 12px; padding: 9px 14px; width: 100%; height: 40px; background: #FFFFFF; font-size: 13px; color: #1E293B; box-sizing: border-box;" />
                    </div>
                </div>

                <!-- Footer Buttons -->
                <div style="display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 10px; padding-top: 14px; border-top: 1px solid #F1F5F9;">
                    <button type="button" wire:click="closeAllModals" style="padding: 9px 22px; border-radius: 999px; background-color: #FFFFFF; border: 1px solid #E2E8F0; color: #1E293B; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s ease;">
                        Batal
                    </button>
                    <button type="submit" style="padding: 9px 24px; border-radius: 999px; background-color: #2563EB; border: none; color: #FFFFFF; font-size: 13px; font-weight: 700; cursor: pointer; box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25); transition: all 0.2s ease;">
                        Simpan Perubahan Profil
                    </button>
                </div>
            </form>
        </div>
    </div>
@endif

<!-- ==========================================
     7. FILTER DRAWER MODAL (Discovery)
     ========================================== -->
@if($isFilterDrawerOpen)
    <div class="modal-overlay" wire:click.self="toggleFilterDrawer">
        <div class="modal-content" style="max-width: 440px; padding: 24px;">
            <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 12px; margin-bottom: 16px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <i data-lucide="sliders-horizontal" style="width: 18px; height: 18px; color: var(--color-primary);"></i>
                    <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary);">
                        Filter Pencarian Proyek
                    </h3>
                </div>
                <button type="button" wire:click="toggleFilterDrawer" class="btn-icon" style="width: 32px; height: 32px;">
                    <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                </button>
            </div>

            <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 20px;">
                <div>
                    <label style="font-size: 12.5px; font-weight: 700; color: var(--color-text-secondary); display: block; margin-bottom: 6px;">
                        Target Program Studi:
                    </label>
                    <select wire:model.live="filterProgram" class="input-field" style="height: 40px; font-size: 13px;">
                        <option value="Semua">Semua Program Studi</option>
                        <option value="TRPL">Teknologi Rekayasa Perangkat Lunak (TRPL)</option>
                        <option value="TRI">Teknologi Rekayasa Internet (TRI)</option>
                        <option value="TRE">Teknologi Rekayasa Elektronik (TRE)</option>
                        <option value="MI">Manajemen Informatika (MI)</option>
                    </select>
                </div>

                <div>
                    <label style="font-size: 12.5px; font-weight: 700; color: var(--color-text-secondary); display: block; margin-bottom: 6px;">
                        Target Angkatan (Cohort):
                    </label>
                    <select wire:model.live="filterCohort" class="input-field" style="height: 40px; font-size: 13px;">
                        <option value="Semua">Semua Angkatan</option>
                        <option value="2021">Angkatan 2023</option>
                        <option value="2022">Angkatan 2024</option>
                        <option value="2023">Angkatan 2025</option>
                        <option value="2024">Angkatan 2026</option>
                    </select>
                </div>

                <div>
                    <label style="font-size: 12.5px; font-weight: 700; color: var(--color-text-secondary); display: block; margin-bottom: 6px;">
                        Status Lowongan:
                    </label>
                    <select wire:model.live="filterStatus" class="input-field" style="height: 40px; font-size: 13px;">
                        <option value="Semua">Semua Status</option>
                        <option value="Buka">Hanya yang Masih Buka Slot</option>
                        <option value="Penuh">Kuota Sudah Penuh</option>
                    </select>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--color-border); padding-top: 14px;">
                <button type="button" wire:click="resetDiscoveryFilters" class="btn btn-sm btn-outline" style="color: var(--color-error); border-color: #FECACA;">
                    Reset Filter
                </button>
                <button type="button" wire:click="toggleFilterDrawer" class="btn btn-sm btn-primary">
                    Terapkan Filter
                </button>
            </div>
        </div>
    </div>
@endif

<!-- ==========================================
     8. CERTIFICATE ZOOM MODAL
     ========================================== -->
@if($selectedCertificateItem)
    <div class="modal-overlay" wire:click.self="closeAllModals">
        <div class="modal-content" style="max-width: 600px; padding: 24px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
                <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary);">
                    {{ $selectedCertificateItem['title'] ?? 'Sertifikat' }}
                </h3>
                <button type="button" wire:click="closeAllModals" class="btn-icon" style="width: 32px; height: 32px;">
                    <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                </button>
            </div>

            @if(!empty($selectedCertificateItem['imageUrl']))
                <div style="border-radius: 12px; overflow: hidden; margin-bottom: 14px; border: 1px solid var(--color-border);">
                    <img src="{{ $selectedCertificateItem['imageUrl'] }}" alt="Certificate" style="width: 100%; height: auto; max-height: 400px; object-fit: contain;" />
                </div>
            @endif

            <p style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.5; margin-bottom: 14px;">
                {{ $selectedCertificateItem['description'] ?? '' }}
            </p>

            <div style="display: flex; justify-content: flex-end;">
                <button type="button" wire:click="closeAllModals" class="btn btn-sm btn-outline">Tutup</button>
            </div>
        </div>
    </div>
@endif

<!-- ==========================================
     9. COMPETITION DETAIL MODAL
     ========================================== -->
@if($selectedCompetitionId)
    @php
        $hasCompTeamsTable = \Illuminate\Support\Facades\Schema::hasTable('competition_teams');
        $comp = $hasCompTeamsTable
            ? \App\Models\Competition::with('teams')->find($selectedCompetitionId)
            : \App\Models\Competition::find($selectedCompetitionId);
    @endphp
    @if($comp)
        @php
            $isBookmarked = in_array($comp->id, $bookmarkedCompIds);
            $hasReminder = in_array($comp->id, $reminderCompIds);
            $teamsList = $hasCompTeamsTable ? ($comp->teams ?? collect()) : collect();
            $regTeamsCount = $hasCompTeamsTable ? max((int) ($comp->registered_teams ?? 0), $teamsList->count()) : (int) ($comp->registered_teams ?? 0);
            $targetTeamsCount = (int) ($comp->target_teams ?? 3);
            $feeInt = (int) ($comp->biaya_pendaftaran ?? 0);
            $feeText = $feeInt <= 0 ? 'Gratis' : 'Rp ' . number_format($feeInt, 0, ',', '.');
            $prizeText = !empty($comp->total_hadiah)
                ? (is_numeric($comp->total_hadiah) ? 'Rp ' . number_format((float) $comp->total_hadiah, 0, ',', '.') : $comp->total_hadiah)
                : '-';
            $sourceUrl = $comp->registration_url ?? null;
        @endphp
        <div class="modal-overlay" wire:click.self="closeAllModals">
            <div class="modal-content" style="max-width: 640px; padding: 26px; max-height: 90vh; overflow-y: auto;">
                <!-- Top Bar -->
                <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 16px;">
                    <div>
                        <span class="badge badge-sky" style="margin-bottom: 6px;">{{ $comp->category }}</span>
                        <h2 style="font-size: 19px; font-weight: 900; color: var(--color-text-primary);">
                            {{ $comp->title }}
                        </h2>
                        <p style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 2px;">
                            Penyelenggara: <strong>{{ $comp->organizer }}</strong> • Batas: {{ date('d M Y', strtotime($comp->deadline)) }}
                        </p>
                    </div>

                    <div style="display: flex; align-items: center; gap: 6px;">
                        <button
                            type="button"
                            wire:click="toggleCompetitionBookmark('{{ $comp->id }}')"
                            class="btn-icon"
                            title="{{ $isBookmarked ? 'Hapus Simpanan' : 'Simpan Lomba' }}"
                            style="width: 34px; height: 34px; color: {{ $isBookmarked ? 'var(--color-primary)' : 'inherit' }};"
                        >
                            <i data-lucide="bookmark" style="width: 15px; height: 15px; {{ $isBookmarked ? 'fill: currentColor;' : '' }}"></i>
                        </button>
                        <button type="button" wire:click="closeAllModals" class="btn-icon" style="width: 34px; height: 34px;">
                            <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                        </button>
                    </div>
                </div>

                <!-- Poster -->
                @if($comp->poster_url)
                    <div style="height: 200px; border-radius: 14px; overflow: hidden; margin-bottom: 16px; border: 1px solid var(--color-border);">
                        <img src="{{ $comp->poster_url }}" alt="{{ $comp->title }}" style="width: 100%; height: 100%; object-fit: cover;" />
                    </div>
                @endif

                <!-- Description -->
                <p style="font-size: 13.5px; color: var(--color-text-secondary); line-height: 1.55; margin-bottom: 18px;">
                    {{ $comp->description }}
                </p>

                <!-- Summary Info Box -->
                <div style="background-color: var(--color-surface-variant); padding: 14px 16px; border-radius: 14px; margin-bottom: 18px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12.5px;">
                        <span style="font-weight: 700; color: var(--color-text-primary);">Total Hadiah:</span>
                        <span style="font-weight: 800; color: var(--color-text-primary);">{{ $prizeText }}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12.5px;">
                        <span style="font-weight: 700; color: var(--color-text-primary);">Biaya Pendaftaran:</span>
                        <span style="font-weight: 800; color: var(--color-text-primary);">{{ $feeText }}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12.5px;">
                        <span style="font-weight: 700; color: var(--color-text-primary);">Target Tim Delegasi Kampus:</span>
                        <span style="font-weight: 800; color: var(--color-primary);">{{ $regTeamsCount }}/{{ $targetTeamsCount }} Tim</span>
                    </div>
                    <div style="font-size: 11.5px; color: var(--color-text-muted); margin-top: 2px;">
                        Delegasi resmi difasilitasi oleh Koordinator Kampus.
                    </div>
                </div>

                <!-- Primary CTA Pill -->
                <div style="margin-bottom: 18px;">
                    <button
                        type="button"
                        wire:click="openProjectFormForCompetition('{{ $comp->id }}')"
                        class="btn btn-primary btn-sm"
                        style="padding: 8px 18px; font-size: 13px; font-weight: 700;"
                    >
                        <i data-lucide="users" style="width: 15px; height: 15px;"></i>
                        <span>Buat Tim Lomba</span>
                    </button>
                </div>

                <!-- Bottom Bar -->
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; border-top: 1px solid var(--color-border); padding-top: 16px;">
                    <button
                        type="button"
                        wire:click="toggleCompetitionReminder('{{ $comp->id }}')"
                        class="btn btn-sm btn-outline"
                        style="color: {{ $hasReminder ? 'var(--color-warning)' : 'inherit' }}; font-size: 12px;"
                    >
                        <i data-lucide="bell" style="width: 14px; height: 14px; {{ $hasReminder ? 'fill: currentColor;' : '' }}"></i>
                        <span>{{ $hasReminder ? 'Pengingat Aktif' : 'Pasang Pengingat' }}</span>
                    </button>

                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                        @if($comp->guidebook_url && $comp->guidebook_url !== '#')
                            <a
                                href="{{ $comp->guidebook_url }}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="btn btn-sm btn-outline"
                                style="font-size: 12px; text-decoration: none;"
                            >
                                <i data-lucide="file-text" style="width: 13px; height: 13px;"></i>
                                <span>Unduh Juknis</span>
                            </a>
                        @endif
                        @if($sourceUrl)
                            <a
                                href="{{ $sourceUrl }}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="btn btn-sm btn-outline"
                                style="font-size: 12px; text-decoration: none;"
                            >
                                <i data-lucide="external-link" style="width: 13px; height: 13px;"></i>
                                <span>Tautan Sumber</span>
                            </a>
                        @endif
                        <button type="button" wire:click="closeAllModals" class="btn btn-sm btn-primary">
                            Tutup
                        </button>
                    </div>
                </div>
            </div>
        </div>
    @endif
@endif

<!-- ==========================================
     10. DECLINE INVITATION MODAL
     ========================================== -->
@if($declineInvModalId)
    <div class="modal-overlay" wire:click.self="closeAllModals">
        <div class="modal-content" style="max-width: 480px; padding: 24px;">
            <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 8px;">
                Tolak Undangan Kolaborasi Tim
            </h3>
            <p style="font-size: 12.5px; color: var(--color-text-secondary); margin-bottom: 14px;">
                Sampaikan alasan penolakan secara santun kepada inisiator proyek:
            </p>

            <div style="margin-bottom: 16px;">
                <textarea wire:model="declineInvReason" rows="3" class="textarea-field" style="font-size: 13px;"></textarea>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px;">
                <button type="button" wire:click="closeAllModals" class="btn btn-sm btn-outline">Batal</button>
                <button type="button" wire:click="submitDeclineInvitation" class="btn btn-sm btn-danger">
                    Konfirmasi Penolakan
                </button>
            </div>
        </div>
    </div>
@endif

<!-- ==========================================
     11. REJECT JOIN REQUEST MODAL
     ========================================== -->
@if($rejectJoinReqModalId)
    <div class="modal-overlay" wire:click.self="closeAllModals">
        <div class="modal-content" style="max-width: 480px; padding: 24px;">
            <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 8px;">
                Tolak Pengajuan Lamaran
            </h3>
            <p style="font-size: 12.5px; color: var(--color-text-secondary); margin-bottom: 14px;">
                Beri catatan penjelasan kepada mahasiswa mengapa lamaran belum dapat diterima:
            </p>

            <div style="margin-bottom: 16px;">
                <textarea wire:model="rejectJoinReqReason" rows="3" class="textarea-field" style="font-size: 13px;"></textarea>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px;">
                <button type="button" wire:click="closeAllModals" class="btn btn-sm btn-outline">Batal</button>
                <button type="button" wire:click="submitRejectJoinReq" class="btn btn-sm btn-danger">
                    Konfirmasi Tolak Lamaran
                </button>
            </div>
        </div>
    </div>
@endif

<!-- ==========================================
     12. BAGIKAN LOWONGAN PROYEK MODAL
     ========================================== -->
@if($shareProjectId)
    @php
        $shareProj = \App\Models\Project::with(['owner.student', 'category', 'memberCriteria'])
            ->withCount(['joinRequests as filled_slots_count' => fn ($q) => $q->whereIn('status', ['diterima', 'accepted'])])
            ->find($shareProjectId);
    @endphp
    @if($shareProj)
        @php
            $shareUrl = route('projects.share', ['project' => $shareProj->id]);
            $shareMessage = \App\Http\Controllers\SharedProjectController::buildShareMessage($shareProj, $shareUrl);
            $shareRemaining = max(0, (int) $shareProj->member_slots - (int) $shareProj->filled_slots);
            $whatsappShareUrl = 'https://wa.me/?text=' . rawurlencode($shareMessage);
            $telegramShareUrl = 'https://t.me/share/url?url=' . rawurlencode($shareUrl) . '&text=' . rawurlencode("Lowongan Proyek TeamMatch: {$shareProj->title}");
        @endphp
        <div
            class="modal-overlay"
            style="z-index: 1060;"
            wire:click.self="closeShareModal"
            x-data="{
                shareUrl: @js($shareUrl),
                shareMessage: @js($shareMessage),
                shareTitle: @js($shareProj->title),
                copiedKind: null,
                async copyText(text, kind, toastMsg) {
                    let ok = false;
                    if (navigator.clipboard && window.isSecureContext) {
                        try {
                            await navigator.clipboard.writeText(text);
                            ok = true;
                        } catch (_) {}
                    }
                    if (!ok) {
                        const ta = document.createElement('textarea');
                        ta.value = text;
                        ta.setAttribute('readonly', '');
                        ta.style.position = 'fixed';
                        ta.style.left = '-9999px';
                        document.body.appendChild(ta);
                        ta.select();
                        try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
                        document.body.removeChild(ta);
                    }
                    if (ok) {
                        this.copiedKind = kind;
                        $wire.notifyShareCopied(toastMsg);
                        setTimeout(() => {
                            if (this.copiedKind === kind) this.copiedKind = null;
                        }, 2500);
                    }
                },
                async nativeShare() {
                    if (typeof navigator.share === 'function') {
                        try {
                            await navigator.share({
                                title: 'Lowongan Proyek: ' + this.shareTitle,
                                text: this.shareMessage,
                                url: this.shareUrl,
                            });
                        } catch (_) {}
                    }
                }
            }"
        >
            <div class="modal-content" style="max-width: 540px; padding: 24px; max-height: 92vh; overflow-y: auto;">
                <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 16px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="width: 38px; height: 38px; border-radius: 12px; background: var(--color-primary-pale); border: 1px solid var(--color-primary-light); color: var(--color-primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                            <i data-lucide="share-2" style="width: 18px; height: 18px;"></i>
                        </div>
                        <div>
                            <h3 style="font-size: 16.5px; font-weight: 800; color: var(--color-text-primary);">
                                Bagikan Lowongan Proyek
                            </h3>
                            <p style="font-size: 12px; color: var(--color-text-secondary);">
                                Ajak rekan mahasiswa yang sesuai untuk bergabung ke tim ini
                            </p>
                        </div>
                    </div>

                    <button type="button" wire:click="closeShareModal" class="btn-icon" style="width: 32px; height: 32px;" title="Tutup">
                        <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                    </button>
                </div>

                <!-- Ringkasan Proyek -->
                <div style="padding: 14px 16px; border-radius: 16px; background: linear-gradient(135deg, #EFF6FF 0%, #F8FAFC 100%); border: 1px solid #BFDBFE; margin-bottom: 16px;">
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 8px;">
                        <span class="badge badge-sky" style="font-size: 11px;">{{ $shareProj->category ?: 'Kolaborasi Proyek' }}</span>
                        <span class="badge badge-primary" style="font-size: 11px;">
                            {{ $shareRemaining > 0 ? "Sisa {$shareRemaining} dari {$shareProj->member_slots} Slot" : 'Kuota Penuh' }}
                        </span>
                    </div>
                    <div style="font-size: 15px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 6px;">
                        {{ $shareProj->title }}
                    </div>
                    <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 8px;">
                        Inisiator: <strong>{{ $shareProj->owner_name ?: 'Mahasiswa' }}</strong> • Batas: {{ $shareProj->deadline ?: 'Fleksibel' }}
                    </div>
                    @if(!empty($shareProj->required_skills))
                        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                            @foreach($shareProj->required_skills as $skill)
                                <span style="font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 999px; background: #FFFFFF; border: 1px solid #BFDBFE; color: #1D4ED8;">
                                    {{ $skill }}
                                </span>
                            @endforeach
                        </div>
                    @endif
                </div>

                <!-- Tautan Lowongan -->
                <div style="margin-bottom: 14px;">
                    <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-primary); margin-bottom: 6px;">
                        Tautan Lowongan Proyek
                    </label>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <input
                            type="text"
                            readonly
                            value="{{ $shareUrl }}"
                            class="input-field"
                            style="font-size: 12.5px; background: #F8FAFC; color: var(--color-text-secondary);"
                            @click="$event.target.select()"
                        />
                        <button
                            type="button"
                            @click="copyText(shareUrl, 'link', 'Tautan lowongan proyek berhasil disalin!')"
                            class="btn btn-primary btn-sm"
                            style="white-space: nowrap; min-width: 108px; justify-content: center;"
                        >
                            <i data-lucide="link" style="width: 14px; height: 14px;" x-show="copiedKind !== 'link'"></i>
                            <i data-lucide="check" style="width: 14px; height: 14px;" x-show="copiedKind === 'link'"></i>
                            <span x-text="copiedKind === 'link' ? 'Tersalin!' : 'Salin Link'">Salin Link</span>
                        </button>
                    </div>
                </div>

                <!-- Pesan Ajakan -->
                <div style="margin-bottom: 16px;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                        <label style="font-size: 12px; font-weight: 700; color: var(--color-text-primary);">
                            Pratinjau Pesan Ajakan
                        </label>
                        <button
                            type="button"
                            @click="copyText(shareMessage, 'message', 'Pesan lowongan proyek berhasil disalin!')"
                            class="btn btn-outline btn-sm"
                            style="padding: 4px 10px; font-size: 11.5px;"
                        >
                            <i data-lucide="copy" style="width: 13px; height: 13px;" x-show="copiedKind !== 'message'"></i>
                            <i data-lucide="check" style="width: 13px; height: 13px;" x-show="copiedKind === 'message'"></i>
                            <span x-text="copiedKind === 'message' ? 'Tersalin!' : 'Salin Pesan'">Salin Pesan</span>
                        </button>
                    </div>
                    <textarea
                        readonly
                        rows="4"
                        class="textarea-field"
                        style="font-size: 12px; background: #F8FAFC; color: var(--color-text-secondary); line-height: 1.5;"
                    >{{ $shareMessage }}</textarea>
                </div>

                <!-- Kanal Bagikan -->
                <div>
                    <div style="font-size: 12px; font-weight: 700; color: var(--color-text-primary); margin-bottom: 8px;">
                        Bagikan Melalui
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: 8px;">
                        <a
                            href="{{ $whatsappShareUrl }}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="btn btn-outline btn-sm"
                            style="justify-content: center; text-decoration: none;"
                        >
                            <i data-lucide="message-circle" style="width: 15px; height: 15px; color: #16A34A;"></i>
                            <span>WhatsApp</span>
                        </a>
                        <a
                            href="{{ $telegramShareUrl }}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="btn btn-outline btn-sm"
                            style="justify-content: center; text-decoration: none;"
                        >
                            <i data-lucide="send" style="width: 15px; height: 15px; color: #0284C7;"></i>
                            <span>Telegram</span>
                        </a>
                        <button
                            type="button"
                            x-show="typeof navigator.share === 'function'"
                            @click="nativeShare()"
                            class="btn btn-outline btn-sm"
                            style="justify-content: center;"
                        >
                            <i data-lucide="external-link" style="width: 15px; height: 15px; color: var(--color-primary);"></i>
                            <span>Bagikan Lainnya</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    @endif
@endif
