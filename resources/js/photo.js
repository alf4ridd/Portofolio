/*
 * photo.js: foto profil di kotak "AF" (section ABOUT) dengan efek putar balik 3D.
 * Foto dibaca dari resources/images/. Nama yang mengandung "bw", "filter", "gray" atau "hitam"
 * jadi sisi FILTER, sisanya sisi ASLI. Sisi MERAH dibuat otomatis dari foto ASLI
 * (latar biru diganti merah), jadi tidak perlu file foto tambahan.
 */
const DEFAULT_MODE = 'orig';    // 'orig', 'filter', atau 'merah'
const POSITION = '50% 22%';     // posisi wajah di kotak
const DURATION = 950;           // lama putaran (ms)
const MERAH = [205, 22, 32];    // warna latar merah (R, G, B)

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
.pf-ctrl{--n:3;--i:0;position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:grid;grid-template-columns:repeat(var(--n),76px);padding:4px;border-radius:999px;background:rgba(14,16,15,.82);border:1px solid rgba(255,255,255,.14);box-shadow:0 8px 22px rgba(0,0,0,.4);backdrop-filter:blur(8px);font:700 11px/1 'JetBrains Mono',monospace;letter-spacing:.08em;z-index:3}
.pf-ctrl::before{content:"";position:absolute;top:4px;bottom:4px;left:4px;width:76px;border-radius:999px;background:#f4efe3;box-shadow:0 2px 6px rgba(0,0,0,.35);transform:translateX(calc(var(--i) * 100%));transition:transform .38s cubic-bezier(.34,1.3,.5,1),background-color .3s}
.pf-ctrl[data-aktif="merah"]::before{background:#c81e27}
.pf-ctrl button{all:unset;box-sizing:border-box;position:relative;display:flex;align-items:center;justify-content:center;min-height:32px;cursor:pointer;border-radius:999px;color:rgba(255,255,255,.7);transition:color .25s,transform .15s}
.pf-ctrl button:hover{color:#fff}
.pf-ctrl button:active{transform:scale(.94)}
.pf-ctrl button[aria-pressed="true"]{color:#111}
.pf-ctrl button[data-m="merah"][aria-pressed="true"]{color:#fff}
.pf-ctrl button:focus-visible{outline:2px solid #fff;outline-offset:1px}
@media (max-width:360px){.pf-ctrl{grid-template-columns:repeat(var(--n),68px)}.pf-ctrl::before{width:68px}}
@media (prefers-reduced-motion:reduce){.pf-ctrl::before{transition:none}}
`;

/* Ganti piksel biru dengan merah; wajah, rambut, dan kemeja tidak berubah */
function buatMerah(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';   // perlu saat npm run dev (beda port)
        img.onload = () => {
            const c = document.createElement('canvas');
            c.width = img.naturalWidth;
            c.height = img.naturalHeight;
            const g = c.getContext('2d');
            g.drawImage(img, 0, 0);
            const data = g.getImageData(0, 0, c.width, c.height);
            const d = data.data;
            for (let i = 0; i < d.length; i += 4) {
                const r = d[i], h = d[i + 1], b = d[i + 2];
                const k = Math.max(0, Math.min(1, (b - Math.max(r, h) - 15) / 50));
                if (!k) continue;
                const t = Math.min(1.15, b / 210);   // terang-gelap latar dipertahankan
                d[i] = r + (MERAH[0] * t - r) * k;
                d[i + 1] = h + (MERAH[1] * t - h) * k;
                d[i + 2] = b + (MERAH[2] * t - b) * k;
            }
            g.putImageData(data, 0, 0);
            resolve(c.toDataURL('image/jpeg', .92));
        };
        img.onerror = reject;
        img.src = src + (src.includes('?') ? '&' : '?') + 'merah';
    });
}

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
            <div class="pf-face pf-back"><img src="${filtered}" alt="Alfarid Fefrian" draggable="false"></div>
        </div>
        <i class="pf-flash" aria-hidden="true"></i>
        <div class="pf-ctrl" role="group" aria-label="Pilihan foto">
            <button type="button" data-m="orig" aria-pressed="true">${en ? 'ORIGINAL' : 'ASLI'}</button>
            <button type="button" data-m="filter" aria-pressed="false">FILTER</button>
            <button type="button" data-m="merah" aria-pressed="false">${en ? 'RED' : 'MERAH'}</button>
        </div>`;
    box.appendChild(wrap);

    const stage = wrap.querySelector('.pf-stage');
    const flash = wrap.querySelector('.pf-flash');
    const faces = [...wrap.querySelectorAll('.pf-face img')];
    const btns = [...wrap.querySelectorAll('.pf-ctrl button')];
    const src = { orig: color, filter: filtered, merah: null };
    const urutan = ['orig', 'filter', 'merah'];
    let mode = 'orig', angle = 0, anim = null;

    const set = (m, instant = false) => {
        if (m === mode || !src[m]) return;
        mode = m;
        btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === m)));
        const ctrl = btns[0].parentElement;
        ctrl.style.setProperty('--i', urutan.indexOf(m));
        ctrl.dataset.aktif = m;
        try { localStorage.setItem('af-photo', m); } catch {}

        // foto baru dipasang di sisi belakang, lalu kotak diputar setengah lingkaran
        const from = angle;
        angle += 180;
        faces[(angle / 180) % 2].src = src[m];
        anim?.cancel();
        stage.style.transform = `rotateY(${angle}deg)`;
        if (instant || reduce || !stage.animate) return;
        anim = stage.animate([
            { transform: `rotateY(${from}deg) scale(1)` },
            { transform: `rotateY(${from + 90}deg) scale(1.08)`, offset: .5 },
            { transform: `rotateY(${angle}deg) scale(1)` },
        ], { duration: DURATION, easing: 'cubic-bezier(.6,0,.25,1)' });
        flash.animate([{ opacity: 0 }, { opacity: 1, offset: .5 }, { opacity: 0 }], { duration: DURATION });
    };

    btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); set(b.dataset.m); }));
    stage.addEventListener('click', () => {
        let i = urutan.indexOf(mode);
        do { i = (i + 1) % urutan.length; } while (!src[urutan[i]]);
        set(urutan[i]);
    });

    let saved = DEFAULT_MODE;
    try { saved = localStorage.getItem('af-photo') || saved; } catch {}
    if (saved !== 'merah') set(saved, true);

    buatMerah(color)
        .then((url) => { src.merah = url; if (saved === 'merah') set('merah', true); })
        .catch(() => {
            console.warn('[foto] Foto merah gagal dibuat.');
            btns[2].style.display = 'none';
            btns[2].parentElement.style.setProperty('--n', 2);
        });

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