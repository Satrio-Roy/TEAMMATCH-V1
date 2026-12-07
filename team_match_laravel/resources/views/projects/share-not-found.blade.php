<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Lowongan Proyek Tidak Ditemukan - TeamMatch</title>
    <link rel="icon" type="image/png" href="{{ asset('logon.png') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            min-height: 100vh;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #93C5FD 0%, #BAE6FD 18%, #E0F2FE 45%, #F4F7FB 85%);
            color: #0F172A;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px 16px;
        }
        .card {
            max-width: 480px;
            width: 100%;
            background: #FFFFFF;
            border: 1.5px solid #BFDBFE;
            border-radius: 24px;
            padding: 36px 28px;
            text-align: center;
            box-shadow: 0 12px 32px -4px rgba(37, 99, 235, 0.12);
        }
        h1 { font-size: 20px; font-weight: 800; margin-bottom: 8px; }
        p { font-size: 14px; color: #64748B; line-height: 1.6; margin-bottom: 22px; }
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 11px 22px;
            border-radius: 9999px;
            background: linear-gradient(90deg, #1D4ED8, #2563EB);
            color: #FFFFFF;
            text-decoration: none;
            font-size: 13.5px;
            font-weight: 700;
        }
    </style>
</head>
<body>
    <div class="card">
        <img src="{{ asset('logon.png') }}" alt="TeamMatch" style="width: 48px; height: 48px; margin-bottom: 14px; border-radius: 12px;">
        <h1>Lowongan Proyek Tidak Tersedia</h1>
        <p>Tautan lowongan proyek ini mungkin sudah dihapus atau belum tersedia untuk dibagikan.</p>
        <a href="{{ url('/?activeTab=discovery') }}" class="btn">Jelajahi Proyek Lainnya</a>
    </div>
</body>
</html>
