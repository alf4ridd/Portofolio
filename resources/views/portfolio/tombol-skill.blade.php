<style>
    :root { --af-aksen: #d3202b; --af-teks-aktif: #fff; }
    :root[data-theme="green"] { --af-aksen: #00e065; --af-teks-aktif: #04140a; }

    .af-tabs { display: flex !important; flex-wrap: wrap; justify-content: center; gap: 10px !important; }

    .af-tab {
        display: inline-flex !important; align-items: center; justify-content: center; gap: 10px;
        min-height: 46px; margin: 0 !important; padding: 0 22px 0 8px !important;
        border-radius: 999px !important; clip-path: none !important; cursor: pointer;
        border: 1px solid rgba(255,255,255,.14) !important;
        background: rgba(14,12,13,.88) !important; color: rgba(255,255,255,.72) !important;
        box-shadow: 0 6px 16px rgba(0,0,0,.35) !important;
        transition: transform .2s, background-color .3s, border-color .3s, color .3s !important;
    }
    .af-tab::before, .af-tab::after { display: none !important; }

    /* ikon di dalam lingkaran */
    .af-tab svg {
        box-sizing: content-box; width: 18px !important; height: 18px !important; flex: none;
        padding: 7px; border-radius: 50%; background: rgba(255,255,255,.09);
        transition: background-color .3s, transform .4s;
    }
    .af-tab:hover { color: #fff !important; border-color: var(--af-aksen) !important; transform: translateY(-2px); }
    .af-tab:hover svg { transform: rotate(-10deg) scale(1.06); }
    .af-tab:active { transform: scale(.96); }
    .af-tab:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

    .af-tab.af-on {
        background: var(--af-aksen) !important; border-color: var(--af-aksen) !important;
        color: var(--af-teks-aktif) !important;
    }
    .af-tab.af-on svg { background: rgba(0,0,0,.22); }

    /* HP: dua kolom supaya mudah ditekan */
    @media (max-width: 560px) {
        .af-tabs { display: grid !important; grid-template-columns: 1fr 1fr; gap: 8px !important; }
        .af-tab { justify-content: flex-start; padding-right: 12px !important; font-size: 11px !important; }
    }
    @media (prefers-reduced-motion: reduce) { .af-tab, .af-tab svg { transition: none !important; } }
</style>

<script>
    window.addEventListener('load', function () {
        var area = document.getElementById('skills');
        if (!area) return;
        var pola = /^(backend|database)$/i;
        var satu = Array.prototype.find.call(area.querySelectorAll('button, a, [role="tab"]'), function (el) {
            return pola.test(el.textContent.trim());
        });
        if (!satu) return;

        var wadah = satu.parentElement;
        var tabs = Array.prototype.filter.call(wadah.children, function (el) {
            return el.matches('button, a, [role="tab"]');
        });
        wadah.classList.add('af-tabs');

        function pilih(t) {
            tabs.forEach(function (x) { x.classList.toggle('af-on', x === t); });
        }
        var awal = tabs.find(function (t) {
            return t.getAttribute('aria-selected') === 'true' || /(^|[\s-])(active|is-active)(\s|$)/.test(t.className);
        });
        tabs.forEach(function (t) {
            t.classList.add('af-tab');
            t.addEventListener('click', function () { pilih(t); });
        });
        pilih(awal || tabs[0]);
    });
</script>