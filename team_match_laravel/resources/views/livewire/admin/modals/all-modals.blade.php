<!-- 1. Project Detail Modal -->
@if($selectedProjectId)
    @php
        $selectedProj = \App\Models\Project::with('members')->find($selectedProjectId);
    @endphp
    @if($selectedProj)
        <div class="modal-overlay" wire:click.self="closeAllModals">
            <div class="modal-content" style="max-width: 680px; padding: 26px;">
                <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 18px;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                            <span class="badge badge-sky">{{ $selectedProj->category }}</span>
                            <span class="badge {{ $selectedProj->status === 'pending' ? 'badge-warning' : 'badge-success' }}">
                                {{ $selectedProj->status === 'pending' ? 'Menunggu Approval' : ucfirst($selectedProj->status) }}
                            </span>
                        </div>
                        <h2 style="font-size: 19px; font-weight: 900; color: var(--color-text-primary);">
                            {{ $selectedProj->title }}
                        </h2>
                        <p style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">
                            Inisiator: <strong>{{ $selectedProj->owner_name }}</strong> ({{ $selectedProj->prodi }})
                        </p>
                    </div>
                    <button wire:click="closeAllModals" class="btn-icon" style="width: 32px; height: 32px;">
                        <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                    </button>
                </div>

                @if($selectedProj->poster_url)
                    <div style="margin-bottom: 18px; border-radius: 14px; overflow: hidden; border: 1px solid var(--color-border); max-height: 240px;">
                        <img src="{{ $selectedProj->poster_url }}" alt="Poster" style="width: 100%; height: 100%; object-fit: cover;" />
                    </div>
                @endif

                <div style="margin-bottom: 18px;">
                    <h4 style="font-size: 13.5px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 6px;">
                        Deskripsi Proyek
                    </h4>
                    <p style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.5;">
                        {{ $selectedProj->description }}
                    </p>
                </div>

                <!-- Anggota Tim -->
                <div style="margin-bottom: 22px;">
                    <h4 style="font-size: 13.5px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 8px;">
                        Susunan Anggota Tim ({{ $selectedProj->filled_slots }}/{{ $selectedProj->member_slots }})
                    </h4>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        @foreach($selectedProj->members as $m)
                            <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: var(--color-surface-variant); border-radius: 10px; border: 1px solid var(--color-border);">
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <div style="width: 28px; height: 28px; border-radius: 50%; background: var(--color-primary); color: #FFF; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800;">
                                        {{ $m->name[0] ?? 'M' }}
                                    </div>
                                    <span style="font-size: 13px; font-weight: 700; color: var(--color-text-primary);">
                                        {{ $m->name }}
                                    </span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <span class="badge badge-primary" style="font-size: 11px;">
                                        {{ $m->role }}
                                    </span>
                                    @if($m->student_id !== $selectedProj->owner_id)
                                        <button
                                            type="button"
                                            wire:click="removeProjectMember({{ $m->id }})"
                                            onclick="confirm('Keluarkan anggota ini dari tim?') || event.stopImmediatePropagation()"
                                            class="btn-icon"
                                            title="Keluarkan anggota dari tim"
                                            style="width: 26px; height: 26px; color: var(--color-error); border: none;"
                                        >
                                            <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                                        </button>
                                    @endif
                                </div>
                            </div>
                        @endforeach
                    </div>
                </div>

                <!-- Modal Actions -->
                <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--color-border); padding-top: 16px;">
                    <button wire:click="openTakeDownModal('{{ $selectedProj->id }}')" class="btn btn-sm btn-outline" style="color: var(--color-error); border-color: #FECACA;">
                        <i data-lucide="alert-triangle" style="width: 14px; height: 14px;"></i>
                        <span>Take Down</span>
                    </button>

                    <div style="display: flex; align-items: center; gap: 8px;">
                        @if($selectedProj->status === 'pending')
                            <button wire:click="rejectProject('{{ $selectedProj->id }}')" class="btn btn-sm btn-danger">
                                Tolak Proposal
                            </button>
                            <button wire:click="approveProject('{{ $selectedProj->id }}')" class="btn btn-sm btn-success">
                                Setujui Proposal (ACC)
                            </button>
                        @endif
                        <button wire:click="closeAllModals" class="btn btn-sm btn-outline">
                            Tutup
                        </button>
                    </div>
                </div>
            </div>
        </div>
    @endif
