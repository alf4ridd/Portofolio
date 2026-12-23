/* smooth.js — scroll mulus (inertia) untuk mouse/touchpad di desktop.
   Tanpa library. HP/layar sentuh tetap pakai scroll native (sudah halus). */
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer:fine)').matches;

if (!reduce && fine && !root.classList.contains('pj-lite')) {
  let cur = scrollY, target = scrollY, raf = 0, last = 0;
  const max = () => Math.max(0, root.scrollHeight - innerHeight);
  const clamp = (v) => Math.min(max(), Math.max(0, v));

  function tick(t) {
    const dt = Math.min(48, t - (last || t)); last = t;
    const k = 1 - Math.pow(0.001, dt / 520);          /* ≈ 0,5 dtk untuk mengejar target */
    cur += (target - cur) * k;
    if (Math.abs(target - cur) < 0.4) { cur = target; raf = 0; last = 0; }
    scrollTo({ top: cur, behavior: 'instant' });
    if (raf) raf = requestAnimationFrame(tick);
  }

  const innerScrollable = (el) => {
    for (; el && el !== document.body && el !== root; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
    }
    return false;
  };

  addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.defaultPrevented) return;
    if (root.classList.contains('hm-land') || root.classList.contains('modal-open')) return;      /* landing: scroll terkunci */
    if (innerScrollable(e.target)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1;
    if (!raf) { cur = scrollY; target = scrollY; }
    target = clamp(target + e.deltaY * unit);
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: false });

  /* sinkron bila scroll digerakkan hal lain: keyboard, scrollbar, link #anchor */
  addEventListener('scroll', () => { if (!raf) { cur = scrollY; target = scrollY; } }, { passive: true });
  addEventListener('resize', () => { target = clamp(target); });
}