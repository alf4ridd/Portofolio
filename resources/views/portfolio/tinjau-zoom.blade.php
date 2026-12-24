<style>
    /* ===== Zoom masuk lewat tombol TINJAU. Foto dan nama tidak ikut bergerak ===== */
    .af-zoom { position: fixed; inset: 0; z-index: 2147481500; overflow: hidden; pointer-events: auto; }
    .af-zoom > * { position: absolute; margin: 0; will-change: transform, opacity; }
    .af-zoom i { display: block; border-radius: 50%; opacity: 0; }
</style>

<script>
    (function () {
        var sibuk = false, lanjut = false;

        document.addEventListener('click', function (e) {
            var btn = e.target.closest && e.target.closest('#hm-cta');
            if (!btn) return;
            if (lanjut) return;                     /* klik kedua: diteruskan ke home.js */
            if (!btn.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            e.preventDefault();
            e.stopPropagation();
            if (sibuk) return;
            sibuk = true;

            var root = document.documentElement;
            var hemat = root.classList.contains('lite');

            var r = btn.getBoundingClientRect();
            var x = r.left + r.width / 2, y = r.top + r.height / 2;
            var R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

            var fx = document.createElement('div');
            fx.className = 'af-zoom';
            document.body.appendChild(fx);

            function bulat(size, style) {
                var el = document.createElement('i');
                el.style.cssText = 'left:' + (x - size / 2) + 'px;top:' + (y - size / 2) + 'px;width:' + size + 'px;height:' + size + 'px;' + style;
                fx.appendChild(el);
                return el;
            }

            /* 2. cincin terhisap ke tombol */
            (hemat ? [0] : [0, 90, 180]).forEach(function (jeda) {
                bulat(320, 'border:2px solid #ff1f2d').animate([
                    { transform: 'scale(1.6)', opacity: 0 },
                    { opacity: 1, offset: .4 },
                    { transform: 'scale(.25)', opacity: 0 }
                ], { duration: 420, delay: jeda, easing: 'ease-in', fill: 'forwards' });
            });

            /* 3. salinan tombol melesat ke arah layar */
            var salin = btn.cloneNode(true);
            var asli = [btn].concat([].slice.call(btn.querySelectorAll('*')));
            [salin].concat([].slice.call(salin.querySelectorAll('*'))).forEach(function (el, n) {
                var gaya = getComputedStyle(asli[n]);      /* salin tampilannya persis */
                for (var i = 0; i < gaya.length; i++) el.style.setProperty(gaya[i], gaya.getPropertyValue(gaya[i]));
                el.style.animation = 'none';
                el.style.transition = 'none';
                el.removeAttribute('id');
            });
            [['position', 'absolute'], ['z-index', '2'], ['left', r.left + 'px'], ['top', r.top + 'px'], ['right', 'auto'],
             ['bottom', 'auto'], ['width', r.width + 'px'], ['height', r.height + 'px'], ['margin', '0'],
             ['box-sizing', 'border-box'], ['transform', 'none'], ['translate', 'none'], ['opacity', '1'],
             ['transform-origin', '50% 50%']].forEach(function (g) { salin.style.setProperty(g[0], g[1]); });
            fx.appendChild(salin);
            btn.style.visibility = 'hidden';

            salin.animate([
                { transform: 'scale(1)', opacity: 1 },
                { transform: 'scale(.88)', opacity: 1, offset: .18 },
                { transform: 'scale(1.7)', opacity: 1, offset: .55 },
                { transform: 'scale(9)', opacity: 0 }
            ], { duration: 950, easing: 'cubic-bezier(.6,0,.85,.4)', fill: 'forwards' });

            /* 4. lorong merah membesar dari tombol sampai menutup layar */
            var dasar = 128, penuh = R * 2.7 / dasar;
            bulat(dasar, 'background:radial-gradient(circle,#000 0%,#12000a 52%,#8d0010 66%,#ff1f2d 70%,transparent 73%)').animate([
                { transform: 'scale(0)', opacity: 1 },
                { transform: 'scale(' + penuh + ')', opacity: 1 }
            ], { duration: 700, delay: 420, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' });

            /* 5. setelah tertutup, jalankan TINJAU yang asli lalu buka layarnya */
            setTimeout(function () {
                lanjut = true;
                btn.style.visibility = '';
                btn.click();
                lanjut = false;

                fx.style.pointerEvents = 'none';
                fx.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, delay: 150, fill: 'forwards' })
                    .onfinish = function () { fx.remove(); };

                setTimeout(function () { sibuk = false; }, 7000);
            }, 1150);
        }, true);
    })();
</script>