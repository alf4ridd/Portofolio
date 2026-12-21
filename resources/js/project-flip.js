/*
 * project-flip.js — klik kartu project, kartu berputar 3D dan menampilkan QR code di sisi belakang.
 * Tidak perlu mengubah Blade: kartu dicari otomatis di #projects (.glass yang berisi gambar + link).
 *
 * QR code (file gambar di resources/images/):
 *   - barcode.gif      -> Website Sidesa   (https://sidesa.tefa-bcs.org)
 *   - qr-mediarent.png -> MediaRent        (https://peminjamanalat-gamma.vercel.app/)
 * Project lain bisa diberi QR sendiri lewat atribut pada kartu: data-qr="/path/qr.png" data-qr-url="https://..."
 *
 * PERFORMA (HP kentang):
 *   - Mode ringan (class .pj-lite di <html>) aktif otomatis kalau perangkat lemah:
 *       hemat data, RAM <= 3 GB, atau layar sentuh dengan RAM <= 4 GB / CPU <= 4 core.
 *   - Selain itu FPS diukur: saat section Projects pertama kali terlihat dan saat putaran pertama.
 *     Kalau di bawah 34 FPS, mode ringan dinyalakan dan diingat di localStorage ("pj-lite").
 *   - Paksa lewat alamat: ?lite=1 (selalu ringan), ?lite=0 (selalu penuh, tanpa pengukuran).
 *   - Lama putaran dibaca dari --pj-dur di CSS, jadi JS dan CSS selalu sinkron.
 *   - Browser lama tanpa properti `rotate` : kartu berganti langsung tanpa animasi (tidak error).
 */
import '../css/project-flip.css';
import qrSidesa from '../images/barcode.gif';
import qrMediarent from '../images/qr-mediarent.png';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canRotate = !!(window.CSS && CSS.supports && CSS.supports('rotate', 'y 10deg'));

/* ---- Daftar QR yang tersedia ----
 * size = lebar tampil QR (px). Pilih kelipatan jumlah modul supaya tajam:
 *   MediaRent 33 modul x 5 px = 165 px. Tanpa size -> 150 px.
 */
const QR_LIST = [
    {
        title: /sidesa/i,
        host: /(^|\.)sidesa\.tefa-bcs\.org$/i,
        src: qrSidesa,
        url: 'https://sidesa.tefa-bcs.org',
    },
    {
        title: /media\s*rent/i,
        host: /(^|\.)peminjamanalat-gamma\.vercel\.app$/i,
        src: qrMediarent,
        url: 'https://peminjamanalat-gamma.vercel.app/',
        size: 165,
    },
];

/* ---- Teks (mengikuti bahasa halaman: ID / EN) ---- */
const TXT = {
    id: {
        chip: '// TITIK AKSES', sub: 'PINDAI QR CODE', open: 'BUKA', copy: 'SALIN', copied: 'TERSALIN',
        back: 'Kembali ke detail proyek', hint: 'Lihat QR code proyek', noqr: 'QR BELUM TERSEDIA', qrAlt: 'QR code',
    },
    en: {
        chip: '// ACCESS POINT', sub: 'SCAN QR CODE', open: 'OPEN', copy: 'COPY', copied: 'COPIED',
        back: 'Back to project details', hint: 'Show project QR code', noqr: 'QR NOT AVAILABLE', qrAlt: 'QR code',
    },
};
const T = () => TXT[(root.lang || 'id').toLowerCase().startsWith('en') ? 'en' : 'id'];

/* ---- Ikon ---- */
const ICON = {
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
};

/* =====================================================
   MODE RINGAN (HP kentang)
   ===================================================== */
const LITE_KEY = 'pj-lite';
const FPS_MIN = 34;                                   // di bawah ini dianggap patah-patah

const store = {
    get() { try { return localStorage.getItem(LITE_KEY); } catch { return null; } },
    set(v) { try { localStorage.setItem(LITE_KEY, v); } catch { /* abaikan */ } },
};

