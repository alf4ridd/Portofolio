/* speed.js — percepat buka web & ringankan HP kentang.
   Pasang sebagai BARIS PERTAMA di app.js:  import './speed.js';  */
import '../css/speed.css';
import './smooth.js';

const root = document.documentElement;
const qs = new URLSearchParams(location.search);
const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
const sess = (k, v) => { try { return v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v); } catch (e) { return null; } };

/* ---------- 1. deteksi HP lemah ---------- */
function isWeak() {
  const o = qs.get('lite');
  if (o === '1') { store('pj-lite', '1'); return true; }
  if (o === '0') { store('pj-lite', ''); return false; }
  if (store('pj-lite')) return true;
  const c = navigator.connection || {};
  const mem = navigator.deviceMemory || 8;
  const cores = navigator.hardwareConcurrency || 8;
  const coarse = matchMedia('(pointer:coarse)').matches;
  if (c.saveData || /(^|-)(2g|3g)$/.test(c.effectiveType || '')) return true;
  if (mem <= 3) return true;
  if (coarse && (mem <= 4 || cores <= 4)) return true;
  return false;
}
const weak = isWeak();
if (weak) root.classList.add('pj-lite');
root.classList.toggle('speed-weak', weak);

/* ---------- 2. lewati intro: HP lemah & kunjungan berulang ---------- */
/* Tampilan intro TIDAK diubah. HP lemah hanya dipercepat: intro otomatis ditutup
   setelah INTRO_MAX_MS supaya tidak menunggu lama. Ubah angkanya sesuai selera. */
const INTRO_MAX_MS = 2800;
const skipIntro = weak || qs.get('intro') === '0';
const skipAfter = qs.get('intro') === '0' ? 0 : INTRO_MAX_MS;

function autoSkip() {
  if (!skipIntro) return;
  const t0 = Date.now();
  const iv = setInterval(() => {
    if (Date.now() - t0 < skipAfter) return;
    const intro = document.getElementById('intro');
    const btn = document.getElementById('in-skip');
    if (!root.classList.contains('intro-pending') || (intro && intro.classList.contains('is-open')) || Date.now() - t0 > 6000) {
      clearInterval(iv);
      /* pastikan tidak terkunci */
      if (root.classList.contains('intro-pending') && Date.now() - t0 > 6000) root.classList.remove('intro-pending');
      return;
    }
    if (btn) btn.click();
    else if (intro) { root.classList.remove('intro-pending'); }
  }, 100);
}

/* ---------- 3. tunda video Matrix sampai TINJAU ---------- */
function deferVideo() {
  const home = document.getElementById('home');
  const v = document.querySelector('video.background-video, .background-video video, video');
  if (!home || !v) return;
  const srcs = [];
  const own = v.getAttribute('src');
  if (own) { srcs.push([v, own]); v.removeAttribute('src'); }
  v.querySelectorAll('source[src]').forEach((s) => { srcs.push([s, s.getAttribute('src')]); s.removeAttribute('src'); });
  v.removeAttribute('autoplay');
  v.preload = 'none';
  try { v.pause(); v.load(); } catch (e) {}
  let started = false;
  const start = () => {
    if (started || weak || root.classList.contains('pj-lite')) return;
    started = true;
    srcs.forEach(([el, s]) => el.setAttribute('src', s));
    try { v.load(); const p = v.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  };
  new MutationObserver(() => { if (root.classList.contains('hm-green')) start(); })
    .observe(root, { attributes: true, attributeFilter: ['class'] });
  /* pemanasan: setelah tombol TINJAU muncul & browser santai */
  new MutationObserver(() => {
    if (home.classList.contains('hm-cta-on') && !weak) setTimeout(start, 700);
  }).observe(home, { attributes: true, attributeFilter: ['class'] });
  if (root.classList.contains('hm-green')) start();
}

/* ---------- 4. pantau mode ringan dari FPS probe project-flip ---------- */
new MutationObserver(() => {
  if (root.classList.contains('pj-lite')) root.classList.add('speed-weak');
}).observe(root, { attributes: true, attributeFilter: ['class'] });

/* ---------- 5. scroll mulus: jeda animasi & video saat menggulir ---------- */
function scrollGuard() {
  let t = 0, on = false;
  const v = document.querySelector('video.background-video, .background-video video');
  const stop = () => {
    on = false; root.classList.remove('is-scrolling');
  };
  addEventListener('scroll', () => {
    if (!on) { on = true; root.classList.add('is-scrolling'); }
    clearTimeout(t); t = setTimeout(stop, 140);
  }, { passive: true });
}

function boot() { deferVideo(); autoSkip(); scrollGuard(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();