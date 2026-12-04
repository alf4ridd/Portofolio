/*
 * logo.js: logo emblem <AF /> (DARK CYBER) menggantikan logo lama di navbar.
 * - Vektor SVG inline (± 3 KB), transparan, tajam di semua layar, tanpa file gambar.
 * - Menggantikan isi elemen .hx-brand (navbar dan panel menu), tidak menambah logo baru.
 * - Klik logo = kembali ke HOME. Animasi: intro (digambar), pulse neon, scan, kilap metalik, hover glow.
 * Pasang: tambahkan  import './logo.js';  di baris atas resources/js/app.js
 */

const C = { black: '#020403', graphite: '#101713', gray: '#65716A', neon: '#00FF41', electric: '#00FF66' };

export const buildLogo = (u) => `<svg class="lg lg-pre" viewBox="0 0 240 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AF" focusable="false">
<defs>
<linearGradient id="lgM${u}" gradientUnits="userSpaceOnUse" x1="0" y1="26" x2="0" y2="63"><stop offset="0" stop-color="#dfe6e2"/><stop offset=".28" stop-color="#a3aea8"/><stop offset=".5" stop-color="${C.gray}"/><stop offset=".52" stop-color="#444e48"/><stop offset="1" stop-color="#232b26"/></linearGradient>
<linearGradient id="lgF${u}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="240" y2="0"><stop offset="0" stop-color="${C.gray}"/><stop offset=".5" stop-color="#3a443e"/><stop offset="1" stop-color="${C.gray}"/></linearGradient>
<linearGradient id="lgS${u}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="lgC${u}"><stop offset="0" stop-color="${C.neon}" stop-opacity="0"/><stop offset=".5" stop-color="${C.neon}" stop-opacity=".5"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></linearGradient>
<clipPath id="lgK${u}"><path d="M28 8H70L77 14H163L170 8H212L234 42L212 76H170L163 70H77L70 76H28L6 42Z"/></clipPath>
<mask id="lgL${u}" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="84"><g fill="none" stroke="#fff" stroke-width="6.5" stroke-linejoin="miter"><path d="M66 61L80 28H100V61M80 46H100"/><path d="M114 61V28H142M114 45H135"/><path d="M164 26L152 63"/></g></mask>
</defs>

<g class="lg-fade">
<path d="M28 8H70L77 14H163L170 8H212L234 42L212 76H170L163 70H77L70 76H28L6 42Z" fill="${C.black}" fill-opacity=".78"/>
<path d="M31 16H67L74 22H166L173 16H209L225 42L209 68H173L166 62H74L67 68H31L15 42Z" fill="#0a100d" fill-opacity=".92" stroke="${C.gray}" stroke-opacity=".45" stroke-width=".8"/>
<g fill="${C.electric}"><path d="M103 10L106 4H110L107 10Z"/><path d="M112 10L115 4H119L116 10Z"/><path d="M121 10L124 4H128L125 10Z"/><path d="M130 10L133 4H137L134 10Z"/>
<path d="M103 80L106 74H110L107 80Z"/><path d="M112 80L115 74H119L116 80Z"/><path d="M121 80L124 74H128L125 80Z"/><path d="M130 80L133 74H137L134 80Z"/></g>
<g fill="none" stroke="${C.neon}" stroke-opacity=".38" stroke-width=".8"><path d="M35 21H50L54 25M35 63H50L54 59M205 21H190L186 25M205 63H190L186 59"/><circle cx="35" cy="21" r="1.4"/><circle cx="35" cy="63" r="1.4"/><circle cx="205" cy="21" r="1.4"/><circle cx="205" cy="63" r="1.4"/></g>
</g>

<g class="lg-fade"><g class="lg-glow" fill="none" stroke="${C.neon}" stroke-opacity=".2" stroke-width="6" stroke-linejoin="miter"><path d="M28 8L6 42L28 76M212 8L234 42L212 76"/><path d="M96 14H144M96 70H144" stroke-width="4"/></g></g>

<path class="lg-draw" style="--i:0" pathLength="1" d="M28 8H70L77 14H163L170 8H212L234 42L212 76H170L163 70H77L70 76H28L6 42Z" fill="none" stroke="url(#lgF${u})" stroke-width="1.6" stroke-linejoin="miter"/>
<path class="lg-draw" style="--i:1" pathLength="1" d="M28 8L6 42L28 76" fill="none" stroke="${C.neon}" stroke-width="2.4" stroke-linejoin="miter"/>
<path class="lg-draw" style="--i:1" pathLength="1" d="M212 8L234 42L212 76" fill="none" stroke="${C.neon}" stroke-width="2.4" stroke-linejoin="miter"/>
<g class="lg-fade" fill="none" stroke="${C.electric}" stroke-opacity=".6" stroke-width=".9"><path d="M31 16L15 42L31 68M209 16L225 42L209 68"/><path d="M96 14H144M96 70H144" stroke-opacity=".9" stroke-width="1.1"/></g>

<g transform="translate(2.5 0)" fill="none" stroke-linejoin="miter">
<path class="lg-draw" style="--i:2" pathLength="1" d="M55 30L41 44.5L55 59" stroke="${C.neon}" stroke-width="5"/>
<path class="lg-draw" style="--i:2" pathLength="1" d="M180 30L194 44.5L180 59" stroke="${C.neon}" stroke-width="5"/>
<g stroke="url(#lgM${u})" stroke-width="6.5">
<path class="lg-draw" style="--i:3" pathLength="1" d="M66 61L80 28H100V61M80 46H100"/>
<path class="lg-draw" style="--i:4" pathLength="1" d="M114 61V28H142M114 45H135"/>
<path class="lg-draw" style="--i:5" pathLength="1" d="M164 26L152 63"/>
</g>
<g mask="url(#lgL${u})"><g class="lg-shine"><polygon points="-34,18 -18,18 -28,70 -44,70" fill="url(#lgS${u})"/></g></g>
</g>

<g clip-path="url(#lgK${u})"><g class="lg-scan"><rect x="-22" y="0" width="16" height="84" fill="url(#lgC${u})"/></g></g>
</svg>`;

