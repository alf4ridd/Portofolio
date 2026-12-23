{{-- Intro cinematic (dibuat ulang dari app.css + app.js).
     Jika punya versi asli di git, pakai yang asli. Harus di resources/views/portfolio/intro.blade.php --}}
<div id="intro" class="in" role="status" aria-label="Memuat portofolio">
    {{-- Dua pintu yang membuka ke samping --}}
    <div class="in-door in-door-l" aria-hidden="true"></div>
    <div class="in-door in-door-r" aria-hidden="true"></div>

    {{-- Garis grid neon --}}
    <div class="in-lines" aria-hidden="true">
        @foreach ([14, 30, 46, 62, 78, 90] as $k => $y)
            <i style="--y:{{ $y }}%;--i:{{ $k }}"></i>
        @endforeach
        @foreach ([10, 26, 42, 58, 74, 90] as $k => $x)
            <b style="--x:{{ $x }}%;--i:{{ $k }}"></b>
        @endforeach
    </div>

    <div class="in-center">
        {{-- Terminal: baris diketik oleh app.js --}}
        <div class="in-term" id="in-term" aria-hidden="true"></div>

        {{-- Logo + nama --}}
        <div class="in-brand" aria-hidden="true">
            <div class="in-logo">&lt;AF /&gt;<i class="in-scan"></i></div>
            <div class="in-name">ALFARID FEFRIAN</div>
        </div>
    </div>

    {{-- Bar loading --}}
    <div class="in-load" aria-hidden="true">
        <div class="in-load-row"><span>LOADING PORTFOLIO</span><span id="in-pct">0%</span></div>
        <i><b id="in-bar"></b></i>
    </div>

    <button type="button" id="in-skip" class="in-skip">SKIP INTRO</button>
</div>