const isLite = () => root.classList.contains('pj-lite');

const applyLite = (on, persist = false) => {
    root.classList.toggle('pj-lite', on);
    if (persist && on) store.set('1');
};

const isWeakDevice = () => {
    const n = navigator;
    const mem = n.deviceMemory || 0;                  // 0 = tidak diketahui (Safari/Firefox)
    const cores = n.hardwareConcurrency || 0;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const conn = n.connection || n.mozConnection || n.webkitConnection || {};

    if (conn.saveData) return true;
    if (mem && mem <= 3) return true;
    if (coarse && mem && mem <= 4) return true;
    if (coarse && cores && cores <= 4) return true;

    // kalau perf.js proyek ini sudah menandai perangkat lemah lewat class di <html>
    return ['lite', 'perf-lite', 'is-lite', 'low-end', 'lowend'].some((c) => root.classList.contains(c));
};

let autoCheck = true;                                 // false kalau dipaksa lewat ?lite=0 / tersimpan "0"

const initLite = () => {
    let q = null;
    try { q = new URLSearchParams(location.search).get('lite'); } catch { /* abaikan */ }

    if (q === '1') { store.set('1'); applyLite(true); return; }
    if (q === '0') { store.set('0'); autoCheck = false; applyLite(false); return; }

    const saved = store.get();
    if (saved === '1') { applyLite(true); return; }
    if (saved === '0') { autoCheck = false; applyLite(false); return; }

    if (isWeakDevice()) applyLite(true);
};

/* Ukur FPS rata-rata selama `ms` milidetik. hidden = true kalau tab sempat tidak aktif (hasil diabaikan). */
const measureFps = (ms) => new Promise((resolve) => {
    let frames = 0;
    let t0 = 0;
    let hidden = document.hidden;

    const tick = (t) => {
        if (document.hidden) hidden = true;
        if (!t0) t0 = t;
        frames++;

        if (t - t0 >= ms) resolve({ fps: ((frames - 1) / (t - t0)) * 1000, hidden });
        else requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
});

const judgeFps = (ms) => {
    if (!autoCheck || isLite() || reduceMotion) return;

    measureFps(ms).then(({ fps, hidden }) => {
        if (hidden || !autoCheck || isLite()) return;
        if (fps < FPS_MIN) {
            applyLite(true, true);
            console.info(`[project-flip] FPS ${fps.toFixed(0)} < ${FPS_MIN}: mode ringan dinyalakan`);
        }
    });
};

/* Ukur sekali saat section Projects pertama kali terlihat, sebelum pengunjung mencoba flip */
const probeWhenVisible = () => {
    if (!autoCheck || isLite() || reduceMotion || !('IntersectionObserver' in window)) return;

    const section = $('#projects');
    if (!section) return;

    const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setTimeout(() => judgeFps(700), 700);         // tunggu animasi masuk (reveal) selesai
    }, { threshold: 0.15 });

    io.observe(section);
};

/* Lama putaran (ms) dibaca dari CSS (--pj-dur) supaya selalu cocok dengan animasi */
const flipDuration = () => {
    const v = getComputedStyle(root).getPropertyValue('--pj-dur').trim();
    const n = parseFloat(v);
    if (!n) return 1300;
    return /ms$/.test(v) ? n : n * 1000;
};

/* ---- Util ---- */
const findLink = (card) => {
    const links = $$('a[href]', card).filter((a) => !a.closest('.pj-hint'));
    return links.find((a) => /^https?:/i.test(a.getAttribute('href'))) || links[0] || null;
};

const safeHost = (url) => {
    try { return new URL(url, location.href).host; } catch { return ''; }
};

const resolveQR = (card, title, href) => {
    if (card.dataset.qr) {
        return { src: card.dataset.qr, url: card.dataset.qrUrl || href, size: Number(card.dataset.qrSize) || 0 };
    }
    return QR_LIST.find((q) => (href && q.host.test(safeHost(href))) || q.title.test(title)) || null;
};