const CSS = `
html .hx-brand.lg-brand{display:inline-flex!important;align-items:center;flex:0 0 auto;position:relative;cursor:pointer;
  background:none!important;border:0!important;box-shadow:none!important;clip-path:none!important;padding:0!important;
  width:auto!important;height:auto!important;min-width:0!important;-webkit-tap-highlight-color:transparent;text-decoration:none}
html .hx-brand.lg-brand::before,html .hx-brand.lg-brand::after{display:none!important;content:none!important}
html .hx-brand.lg-brand:focus-visible{outline:2px solid ${C.neon};outline-offset:4px}
.lg{display:block;height:46px;width:auto;aspect-ratio:240/84;overflow:visible;transition:transform .35s cubic-bezier(.2,.7,.2,1),filter .35s}
@media (max-width:860px){.lg{height:38px}}
@media (max-width:380px){.lg{height:34px}}
.lg-brand:hover .lg,.lg-brand:focus-visible .lg{transform:scale(1.045);filter:drop-shadow(0 0 7px rgba(0,255,65,.6))}
.lg-brand:active .lg{transform:scale(.98)}
.lg-glow{animation:lg-pulse 3.8s ease-in-out infinite}
.lg-brand:hover .lg-glow{animation:none;opacity:1}
.lg-scan{opacity:0;animation:lg-scan 6.5s linear infinite}
.lg-shine{animation:lg-shine 7.5s ease-in-out 2.2s infinite}
@keyframes lg-pulse{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes lg-scan{0%,55%{transform:translateX(0);opacity:0}62%{opacity:1}100%{transform:translateX(270px);opacity:0}}
@keyframes lg-shine{0%,60%{transform:translateX(0)}100%{transform:translateX(300px)}}
.lg-pre .lg-draw{stroke-dasharray:1;stroke-dashoffset:1}
.lg-play .lg-draw{stroke-dasharray:1;animation:lg-draw 1.1s cubic-bezier(.6,0,.2,1) both;animation-delay:calc(var(--i,0)*.1s)}
@keyframes lg-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.lg-pre .lg-fade{opacity:0}
.lg-play .lg-fade{animation:lg-fade .7s ease .5s both}
@keyframes lg-fade{from{opacity:0}to{opacity:1}}
html.lite .lg-scan,html.lite .lg-shine{display:none}
@media (prefers-reduced-motion:reduce){
  .lg *{animation:none!important}
  .lg-pre .lg-draw{stroke-dasharray:none;stroke-dashoffset:0}
  .lg-pre .lg-fade{opacity:1}
  .lg-scan,.lg-shine{display:none}
}
`;

function mount() {
    const brands = document.querySelectorAll('.hx-brand');
    if (!brands.length) { console.warn('[logo] Elemen .hx-brand tidak ditemukan di navbar.'); return; }

    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const label = root.lang === 'en' ? 'Alfarid Fefrian, Home' : 'Alfarid Fefrian, Beranda';
    const svgs = [];

    const goHome = (e) => {
        if (!document.getElementById('home')) return;
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        try { history.pushState(null, '', '#home'); } catch {}
    };

    brands.forEach((el, i) => {
        el.classList.add('lg-brand');
        el.innerHTML = buildLogo(i);
        el.setAttribute('aria-label', label);
        el.title = label;
        if (el.tagName !== 'A') {
            el.setAttribute('role', 'link');
            el.tabIndex = 0;
            el.addEventListener('keydown', (e) => { if (e.key === 'Enter') goHome(e); });
        } else {
            el.setAttribute('href', '#home');
        }
        el.addEventListener('click', goHome);
        svgs.push(el.firstElementChild);
    });

    // Animasi intro dimulai setelah intro website selesai
    const play = () => svgs.forEach((s) => { s.classList.remove('lg-pre'); s.classList.add('lg-play'); });
    if (!root.classList.contains('intro-pending')) play();
    else {
        const mo = new MutationObserver(() => {
            if (!root.classList.contains('intro-pending')) { mo.disconnect(); play(); }
        });
        mo.observe(root, { attributes: true, attributeFilter: ['class'] });
        setTimeout(() => { mo.disconnect(); play(); }, 9000);   // pengaman
    }
}

if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
}