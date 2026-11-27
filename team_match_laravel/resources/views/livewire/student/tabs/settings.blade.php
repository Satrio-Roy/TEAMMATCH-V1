<div style="padding: 24px 0 60px; max-width: 880px; margin: 0 auto;">
    <div style="margin-bottom: 22px;">
        <div style="display: flex; align-items: center; gap: 8px; color: var(--color-primary); font-weight: 700; font-size: 13px; margin-bottom: 4px;">
            <i data-lucide="settings" style="width: 16px; height: 16px;"></i>
            <span>Pengaturan Akun</span>
        </div>
        <h1 style="font-size: 26px; font-weight: 800; letter-spacing: -0.5px;">Akun Mahasiswa</h1>
        <p style="font-size: 13.5px; color: var(--color-text-secondary); margin-top: 2px;">
            Informasi akun yang sedang digunakan untuk masuk ke TeamMatch.
        </p>
    </div>

    <section class="tm-card" style="padding: 24px; background-color: #FFFFFF;">
        <div style="display: flex; align-items: center; gap: 16px;">
            <img
                src="{{ $currentStudent->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}"
                alt=""
                style="width: 56px; height: 56px; border-radius: 50%; object-fit: cover; border: 2px solid var(--color-primary);"
            />
            <div>
                <h2 style="font-size: 18px; font-weight: 800; color: var(--color-text-primary);">
                    {{ $currentStudent->name }}
                </h2>
                <p style="margin-top: 4px; font-size: 13px; color: var(--color-text-secondary);">
                    {{ $currentStudent->email }}
                </p>
                <p style="margin-top: 3px; font-size: 12px; color: var(--color-text-muted);">
                    NIM {{ $currentStudent->nim }} · {{ $currentStudent->prodi }} · Angkatan {{ $currentStudent->cohort }}
                </p>
            </div>
        </div>
    </section>
</div>
