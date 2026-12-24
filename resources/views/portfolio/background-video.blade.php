{{-- Latar "kode berjalan" digambar langsung, jadi ukuran hurufnya bisa diatur --}}
<canvas id="af-kode" aria-hidden="true" style="position:fixed; inset:0; width:100%; height:100%; z-index:0; pointer-events:none; background:#050001"></canvas>
{{-- Elemen video lama dibiarkan kosong supaya script lain yang mencarinya tidak error --}}
<video id="bg-video" muted playsinline aria-hidden="true" style="display:none"></video>
<div class="video-overlay"></div>

<script>
    (function () {
        /* ===== UBAH UKURAN HURUF DI SINI ===== */
        var UKURAN_LAPTOP = 16, UKURAN_HP = 13;

        var cv = document.getElementById('af-kode');
        var g = cv.getContext('2d');
        var root = document.documentElement;
        var huruf = 'abcdefghijklmnopqrstuvwxyz0123456789<>/{}[]()=+-*;$#';
        var W = 0, H = 0, F = 16, kolom = [], akhir = 0;

        function ukur() {
            var w = cv.clientWidth, h = cv.clientHeight;
            if (w === W && h <= H) return;          /* bilah alamat HP tidak mereset gambar */
            W = w; H = h;
            F = W <= 768 ? UKURAN_HP : UKURAN_LAPTOP;
            var tajam = Math.min(window.devicePixelRatio || 1, 1.5);
            cv.width = W * tajam; cv.height = H * tajam;
            g.setTransform(tajam, 0, 0, tajam, 0, 0);
            g.font = '600 ' + F + 'px "JetBrains Mono", monospace';
            kolom = [];
            for (var x = 0; x < W; x += F * 1.5) kolom.push({ x: x, y: Math.random() * H });
            for (var i = 0; i < 40; i++) gambar();  /* layar langsung terisi */
        }

        function gambar() {
            g.fillStyle = 'rgba(5,0,1,.14)';        /* jejak huruf memudar */
            g.fillRect(0, 0, W, H);
            g.fillStyle = root.getAttribute('data-theme') === 'green' ? '#00b84a' : '#c4101c';
            kolom.forEach(function (k) {
                g.fillText(huruf.charAt(Math.floor(Math.random() * huruf.length)), k.x, k.y);
                k.y += F * 1.15;
                if (k.y > H && Math.random() > .96) k.y = 0;
            });
        }

        ukur();
        window.addEventListener('resize', ukur);
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        (function putar(t) {
            requestAnimationFrame(putar);
            if (t - akhir < 66) return;             /* 15 kali per detik, ringan untuk HP */
            akhir = t;
            gambar();
        })(0);
    })();
</script>