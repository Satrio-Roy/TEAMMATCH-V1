<div style="padding: 24px 0 60px; max-width: 880px; margin: 0 auto;">
    <!-- Header -->
    <div style="margin-bottom: 22px;">
        <div style="display: flex; align-items: center; gap: 8px; color: var(--color-primary); font-weight: 700; font-size: 13px; margin-bottom: 4px;">
            <i data-lucide="settings" style="width: 16px; height: 16px;"></i>
            <span>Pengaturan & Demo Switcher Hub</span>
        </div>
        <h1 style="font-size: 26px; font-weight: 800; letter-spacing: -0.5px;">
            Pengaturan Aplikasi & Simulasi Demo
        </h1>
        <p style="font-size: 13.5px; color: var(--color-text-secondary); margin-top: 2px;">
            Beralih antar-akun mahasiswa untuk menguji skenario pelamaran, penerimaan tim, rekomendasi SAW, dan chat
        </p>
    </div>

    <!-- 1. Active Account Banner -->
    <div
        class="tm-card tm-card-blue-stroke"
        style="padding: 20px 24px; background-color: #FFFFFF; margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;"
    >
        <div style="display: flex; align-items: center; gap: 14px;">
            <img
                src="{{ $currentStudent->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                alt="{{ $currentStudent->name }}"
                style="width: 52px; height: 52px; border-radius: 50%; object-fit: cover; border: 2.5px solid var(--color-primary); box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);"
            />
            <div>
                <div style="font-size: 11px; color: var(--color-primary); font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase;">
                    Akun Mahasiswa Aktif Saat Ini
                </div>
                <div style="font-size: 18px; font-weight: 900; color: var(--color-text-primary);">
                    {{ $currentStudent->name }}
                </div>
                <div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px;">
                    NIM: {{ $currentStudent->nim }} • {{ $currentStudent->prodi }} (IPK {{ number_format($currentStudent->gpa, 2) }})
                </div>
            </div>
        </div>

        <span class="badge badge-success" style="font-size: 12px; padding: 6px 14px;">
            <i data-lucide="check-circle" style="width: 14px; height: 14px;"></i>
            <span>Sesi Sedang Aktif</span>
        </span>
    </div>

    <!-- 2. Switcher 6 Akun Demo -->
    <div class="tm-card" style="padding: 24px; background-color: #FFFFFF; margin-bottom: 24px;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
            <i data-lucide="users" style="width: 18px; height: 18px; color: var(--color-primary);"></i>
            <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-primary);">
                Pilih Akun Mahasiswa Lain untuk Simulasi Skenario:
            </h3>
        </div>
        <p style="font-size: 12.5px; color: var(--color-text-secondary); margin-bottom: 18px;">
            Klik tombol "Ganti ke Akun Ini" untuk langsung berpindah identitas dan melihat interaksi dari sudut pandang mahasiswa yang bersangkutan:
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 14px;">
            @foreach($allStudents as $student)
                @php
                    $isCurrent = $student->id === $currentStudentId;
                @endphp
                <div
                    style="padding: 16px; border-radius: 14px; border: {{ $isCurrent ? '2px solid var(--color-primary)' : '1px solid var(--color-border)' }}; background-color: {{ $isCurrent ? 'var(--color-primary-pale)' : '#FFFFFF' }}; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;"
                >
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <img
                                src="{{ $student->avatar }}"
                                alt="{{ $student->name }}"
                                style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--color-border);"
                            />
                            <div>
                                <h4 style="font-size: 14.5px; font-weight: 800; color: var(--color-text-primary);">
                                    {{ $student->name }}
                                </h4>
                                <div style="font-size: 11.5px; color: var(--color-text-secondary); margin-top: 1px;">
                                    {{ $student->prodi }} • Angkatan {{ $student->cohort }}
                                </div>
                            </div>
                        </div>

                        <span class="badge {{ $student->status_team === 'Ketua Tim' ? 'badge-primary' : ($student->status_team === 'Anggota Tim' ? 'badge-success' : 'badge-warning') }}" style="font-size: 10.5px;">
                            {{ $student->status_team }}
                        </span>
                    </div>

                    <!-- Skills & GPA -->
                    <div style="display: flex; flex-wrap: wrap; gap: 5px; font-size: 11px;">
                        <span class="badge badge-sky" style="font-size: 10px; font-weight: 700;">
                            IPK {{ number_format($student->gpa, 2) }}
                        </span>
                        @foreach(array_slice($student->skills ?? [], 0, 3) as $sk)
                            <span style="background: rgba(0,0,0,0.04); padding: 2px 7px; border-radius: 6px; font-size: 10.5px; color: var(--color-text-secondary);">
                                {{ $sk }}
                            </span>
                        @endforeach
                    </div>

                    <div>
                        @if($isCurrent)
                            <div style="width: 100%; text-align: center; padding: 8px; font-size: 12px; font-weight: 800; color: var(--color-primary); background: #FFFFFF; border-radius: 10px; border: 1px solid var(--color-primary-light);">
                                Sedang Digunakan (Aktif)
                            </div>
                        @else
                            <button
                                type="button"
                                wire:click="switchAccount('{{ $student->id }}')"
                                class="btn btn-sm btn-outline"
                                style="width: 100%; font-size: 12px; font-weight: 700;"
                            >
                                <i data-lucide="user-check" style="width: 14px; height: 14px;"></i>
                                <span>Ganti ke Akun Ini</span>
                            </button>
                        @endif
                    </div>
                </div>
            @endforeach
        </div>
    </div>

    <!-- 3. Reset Demo Data Action Box -->
    <div class="tm-card" style="padding: 24px; background-color: #FEF2F2; border: 1px solid #FECACA;">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
            <div>
                <div style="display: flex; align-items: center; gap: 8px; color: var(--color-error); font-weight: 800; font-size: 14px; margin-bottom: 4px;">
                    <i data-lucide="rotate-ccw" style="width: 18px; height: 18px;"></i>
                    <span>Reset Data Awal Simulasi Demo</span>
                </div>
                <p style="font-size: 12.5px; color: #991B1B; line-height: 1.4; max-width: 580px;">
                    Mengembalikan seluruh tabel basis data (mahasiswa, proyek, lamaran bergabung, undangan, riwayat pesan chat, dan bookmark) ke kondisi bawaan awal demonstrasi.
                </p>
            </div>

            <button
                type="button"
                wire:click="resetDemoData"
                onclick="confirm('Apakah Anda yakin ingin mereset seluruh data simulasi ke kondisi awal?') || event.stopImmediatePropagation()"
                class="btn btn-danger btn-sm"
                style="height: 38px; padding: 0 16px; font-size: 12.5px;"
            >
                <i data-lucide="rotate-ccw" style="width: 14px; height: 14px;"></i>
                <span>Reset Data Sekarang</span>
            </button>
        </div>
    </div>
</div>
