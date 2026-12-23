/* skill-detail.js — klik kartu skill: tampil pengertian & fungsi. */
import '../css/skill-detail.css';

const root = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);

const UI = {
  id: { h1: 'PENGERTIAN', h2: 'FUNGSI UTAMA', close: 'Tutup', level: 'Tingkat penguasaan' },
  en: { h1: 'WHAT IS IT', h2: 'KEY USES', close: 'Close', level: 'Proficiency' },
};
const lang = () => {
  let l = '';
  try { l = localStorage.getItem('af-lang') || ''; } catch (e) {}
  l = l || root.lang || 'id';
  return l.slice(0, 2) === 'en' ? 'en' : 'id';
};

function init() {
  const box = $('#skd');
  const infoEl = $('#sk-info');
  if (!box || !infoEl) return;
  document.body.appendChild(box);                 /* keluar dari <main> agar tampil di atas navbar & HUD */

  let info = {}, icons = {};
  try { info = JSON.parse(infoEl.textContent); icons = JSON.parse($('#sk-icons').textContent); } catch (e) { return; }

  const ico = $('#skd-ico'), ttl = $('#skd-title'), lab = $('#skd-label'), pct = $('#skd-pct'),
        fill = $('#skd-fill'), def = $('#skd-def'), use = $('#skd-use'),
        h1 = $('#skd-h1'), h2 = $('#skd-h2'), dlg = $('.skd-box', box), closeBtn = $('.skd-x', box);
  let lastFocus = null, tm = 0;

  const open = (card) => {
    const name = card.dataset.skill;
    const d = info[name];
    if (!d) return;
    const L = lang(), t = d[L] || d.id, u = UI[L];
    ico.innerHTML = icons[card.dataset.icon] || '';
    ttl.textContent = t.t;
    lab.textContent = card.dataset.label || '';
    h1.textContent = u.h1; h2.textContent = u.h2;
    closeBtn.setAttribute('aria-label', u.close);
    def.textContent = t.def;
    use.innerHTML = '';
    t.use.forEach((x, i) => {
      const li = document.createElement('li');
      li.textContent = x;
      li.style.setProperty('--i', i);
      use.appendChild(li);
    });
    const lv = +card.dataset.level || 0;
    pct.textContent = lv;
    fill.style.transform = 'scaleX(0)';
    lastFocus = card;
    clearTimeout(tm);
    box.hidden = false;
    root.classList.add('modal-open');
    void box.offsetWidth;
    box.classList.add('is-open');
    requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.transform = `scaleX(${lv / 100})`; }));
    dlg.scrollTop = 0;
    setTimeout(() => closeBtn.focus({ preventScroll: true }), 30);
  };

  const close = () => {
    if (box.hidden) return;
    box.classList.remove('is-open');
    root.classList.remove('modal-open');
    tm = setTimeout(() => { box.hidden = true; }, 260);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]') && box.contains(e.target)) { close(); return; }
    const card = e.target.closest('.sk-card[data-skill]');
    if (card) open(card);
  });
  document.addEventListener('keydown', (e) => {
    if (!box.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {                         /* fokus tetap di dalam popup */
        const f = [...box.querySelectorAll('button')];
        if (!f.length) return;
        e.preventDefault();
        closeBtn.focus();
      }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.sk-card[data-skill]')) {
      e.preventDefault();
      open(e.target);
    }
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();