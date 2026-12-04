/*
 * photo.js: foto profil di kotak "AF" (section ABOUT) dengan efek putar balik 3D.
 * Foto dibaca dari resources/images/. Nama yang mengandung "bw", "filter", "gray" atau "hitam"
 * jadi sisi FILTER, sisanya sisi ASLI. Pakai import.meta.glob, jadi foto hilang tidak mematikan JS lain.
 */
const DEFAULT_FILTER = false;   // true = halaman dibuka di sisi berfilter
const POSITION = '50% 22%';     // posisi wajah di kotak
const DURATION = 950;           // lama putaran (ms)

const found = import.meta.glob('../images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
    eager: true, query: '?url', import: 'default',
});
const entries = Object.entries(found);
const isBw = ([p]) => /bw|filter|gray|grey|hitam|mono/i.test(p);
const bw = entries.find(isBw)?.[1];
const color = entries.find((e) => !isBw(e))?.[1] || bw;
const filtered = bw || color;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const css = `
.pf-stage{position:absolute;inset:0;border-radius:inherit;cursor:pointer;transform-style:preserve-3d;will-change:transform}
.pf-face{position:absolute;inset:0;border-radius:inherit;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#000}
.pf-face.pf-back{transform:rotateY(180deg)}
.pf-face img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${POSITION};display:block;user-select:none;-webkit-user-drag:none}
.pf-face::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top,rgba(0,0,0,.55),transparent 35%)}
.pf-flash{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;opacity:0;
  box-shadow:inset 0 0 40px 6px rgba(0,255,65,.7);background:linear-gradient(100deg,transparent 35%,rgba(0,255,65,.25) 50%,transparent 65%)}
.pf-ctrl{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;border:1px solid rgba(0,255,65,.55);background:rgba(0,0,0,.7);backdrop-filter:blur(4px);font:600 11px/1 'JetBrains Mono',monospace;letter-spacing:.12em;z-index:3}
.pf-ctrl button{all:unset;cursor:pointer;padding:8px 12px;color:#7dffa0;transition:background .2s,color .2s}
.pf-ctrl button[aria-pressed="true"]{background:#00ff41;color:#001a07}
.pf-ctrl button:focus-visible{outline:2px solid #00ff41;outline-offset:2px}
`;

function findBox() {
    const about = document.getElementById('about');
    if (!about) return null;
    const hits = [...about.querySelectorAll('*')].filter((el) => el.textContent.trim() === 'AF');
    const leaf = hits[hits.length - 1];
    if (!leaf) return null;
    let el = leaf;
    while (el && el !== about) {
        const r = el.getBoundingClientRect();
        if (r.width >= 200 && r.height >= 260) return el;
        el = el.parentElement;
    }
    return leaf.parentElement;
}

function init() {
    if (!color) { console.warn('[foto] Tidak ada gambar di resources/images/.'); return; }
    const box = findBox();
    if (!box) { console.warn('[foto] Kotak "AF" tidak ditemukan di section #about.'); return; }
    if (box.querySelector('.pf-stage')) return;

    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    [...box.children].forEach((c) => { c.style.display = 'none'; });
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    box.style.overflow = 'visible';

    const en = document.documentElement.lang === 'en';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;border-radius:inherit;perspective:1100px';
    wrap.innerHTML = `
        <div class="pf-stage">
            <div class="pf-face pf-front"><img src="${color}" alt="Alfarid Fefrian" draggable="false"></div>
            <div class="pf-face pf-back"><img src="${filtered}" alt="Alfarid Fefrian (filter)" draggable="false"></div>
        </div>
        <i class="pf-flash" aria-hidden="true"></i>
        <div class="pf-ctrl" role="group" aria-label="Pilihan foto">
            <button type="button" data-m="orig" aria-pressed="true">${en ? 'ORIGINAL' : 'ASLI'}</button>
            <button type="button" data-m="filter" aria-pressed="false">FILTER</button>
        </div>`;
    box.appendChild(wrap);

    const stage = wrap.querySelector('.pf-stage');
    const flash = wrap.querySelector('.pf-flash');
    const btns = [...wrap.querySelectorAll('.pf-ctrl button')];
    let on = false, anim = null;

    const set = (v, instant = false) => {
        if (v === on && !instant) return;
        const from = on ? 180 : 0, to = v ? 180 : 0;
        on = v;
        btns.forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.m === 'filter') === on)));
        try { localStorage.setItem('af-photo', on ? 'filter' : 'orig'); } catch {}
        anim?.cancel();
        stage.style.transform = `rotateY(${to}deg)`;
        if (instant || reduce || !stage.animate) return;
        const dir = to > from ? 1 : -1;
        anim = stage.animate([
            { transform: `rotateY(${from}deg) scale(1)` },
            { transform: `rotateY(${from + dir * 90}deg) scale(1.08)`, offset: .5 },
            { transform: `rotateY(${to}deg) scale(1)` },
        ], { duration: DURATION, easing: 'cubic-bezier(.6,0,.25,1)' });
        flash.animate([{ opacity: 0 }, { opacity: 1, offset: .5 }, { opacity: 0 }], { duration: DURATION });
    };

    btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); set(b.dataset.m === 'filter'); }));
    stage.addEventListener('click', () => set(!on));

    let saved = DEFAULT_FILTER;
    try { const s = localStorage.getItem('af-photo'); if (s) saved = s === 'filter'; } catch {}
    if (saved) set(true, true);

    // Tilt 3D halus mengikuti kursor (hanya mouse)
    if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        box.addEventListener('pointermove', (e) => {
            const r = box.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
            box.style.transition = 'transform .08s linear';
            box.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
        });
        box.addEventListener('pointerleave', () => {
            box.style.transition = 'transform .5s ease';
            box.style.transform = '';
        });
    }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();