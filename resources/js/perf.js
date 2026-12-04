/*
 * perf.js: MODE RINGAN untuk seluruh website di HP / perangkat lemah.
 * Aktif otomatis di layar sentuh, layar sempit, atau perangkat dengan RAM/CPU kecil.
 * Uji di desktop: tambahkan ?lite=1 di URL. Paksa mati: ?lite=0
 */
const VIDEO_MODE = 'normal';   // 'scroll' = video berhenti saat scroll | 'off' = video dijeda terus | 'normal' = tidak disentuh
const SKIP_INTRO_MS = 1600;    // di HP intro dilewati otomatis setelah sekian ms (0 = jangan lewati)

const q = new URLSearchParams(location.search).get('lite');
const weak = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
const lite = q === '1' ? true : q === '0' ? false
    : (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 820 || !!weak);

if (lite) {
    const root = document.documentElement;
    root.classList.add('lite');

    /* 1) CSS: buang efek yang paling berat di GPU HP */
    const st = document.createElement('style');
    st.textContent = `
    html.lite *, html.lite *::before, html.lite *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
    html.lite *:not(video):not(#bg-video):not(img){filter:none!important}
    html.lite *:not(.pf-stage){will-change:auto!important}
    /* warna panel mengikuti tema aktif (merah / hijau) lewat variabel --hx-dark */
    html.lite .glass, html.lite #hx-menu, html.lite .hx-panel, html.lite .hx-theme-panel{background-color:rgba(var(--hx-dark),.94)!important}
    /* garis scanner & dekorasi bergerak (tipis, dekoratif) */
    html.lite i[class*="scan"], html.lite div[class*="fx-grid"], html.lite div[class*="fx-scan"], html.lite [class*="hatch"]{display:none!important}
    /* animasi masuk lebih cepat, tanpa jeda berantai */
    html.lite .reveal{transition-duration:.35s!important;transition-delay:0s!important;animation-duration:.35s!important;animation-delay:0s!important}
    html.lite *{scroll-behavior:auto}
    `;
    document.head.appendChild(st);

    /* 2) Video Matrix */
    const video = document.getElementById('bg-video');
    if (video && VIDEO_MODE === 'scroll') {
        /* Berhenti saat scroll, lanjut setelah diam */
        let t = 0, stopped = false;
        window.addEventListener('scroll', () => {
            if (!video.paused) { video.pause(); stopped = true; }
            clearTimeout(t);
            t = setTimeout(() => { if (stopped) { video.play().catch(() => {}); stopped = false; } }, 220);
        }, { passive: true });
    } else if (video && VIDEO_MODE === 'off') {
        const stop = () => video.pause();
        video.addEventListener('play', stop);
        stop();
    } else if (video && VIDEO_MODE === 'normal') {
        /* Video terus berjalan saat scroll; pastikan tetap diputar kalau browser menjedanya sendiri */
        video.muted = true;
        video.setAttribute('playsinline', '');
        const keep = () => { if (video.paused && !document.hidden) video.play().catch(() => {}); };
        video.addEventListener('pause', () => setTimeout(keep, 80));
        document.addEventListener('visibilitychange', keep);
    }

    /* 3) Intro sinematik: dilewati cepat di HP */
    if (SKIP_INTRO_MS > 0) setTimeout(() => document.getElementById('in-skip')?.click(), SKIP_INTRO_MS);

    /* 4) Animasi tak berujung: jeda otomatis kalau elemennya di luar layar */
    const byEl = new Map(), known = new WeakSet();
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
        entries.forEach((e) => byEl.get(e.target)?.forEach((a) => { try { e.isIntersecting ? a.play() : a.pause(); } catch {} }));
    }, { rootMargin: '120px' }) : null;
    const scan = () => {
        if (!io || !document.getAnimations) return;
        document.getAnimations().forEach((a) => {
            const el = a.effect?.target;
            if (known.has(a) || !el || !(el instanceof Element)) return;
            if (a.effect.getTiming().iterations !== Infinity) return;
            if (el.matches('.sk-cursor, .pf-stage')) return;   // kursor berkedip itu ringan, biarkan
            known.add(a);
            if (!byEl.has(el)) { byEl.set(el, []); io.observe(el); }
            byEl.get(el).push(a);
        });
    };
    window.addEventListener('load', () => { setTimeout(scan, 2500); setTimeout(scan, 7000); });

    /* 5) Elemen muncul lebih awal saat scroll (sebelum benar-benar di layar) */
    const early = () => {
        const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
        }), { rootMargin: '0px 0px 220px 0px' });
        document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => obs.observe(el));
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(early, 300));
    else setTimeout(early, 300);
}