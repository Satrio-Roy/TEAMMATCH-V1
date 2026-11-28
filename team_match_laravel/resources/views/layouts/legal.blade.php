<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Ketentuan & Privasi') - TeamMatch</title>
    <link rel="icon" type="image/png" href="{{ asset('logon.png') }}">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>

    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            min-height: 100vh;
            width: 100%;
            background-color: #0A0F1D;
            background-image:
                linear-gradient(rgba(10, 15, 29, 0.70), rgba(10, 15, 29, 0.70)),
                url("{{ asset('bgblurlogin.webp') }}");
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            background-attachment: fixed;
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            color: #334155;
            font-size: 15px;
            line-height: 1.7;
            padding: 32px 16px 56px;
        }

        .legal-container {
            width: 100%;
            max-width: 840px;
            margin: 0 auto;
        }

        /* Top Navigation Header */
        .legal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 16px;
            margin-bottom: 24px;
            padding: 0 4px;
        }

        .brand-link {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: #FFFFFF;
        }

        .brand-logo {
            width: 38px;
            height: 38px;
            border-radius: 10px;
            object-fit: contain;
            background-color: #FFFFFF;
            padding: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
        }

        .brand-title {
            font-family: 'Poppins', sans-serif;
            font-size: 19px;
            font-weight: 700;
            color: #FFFFFF;
            letter-spacing: -0.3px;
        }

        .brand-subtitle {
            font-size: 11px;
            color: #94A3B8;
            font-weight: 500;
            line-height: 1.2;
        }

        .btn-back {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 9px 18px;
            background-color: rgba(255, 255, 255, 0.12);
            color: #FFFFFF;
            border: 1px solid rgba(255, 255, 255, 0.22);
            border-radius: 12px;
            font-size: 13px;
            font-weight: 600;
            text-decoration: none;
            backdrop-filter: blur(8px);
            transition: all 0.18s ease;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .btn-back:hover {
            background-color: #2563EB;
            border-color: #3B82F6;
            color: #FFFFFF;
            transform: translateX(-2px);
        }

        /* Document Card */
        .legal-card {
            background-color: #FFFFFF;
            border-radius: 24px;
            padding: 44px 48px;
            box-shadow: 0 25px 60px -12px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.1);
        }

        @media (max-width: 640px) {
            .legal-card {
                padding: 28px 20px;
                border-radius: 20px;
            }
            body {
                padding: 20px 12px 40px;
            }
        }

        /* Typography */
        .doc-category-badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 4px 12px;
            background-color: #EFF6FF;
            color: #2563EB;
            border: 1px solid #DBEAFE;
            border-radius: 999px;
            font-size: 11.5px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 12px;
        }

        .doc-title {
            font-family: 'Poppins', sans-serif;
            font-size: 28px;
            font-weight: 800;
            color: #0F172A;
            line-height: 1.25;
            letter-spacing: -0.5px;
            margin-bottom: 8px;
        }

        .doc-meta {
            font-size: 12.5px;
            color: #64748B;
            display: flex;
            align-items: center;
            gap: 6px;
            margin-bottom: 28px;
        }

        .doc-divider {
            height: 1.5px;
            background: linear-gradient(90deg, #E2E8F0 0%, #F1F5F9 100%);
            margin-bottom: 32px;
            border: none;
        }

        .doc-section {
            margin-bottom: 28px;
        }

        .doc-section h2 {
            font-size: 16.5px;
            font-weight: 700;
            color: #0F172A;
            margin-bottom: 10px;
            line-height: 1.4;
        }

        .doc-section p {
            margin-bottom: 12px;
            color: #334155;
            font-size: 14.5px;
        }

        .doc-section ul, .doc-section ol {
            padding-left: 24px;
            margin-bottom: 14px;
        }

        .doc-section li {
            margin-bottom: 6px;
            color: #334155;
            font-size: 14.5px;
        }

        .callout-box {
            background-color: #F8FAFC;
            border-left: 4px solid #2563EB;
            border-radius: 0 12px 12px 0;
            padding: 14px 18px;
            margin: 16px 0;
            font-size: 13.5px;
            color: #334155;
        }

        /* Footer inside card */
        .legal-footer {
            margin-top: 40px;
            padding-top: 24px;
            border-top: 1.5px solid #F1F5F9;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 14px;
            font-size: 12.5px;
            color: #64748B;
        }

        .cross-link {
            color: #1D4ED8;
            font-weight: 600;
            text-decoration: none;
            transition: color 0.15s ease;
        }

        .cross-link:hover {
            color: #1E40AF;
            text-decoration: underline;
        }

        /* External bottom copyright */
        .bottom-copyright {
            text-align: center;
            margin-top: 24px;
            font-size: 12px;
            color: #94A3B8;
        }
    </style>
</head>
<body>
    <div class="legal-container">
        <!-- Header -->
        <header class="legal-header">
            <a href="{{ route('login') }}" class="brand-link">
                <img src="{{ asset('logon.png') }}" alt="Logo TeamMatch" class="brand-logo" onerror="this.src='{{ asset('logo.png') }}'">
                <div>
                    <div class="brand-title">TeamMatch</div>
                    <div class="brand-subtitle">Portal Kolaborasi Proyek PJBL</div>
                </div>
            </a>

            <a href="{{ route('login') }}" class="btn-back">
                <i data-lucide="arrow-left" style="width: 15px; height: 15px;"></i>
                <span>Kembali ke Login</span>
            </a>
        </header>

        <!-- Main Document Card -->
        <main class="legal-card">
            @yield('content')

            <!-- Document Footer with Cross-Links -->
            <footer class="legal-footer">
                <div>
                    &copy; {{ date('Y') }} TeamMatch • Platform Kolaborasi PJBL Kampus.
                </div>
                <div>
                    @yield('cross_link')
                </div>
            </footer>
        </main>

        <div class="bottom-copyright">
            Dokumen tata kelola resmi platform pembelajaran dan akreditasi proyek kemahasiswaan.
        </div>
    </div>

    <script>
        if (window.lucide) {
            window.lucide.createIcons();
        }
    </script>
</body>
</html>
