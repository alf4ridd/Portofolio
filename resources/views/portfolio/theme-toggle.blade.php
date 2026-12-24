<style>
    /* ===== Mode terang: hanya foto latar, nama, dan teks yang berubah. Koran tetap sama ===== */
    html[data-mode="light"] .hmbg-fill,
    html[data-mode="light"] .hmbg-main { filter: brightness(1.8) sepia(.5) !important; }
    html[data-mode="light"] .hmbg-shade { display: none; }
    html[data-mode="light"] .hm-vig {
        opacity: 1 !important;
        background: radial-gradient(ellipse at 50% 42%, rgba(244,232,205,.25), transparent 60%, rgba(70,45,25,.35)) !important;
    }
    html[data-mode="light"] .hm-word .hm-l {
        color: #2a0508 !important; -webkit-text-fill-color: #2a0508 !important;
        background: none !important; text-shadow: 3px 3px 0 rgba(179,18,31,.65), 0 0 14px #f4e8cd !important;
    }
    html[data-mode="light"] .hm-glowtext,
    html[data-mode="light"] .hm-shine,
    html[data-mode="light"] .hm-back { visibility: hidden; }
    html[data-mode="light"] .hm-credit,
    html[data-mode="light"] .hm-credit small { color: #1a0a08 !important; text-shadow: 0 0 8px #f4e8cd, 0 0 16px #f4e8cd !important; }
    html[data-mode="light"] .hm-credit b { color: #9c0d18 !important; }
    html[data-mode="light"] .hm-cl { background: #2a0508 !important; }

    /* ===== Tombol mata ===== */
    .af-mode {
        position: fixed; right: 12px; top: calc(12px + env(safe-area-inset-top, 0px));
        z-index: 2147482000; width: 42px; height: 42px; padding: 0; cursor: pointer;
        display: grid; place-items: center; border-radius: 50%;
        border: 1.5px solid #ff1f2d; background: radial-gradient(circle, #2b0307, #050001 70%);
        animation: af-pulse 2.4s ease-in-out infinite; transition: top .3s, transform .2s;
    }
    html.hm-entered .af-mode { top: calc(var(--hx-nav-h, 84px) + 8px + env(safe-area-inset-top, 0px)); }
    .af-mode.af-hide { display: none; }   /* hanya tampil di landing */
    .af-mode:hover { transform: scale(1.1); }
    .af-mode:active { transform: scale(.9); }
    .af-mode:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
    .af-mode svg { width: 32px; height: 32px; }
    .af-blink, .af-eye { transform-origin: 24px 24px; }
    .af-blink { animation: af-blink 4s infinite; }
    .af-eye { transform: scaleY(.72); transition: transform .35s; }
    .af-mode[aria-checked="true"] .af-eye { transform: scaleY(1); }
    .af-iris { animation: af-look 6s ease-in-out infinite; }

    @keyframes af-blink {
        0%, 42%, 48%, 92%, 100% { transform: scaleY(1); }
        45%, 95% { transform: scaleY(.06); }
    }
    @keyframes af-look {
        0%, 12%, 100% { transform: translate(0, 0); }
        20%, 32% { transform: translate(-8px, 0); }
        42%, 54% { transform: translate(8px, 0); }
        62%, 70% { transform: translate(3px, -3px); }
        80%, 88% { transform: translate(-4px, 2px); }
    }
    @keyframes af-pulse {
        0%, 100% { box-shadow: 0 0 6px 1px rgba(255,31,45,.5); }
        50%      { box-shadow: 0 0 16px 4px rgba(255,31,45,.8); }
    }
    /* ===== Animasi ganti mode: gelombang dari tombol mata ===== */
    .af-fx { position: fixed; inset: 0; z-index: 2147481000; overflow: hidden; pointer-events: none; }
    .af-fx i { position: absolute; display: block; border-radius: 50%; opacity: 0; will-change: transform, opacity; }

    /* HP: tanpa animasi bayangan yang membuat layar terus digambar ulang */
    html.lite .af-mode { animation: none; box-shadow: 0 0 10px 2px rgba(255,31,45,.65); }

    @media (prefers-reduced-motion: reduce) {
        .af-mode, .af-blink, .af-iris, .af-eye { animation: none; transition: none; }
    }
</style>

<button type="button" class="af-mode" id="af-mode" role="switch" aria-checked="false" aria-label="Mode terang">
    <svg viewBox="0 0 48 48" aria-hidden="true">
        <g class="af-blink">
            <g class="af-eye">
                <path d="M2 24Q24 2 46 24Q24 46 2 24Z" fill="#ff1f2d" stroke="#ff8a8f" stroke-width="1.5"/>
                <g class="af-iris">
                    <circle cx="24" cy="24" r="9" fill="#ffb000"/>
                    <ellipse cx="24" cy="24" rx="2.6" ry="9" fill="#000"/>
                    <circle cx="27.5" cy="20.5" r="2" fill="#fff"/>
                </g>
            </g>
        </g>
    </svg>
</button>

<script>
    (function () {
        var root = document.documentElement;
        var btn = document.getElementById('af-mode');

        function set(light) {
            if (light) root.setAttribute('data-mode', 'light');
            else root.removeAttribute('data-mode');
            btn.setAttribute('aria-checked', light);
            try { localStorage.setItem('af-mode', light ? 'light' : 'dark'); } catch (e) {}
        }

        var saved = 'dark';
        try { saved = localStorage.getItem('af-mode') || 'dark'; } catch (e) {}
        set(saved === 'light');

        /* Tombol disembunyikan begitu pengunjung keluar dari landing */
        document.addEventListener('DOMContentLoaded', function () {
            var home = document.getElementById('home');
            if (!home || !('IntersectionObserver' in window)) return;
            new IntersectionObserver(function (e) {
                btn.classList.toggle('af-hide', e[0].intersectionRatio < .5);
            }, { threshold: [0, .5, 1] }).observe(home);
        });

        /* Gelombang digambar di lapisan sendiri, jadi animasi koran tetap berjalan */
        var sibuk = false;

        function titik(fx, x, y, size, style) {
            var el = document.createElement('i');
            el.style.cssText = 'left:' + (x - size / 2) + 'px;top:' + (y - size / 2) + 'px;width:' + size + 'px;height:' + size + 'px;' + style;
            fx.appendChild(el);
            return el;
        }

        btn.addEventListener('click', function () {
            var light = !root.hasAttribute('data-mode');
            if (matchMedia('(prefers-reduced-motion: reduce)').matches || !btn.animate) return set(light);
            if (sibuk) return;
            sibuk = true;

            var r = btn.getBoundingClientRect();
            var x = r.left + r.width / 2, y = r.top + r.height / 2;
            var R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
            var warna = light ? ['#fff6d8', '#ffc21f', '#ff7a00'] : ['#4a0610', '#14000a', '#ff1f2d'];
            var hemat = root.classList.contains('lite');
            var fx = document.createElement('div');
            fx.className = 'af-fx';
            document.body.appendChild(fx);

            /* 1. sapuan warna memenuhi layar, lalu memudar */
            /* elemen kecil yang diperbesar: ringan untuk kartu grafis HP lama */
            var dasar = 128, penuh = R * 2.5 / dasar;
            titik(fx, x, y, dasar, 'background:radial-gradient(circle,' + warna[0] + ' 0%,' + warna[1] + ' 55%,' + warna[2] + ' 76%,transparent 81%)')
                .animate([
                    { transform: 'scale(0)', opacity: 1 },
                    { transform: 'scale(' + penuh + ')', opacity: .96, offset: .45 },
                    { transform: 'scale(' + penuh * 1.1 + ')', opacity: 0 }
                ], { duration: 1100, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' });

            /* 2. tiga cincin cahaya menyusul */
            (hemat ? [] : [0, 110, 220]).forEach(function (jeda) {
                titik(fx, x, y, R * 2, 'border:3px solid ' + warna[2] + ';box-shadow:0 0 22px ' + warna[2])
                    .animate([
                        { transform: 'scale(0)', opacity: 1 },
                        { transform: 'scale(1.05)', opacity: 0 }
                    ], { duration: 900, delay: jeda, easing: 'cubic-bezier(.2,.6,.3,1)', fill: 'forwards' });
            });

            /* 3. percikan bara */
            for (var n = 0; n < (hemat ? 6 : 22); n++) {
                var sudut = Math.random() * Math.PI * 2, jauh = 70 + Math.random() * Math.min(R * .55, 320);
                var besar = 4 + Math.random() * 7;
                titik(fx, x, y, besar, 'background:' + warna[2])
                    .animate([
                        { transform: 'translate(0,0) scale(1)', opacity: 1 },
                        { transform: 'translate(' + Math.cos(sudut) * jauh + 'px,' + Math.sin(sudut) * jauh + 'px) scale(0)', opacity: 0 }
                    ], { duration: 650 + Math.random() * 450, easing: 'cubic-bezier(.15,.7,.3,1)', fill: 'forwards' });
            }

            /* mata berputar, mode diganti saat layar tertutup */
            btn.animate([
                { transform: 'scale(1) rotate(0deg)' },
                { transform: 'scale(1.45) rotate(180deg)', offset: .45 },
                { transform: 'scale(1) rotate(360deg)' }
            ], { duration: 900, easing: 'ease-in-out' });

            setTimeout(function () { set(light); }, 480);
            setTimeout(function () { fx.remove(); sibuk = false; }, 1200);
        });
    })();
</script>