const copyText = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
        document.body.appendChild(area);
        area.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch { /* abaikan */ }
        area.remove();
        return ok;
    }
};

/* ---- Bangun sisi belakang ---- */
const buildBack = () => {
    const back = document.createElement('div');
    back.className = 'pj-back';
    back.setAttribute('role', 'group');
    back.setAttribute('aria-hidden', 'true');
    back.inert = true;
    back.innerHTML = `
        <i class="pj-grid" aria-hidden="true"></i>
        <i class="pj-hatch" aria-hidden="true"></i>
        <i class="pj-c pj-c-tl"></i><i class="pj-c pj-c-tr"></i><i class="pj-c pj-c-bl"></i><i class="pj-c pj-c-br"></i>
        <div class="pj-b-in">
            <div class="pj-b-top">
                <span class="pj-chip"><i></i><b data-k="chip"></b></span>
                <button type="button" class="pj-b-back" data-k="back">${ICON.back}</button>
            </div>
            <h3 class="pj-b-title"></h3>
            <p class="pj-b-sub" data-k="sub"></p>
            <div class="pj-qr">
                <i class="pj-qr-c pj-qr-c-a"></i><i class="pj-qr-c pj-qr-c-b"></i>
                <i class="pj-qr-c pj-qr-c-c"></i><i class="pj-qr-c pj-qr-c-d"></i>
                <div class="pj-qr-tile">
                    <img alt="" draggable="false" decoding="async" width="150" height="150">
                    <i class="pj-laser" aria-hidden="true"></i>
                </div>
            </div>
            <div class="pj-noqr" hidden>${ICON.qr}<span data-k="noqr"></span></div>
            <div class="pj-host">${ICON.link}<span></span></div>
            <div class="pj-b-actions">
                <a class="pj-btn pj-btn-solid" target="_blank" rel="noopener noreferrer">${ICON.open}<span data-k="open"></span></a>
                <button type="button" class="pj-btn pj-btn-ghost" data-k="copy">${ICON.copy}<span></span></button>
            </div>
        </div>
        <i class="pj-shade" aria-hidden="true"></i>
        <i class="pj-gloss" aria-hidden="true"></i>`;
    return back;
};

/* ---- Satu kartu ---- */
const flippers = [];
let fpsWatched = false;                               // pengukuran FPS saat putaran pertama, sekali saja