@endif

<!-- 2. Take Down Project Modal -->
@if($takedownProjectId)
    <div class="modal-overlay" wire:click.self="closeAllModals">
        <div class="modal-content" style="max-width: 520px; padding: 24px;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 14px; color: var(--color-error);">
                <i data-lucide="alert-triangle" style="width: 24px; height: 24px;"></i>
                <h3 style="font-size: 17px; font-weight: 800; color: var(--color-text-primary);">
                    Konfirmasi Penurunan Paksa (Take Down)
                </h3>
            </div>

            <p style="font-size: 13px; color: var(--color-text-secondary); margin-bottom: 14px;">
                Proyek ini akan segera dihapus dari platform. Seluruh mahasiswa yang tergabung akan dikembalikan ke status <strong>"Belum Ada Tim"</strong>.
            </p>

            <div style="margin-bottom: 18px;">
                <label style="font-size: 12px; font-weight: 700; color: var(--color-text-primary); display: block; margin-bottom: 6px;">
                    Alasan Pelanggaran:
                </label>
                <select wire:model="takedownReason" class="input-field" style="height: 40px; font-size: 13px;">
                    <option value="Pelanggaran Ketentuan Proyek & Judol">Promosi Judi Online / Judol / Konten Terlarang</option>
                    <option value="Proyek Fiktif Tanpa Bimbingan Dosen">Proyek Fiktif / Tidak Ada Kaitan Akademik</option>
                    <option value="Plagiarisme Proposal">Plagiarisme / Duplikasi Proposal Lain</option>
                    <option value="Ketua Tim Tidak Aktif">Ketua Tim Tidak Aktif / Mengundurkan Diri</option>
                    <option value="Lainnya">Alasan Lainnya</option>
                </select>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px;">
                <button wire:click="closeAllModals" class="btn btn-sm btn-outline">
                    Batal
                </button>
                <button wire:click="submitTakeDown" class="btn btn-sm btn-danger">
                    Eksekusi Take Down
                </button>
            </div>
        </div>
    </div>
@endif

<!-- 3. Intervention Modal -->
@if($interventionProjectId)
    @php
        $targetProject = \App\Models\Project::find($interventionProjectId);
        $unassignedList = \App\Models\Student::where('status_team', 'Belum Ada Tim')->get();
    @endphp
    <div class="modal-overlay" wire:click.self="closeAllModals">
        <div class="modal-content" style="max-width: 520px; padding: 24px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
                <h3 style="font-size: 17px; font-weight: 800; color: var(--color-text-primary);">
                    Intervensi Koordinator: Pasangkan Mahasiswa
                </h3>
                <button wire:click="closeAllModals" class="btn-icon" style="width: 30px; height: 30px;">
                    <i data-lucide="x" style="width: 15px; height: 15px;"></i>
                </button>
            </div>

            <p style="font-size: 12.5px; color: var(--color-text-secondary); margin-bottom: 16px;">
                Target Proyek: <strong>{{ $targetProject->title ?? '' }}</strong>
            </p>

            <div style="margin-bottom: 14px;">
                <label style="font-size: 12px; font-weight: 700; color: var(--color-text-primary); display: block; margin-bottom: 6px;">
                    Pilih Mahasiswa (Belum Ada Tim):
                </label>
                <select wire:model="interventionStudentId" class="input-field" style="height: 40px; font-size: 13px;">
                    @foreach($unassignedList as $stu)
                        <option value="{{ $stu->id }}">{{ $stu->name }} (NIM: {{ $stu->nim }} - {{ $stu->prodi }})</option>
                    @endforeach
                </select>
            </div>

            <div style="margin-bottom: 20px;">
                <label style="font-size: 12px; font-weight: 700; color: var(--color-text-primary); display: block; margin-bottom: 6px;">
                    Peran / Posisi dalam Tim:
                </label>
                <input type="text" wire:model="interventionRole" placeholder="Contoh: Frontend Developer, IoT Engineer..." class="input-field" style="height: 40px; font-size: 13px;" />
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px;">
                <button wire:click="closeAllModals" class="btn btn-sm btn-outline">
                    Batal
                </button>
                <button wire:click="submitIntervention" class="btn btn-sm btn-primary">
                    Pasangkan Sekarang
                </button>
            </div>
        </div>
    </div>
