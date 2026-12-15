<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? 'TeamMatch - Portal Kolaborasi Mahasiswa ' }}</title>
    <link rel="icon" type="image/png" href="{{ asset('logo.png') }}">
    
    <!-- Inter Font -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    
    <!-- Lucide Icons CDN -->
    <script defer src="https://unpkg.com/lucide@latest"></script>
    
    <!-- Styles -->
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @livewireStyles
</head>
<body>
    {{ $slot }}

    @livewireScripts
    <script>
        let iconRaf = null;
        let retryCount = 0;
        function refreshIcons() {
            if (iconRaf) cancelAnimationFrame(iconRaf);
            iconRaf = requestAnimationFrame(() => {
                iconRaf = null;
                if (!document.querySelector('i[data-lucide]')) {
                    return;
                }
                if (window.lucide && typeof window.lucide.createIcons === 'function') {
                    retryCount = 0;
                    window.lucide.createIcons();
                } else if (retryCount < 15) {
                    retryCount++;
                    setTimeout(refreshIcons, 100);
                }
            });
        }
        document.addEventListener('DOMContentLoaded', refreshIcons);
        document.addEventListener('livewire:navigated', refreshIcons);
        document.addEventListener('livewire:initialized', () => {
            refreshIcons();
            Livewire.hook('morphed', () => {
                refreshIcons();
            });
            Livewire.hook('commit', ({ succeed }) => {
                if (typeof succeed === 'function') {
                    succeed(() => {
                        refreshIcons();
                    });
                } else {
                    refreshIcons();
                }
            });
        });
    </script>
</body>
</html>
