/* ===== ANIMASI INTERAKSI KARTU: PROYEK + KONTAK =====
 * Saat hover  : kartu terangkat + miring 3D mengikuti kursor, sorotan neon
 *               mengikuti kursor, garis scan melintas, border menyala.
 * Saat klik   : riak neon muncul dari titik klik.
 * Kartu dicari otomatis (tidak perlu mengubah file blade), semua efek diberi
 * gaya lewat <style> di bawah. Mode reduce-motion: hanya glow + sorotan statis.
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const css = document.createElement('style');
css.textContent = `
.fx-ov{position:absolute;inset:0;display:block;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:2}
.fx-spot{position:absolute;inset:0;display:block;opacity:0;transition:opacity .25s ease;mix-blend-mode:screen;
  background:radial-gradient(280px circle at var(--mx,50%) var(--my,50%),rgba(0,255,65,.22),rgba(0,255,65,0) 65%)}
.fx-scan{position:absolute;left:0;right:0;top:-4%;height:2px;display:block;opacity:0;
  background:linear-gradient(90deg,rgba(0,255,65,0),rgba(0,255,65,.95),rgba(0,255,65,0));
  box-shadow:0 0 14px rgba(0,255,65,.8)}
.fx-rip{position:absolute;display:block;border-radius:50%;border:2px solid rgba(0,255,65,.9);mix-blend-mode:screen;
  background:radial-gradient(circle,rgba(0,255,65,.25),rgba(0,255,65,0) 65%);
  animation:fxRip .75s ease-out forwards}
.fx-live{border-color:rgba(0,255,65,.85)!important;
  box-shadow:0 0 0 1px rgba(0,255,65,.55),0 16px 46px -10px rgba(0,255,65,.4),inset 0 0 32px rgba(0,255,65,.07)!important}
.fx-live>.fx-ov .fx-spot{opacity:1}
.fx-live>.fx-ov .fx-scan{opacity:.85;animation:fxScan 1.5s linear infinite}
@keyframes fxScan{from{top:-4%}to{top:104%}}
@keyframes fxRip{from{transform:translate(-50%,-50%) scale(0);opacity:.9}to{transform:translate(-50%,-50%) scale(1);opacity:0}}
@media (prefers-reduced-motion:reduce){.fx-live>.fx-ov .fx-scan{animation:none;opacity:0}.fx-rip{display:none}}
`;
document.head.appendChild(css);

/* Kartu proyek: naik dari judul kartu sampai elemen berborder pertama (kartu yang terlihat) */
const findProjectCards = () => {
  const root = document.getElementById('projects');
  if (!root) return [];
  const found = new Set();
  const pick = (start, count) => {
    const chain = [];
    for (let el = start.parentElement; el && el !== root && count(el) === 1; el = el.parentElement) chain.push(el);
    if (!chain.length) return;
    const visible = chain.find((el) => {
      const cs = getComputedStyle(el);
      return parseFloat(cs.borderTopWidth) > 0 && parseFloat(cs.borderTopLeftRadius) > 0;
    });
    found.add(visible || chain[chain.length - 1]);
  };
  const heads = [...root.querySelectorAll('h3, h4, h5')];
  if (heads.length) {
    heads.forEach((h) => pick(h, (el) => el.querySelectorAll('h3, h4, h5').length));
  } else {
    // Cadangan: kartu = pembungkus terbesar yang hanya berisi tombol milik satu proyek
    [...root.querySelectorAll('a[href]')].forEach((a) => pick(a, (el) => (el.querySelectorAll('a[href]').length <= 2 ? 1 : 2)));
  }
  return [...found];
};

/* Kartu kontak: setiap tautan di section CONTACT */
const findContactCards = () => [...document.querySelectorAll('#contact a[href]')];

const enhance = (card, max) => {
  if (!card || card.dataset.fx) return;
  card.dataset.fx = '1';
  if (getComputedStyle(card).position === 'static') card.style.position = 'relative';

  const ov = document.createElement('span');
  ov.className = 'fx-ov';
  ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = '<span class="fx-spot"></span><span class="fx-scan"></span>';
  card.appendChild(ov);

  let raf = 0, live = false, settle = 0, mx = 0, my = 0, rx = 0, ry = 0;

  const paint = () => {
    raf = 0;
    card.style.setProperty('--mx', mx + 'px');
    card.style.setProperty('--my', my + 'px');
    if (!reduce) card.style.transform = `perspective(900px) translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  card.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    live = true;
    clearTimeout(settle);
    card.classList.add('fx-live');
    if (!reduce) {
      card.style.transition = 'transform .14s ease-out, box-shadow .3s ease, border-color .3s ease';
      card.style.willChange = 'transform';
    }
  });

  card.addEventListener('pointermove', (e) => {
    if (!live) return;
    const r = card.getBoundingClientRect();
    mx = e.clientX - r.left;
    my = e.clientY - r.top;
    ry = Math.max(-max, Math.min(max, (mx / r.width - 0.5) * 2 * max));
    rx = Math.max(-max, Math.min(max, (0.5 - my / r.height) * 2 * max));
    if (!raf) raf = requestAnimationFrame(paint);
  });

  card.addEventListener('pointerleave', () => {
    if (!live) return;
    live = false;
    cancelAnimationFrame(raf);
    raf = 0;
    card.classList.remove('fx-live');
    if (reduce) return;
    card.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease';
    card.style.transform = '';
    card.style.willChange = '';
    settle = setTimeout(() => { card.style.transition = ''; }, 540);
  });

  /* Riak saat diklik / disentuh */
  card.addEventListener('pointerdown', (e) => {
    if (reduce || e.button > 0) return;
    const r = card.getBoundingClientRect();
    const size = Math.hypot(r.width, r.height) * 2;
    const rip = document.createElement('span');
    rip.className = 'fx-rip';
    rip.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:${size}px;height:${size}px`;
    ov.appendChild(rip);
    rip.addEventListener('animationend', () => rip.remove(), { once: true });
  });

  /* Pengguna keyboard mendapat glow + scan yang sama */
  card.addEventListener('focusin', (e) => {
    if (e.target.matches && e.target.matches(':focus-visible')) card.classList.add('fx-live');
  });
  card.addEventListener('focusout', () => { if (!live) card.classList.remove('fx-live'); });
};

const init = () => {
  findProjectCards().forEach((c) => enhance(c, 7));
  findContactCards().forEach((c) => enhance(c, 5));
};

/* Tunggu semua CSS termuat supaya border kartu bisa dibaca dengan benar */
if (document.readyState === 'complete') init();
else window.addEventListener('load', init, { once: true });