@endif

<!-- 4. Student Detail Modal -->
@if($selectedStudentId)
    @php
        $stu = \App\Models\Student::find($selectedStudentId);
    @endphp
    @if($stu)
        <div class="modal-overlay" wire:click.self="closeAllModals">
            <div class="modal-content" style="max-width: 520px; padding: 26px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px;">
                    <div style="display: flex; align-items: center; gap: 14px;">
                        <img src="{{ $stu->avatar }}" alt="{{ $stu->name }}" style="width: 54px; height: 54px; border-radius: 50%; object-fit: cover; border: 2px solid var(--color-primary);" />
                        <div>
                            <h3 style="font-size: 17px; font-weight: 900; color: var(--color-text-primary);">
                                {{ $stu->name }}
                            </h3>
                            <p style="font-size: 12px; color: var(--color-text-muted);">
                                NIM: {{ $stu->nim }} • {{ $stu->prodi }}
                            </p>
                        </div>
                    </div>
                    <button wire:click="closeAllModals" class="btn-icon" style="width: 32px; height: 32px;">
                        <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                    </button>
                </div>

                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 16px;">
                    <div class="tm-card" style="padding: 12px 14px;">
                        <span style="font-size: 11px; color: var(--color-text-muted);">IPK Kumulatif:</span>
                        <div style="font-size: 18px; font-weight: 900; color: var(--color-primary);">
                            {{ number_format($stu->gpa, 2) }}
                        </div>
                    </div>
                    <div class="tm-card" style="padding: 12px 14px;">
                        <span style="font-size: 11px; color: var(--color-text-muted);">Ketersediaan:</span>
                        <div style="font-size: 14px; font-weight: 800; color: var(--color-success); margin-top: 4px;">
                            {{ $stu->availability }}
                        </div>
                    </div>
                </div>

                <div style="margin-bottom: 16px;">
                    <h5 style="font-size: 12.5px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 6px;">Keahlian:</h5>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                        @foreach($stu->skills ?? [] as $sk)
                            <span class="badge badge-primary" style="font-size: 11px;">{{ $sk }}</span>
                        @endforeach
                    </div>
                </div>

                <div style="margin-bottom: 20px;">
                    <h5 style="font-size: 12.5px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 6px;">Minat Studi / Topik:</h5>
                    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                        @foreach($stu->interests ?? [] as $int)
                            <span class="badge badge-sky" style="font-size: 11px;">{{ $int }}</span>
                        @endforeach
                    </div>
                </div>

                @if(!empty($stu->portfolio_items))
                    <div style="margin-bottom: 16px;">
                        <h5 style="font-size: 12.5px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 6px;">Portofolio & Sertifikat:</h5>
                        <div style="display: flex; flex-direction: column; gap: 6px; max-height: 160px; overflow-y: auto;">
                            @foreach($stu->portfolio_items as $porto)
                                @php
                                    $portoUrl = $porto['file_url'] ?? $porto['link'] ?? '';
                                    $portoTitle = $porto['title'] ?? 'Dokumen Portofolio';
                                    $isPdf = str_contains(strtolower($portoUrl), '.pdf') || str_contains(strtolower($porto['file_name'] ?? ''), '.pdf');
                                @endphp
                                <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; background: var(--color-bg-secondary, #f8fafc); border-radius: 6px; border: 1px solid var(--color-border, #e2e8f0);">
                                    <div style="display: flex; align-items: center; gap: 8px; overflow: hidden;">
                                        <span style="font-size: 11px; padding: 2px 6px; border-radius: 4px; font-weight: 700; background: {{ $isPdf ? '#fee2e2' : '#e0e7ff' }}; color: {{ $isPdf ? '#b91c1c' : '#4338ca' }};">
                                            {{ $isPdf ? 'PDF' : 'LINK' }}
                                        </span>
                                        <span style="font-size: 12px; font-weight: 600; color: var(--color-text-primary); text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">
                                            {{ $portoTitle }}
                                        </span>
                                    </div>
                                    @if($portoUrl)
                                        <a href="{{ $portoUrl }}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-outline" style="font-size: 11px; padding: 2px 8px; text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
                                            Lihat <i data-lucide="external-link" style="width: 12px; height: 12px;"></i>
                                        </a>
                                    @endif
                                </div>
                            @endforeach
                        </div>
                    </div>
                @endif

                @if(!empty($stu->portfolio_links))
                    <div style="margin-bottom: 20px;">
                        <h5 style="font-size: 12.5px; font-weight: 800; color: var(--color-text-primary); margin-bottom: 6px;">Tautan Eksternal / Portofolio:</h5>
                        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                            @foreach($stu->portfolio_links as $tLink)
                                <a href="{{ $tLink }}" target="_blank" rel="noopener noreferrer" style="font-size: 11px; color: var(--color-primary); text-decoration: underline; word-break: break-all;">
                                    {{ $tLink }}
                                </a>
                            @endforeach
                        </div>
                    </div>
                @endif

                <div style="display: flex; justify-content: flex-end;">
                    <button wire:click="closeAllModals" class="btn btn-sm btn-outline">
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    @endif
@endif

<!-- 5. Competition Detail Modal -->
@if($selectedCompetitionId)
    @php
        $hasCompTeamsTable = \Illuminate\Support\Facades\Schema::hasTable('competition_teams');
        $comp = $hasCompTeamsTable
            ? \App\Models\Competition::with('teams')->find($selectedCompetitionId)
            : \App\Models\Competition::find($selectedCompetitionId);
    @endphp
    @if($comp)
        @php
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
            <div class="modal-content" style="max-width: 780px; padding: 28px; max-height: 92vh;">
                <!-- Top Bar -->
                <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 14px; border-bottom: 1px solid var(--color-border); margin-bottom: 18px;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span class="badge badge-primary">
                            <i data-lucide="tag" style="width: 12px; height: 12px;"></i>
                            <span>{{ $comp->category }}</span>
                        </span>
                        <span class="badge {{ $comp->status === 'Mendesak' ? 'badge-danger' : ($comp->status === 'Aktif' ? 'badge-success' : 'badge-sky') }}">
                            {{ $comp->status }}
                        </span>
                    </div>
                    <button type="button" wire:click="closeAllModals" class="btn-icon" style="width: 32px; height: 32px;">
                        <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                    </button>
                </div>

                <!-- Poster Banner -->
                @if($comp->poster_url)
                    <div style="position: relative; border-radius: 16px; overflow: hidden; border: 1px solid var(--color-border); background-color: #0F172A; margin-bottom: 20px; height: 240px;">
                        <img src="{{ $comp->poster_url }}" alt="{{ $comp->title }}" style="width: 100%; height: 100%; object-fit: cover;" />
                        <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%); display: flex; align-items: flex-end; justify-content: space-between; padding: 16px;">
                            <span class="badge badge-primary" style="background-color: rgba(255, 255, 255, 0.95); color: #0F172A;">
                                <i data-lucide="image" style="width: 13px; height: 13px; color: var(--color-primary);"></i>
                                <span>Pamflet Resmi Lomba</span>
                            </span>
                            <button
                                type="button"
                                wire:click="openPosterModal('{{ $comp->poster_url }}', '{{ addslashes($comp->title) }}')"
                                class="btn btn-sm"
                                style="background-color: rgba(0, 0, 0, 0.65); color: #FFFFFF; backdrop-filter: blur(4px);"
                            >
                                <i data-lucide="zoom-in" style="width: 14px; height: 14px;"></i>
                                <span>Lihat Ukuran Penuh</span>
                            </button>
                        </div>
                    </div>
                @endif

                <!-- Title & Organizer Info -->
                <div style="margin-bottom: 20px;">
                    <h2 style="font-size: 20px; font-weight: 800; color: var(--color-text-primary);">
                        {{ $comp->title }}
                    </h2>
                    <p style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: flex; align-items: center; gap: 6px;">
                        <i data-lucide="building" style="width: 14px; height: 14px;"></i>
                        <span>Diselenggarakan oleh: <strong style="color: var(--color-text-primary);">{{ $comp->organizer }}</strong></span>
                    </p>
                </div>

                <!-- 6 Key Metrics Cards (3x2) -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 20px;">
                    <div style="padding: 14px; background-color: var(--color-surface-variant); border-radius: 14px; border: 1px solid var(--color-border);">
                        <span style="font-size: 10.5px; color: var(--color-text-muted); font-weight: 700; text-transform: uppercase; display: block; margin-bottom: 4px;">
                            BATAS PENDAFTARAN
                        </span>
                        <span style="font-size: 14px; font-weight: 800; color: var(--color-text-primary); display: flex; align-items: center; gap: 6px;">
                            <i data-lucide="calendar" style="width: 15px; height: 15px; color: var(--color-primary);"></i>
                            <span>{{ $comp->deadline }}</span>
                        </span>
                    </div>

                    <div style="padding: 14px; background-color: var(--color-surface-variant); border-radius: 14px; border: 1px solid var(--color-border);">
                        <span style="font-size: 10.5px; color: var(--color-text-muted); font-weight: 700; text-transform: uppercase; display: block; margin-bottom: 4px;">
                            TOTAL HADIAH
                        </span>
                        <span style="font-size: 14px; font-weight: 800; color: var(--color-text-primary); display: block;">
                            {{ $prizeText }}
                        </span>
                    </div>

                    <div style="padding: 14px; background-color: var(--color-surface-variant); border-radius: 14px; border: 1px solid var(--color-border);">
                        <span style="font-size: 10.5px; color: var(--color-text-muted); font-weight: 700; text-transform: uppercase; display: block; margin-bottom: 4px;">
                            BIAYA PENDAFTARAN
                        </span>
                        <span style="font-size: 14px; font-weight: 800; color: var(--color-text-primary); display: block;">
                            {{ $feeText }}
                        </span>
                    </div>

                    <div style="padding: 14px; background-color: var(--color-surface-variant); border-radius: 14px; border: 1px solid var(--color-border);">
                        <span style="font-size: 10.5px; color: var(--color-text-muted); font-weight: 700; text-transform: uppercase; display: block; margin-bottom: 4px;">
                            BUKU PANDUAN / JUKNIS
                        </span>
                        @if($comp->guidebook_url && $comp->guidebook_url !== '#')
                            <a href="{{ $comp->guidebook_url }}" target="_blank" rel="noopener noreferrer" style="font-size: 13px; font-weight: 700; color: var(--color-primary); text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
                                <i data-lucide="download" style="width: 14px; height: 14px;"></i>
                                <span>Unduh Juknis</span>
                            </a>
                        @else
                            <span style="font-size: 12px; color: var(--color-text-muted); font-style: italic;">Belum dilampirkan</span>
                        @endif
                    </div>

                    <div style="padding: 14px; background-color: var(--color-surface-variant); border-radius: 14px; border: 1px solid var(--color-border);">
                        <span style="font-size: 10.5px; color: var(--color-text-muted); font-weight: 700; text-transform: uppercase; display: block; margin-bottom: 4px;">
                            TAUTAN SUMBER
                        </span>
                        @if($sourceUrl)
                            <a href="{{ $sourceUrl }}" target="_blank" rel="noopener noreferrer" style="font-size: 12.5px; font-weight: 700; color: var(--color-primary); text-decoration: none; word-break: break-all;">
                                {{ $sourceUrl }}
                            </a>
                        @else
                            <span style="font-size: 12px; color: var(--color-text-muted); font-style: italic;">Belum dilampirkan</span>
                        @endif
                    </div>
                </div>

                <!-- Description -->
                <div style="margin-bottom: 20px;">
                    <h3 style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--color-text-muted); margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
                        <i data-lucide="file-text" style="width: 14px; height: 14px; color: var(--color-primary);"></i>
                        <span>DESKRIPSI &amp; SYARAT DELEGASI</span>
                    </h3>
                    <div style="padding: 14px 18px; background-color: var(--color-surface-variant); border-radius: 14px; border: 1px solid var(--color-border); font-size: 13px; color: var(--color-text-secondary); line-height: 1.5;">
                        {{ $comp->description }}
                    </div>
                </div>

                <!-- Registered Teams -->
                <div style="margin-bottom: 24px;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                        <h3 style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--color-text-muted); display: flex; align-items: center; gap: 6px;">
                            <i data-lucide="award" style="width: 14px; height: 14px; color: var(--color-primary);"></i>
                            <span>TIM DELEGASI MAHASISWA TERDAFTAR ({{ $teamsList->count() }})</span>
                        </h3>
                        <span style="font-size: 11px; color: var(--color-text-muted);">Target: {{ $targetTeamsCount }} Tim</span>
                    </div>

                    @forelse($teamsList as $idx => $t)
                        <div style="padding: 10px 14px; background: var(--color-surface-variant); border-radius: 12px; border: 1px solid var(--color-border); margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <div style="width: 26px; height: 26px; border-radius: 8px; background-color: var(--color-primary-light); color: var(--color-primary-dark); font-size: 11.5px; font-weight: 700; display: flex; align-items: center; justify-content: center;">
                                    {{ $idx + 1 }}
                                </div>
                                <div>
                                    <div style="font-size: 13px; font-weight: 700; color: var(--color-text-primary);">{{ $t->name }}</div>
                                    <div style="font-size: 11px; color: var(--color-text-secondary);">Ketua: <strong>{{ $t->leader }}</strong> • {{ $t->prodi }}</div>
                                </div>
                            </div>
                            <span class="badge badge-success" style="font-size: 10px;">Terverifikasi</span>
                        </div>
                    @empty
                        <div style="padding: 16px; text-align: center; background-color: var(--color-surface-variant); border-radius: 12px; color: var(--color-text-muted); font-size: 12.5px;">
                            Belum ada tim mahasiswa yang mendaftar sebagai delegasi resmi.
                        </div>
                    @endforelse
                </div>

                <!-- Bottom Actions -->
                <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 16px; border-top: 1px solid var(--color-border);">
                    <button type="button" wire:click="closeAllModals" class="btn btn-outline btn-sm">
                        Tutup
                    </button>
                    <div style="display: flex; gap: 8px;">
                        <button
                            type="button"
                            wire:click="openDeleteCompetitionModal('{{ $comp->id }}')"
                            class="btn btn-danger btn-sm"
                        >
                            <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                            <span>Hapus Lomba</span>
                        </button>
                        <button
                            type="button"
                            wire:click="openEditCompetitionModal('{{ $comp->id }}')"
                            class="btn btn-primary btn-sm"
                        >
                            <i data-lucide="pencil" style="width: 14px; height: 14px;"></i>
                            <span>Edit Lomba</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    @endif
