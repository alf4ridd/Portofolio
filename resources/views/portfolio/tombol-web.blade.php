<style>
    .af-web {
        position: relative; overflow: hidden; isolation: isolate;
        display: inline-flex !important; align-items: center; justify-content: center; gap: 10px;
        min-height: 40px; padding: 6px 6px 6px 18px !important;
        border-radius: 999px !important; border: 1px solid rgba(255,255,255,.16) !important;
        background: rgba(14,16,15,.88) !important; color: #f4efe3 !important;
        font-weight: 700; letter-spacing: .04em; text-decoration: none; cursor: pointer;
        box-shadow: 0 8px 20px rgba(0,0,0,.35);
        transition: transform .2s, color .3s, border-color .3s !important;
    }
    /* isi warna gading yang menyapu saat disentuh */
    .af-web::before {
        content: ""; position: absolute; inset: 0; z-index: -1; background: #f4efe3;
        transform: scaleX(0); transform-origin: left; transition: transform .35s cubic-bezier(.6,0,.2,1);
    }
    /* lingkaran panah */
    .af-web::after {
        content: "\2197"; flex: none; width: 28px; height: 28px; border-radius: 50%;
        display: grid; place-items: center; background: #f4efe3; color: #111; font-size: 15px;
        transition: transform .3s, background-color .3s, color .3s;
    }
    .af-web:hover, .af-web:focus-visible { color: #111 !important; transform: translateY(-2px); }
    .af-web:hover::before, .af-web:focus-visible::before { transform: scaleX(1); }
    .af-web:hover::after, .af-web:focus-visible::after { background: #111; color: #f4efe3; transform: rotate(45deg); }
    .af-web:active { transform: scale(.96); }
    .af-web:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
    @media (prefers-reduced-motion: reduce) {
        .af-web, .af-web::before, .af-web::after { transition: none !important; }
    }
</style>

<script>
    window.addEventListener('load', function () {
        var pola = /^(buka website|buka web|open website|visit website)$/i;
        document.querySelectorAll('a, button').forEach(function (el) {
            if (pola.test(el.textContent.trim())) el.classList.add('af-web');
        });
    });
</script>