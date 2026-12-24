{{-- Tombol unduh CV. File: public/assets/cv-alfarid.pdf --}}
<div class="af-cv">
    <a class="af-cv-btn" href="{{ asset('assets/cv-alfarid.pdf') }}" download="CV Alfarid Fefrian.pdf">
        <span class="af-cv-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path class="af-cv-panah" d="M12 3v12M7 10l5 5 5-5"/><path d="M5 20h14"/>
            </svg>
        </span>
        <span class="af-cv-teks"><b class="af-cv-judul">Unduh CV</b><small>PDF · 1 halaman</small></span>
    </a>
</div>

<style>
    .af-cv { position: relative; z-index: 1; display: flex; justify-content: center; padding: 8px 16px 48px; }
    .af-cv-btn {
        display: inline-flex; align-items: center; gap: 14px; padding: 8px 30px 8px 8px; border-radius: 99px;
        background: #f4efe6; color: #14100e; text-decoration: none; font-family: "JetBrains Mono", monospace;
        box-shadow: 0 10px 30px rgba(0,0,0,.45); transition: transform .25s, box-shadow .25s;
    }
    .af-cv-btn:hover { transform: translateY(-3px); box-shadow: 0 16px 38px rgba(0,0,0,.55); }
    .af-cv-btn:active { transform: scale(.97); }
    .af-cv-btn:focus-visible { outline: 3px solid #f4efe6; outline-offset: 3px; }
    .af-cv-ic { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: #14100e; color: #f4efe6; overflow: hidden; }
    .af-cv-teks { display: grid; gap: 2px; line-height: 1.2; text-align: left; }
    .af-cv-judul { font-size: 15px; letter-spacing: .04em; }
    .af-cv-teks small { font-size: 11px; opacity: .65; }
    .af-cv-btn:hover .af-cv-panah { animation: af-cv-turun .8s ease-in-out infinite; }
    @keyframes af-cv-turun { 50% { transform: translateY(3px); } }
    @media (prefers-reduced-motion: reduce) { .af-cv-btn, .af-cv-panah { transition: none; animation: none !important; } }
</style>

<script>
    /* Teks tombol ikut bahasa yang dipilih lewat ID / EN */
    document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('button, a, span, label');
        var pilih = el && el.textContent.trim().toUpperCase();
        if (pilih !== 'ID' && pilih !== 'EN') return;
        document.querySelector('.af-cv-judul').textContent = pilih === 'EN' ? 'Download CV' : 'Unduh CV';
    });
</script>