@endif

<!-- 6. Add Competition Modal -->
@if($isAddCompetitionModalOpen)
    <div class="modal-overlay" wire:click.self="closeAllModals">
        <div class="modal-content" style="max-width: 640px; padding: 28px; max-height: 92vh;">
            <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 14px; border-bottom: 1px solid var(--color-border); margin-bottom: 18px;">
                <div>
                    <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary);">
                        Tambah Kompetisi / Lomba Baru
                    </h3>
                    <p style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px;">
                        Publikasikan informasi lomba untuk dijajaki oleh tim mahasiswa.
                    </p>
                </div>
                <button type="button" wire:click="closeAllModals" class="btn-icon" style="width: 32px; height: 32px;">
                    <i data-lucide="x" style="width: 16px; height: 16px;"></i>
                </button>
            </div>

            <form
                wire:submit.prevent="submitAddCompetition"
                style="display: flex; flex-direction: column; gap: 14px;"
                x-data="{
                    pdfName: @entangle('compGuideFileName'),
                    handlePosterFile(e) {
                        const file = e.target.files[0];
                        if (!file) return;
                        if (file.size > 8 * 1024 * 1024) {
                            alert('Ukuran file poster maksimal 8MB');
                            return;
                        }
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                            $wire.set('compPosterUrl', ev.target.result);
                        };
                        reader.readAsDataURL(file);
                    },
                    handlePdfFile(e) {
                        const file = e.target.files[0];
                        if (!file) return;
                        const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
                        if (!isPdf) {
                            alert('Buku Panduan / Juknis hanya menerima file berformat PDF.');
                            e.target.value = '';
                            return;
                        }
                        if (file.size > 10 * 1024 * 1024) {
                            alert('Ukuran dokumen PDF maksimal 10MB');
                            e.target.value = '';
                            return;
                        }
                        this.pdfName = file.name;
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                            $wire.set('compGuideUrl', ev.target.result);
                            $wire.set('compGuideFileName', file.name);
                        };
                        reader.readAsDataURL(file);
                    }
                }"
            >
                <!-- 1. Nama Kompetisi -->
                <div>
                    <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                        Nama Kompetisi:
                    </label>
                    <input
                        type="text"
                        wire:model="compTitle"
                        required
                        class="input-field"
                        placeholder="Contoh: Gemastik XX 2027"
                    />
                </div>

                <!-- 2. Baris 2 kolom: Kategori Bidang & Batas Pendaftaran -->
                <div class="comp-form-grid-2">
                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                            Kategori Bidang:
                        </label>
                        <select wire:model="compCategory" class="input-field">
                            <option value="Software Development">Software Development</option>
                            <option value="IoT & Smart City">IoT & Smart City</option>
                            <option value="UI/UX Design">UI/UX Design</option>
                            <option value="AI & Data Science">AI & Data Science</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                            Batas Pendaftaran (Deadline):
                        </label>
                        <input
                            type="date"
                            wire:model="compDeadline"
                            required
                            class="input-field"
                        />
                    </div>
                </div>

                <!-- 3. Baris 2 kolom (BARU): Total Hadiah & Buku Panduan PDF -->
                <div class="comp-form-grid-2">
                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                            Total Hadiah (Opsional):
                        </label>
                        <input
                            type="number"
                            min="0"
                            wire:model="compTotalHadiah"
                            class="input-field"
                            placeholder="Contoh: 75000000"
                        />
                    </div>
                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                            Buku Panduan / Juknis (PDF, Opsional):
                        </label>
                        <input
                            type="file"
                            x-ref="pdfInput"
                            accept=".pdf,application/pdf"
                            style="display: none;"
                            @change="handlePdfFile"
                        />
                        <button
                            type="button"
                            @click="$refs.pdfInput.click()"
                            class="input-field"
                            style="display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer; text-align: left;"
                        >
                            <span
                                style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13.5px;"
                                :style="{ color: pdfName ? 'var(--color-text-primary)' : 'var(--color-text-muted)' }"
                                x-text="pdfName || 'Pilih dokumen PDF...'"
                            ></span>
                            <i data-lucide="upload" style="width: 16px; height: 16px; color: var(--color-primary); flex-shrink: 0;"></i>
                        </button>
                    </div>
                </div>

                <!-- 4. Baris 2 kolom: Instansi Penyelenggara & Biaya Pendaftaran -->
                <div class="comp-form-grid-2">
                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                            Instansi Penyelenggara:
                        </label>
                        <input
                            type="text"
                            wire:model="compOrganizer"
                            required
                            class="input-field"
                            placeholder="Contoh: Puspresnas / Kemendikbud"
                        />
                    </div>
                    <div>
                        <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                            Biaya Pendaftaran (Rp):
                        </label>
                        <input
                            type="text"
                            inputmode="numeric"
                            wire:model="compBiayaPendaftaran"
                            class="input-field"
                            placeholder="Gratis"
                            x-data
                            x-init="if (!$el.value) $el.value = 'Gratis'"
                            @focus="if ($el.value.trim().toLowerCase() === 'gratis') $el.value = ''"
                            @blur="const c = $el.value.replace(/\D/g, ''); if (!c || parseInt(c, 10) === 0) { $el.value = 'Gratis'; $wire.set('compBiayaPendaftaran', ''); } else { $el.value = c; $wire.set('compBiayaPendaftaran', c); }"
                        />
                    </div>
                </div>

                <!-- 5. Poster / Pamflet Lomba -->
                <div style="padding: 14px; background: var(--color-surface-variant); border-radius: 16px; border: 1px solid var(--color-border); display: flex; flex-direction: column; gap: 10px;">
                    <label style="font-size: 12px; font-weight: 700; color: var(--color-text-primary);">
                        Poster / Pamflet Lomba:
                    </label>
                    <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                        @if($compPosterUrl)
                            <div style="width: 60px; height: 60px; border-radius: 12px; overflow: hidden; border: 1px solid var(--color-border); background-color: #FFFFFF; flex-shrink: 0;">
                                <img
                                    src="{{ $compPosterUrl }}"
                                    alt="Poster Preview"
                                    style="width: 100%; height: 100%; object-fit: cover;"
                                />
                            </div>
                        @endif
                        <div style="flex: 1; min-width: 200px;">
                            <input
                                type="file"
                                x-ref="posterInput"
                                accept="image/*"
                                style="display: none;"
                                @change="handlePosterFile"
                            />
                            <button
                                type="button"
                                @click="$refs.posterInput.click()"
                                class="btn btn-outline btn-sm"
                                style="background-color: #FFFFFF;"
                            >
                                <i data-lucide="upload" style="width: 14px; height: 14px; color: var(--color-primary);"></i>
                                <span>Pilih Foto dari Komputer (File)</span>
                            </button>
                            <div style="font-size: 10.5px; color: var(--color-text-muted); margin-top: 4px;">
                                Mendukung format JPG, PNG, atau WebP.
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 6. Deskripsi & Syarat Delegasi -->
                <div>
                    <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                        Deskripsi & Syarat Delegasi:
                    </label>
                    <textarea
                        wire:model="compDescription"
                        rows="3"
                        class="textarea-field"
                        placeholder="Tuliskan gambaran lomba dan divisi yang dilombakan..."
                    ></textarea>
                </div>

                <!-- 7. Tautan Sumber (Opsional) -->
                <div>
                    <label style="display: block; font-size: 12px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 5px;">
                        Tautan Sumber (Opsional):
                    </label>
                    <input
                        type="url"
                        wire:model="compTautanSumber"
                        class="input-field"
                        placeholder="https://contoh-penyelenggara.id/lomba"
                    />
                </div>

                <!-- 8. Footer -->
                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 6px;">
                    <button type="button" wire:click="closeAllModals" class="btn btn-sm btn-outline">Batal</button>
                    <button type="submit" class="btn btn-sm btn-primary">Publikasikan Lomba</button>
                </div>
            </form>
        </div>
    </div>
@endif

<!-- 7. Poster Zoom Modal -->
@if($posterModalUrl)
    <div class="modal-overlay" wire:click.self="closeAllModals" style="background-color: rgba(15, 23, 42, 0.85);">
        <div style="position: relative; max-width: 90vw; max-height: 90vh;">
            <button wire:click="closeAllModals" class="btn-icon" style="position: absolute; right: -15px; top: -15px; background: #FFFFFF;">
                <i data-lucide="x" style="width: 18px; height: 18px;"></i>
            </button>
            <img src="{{ $posterModalUrl }}" alt="{{ $posterModalTitle }}" style="max-width: 100%; max-height: 85vh; border-radius: 16px; object-fit: contain; box-shadow: 0 20px 50px rgba(0,0,0,0.5);" />
        </div>
    </div>
@endif