const setupCard = (card) => {
    const parent = card.parentElement;
    if (!parent) return;

    parent.classList.add('pj-stage');
    if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';

    const cs = getComputedStyle(card);
    if (cs.position === 'static') card.style.position = 'relative';
    card.classList.add('pj-card');
    card.style.setProperty('--pj-r', cs.borderTopLeftRadius && cs.borderTopLeftRadius !== '0px' ? cs.borderTopLeftRadius : '16px');

    const back = buildBack();
    const shadow = document.createElement('i');
    const edge = document.createElement('i');
    shadow.className = 'pj-shadow';
    edge.className = 'pj-edge';
    shadow.setAttribute('aria-hidden', 'true');
    edge.setAttribute('aria-hidden', 'true');

    parent.insertBefore(shadow, card);
    parent.insertBefore(back, card);
    parent.insertBefore(edge, card);

    ['pj-shade', 'pj-gloss'].forEach((cls) => {
        const layer = document.createElement('i');
        layer.className = cls;
        layer.setAttribute('aria-hidden', 'true');
        card.appendChild(layer);
    });

    const hint = document.createElement('button');
    hint.type = 'button';
    hint.className = 'pj-hint';
    hint.innerHTML = ICON.qr;
    card.appendChild(hint);

    const q = (k) => $(`[data-k="${k}"]`, back);
    const state = { card, back, parent, hint, flipped: false, busy: false, url: '', timer: 0, set: null, fill: null };
    flippers.push(state);

    /* Posisikan sisi belakang tepat di atas kartu */
    const place = () => {
        const x = card.offsetLeft, y = card.offsetTop, w = card.offsetWidth, h = card.offsetHeight;
        const r = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 16;

        back.style.left = x + 'px';
        back.style.top = y + 'px';
        back.style.width = w + 'px';
        back.style.height = h + 'px';

        // bayangan di lantai, tepat di bawah kartu
        shadow.style.left = x + 'px';
        shadow.style.top = (y + h - 26) + 'px';
        shadow.style.width = w + 'px';
        shadow.style.height = '54px';

        // sisi tipis kartu di tengah
        edge.style.left = (x + w / 2 - 3.5) + 'px';
        edge.style.top = (y + r * 0.6) + 'px';
        edge.style.height = (h - r * 1.2) + 'px';
    };
    state.place = place;
    place();

    /* Hitung ulang paling banyak sekali per frame (hemat di HP saat address bar naik-turun) */
    let placeRaf = 0;
    const schedulePlace = () => {
        if (placeRaf) return;
        placeRaf = requestAnimationFrame(() => { placeRaf = 0; place(); });
    };

    if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(schedulePlace);
        ro.observe(card);
        ro.observe(parent);
    }
    window.addEventListener('resize', schedulePlace, { passive: true });
    window.addEventListener('load', schedulePlace);

    /* Isi konten sisi belakang (dibaca ulang tiap membalik agar ikut bahasa) */
    const fill = () => {
        const t = T();
        const title = ($('h3, h2', card)?.textContent || 'Project').trim();
        const link = findLink(card);
        const href = link ? link.href : '';
        const qr = resolveQR(card, title, href);
        const url = (qr && qr.url) || href;

        state.url = url;

        $('.pj-b-title', back).textContent = title;
        q('chip').textContent = t.chip;
        q('sub').textContent = t.sub;
        q('noqr').textContent = t.noqr;
        q('open').textContent = t.open;
        $('span', q('copy')).textContent = t.copy;
        q('back').setAttribute('aria-label', t.back);
        back.setAttribute('aria-label', `${t.qrAlt} — ${title}`);
        hint.setAttribute('aria-label', t.hint);
        hint.title = t.hint;

        const img = $('.pj-qr-tile img', back);
        const wrap = $('.pj-qr', back);
        const noqr = $('.pj-noqr', back);

        if (qr) {
            if (img.getAttribute('src') !== qr.src) img.src = qr.src;
            img.alt = `${t.qrAlt} ${title}`;
            back.style.setProperty('--qr', (qr.size || 150) + 'px');
            wrap.hidden = false;
            noqr.hidden = true;
        } else {
            wrap.hidden = true;
            noqr.hidden = false;
        }

        const host = $('.pj-host', back);
        host.hidden = !url;
        $('span', host).textContent = safeHost(url);

        const open = $('.pj-btn-solid', back);
        open.hidden = !url;
        if (url) open.href = url;

        const copy = q('copy');
        copy.hidden = !url;
        copy.classList.remove('is-done');
        $('span', copy).textContent = t.copy;

        const tile = $('.pj-qr-tile', back);
        if (tile) tile.style.setProperty('--pj-tile-h', tile.offsetHeight + 'px');
    };
    state.fill = fill;

    hint.setAttribute('aria-label', T().hint);
    hint.title = T().hint;

    /* Balik kartu — animasi fisik (terangkat, berputar, mendarat membal) */
    const moving = [card, back, shadow, edge];

    const setFlipped = (on, focus = true) => {
        if (state.flipped === on || state.busy) return;

        if (on) {
            flippers.forEach((o) => o !== state && o.set && o.set(false, false));   // hanya satu kartu terbuka
        }

        state.busy = true;
        state.flipped = on;
        place();

        parent.style.perspectiveOrigin =
            `${card.offsetLeft + card.offsetWidth / 2}px ${card.offsetTop + card.offsetHeight / 2}px`;

        if (on) fill();

        // tanpa animasi kalau reduce motion atau browser belum mengenal properti `rotate`
        const animate = !reduceMotion && canRotate;
        const duration = animate ? flipDuration() : 0;

        // mulai ulang animasi dari awal
        moving.forEach((el) => el.classList.remove('pj-go-fwd', 'pj-go-rev'));
        void card.offsetWidth;

        card.classList.toggle('is-flipped', on);
        back.classList.toggle('is-flipped', on);

        card.inert = on;
        back.inert = !on;
        card.setAttribute('aria-hidden', String(on));
        back.setAttribute('aria-hidden', String(!on));

        if (animate) {
            moving.forEach((el) => el.classList.add(on ? 'pj-go-fwd' : 'pj-go-rev'));

            // putaran pertama: kalau terasa patah-patah, kartu berikutnya memakai mode ringan
            if (!fpsWatched && autoCheck && !isLite()) {
                fpsWatched = true;
                judgeFps(Math.max(400, duration - 100));
            }
        }

        clearTimeout(state.timer);
        state.timer = setTimeout(() => {
            moving.forEach((el) => el.classList.remove('pj-go-fwd', 'pj-go-rev'));
            state.busy = false;

            if (focus) (on ? q('back') : hint).focus({ preventScroll: true });
        }, duration);
    };
    state.set = setFlipped;

    /* Klik */
    card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;       // link "Buka website" tetap berfungsi
        if (window.getSelection && String(window.getSelection())) return;
        setFlipped(true);
    });

    hint.addEventListener('click', (e) => {
        e.stopPropagation();
        setFlipped(true);
    });

    back.addEventListener('click', (e) => {
        if (e.target.closest('a, .pj-btn')) return;
        setFlipped(false);
    });

    q('back').addEventListener('click', (e) => {
        e.stopPropagation();
        setFlipped(false);
    });

    q('copy').addEventListener('click', async (e) => {
        e.stopPropagation();
        const btn = e.currentTarget;
        if (!state.url) return;

        if (await copyText(state.url)) {
            btn.classList.add('is-done');
            $('span', btn).textContent = T().copied;
            setTimeout(() => {
                btn.classList.remove('is-done');
                $('span', btn).textContent = T().copy;
            }, 1800);
        }
    });
};

