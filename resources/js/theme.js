/* ===== THEME SWITCHER — Merah Seram / Hijau Matrix =====
 * Membuat tombol palet + panel pilihan sendiri (tidak perlu mengubah Blade).
 * Tema disimpan di localStorage dan dipasang ke <html data-theme="red|green">.
 * Pintasan keyboard: tekan T untuk berganti cepat.
 */
const KEY = 'hx-theme';
const DEFAULT = 'red';
const THEMES = {
    red:   { label: 'Merah Seram',  color: '#d4141f', meta: '#0d0002' },
    green: { label: 'Hijau Matrix', color: '#00ff55', meta: '#000803' },
};

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const read = () => {
    try { const v = localStorage.getItem(KEY); return THEMES[v] ? v : DEFAULT; }
    catch { return DEFAULT; }
};
const save = (v) => { try { localStorage.setItem(KEY, v); } catch {} };

let current = read();
let wrap, btn, panel, opts = [];

/* ---- <meta name="theme-color"> ikut berganti (warna bar browser di HP) ---- */
let metaEl = document.querySelector('meta[name="theme-color"]');
if (!metaEl) {
    metaEl = document.createElement('meta');
    metaEl.name = 'theme-color';
    document.head.appendChild(metaEl);
}

/* ---- Terapkan tema ---- */
function apply(name, { persist = true, animate = true } = {}) {
    if (!THEMES[name]) name = DEFAULT;

    if (animate && !reduceMotion && name !== root.dataset.theme) {
        root.classList.add('hx-theming');
        clearTimeout(apply._t);
        apply._t = setTimeout(() => root.classList.remove('hx-theming'), 700);
    }

    current = name;
    root.dataset.theme = name;
    metaEl.content = THEMES[name].meta;
    if (persist) save(name);
    syncUI();
    window.dispatchEvent(new CustomEvent('hx-themechange', { detail: { theme: name } }));
}

/* ---- Sinkron tampilan panel ---- */
function syncUI() {
    opts.forEach((o) => {
        const on = o.dataset.themeOpt === current;
        o.setAttribute('aria-checked', String(on));
        o.tabIndex = on ? 0 : -1;
    });
}

const isOpen = () => !!wrap && wrap.classList.contains('is-open');

function setOpen(open, refocus = false) {
    if (!wrap) return;
    wrap.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    panel.inert = !open;
    if (open) opts.find((o) => o.dataset.themeOpt === current)?.focus({ preventScroll: true });
    else if (refocus) btn.focus({ preventScroll: true });
}

/* ---- Bangun UI ---- */
function build() {
    if (document.getElementById('hx-theme-btn')) return;   // jangan dobel

    wrap = document.createElement('div');
    wrap.className = 'hx-theme';
    wrap.innerHTML = `
      <button class="hx-theme-btn" id="hx-theme-btn" type="button"
              aria-haspopup="true" aria-expanded="false" aria-controls="hx-theme-panel"
              aria-label="Ganti tema warna" title="Ganti tema (T)">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.7-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/>
          <circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.8" r="1"/>
        </svg>
      </button>
      <div class="hx-theme-panel" id="hx-theme-panel" role="radiogroup" aria-label="Pilih tema warna">
        <p class="hx-theme-title">// THEME</p>
        ${Object.entries(THEMES).map(([k, v]) => `
          <button type="button" class="hx-theme-opt" role="radio" data-theme-opt="${k}" aria-checked="false">
            <span class="hx-swatch" style="background:${v.color};--c:${v.color}"></span>
            ${v.label}<small></small>
          </button>`).join('')}
        <p class="hx-theme-hint">Tekan <kbd>T</kbd> untuk ganti cepat.<br>Pilihan tersimpan otomatis.</p>
      </div>`;
    document.body.appendChild(wrap);

    btn = wrap.querySelector('#hx-theme-btn');
    panel = wrap.querySelector('#hx-theme-panel');
    opts = [...wrap.querySelectorAll('.hx-theme-opt')];

    btn.addEventListener('click', () => setOpen(!isOpen()));

    opts.forEach((o) => o.addEventListener('click', () => {
        apply(o.dataset.themeOpt);
        setOpen(false, true);
    }));

    /* Navigasi keyboard di dalam panel */
    panel.addEventListener('keydown', (e) => {
        const i = opts.indexOf(document.activeElement);
        if (i < 0) return;
        let n = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % opts.length;
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + opts.length) % opts.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = opts.length - 1;
        if (n !== null) { e.preventDefault(); opts[n].focus(); }
    });

    panel.inert = true;
    syncUI();
}

/* ---- Event global ---- */
document.addEventListener('pointerdown', (e) => {
    if (isOpen() && !wrap.contains(e.target)) setOpen(false);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { setOpen(false, true); return; }

    /* T = ganti tema (diabaikan saat mengetik di form) */
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = ['input', 'textarea', 'select'].includes(tag) || e.target.isContentEditable;
    if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 't') {
        apply(current === 'red' ? 'green' : 'red');
    }
});

/* Sinkron antar tab */
window.addEventListener('storage', (e) => {
    if (e.key === KEY && THEMES[e.newValue]) apply(e.newValue, { persist: false });
});

/* ---- Mulai ---- */
apply(current, { persist: false, animate: false });   // pasang tema tersimpan segera

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
else build();