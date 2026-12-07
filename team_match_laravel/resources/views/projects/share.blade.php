<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $project->title }} - Lowongan Proyek TeamMatch</title>
    <link rel="icon" type="image/png" href="{{ asset('logon.png') }}">

    @php
        $metaDescription = \Illuminate\Support\Str::limit(strip_tags((string) ($project->description ?: 'Temukan rekan tim proyek dan ajukan bergabung melalui TeamMatch.')), 160);
        $metaImage = $project->poster_url ?: asset('logon.png');
        $remainingSlots = max(0, (int) $project->member_slots - (int) $project->filled_slots);
        $isOpen = $project->status === 'open';
        $skillSlots = $project->skill_slots ?? [];
        $skills = $project->required_skills ?? [];
        $whatsappUrl = 'https://wa.me/?text=' . rawurlencode($shareMessage);
        $telegramUrl = 'https://t.me/share/url?url=' . rawurlencode($shareUrl) . '&text=' . rawurlencode("Lowongan Proyek TeamMatch: {$project->title}");
    @endphp

    <!-- Open Graph / Social Preview -->
    <meta property="og:title" content="{{ $project->title }} - TeamMatch">
    <meta property="og:description" content="{{ $metaDescription }}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="{{ $shareUrl }}">
    <meta property="og:image" content="{{ $metaImage }}">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $project->title }} - TeamMatch">
    <meta name="twitter:description" content="{{ $metaDescription }}">
    <meta name="twitter:image" content="{{ $metaImage }}">

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

    <!-- Lucide Icons -->
    <script defer src="https://unpkg.com/lucide@latest"></script>

    <style>
        *, *::before, *::after {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            min-height: 100vh;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #93C5FD 0%, #BAE6FD 18%, #E0F2FE 45%, #F4F7FB 85%);
            background-attachment: fixed;
            color: #0F172A;
            line-height: 1.55;
            padding: 28px 16px 56px;
        }

        .container {
            width: 100%;
            max-width: 760px;
            margin: 0 auto;
        }

        .topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 20px;
        }

        .brand {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
            color: #0F172A;
        }

        .brand-logo {
            width: 38px;
            height: 38px;
            border-radius: 10px;
            object-fit: contain;
            background: #FFFFFF;
            padding: 4px;
            border: 1px solid #BFDBFE;
            box-shadow: 0 2px 10px rgba(37, 99, 235, 0.12);
        }

        .brand-title {
            font-size: 18px;
            font-weight: 800;
            letter-spacing: -0.3px;
        }

        .brand-sub {
            font-size: 11.5px;
            color: #475569;
            font-weight: 500;
        }

        .card {
            background: #FFFFFF;
            border-radius: 24px;
            border: 1.5px solid #BFDBFE;
            box-shadow: 0 12px 32px -4px rgba(37, 99, 235, 0.12), 0 4px 10px rgba(15, 23, 42, 0.04);
            overflow: hidden;
        }

        .accent-strip {
            height: 4px;
            background: linear-gradient(90deg, #1D4ED8, #2563EB, #60A5FA);
        }

        .poster {
            width: 100%;
            max-height: 280px;
            overflow: hidden;
            background: #0F172A;
            border-bottom: 1px solid #E2E8F0;
        }

        .poster img {
            width: 100%;
            height: 280px;
            object-fit: cover;
            display: block;
        }

        .card-body {
            padding: 26px;
        }

        .badges {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 14px;
        }

        .badge {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 5px 12px;
            border-radius: 9999px;
            font-size: 12px;
            font-weight: 700;
        }

        .badge-blue {
            background: #EFF6FF;
            color: #1D4ED8;
            border: 1px solid #BFDBFE;
        }

        .badge-open {
            background: #DCFCE7;
            color: #166534;
            border: 1px solid #A7F3D0;
        }

        .badge-closed {
            background: #FEE2E2;
            color: #991B1B;
            border: 1px solid #FECACA;
        }

        .title {
            font-size: 24px;
            font-weight: 900;
            letter-spacing: -0.4px;
            line-height: 1.25;
            color: #0F172A;
            margin-bottom: 12px;
        }

        .meta-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 12px;
            padding: 14px 16px;
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 16px;
            margin-bottom: 20px;
        }

        .meta-item {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .meta-icon {
            width: 34px;
            height: 34px;
            border-radius: 10px;
            background: #EFF6FF;
            color: #2563EB;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }

        .meta-label {
            font-size: 11px;
            color: #64748B;
            font-weight: 600;
        }

        .meta-value {
            font-size: 13.5px;
            color: #0F172A;
            font-weight: 700;
        }

        .section-title {
            font-size: 14px;
            font-weight: 800;
            color: #0F172A;
            margin-bottom: 8px;
        }

        .description {
            font-size: 14px;
            color: #475569;
            line-height: 1.65;
            margin-bottom: 20px;
            white-space: pre-line;
        }

        .skills-wrap {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 22px;
        }

        .skill-chip {
            padding: 6px 12px;
            border-radius: 9999px;
            background: #EFF6FF;
            border: 1px solid #BFDBFE;
            color: #1D4ED8;
            font-size: 12.5px;
            font-weight: 700;
        }

        .cta-box {
            padding-top: 18px;
            border-top: 1px solid #E2E8F0;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            width: 100%;
            padding: 13px 20px;
            border-radius: 9999px;
            background: linear-gradient(90deg, #1D4ED8, #2563EB);
            color: #FFFFFF;
            text-decoration: none;
            font-size: 14.5px;
            font-weight: 800;
            border: none;
            cursor: pointer;
            box-shadow: 0 6px 18px rgba(37, 99, 235, 0.28);
        }

        .share-actions {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 10px;
        }

        .btn-secondary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 7px;
            padding: 10px 14px;
            border-radius: 12px;
            background: #F8FAFC;
            border: 1px solid #CBD5E1;
            color: #0F172A;
            text-decoration: none;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            font-family: inherit;
        }

        .btn-secondary:hover {
            background: #EFF6FF;
            border-color: #93C5FD;
            color: #1D4ED8;
        }

        .copy-feedback {
            font-size: 12.5px;
            font-weight: 700;
            color: #166534;
            background: #DCFCE7;
            border: 1px solid #A7F3D0;
            border-radius: 10px;
            padding: 8px 12px;
            display: none;
            align-items: center;
            gap: 6px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="topbar">
            <a href="{{ url('/') }}" class="brand">
                <img src="{{ asset('logon.png') }}" alt="TeamMatch" class="brand-logo">
                <div>
                    <div class="brand-title">TeamMatch</div>
                    <div class="brand-sub">Portal Kolaborasi Proyek Mahasiswa</div>
                </div>
            </a>
            <a href="{{ $portalUrl }}" class="btn-secondary" style="border-radius: 9999px; padding: 8px 16px;">
                <i data-lucide="log-in" style="width: 15px; height: 15px;"></i>
                <span>Masuk ke Portal</span>
            </a>
        </div>

        <article class="card">
            <div class="accent-strip"></div>

            @if($project->poster_url)
                <div class="poster">
                    <img src="{{ $project->poster_url }}" alt="{{ $project->title }}">
                </div>
            @endif

            <div class="card-body">
                <div class="badges">
                    <span class="badge badge-blue">{{ $project->category ?: 'Kolaborasi Proyek' }}</span>
                    <span class="badge badge-blue">
                        <i data-lucide="users" style="width: 13px; height: 13px;"></i>
                        <span>{{ $remainingSlots > 0 ? "Sisa {$remainingSlots} dari {$project->member_slots} Slot" : 'Kuota Penuh' }}</span>
                    </span>
                    <span class="badge {{ $isOpen ? 'badge-open' : 'badge-closed' }}">
                        {{ $isOpen ? 'Buka' : 'Ditutup' }}
                    </span>
                </div>

                <h1 class="title">{{ $project->title }}</h1>

                <div class="meta-grid">
                    <div class="meta-item">
                        <div class="meta-icon">
                            <i data-lucide="user-check" style="width: 17px; height: 17px;"></i>
                        </div>
                        <div>
                            <div class="meta-label">Inisiator Proyek</div>
                            <div class="meta-value">{{ $project->owner_name ?: 'Mahasiswa' }}</div>
                            @if($project->owner?->student?->jurusan || $project->prodi)
                                <div style="font-size: 11.5px; color: #64748B;">
                                    {{ $project->owner?->student?->jurusan ?? $project->prodi }}
                                </div>
                            @endif
                        </div>
                    </div>

                    <div class="meta-item">
                        <div class="meta-icon">
                            <i data-lucide="calendar" style="width: 17px; height: 17px;"></i>
                        </div>
                        <div>
                            <div class="meta-label">Batas Pendaftaran</div>
                            <div class="meta-value">{{ $project->deadline ?: 'Fleksibel' }}</div>
                        </div>
                    </div>

                    <div class="meta-item">
                        <div class="meta-icon">
                            <i data-lucide="users-round" style="width: 17px; height: 17px;"></i>
                        </div>
                        <div>
                            <div class="meta-label">Anggota Terdaftar</div>
                            <div class="meta-value">{{ $project->members->count() }} Anggota</div>
                        </div>
                    </div>
                </div>

                <h2 class="section-title">Deskripsi Proyek</h2>
                <p class="description">{{ $project->description ?: 'Belum ada deskripsi proyek.' }}</p>

                @if(!empty($skills))
                    <h2 class="section-title">Keahlian yang Dibutuhkan</h2>
                    <div class="skills-wrap">
                        @foreach($skills as $skill)
                            @php $quota = $skillSlots[$skill] ?? 1; @endphp
                            <span class="skill-chip">{{ $skill }} ({{ $quota }} Org)</span>
                        @endforeach
                    </div>
                @endif

                <div class="cta-box">
                    <a href="{{ $portalUrl }}" class="btn-primary">
                        <i data-lucide="external-link" style="width: 17px; height: 17px;"></i>
                        <span>Buka & Lamar di TeamMatch</span>
                    </a>

                    <div id="copyFeedback" class="copy-feedback">
                        <i data-lucide="check-circle-2" style="width: 15px; height: 15px;"></i>
                        <span>Tautan lowongan proyek berhasil disalin ke clipboard!</span>
                    </div>

                    <div class="share-actions">
                        <button type="button" id="copyShareUrlBtn" class="btn-secondary">
                            <i data-lucide="copy" style="width: 15px; height: 15px;"></i>
                            <span>Salin Tautan</span>
                        </button>
                        <a href="{{ $whatsappUrl }}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                            <i data-lucide="message-circle" style="width: 15px; height: 15px;"></i>
                            <span>WhatsApp</span>
                        </a>
                        <a href="{{ $telegramUrl }}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                            <i data-lucide="send" style="width: 15px; height: 15px;"></i>
                            <span>Telegram</span>
                        </a>
                    </div>
                </div>
            </div>
        </article>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', () => {
            if (window.lucide && typeof window.lucide.createIcons === 'function') {
                window.lucide.createIcons();
            }

            const copyBtn = document.getElementById('copyShareUrlBtn');
            const feedback = document.getElementById('copyFeedback');
            const shareUrl = @json($shareUrl);

            function fallbackCopy(text) {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.setAttribute('readonly', '');
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                let ok = false;
                try {
                    ok = document.execCommand('copy');
                } catch (_) {
                    ok = false;
                }
                document.body.removeChild(ta);
                return ok;
            }

            if (copyBtn) {
                copyBtn.addEventListener('click', async () => {
                    let copied = false;
                    if (navigator.clipboard && window.isSecureContext) {
                        try {
                            await navigator.clipboard.writeText(shareUrl);
                            copied = true;
                        } catch (_) {
                            copied = fallbackCopy(shareUrl);
                        }
                    } else {
                        copied = fallbackCopy(shareUrl);
                    }

                    if (copied && feedback) {
                        feedback.style.display = 'flex';
                        setTimeout(() => {
                            feedback.style.display = 'none';
                        }, 3000);
                    }
                });
            }
        });
    </script>
</body>
</html>
