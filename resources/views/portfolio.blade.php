<!DOCTYPE html>
<html lang="id" class="no-js" data-theme="red">
<head>
    <meta charset="UTF-8">

    {{-- Mode ringan: semua HP/tablet, atau paksa dengan ?lite=1 --}}
    <script>
        (function () {
            var hp = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
                     window.matchMedia('(pointer: coarse)').matches;
            if (hp || location.search.indexOf('lite=1') > -1) {
                document.documentElement.classList.add('lite', 'pj-lite', 'boot-timeout');
            }
        })();
    </script>

    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="description" content="Portfolio {{ $p['name'] }} — Web Developer, siswa SMKN 4 Payakumbuh.">
    <meta name="theme-color" content="#0d0002" id="theme-color-meta">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{{ url('/') }}">

    {{-- Ikon tab browser --}}
    <link rel="icon" type="image/png" href="/images/pwa/icon-192.png">

    {{-- PWA --}}
    <link rel="manifest" href="/manifest.webmanifest">
    <link rel="apple-touch-icon" href="/images/pwa/icon-192.png">
    <meta name="mobile-web-app-capable" content="yes">

    {{-- Open Graph (pratinjau saat link dibagikan) --}}
    <meta property="og:type" content="website">
    <meta property="og:title" content="Alfarid Fefrian | Web Developer">
    <meta property="og:description" content="Portfolio {{ $p['name'] }} — Web Developer, siswa SMKN 4 Payakumbuh.">
    <meta property="og:url" content="{{ url('/') }}">
    <meta name="twitter:card" content="summary">

    <title>Alfarid Fefrian | Web Developer</title>

    {{-- Terapkan tema tersimpan sebelum halaman tampil --}}
    <script>
        (function () {
            var t = 'red';
            try {
                var s = localStorage.getItem('hx-theme') || localStorage.getItem('af-theme');
                if (s === 'red' || s === 'green') t = s;
            } catch (e) {}
            document.documentElement.setAttribute('data-theme', t);
        })();
    </script>

    {{-- Layar penutup (hanya untuk laptop/PC) --}}
    <style id="boot-cover">
        html:not(.hm-land):not(.hm-entered):not(.boot-timeout) { overflow: hidden; }
        html:not(.hm-land):not(.hm-entered):not(.boot-timeout) body::before {
            content: ""; position: fixed; inset: 0; z-index: 2147483000; background: #000;
        }
        html:not(.hm-land):not(.hm-entered):not(.boot-timeout) body::after {
            content: ""; position: fixed; left: 50%; top: 50%; z-index: 2147483001;
            width: 180px; height: 2px; margin: -1px 0 0 -90px; border-radius: 2px;
            background: linear-gradient(90deg, transparent, #00ff55, transparent);
            box-shadow: 0 0 14px rgba(0, 255, 85, .7);
            animation: boot-line 1.2s ease-in-out infinite;
        }
        @keyframes boot-line {
            0%, 100% { transform: scaleX(.25); opacity: .35; }
            50%      { transform: scaleX(1);   opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
            html:not(.hm-land):not(.hm-entered):not(.boot-timeout) body::after { animation: none; }
        }

        /* Mode ringan */
        html.lite * { backdrop-filter: none !important; }
    </style>
    <script>
        setTimeout(function () { document.documentElement.classList.add('boot-timeout'); }, 4000);
    </script>

    {{-- Font dimuat tanpa menahan tampilan --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Fira+Code:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&family=Orbitron:wght@500;700;900&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
    <script>
        setTimeout(function () {
            var r = document.documentElement;
            if (!r.classList.contains('app-ok')) r.classList.add('app-failed');
        }, 6000);
    </script>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    {{-- Toggle mode terang / gelap --}}
    @include('portfolio.theme-toggle')

    {{-- Background & lapisan efek --}}
    @include('portfolio.background-video')
    @include('portfolio.fx-layers')
    @include('portfolio.hud-frame')

    @include('portfolio.navbar')

    <main class="relative z-10">
        @include('portfolio.home')
        @include('portfolio.about')
        @include('portfolio.skills')
        @include('portfolio.projects')
        @include('portfolio.contact')
    </main>

    @include('portfolio.footer')

    <script src="/pwa-register.js" defer></script>

    {{-- Zoom saat tombol TINJAU ditekan --}}
    @include('portfolio.tinjau-zoom')

    {{-- Jejak kode pada kursor + posisi tombol di HP --}}
    @include('portfolio.efek-kursor')

    {{-- Gaya tombol Buka website --}}
    @include('portfolio.tombol-web')

    {{-- Gaya tab Skill --}}
    @include('portfolio.tombol-skill')

    {{-- Halangi inspeksi di website online (di laptop sendiri tetap bisa) --}}
    <script>
        (function () {
            if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') return;

            document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
            document.addEventListener('keydown', function (e) {
                var k = (e.key || '').toLowerCase();
                var ctrl = e.ctrlKey || e.metaKey;
                if (k === 'f12' ||
                    (ctrl && (e.shiftKey || e.altKey) && ['i', 'j', 'c'].indexOf(k) > -1) ||
                    (ctrl && k === 'u')) {
                    e.preventDefault();
                }
            });
        })();
    </script>
</body>
</html>