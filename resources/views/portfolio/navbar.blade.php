@php
    /* Menu navigasi — urutan sama di navbar desktop dan panel hamburger */
    $navItems = [
        ['id' => 'about',    'label' => 'ABOUT',    'icon' => '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'],
        ['id' => 'skills',   'label' => 'SKILLS',   'icon' => '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'],
        ['id' => 'projects', 'label' => 'PROJECTS', 'icon' => '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
        ['id' => 'contact',  'label' => 'CONTACT',  'icon' => '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>'],
    ];
@endphp

{{-- Backdrop gelap transparan: klik untuk menutup panel --}}
<div id="hx-backdrop" class="hx-backdrop" aria-hidden="true"></div>

<header id="hx-nav" class="hx-nav">
    <a href="#home" class="hx-brand" aria-label="Alfarid Fefrian — kembali ke atas">
        <span class="hx-logo"><span>&lt;AF /&gt;</span></span>
    </a>

    {{-- Navbar horizontal (desktop) --}}
    <nav class="hx-links" aria-label="Navigasi utama">
        @foreach ($navItems as $n)
            <a href="#{{ $n['id'] }}">{{ $n['label'] }}</a>
        @endforeach
    </nav>

    <button id="hx-burger" class="hx-burger" type="button"
            aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="hx-menu">
        <span></span><span></span><span></span>
    </button>

    {{-- Panel hamburger --}}
    <div id="hx-menu" class="hx-menu" role="dialog" aria-label="Menu navigasi" aria-hidden="true" inert>
        <i class="hx-menu-c hx-menu-c-tl"></i><i class="hx-menu-c hx-menu-c-tr"></i>
        <i class="hx-menu-c hx-menu-c-bl"></i><i class="hx-menu-c hx-menu-c-br"></i>
        <i class="hx-menu-scan" aria-hidden="true"></i>

        <div class="hx-menu-top">
            <span class="hx-menu-logo" aria-hidden="true">&lt;AF /&gt;</span>
            <button id="hx-close" class="hx-menu-x" type="button" aria-label="Tutup menu navigasi">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
            </button>
        </div>

        <div class="hx-menu-head">SYSTEM NAVIGATION</div>

        <ul>
            @foreach ($navItems as $k => $n)
                <li style="--i:{{ $k }}">
                    <a href="#{{ $n['id'] }}" data-label="{{ $n['label'] }}">
                        <svg class="hx-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{!! $n['icon'] !!}</svg>
                        <b>{{ $n['label'] }}</b>
                        <svg class="hx-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
                    </a>
                </li>
            @endforeach
        </ul>

        <div class="hx-menu-div" aria-hidden="true"></div>

        {{-- Pilih tema warna (diatur oleh resources/js/theme.js) --}}
        <div class="hx-tp">
            <div class="hx-tp-head">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.6-2-.5-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01M17 11h.01"/></svg>
                <span>THEME</span>
            </div>

            <div class="hx-tp-opts" role="radiogroup" aria-label="Pilih tema warna">
                <button type="button" class="hx-tp-opt" role="radio" aria-checked="true" data-theme-set="red" style="--c:#d4141f">
                    <i class="hx-tp-dot" aria-hidden="true"></i>
                    <span>CRIMSON RED</span>
                </button>
                <button type="button" class="hx-tp-opt" role="radio" aria-checked="false" data-theme-set="green" style="--c:#00ff55">
                    <i class="hx-tp-dot" aria-hidden="true"></i>
                    <span>MATRIX GREEN</span>
                </button>
            </div>

            <span id="hx-tp-live" class="hx-tp-live" aria-live="polite"></span>
        </div>

        <div class="hx-menu-div" aria-hidden="true"></div>

        {{-- Unduh CV. File: public/assets/cv-alfarid.pdf --}}
        <a class="af-cv" href="{{ asset('assets/cv-alfarid.pdf') }}" download="CV Alfarid Fefrian.pdf">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg>
            <span><b class="af-cv-judul">UNDUH CV</b><small>PDF · 1 halaman</small></span>
        </a>

        <div class="hx-menu-div" aria-hidden="true"></div>

        {{-- Status sistem --}}
        <div class="hx-menu-status">
            <div class="hx-menu-status-t"><i></i>SYSTEM ONLINE</div>
            <small>Portfolio v1.0</small>
            <span class="hx-menu-hatch" aria-hidden="true"></span>
        </div>
    </div>
</header>

<style>
    /* Logo AF disembunyikan. Tempatnya tetap ada supaya menu tidak bergeser */
    .hx-brand, .hx-menu-logo { visibility: hidden !important; pointer-events: none; }
</style>

<style>
    /* ===== Tombol bahasa ID / EN: kapsul gelap dengan penanda meluncur ===== */
    .af-lang {
        position: relative !important; display: inline-grid !important; grid-template-columns: 44px 44px !important;
        gap: 0 !important; padding: 3px !important; overflow: hidden; isolation: isolate;
        border: 1px solid rgba(255,255,255,.16) !important; border-radius: 99px !important;
        background: rgba(255,255,255,.06) !important; box-shadow: none !important; clip-path: none !important;
    }
    .af-lang::before {
        content: ""; position: absolute; z-index: -1; top: 3px; bottom: 3px; left: 3px; width: 44px;
        border-radius: 99px; background: #f4efe6; box-shadow: 0 2px 10px rgba(0,0,0,.35);
        transition: transform .38s cubic-bezier(.3,1.25,.5,1);
    }
    .af-lang[data-aktif="1"]::before { transform: translateX(44px); }
    .af-lang > .af-lang-opt {
        width: 44px !important; min-width: 0 !important; height: 30px !important; margin: 0 !important; padding: 0 !important;
        display: grid !important; place-items: center; cursor: pointer;
        border: 0 !important; border-radius: 99px !important; background: transparent !important;
        box-shadow: none !important; text-shadow: none !important; clip-path: none !important;
        font: 700 12px/1 "JetBrains Mono", monospace !important; letter-spacing: .08em !important;
        color: rgba(255,255,255,.6) !important; transition: color .25s !important;
    }
    .af-lang > .af-lang-opt:hover { color: #fff !important; }
    .af-lang > .af-lang-opt.af-on { color: #14100e !important; }
    .af-lang > .af-lang-opt:focus-visible { outline: 2px solid #f4efe6; outline-offset: -2px; }
    @media (prefers-reduced-motion: reduce) { .af-lang::before { transition: none; } }
</style>

<script>
    /* Hanya mengubah tampilan. Fungsi ganti bahasa yang lama tetap dipakai */
    (function () {
        function pasang() {
            var semua = [].slice.call(document.querySelectorAll('body button, body a, body span, body label'));
            function cari(teks) {
                return semua.filter(function (el) { return el.textContent.trim().toUpperCase() === teks; });
            }
            var id, en;
            cari('ID').some(function (a) {
                return cari('EN').some(function (b) {
                    if (a.parentElement !== b.parentElement) return false;
                    id = a; en = b; return true;
                });
            });
            if (!id) return false;

            var box = id.parentElement, opsi = [id, en];

            function warna(el) {                /* seberapa pekat latar asli tombol */
                var m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
                return m ? (m.length > 3 ? +m[3] : 1) : 0;
            }
            function tandai(n) {
                box.setAttribute('data-aktif', n);
                opsi.forEach(function (el, i) { el.classList.toggle('af-on', i === n); });
            }
            /* baca pilihan aktif dari gaya asli, sesaat tanpa gaya baru */
            function baca(cadangan) {
                box.classList.remove('af-lang');
                opsi.forEach(function (el) { el.classList.remove('af-lang-opt', 'af-on'); el.style.transition = 'none'; });
                var a = warna(id), b = warna(en);
                box.classList.add('af-lang');
                opsi.forEach(function (el) { el.classList.add('af-lang-opt'); el.style.transition = ''; });
                tandai(a === b ? cadangan : (b > a ? 1 : 0));
            }

            var awal = (document.documentElement.lang || '').indexOf('en') === 0 ? 1 : 0;
            baca(awal);
            opsi.forEach(function (el, i) {
                el.addEventListener('click', function () { setTimeout(function () { baca(i); }, 30); });
            });
            return true;
        }

        addEventListener('load', function () {
            if (pasang()) return;
            var pantau = new MutationObserver(function () { if (pasang()) pantau.disconnect(); });
            pantau.observe(document.body, { childList: true, subtree: true });
        });
    })();
</script>

<style>
    /* ===== Tombol unduh CV di sidebar ===== */
    .af-cv {
        display: flex; flex-shrink: 0; align-items: center; gap: 14px; margin: 4px 0; padding: 12px 16px;
        border-radius: 14px; background: #f4efe6; color: #14100e !important; text-decoration: none;
        font-family: "JetBrains Mono", monospace; transition: transform .2s;
    }
    .af-cv:hover { transform: translateY(-2px); }
    .af-cv:active { transform: scale(.97); }
    .af-cv:focus-visible { outline: 3px solid #f4efe6; outline-offset: 3px; }
    .af-cv span { display: grid; gap: 2px; text-align: left; line-height: 1.2; }
    .af-cv b { font-size: 14px; letter-spacing: .08em; }
    .af-cv small { font-size: 11px; opacity: .65; }
</style>

<script>
    /* Teks tombol CV ikut pilihan bahasa ID / EN */
    document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('button, a, span, label');
        var pilih = el && el.textContent.trim().toUpperCase();
        if (pilih !== 'ID' && pilih !== 'EN') return;
        document.querySelector('.af-cv-judul').textContent = pilih === 'EN' ? 'DOWNLOAD CV' : 'UNDUH CV';
    });
</script>