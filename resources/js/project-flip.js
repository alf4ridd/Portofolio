/*
 * project-flip.js — klik kartu project, kartu berputar 3D dan menampilkan QR code di sisi belakang.
 * Tidak perlu mengubah Blade: kartu dicari otomatis di #projects (.glass yang berisi gambar + link).
 *
 * QR code: file gambar di resources/images/barcode.gif (berisi https://sidesa.tefa-bcs.org).
 * Project lain bisa diberi QR sendiri lewat atribut pada kartu: data-qr="/path/qr.png" data-qr-url="https://..."
 */
import '../css/project-flip.css';
import qrSidesa from '../images/barcode.gif';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Daftar QR yang tersedia ---- */
const QR_LIST = [
    {
        title: /sidesa/i,
        host: /(^|\.)sidesa\.tefa-bcs\.org$/i,
        src: qrSidesa,
        url: 'https://sidesa.tefa-bcs.org',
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
        return { src: card.dataset.qr, url: card.dataset.qrUrl || href };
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
        try { ok = document.execCommand('copy'); } catch {}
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
                    <img alt="" draggable="false" width="150" height="150">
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
    const state = { card, back, parent, hint, flipped: false, busy: false, url: '', timer: 0 };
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

    if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(place);
        ro.observe(card);
        ro.observe(parent);
    }
    window.addEventListener('resize', place);
    window.addEventListener('load', place);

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
            img.src = qr.src;
            img.alt = `${t.qrAlt} ${title}`;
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

    hint.setAttribute('aria-label', T().hint);
    hint.title = T().hint;

    /* Balik kartu — animasi fisik (terangkat, berputar, mendarat membal) */
    const DURATION = 1300;                        // samakan dengan --pj-dur di CSS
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

        // mulai ulang animasi dari awal
        moving.forEach((el) => el.classList.remove('pj-go-fwd', 'pj-go-rev'));
        void card.offsetWidth;

        card.classList.toggle('is-flipped', on);
        back.classList.toggle('is-flipped', on);

        card.inert = on;
        back.inert = !on;
        card.setAttribute('aria-hidden', String(on));
        back.setAttribute('aria-hidden', String(!on));

        if (!reduceMotion) {
            moving.forEach((el) => el.classList.add(on ? 'pj-go-fwd' : 'pj-go-rev'));
        }

        clearTimeout(state.timer);
        state.timer = setTimeout(() => {
            moving.forEach((el) => el.classList.remove('pj-go-fwd', 'pj-go-rev'));
            state.busy = false;

            if (focus) (on ? q('back') : hint).focus({ preventScroll: true });
        }, reduceMotion ? 0 : DURATION);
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
    const ok = (card) => card && card.querySelector('img') && card.querySelector('a[href]') && !card.parentElement.closest('.glass');

    /* 1) Cara utama: kartu .glass di dalam #projects */
    let cards = $$('#projects .glass').filter(ok);

    /* 2) Cadangan: cari lewat gambar project, naik ke kartu terdekat */
    if (!cards.length) {
        cards = [...new Set($$('#projects img').map((img) => img.closest('.glass, article, li, [class*="card"]')))].filter(ok);
    }

    return cards;
};

const init = () => {
    const cards = findCards();

    console.info(`[project-flip] kartu project ditemukan: ${cards.length}`);

    cards.forEach(setupCard);

    /* Escape menutup kartu yang terbuka */
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;

        const open = flippers.find((f) => f.flipped);
        if (open) open.set(false);
    });
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();