<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $project?->title ? $project->title . ' - Aplikasi TeamMatch' : 'Membuka Aplikasi TeamMatch...' }}</title>
    <link rel="icon" type="image/png" href="{{ asset('logon.png') }}">

    @php
        $ogTitle = $project?->title ? ($project->title . ' - Aplikasi TeamMatch') : 'Lowongan Proyek - Aplikasi TeamMatch';
        $ogDesc = $project?->description
            ? \Illuminate\Support\Str::limit(strip_tags((string) $project->description), 160)
            : 'Ketuk untuk membuka lowongan proyek ini langsung di aplikasi mobile TeamMatch.';
        $ogImage = $project?->poster_url ?: asset('logon.png');
    @endphp

    <meta property="og:title" content="{{ $ogTitle }}">
    <meta property="og:description" content="{{ $ogDesc }}">
    <meta property="og:type" content="website">
    <meta property="og:image" content="{{ $ogImage }}">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=swap" rel="stylesheet">

    <style>
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            min-height: 100vh;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #93C5FD 0%, #E0F2FE 50%, #F4F7FB 100%);
            color: #0F172A;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px 16px;
        }
        .card {
            max-width: 440px;
            width: 100%;
            background: #FFFFFF;
            border: 1.5px solid #BFDBFE;
            border-radius: 24px;
            padding: 32px 24px;
            text-align: center;
            box-shadow: 0 12px 32px -4px rgba(37, 99, 235, 0.14);
        }
        .logo {
            width: 56px;
            height: 56px;
            border-radius: 14px;
            margin-bottom: 14px;
            object-fit: contain;
        }
        h1 { font-size: 19px; font-weight: 800; margin-bottom: 8px; line-height: 1.3; }
        p { font-size: 13.5px; color: #64748B; line-height: 1.55; margin-bottom: 20px; }
        .btn-primary {
            display: block;
            width: 100%;
            padding: 13px 18px;
            border-radius: 9999px;
            background: linear-gradient(90deg, #1D4ED8, #2563EB);
            color: #FFFFFF;
            text-decoration: none;
            font-size: 14px;
            font-weight: 800;
            margin-bottom: 10px;
        }
        .btn-secondary {
            display: block;
            width: 100%;
            padding: 11px 18px;
            border-radius: 9999px;
            background: #F8FAFC;
            border: 1px solid #CBD5E1;
            color: #334155;
            text-decoration: none;
            font-size: 13px;
            font-weight: 700;
        }
    </style>
</head>
<body>
    <div class="card">
        <img src="{{ asset('logon.png') }}" alt="TeamMatch" class="logo">
        <h1>{{ $project?->title ?? 'Membuka Aplikasi TeamMatch' }}</h1>
        <p>Mengarahkan Anda langsung ke lowongan proyek di aplikasi mobile TeamMatch...</p>

        <a id="openAppBtn" href="{{ $androidIntentUrl }}" class="btn-primary">
            Buka di Aplikasi TeamMatch
        </a>
        <a href="{{ $downloadUrl }}" class="btn-secondary">
            Unduh Aplikasi TeamMatch (APK)
        </a>
    </div>

    <script>
        (function () {
            var ua = navigator.userAgent || '';
            var isAndroid = /Android/i.test(ua);
            var intentUrl = @json($androidIntentUrl);
            var schemeUrl = @json($appSchemeUrl);

            if (isAndroid) {
                window.location.replace(intentUrl);
            } else {
                window.location.href = schemeUrl;
            }
        })();
    </script>
</body>
</html>
