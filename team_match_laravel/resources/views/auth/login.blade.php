<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Masuk - TeamMatch</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    <style>
        body {
            min-height: 100vh;
            margin: 0;
            display: grid;
            place-items: center;
            padding: 24px;
            background: #f1f5f9;
            color: #0f172a;
            font-family: Inter, ui-sans-serif, system-ui, sans-serif;
        }
        .login-card {
            width: 100%;
            max-width: 420px;
            padding: 36px;
            border: 1px solid #e2e8f0;
            border-radius: 20px;
            background: #fff;
            box-shadow: 0 20px 50px rgba(15, 23, 42, .08);
        }
        .brand {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 30px;
        }
        .brand-mark {
            display: grid;
            width: 44px;
            height: 44px;
            place-items: center;
            border-radius: 13px;
            background: #2563eb;
            color: #fff;
            font-weight: 900;
        }
        label {
            display: block;
            margin: 18px 0 7px;
            font-size: 13px;
            font-weight: 700;
        }
        input {
            box-sizing: border-box;
            width: 100%;
            padding: 12px 13px;
            border: 1px solid #cbd5e1;
            border-radius: 10px;
            font: inherit;
        }
        input:focus {
            border-color: #2563eb;
            outline: 3px solid #dbeafe;
        }
        .submit {
            width: 100%;
            margin-top: 24px;
            padding: 12px;
            border: 0;
            border-radius: 10px;
            background: #2563eb;
            color: #fff;
            font: inherit;
            font-weight: 800;
            cursor: pointer;
        }
        .error {
            margin-top: 6px;
            color: #b91c1c;
            font-size: 12px;
        }
        @media (max-width: 480px) {
            .login-card { padding: 26px 22px; }
        }
    </style>
</head>
<body>
    <main class="login-card">
        <div class="brand">
            <div class="brand-mark" aria-hidden="true">TM</div>
            <div>
                <div style="font-size: 20px; font-weight: 900;">TeamMatch</div>
                <div style="margin-top: 3px; color: #64748b; font-size: 13px;">Portal Kolaborasi PJBL</div>
            </div>
        </div>

        <h1 style="margin: 0; font-size: 25px; font-weight: 850;">Masuk ke akun Anda</h1>
        <p style="margin: 8px 0 24px; color: #64748b; font-size: 14px;">
            Masukkan email dan password akun yang terdaftar. Contoh email: nama@kampus.ac.id.
        </p>

        <form method="POST" action="{{ route('login') }}">
            @csrf
            <label for="email">Email</label>
            <input id="email" name="email" type="email" value="{{ old('email') }}" placeholder="nama@kampus.ac.id" autocomplete="username" required autofocus>
            @error('email')
                <div class="error" role="alert">{{ $message }}</div>
            @enderror

            <label for="password">Password</label>
            <input id="password" name="password" type="password" placeholder="Masukkan password akun" autocomplete="current-password" required>
            @error('password')
                <div class="error" role="alert">{{ $message }}</div>
            @enderror

            <button class="submit" type="submit">Masuk</button>
        </form>
    </main>
</body>
</html>
