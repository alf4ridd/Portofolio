<!DOCTYPE html>
<html lang="id" class="no-js" data-theme="red">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="description" content="Portfolio {{ $p['name'] }} — Web Developer, siswa SMKN 4 Payakumbuh.">
    <meta name="theme-color" content="#0d0002" id="theme-color-meta">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{{ url('/') }}">

    {{-- Ikon tab browser (file: public/af-logo.svg) --}}
    <link rel="icon" type="image/svg+xml" href="{{ asset('af-logo.svg') }}">

    {{-- Open Graph (pratinjau saat link dibagikan) --}}
    <meta property="og:type" content="website">
    <meta property="og:title" content="Alfarid Fefrian | Web Developer">
    <meta property="og:description" content="Portfolio {{ $p['name'] }} — Web Developer, siswa SMKN 4 Payakumbuh.">
    <meta property="og:url" content="{{ url('/') }}">
    <meta name="twitter:card" content="summary">

    <title>Alfarid Fefrian | Web Developer</title>

    {{-- Terapkan tema tersimpan sebelum halaman tampil (mencegah kedip warna) --}}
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

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Fira+Code:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&family=Orbitron:wght@500;700;900&display=swap" rel="stylesheet">
    <script>
  setTimeout(function () {
    var r = document.documentElement;
    if (!r.classList.contains('app-ok')) r.classList.add('app-failed');
  }, 6000);
</script>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    {{-- Intro cinematic: harus paling atas di dalam <body> --}}
    @include('portfolio.intro')

    {{-- Background & lapisan efek --}}
    @include('portfolio.background-video')
    @include('portfolio.fx-layers')
    @include('portfolio.hud-frame')

    @include('portfolio.navbar')

    <main class="relative z-10">
        {{-- HOME: foto muncul dari bawah, nama ditulis huruf per huruf, tombol TINJAU --}}
        @include('portfolio.home')
        @include('portfolio.about')
        @include('portfolio.skills')
        @include('portfolio.projects')
        @include('portfolio.contact')
    </main>

    @include('portfolio.footer')
</body>
</html>