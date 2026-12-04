/* ===== SKILLS SECTION — tempel di AKHIR resources/js/app.js ===== */
(function initSkills() {
  const run = () => {
    const section = document.getElementById('skills');
    if (!section) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tabs   = section.querySelectorAll('.sk-tab');
    const cells  = section.querySelectorAll('.sk-cell');
    const status = document.getElementById('sk-status');

    /* Filter kategori: klik sekali = filter, klik lagi = tampilkan semua */
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const active = tab.getAttribute('aria-pressed') === 'true';
        tabs.forEach((t) => t.setAttribute('aria-pressed', 'false'));
        const cat = active ? null : tab.dataset.cat;
        if (cat) tab.setAttribute('aria-pressed', 'true');

        let shown = 0;
        cells.forEach((c) => {
          const match = !cat || c.dataset.cat === cat;
          c.classList.toggle('sk-hide', !match);
          if (match) shown++;
        });
        if (status) {
          status.textContent = cat
            ? `Menampilkan ${shown} skill kategori ${tab.textContent.trim()}`
            : `Menampilkan semua ${shown} skill`;
        }
      });
    });

    /* Animasi bar + hitung persen saat section terlihat */
    const countUp = () => {
      section.querySelectorAll('.sk-pct b[data-v]').forEach((el) => {
        const target = +el.dataset.v;
        if (reduce) { el.textContent = target; return; }
        const t0 = performance.now(), dur = 1300;
        const step = (now) => {
          const p = Math.min((now - t0) / dur, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = 0;
        requestAnimationFrame(step);
      });
    };

    if (!('IntersectionObserver' in window)) { section.classList.add('sk-in'); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        section.classList.add('sk-in');
        countUp();
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(section);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();