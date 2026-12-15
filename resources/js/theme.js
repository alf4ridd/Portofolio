/* ===== THEME SWITCHER — Merah Seram / Hijau Matrix =====
 * Pemilih tema ada di dalam panel hamburger (lihat navbar.blade.php: [data-theme-set]).
 * Tema disimpan di localStorage dan dipasang ke <html data-theme="red|green">.
 * Pintasan keyboard: tekan T untuk berganti cepat.
 */
import '../css/theme-picker.css';

const KEY = 'hx-theme';
const LEGACY_KEY = 'af-theme';      // kunci dari versi sementara, dibaca sekali sebagai cadangan
const DEFAULT = 'red';
const THEMES = {
    red:   { label: 'Merah Seram',  meta: '#0d0002' },
    green: { label: 'Hijau Matrix', meta: '#000803' },
};
const ORDER = Object.keys(THEMES);

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const read = () => {
    try {
        for (const k of [KEY, LEGACY_KEY]) {
            const v = localStorage.getItem(k);
            if (THEMES[v]) return v;
        }
    } catch {}
    return DEFAULT;
};
const save = (v) => { try { localStorage.setItem(KEY, v); } catch {} };

let current = read();
let fadeTimer = 0;

/* ---- <meta name="theme-color"> ikut berganti (warna bar browser di HP) ---- */
let metaEl = document.querySelector('meta[name="theme-color"]');
if (!metaEl) {
    metaEl = document.createElement('meta');
    metaEl.name = 'theme-color';
    document.head.appendChild(metaEl);
}

/* ---- Sinkron tampilan pilihan di panel ---- */
function syncUI() {
    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
        const on = btn.dataset.themeSet === current;
        btn.setAttribute('aria-checked', String(on));
        btn.tabIndex = on ? 0 : -1;               // roving tabindex untuk radiogroup
    });
}

/* ---- Pengumuman untuk pembaca layar ---- */
function announce(name) {
    const live = document.getElementById('hx-tp-live');
    if (live) live.textContent = `Tema ${THEMES[name].label} aktif`;
}

/* ---- Terapkan tema ---- */
export function setTheme(name, { persist = true, animate = true, say = true } = {}) {
    if (!THEMES[name]) name = DEFAULT;

    if (animate && !reduceMotion && name !== root.dataset.theme) {
        root.classList.add('hx-theming');
        clearTimeout(fadeTimer);
        fadeTimer = setTimeout(() => root.classList.remove('hx-theming'), 700);
    }

    current = name;
    root.dataset.theme = name;
    metaEl.content = THEMES[name].meta;
    if (persist) save(name);

    syncUI();
    if (say) announce(name);

    window.dispatchEvent(new CustomEvent('hx-themechange', { detail: { theme: name } }));
}

export const getTheme = () => current;

/* ---- Event ---- */
document.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-theme-set]');
    if (btn) setTheme(btn.dataset.themeSet);
});

document.addEventListener('keydown', (e) => {
    /* Navigasi panah di dalam radiogroup */
    const radio = e.target.closest?.('[data-theme-set]');
    if (radio) {
        const i = ORDER.indexOf(radio.dataset.themeSet);
        let n = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % ORDER.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + ORDER.length) % ORDER.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = ORDER.length - 1;

        if (n >= 0) {
            e.preventDefault();
            setTheme(ORDER[n]);
            document.querySelector(`[data-theme-set="${ORDER[n]}"]`)?.focus();
            return;
        }
    }

    /* T = ganti tema (diabaikan saat mengetik di form) */
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = ['input', 'textarea', 'select'].includes(tag) || e.target.isContentEditable;
    if (!typing && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 't') {
        setTheme(current === 'red' ? 'green' : 'red');
    }
});

/* Sinkron antar tab */
window.addEventListener('storage', (e) => {
    if (e.key === KEY && THEMES[e.newValue]) setTheme(e.newValue, { persist: false, say: false });
});

/* ---- Mulai ---- */
setTheme(current, { persist: false, animate: false, say: false });   // pasang tema tersimpan segera

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', syncUI);
else syncUI();

window.hxTheme = { get: getTheme, set: setTheme };