/* ---- Mulai ---- */
const findCards = () => {
    const ok = (card) => card
        && !card.classList.contains('pj-card')            // jangan pasang dua kali (mis. HMR)
        && card.querySelector('img')
        && card.querySelector('a[href]')
        && !card.parentElement.closest('.glass');

    /* 1) Cara utama: kartu .glass di dalam #projects */
    let cards = $$('#projects .glass').filter(ok);

    /* 2) Cadangan: cari lewat gambar project, naik ke kartu terdekat */
    if (!cards.length) {
        cards = [...new Set($$('#projects img').map((img) => img.closest('.glass, article, li, [class*="card"]')))].filter(ok);
    }

    return cards;
};

const init = () => {
    if (window.__pjFlipReady) return;
    window.__pjFlipReady = true;

    initLite();

    const cards = findCards();

    console.info(`[project-flip] kartu project ditemukan: ${cards.length} | mode ringan: ${isLite() ? 'ya' : 'tidak'}`);

    cards.forEach(setupCard);
    probeWhenVisible();

    /* Escape menutup kartu yang terbuka */
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;

        const open = flippers.find((f) => f.flipped);
        if (open) open.set(false);
    });

    /* Ganti bahasa ID/EN saat kartu sedang terbuka: isi sisi belakang ikut berganti */
    new MutationObserver(() => {
        flippers.forEach((f) => { if (f.flipped && f.fill) f.fill(); });
    }).observe(root, { attributes: true, attributeFilter: ['lang'] });
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();