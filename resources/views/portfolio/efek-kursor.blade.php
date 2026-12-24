<style>
    #af-kursor { position: fixed; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; z-index: 2147483000; }
</style>
<canvas id="af-kursor" aria-hidden="true"></canvas>

<script>
(function () {
    /* ===== 1. Jejak kode mengikuti kursor / jari ===== */
    var kanvas = document.getElementById('af-kursor');
    var g = kanvas.getContext('2d');
    var HURUF = '01<>{}[]/;=+*#$abcdef';
    var butir = [], x = 0, y = 0, lx = 0, ly = 0, aktif = false, jalan = false, warna = '#00ff66';

    function ukur() {
        var d = Math.min(window.devicePixelRatio || 1, 2);
        kanvas.width = innerWidth * d;
        kanvas.height = innerHeight * d;
        g.setTransform(d, 0, 0, d, 0, 0);
    }
    function ambilWarna() {
        var a = document.querySelector('.hx-nav a');
        if (a) warna = getComputedStyle(a).color;
    }
    function acak() { return HURUF[Math.floor(Math.random() * HURUF.length)]; }

    function gambar() {
        g.clearRect(0, 0, innerWidth, innerHeight);
        g.fillStyle = warna;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        butir = butir.filter(function (p) { return (p.umur -= .028) > 0; });
        butir.forEach(function (p) {
            p.y += p.v;
            if (Math.random() < .08) p.c = acak();
            g.globalAlpha = p.umur;
            g.font = 'bold ' + (9 + p.umur * 6) + 'px monospace';
            g.fillText(p.c, p.x, p.y);
        });
        g.globalAlpha = 1;
        if (aktif) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
        jalan = butir.length > 0;
        if (jalan) requestAnimationFrame(gambar);
    }

    function gerak(e) {
        x = e.clientX; y = e.clientY;
        aktif = e.pointerType !== 'touch';
        if (Math.hypot(x - lx, y - ly) > 12) {
            butir.push({ x: x + Math.random() * 10 - 5, y: y + 12, v: .5 + Math.random(), umur: 1, c: acak() });
            if (butir.length > 45) butir.shift();
            lx = x; ly = y;
        }
        if (!jalan) { jalan = true; ambilWarna(); requestAnimationFrame(gambar); }
    }

    /* ===== 2. Sembunyikan lingkaran kursor lama ===== */
    var cek = 0, terakhir = 0;
    function buangKursorLama() {
        if (cek >= 4 || Date.now() - terakhir < 500) return;
        cek++; terakhir = Date.now();
        document.querySelectorAll('body *').forEach(function (el) {
            if (el === kanvas || el.closest('.hx-nav, .af-mode, .af-fx, .af-det')) return;
            var s = getComputedStyle(el);
            if (s.position !== 'fixed' || s.pointerEvents !== 'none') return;
            var r = el.getBoundingClientRect();
            if (!r.width || r.width > 70 || r.height > 70 || parseFloat(s.borderRadius) === 0) return;
            if (Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y) < 90) {
                el.style.setProperty('display', 'none', 'important');
            }
        });
    }

    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        ukur();
        addEventListener('resize', ukur);
        addEventListener('pointermove', function (e) {
            gerak(e);
            if (e.pointerType === 'mouse') buangKursorLama();
        }, { passive: true });
    }

    /* ===== 3. Di HP: tombol ID/EN dan menu ke sudut kanan ===== */
    function keKanan() {
        if (!matchMedia('(max-width: 900px)').matches) return;
        var nav = document.querySelector('.hx-nav');
        if (!nav) return;
        var en = Array.prototype.find.call(nav.querySelectorAll('*'), function (el) {
            return !el.children.length && el.textContent.trim().toUpperCase() === 'EN';
        });
        if (!en) return;
        var el = en.closest('button') ? en.closest('button').parentElement : en.parentElement;
        while (el && el !== nav) {
            var induk = el.parentElement, s = getComputedStyle(induk);
            if (s.display.indexOf('grid') > -1) el.style.justifySelf = 'end';
            if (s.display.indexOf('flex') > -1) induk.style.justifyContent = 'flex-end';
            el.style.marginLeft = 'auto';
            el = induk;
        }
    }
    addEventListener('load', function () { setTimeout(keKanan, 100); });
})();
</script>