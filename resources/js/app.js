import './perf.js';   // mode ringan untuk HP (harus paling atas)
import './logo.js';   // logo emblem <AF /> di navbar
import { t } from './lang.js';

/* Efek tambahan dimuat terpisah: kalau salah satu gagal, website tetap jalan normal */
import('./interact.js').catch((e) => console.warn('[interact]', e));
import('./photo.js').catch((e) => console.warn('[photo]', e));

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---- Video background: satu instance, selalu diputar ---- */
const video = $('#bg-video');
if (video) {
    video.muted = true;
    const play = () => video.play().catch(() => {});
    play();
    document.addEventListener('visibilitychange', () => !document.hidden && play());
}

/* ---- Cinematic intro + loading (sekali per sesi) ---- */
const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

let resolveHero;
const heroGo = new Promise((r) => { resolveHero = r; }); // hero mulai beranimasi setelah ini

const intro = $('#intro');
if (!intro) {
    root.classList.remove('intro-pending');
    resolveHero();
} else {
    const term = $('#in-term'), bar = $('#in-bar'), pct = $('#in-pct');
    const MIN = 3700, CAP = 4800; // minimal tampil, batas tunggu video
    const start = performance.now();
    let done = false, raf = 0, timers = [];
    let videoReady = !video || video.readyState >= 3;
    video?.addEventListener('canplay', () => { videoReady = true; }, { once: true });
    try { sessionStorage.setItem('af-intro', '1'); } catch {}

    const T = (fn, ms) => timers.push(setTimeout(fn, ms));
    const sleep = (ms) => new Promise((r) => T(r, ms));
    const add = (c) => intro.classList.add(c);

    const typeTerm = async () => {
        const lines = ['INITIALIZING SYSTEM...', 'LOADING DIGITAL EXPERIENCE...', 'ESTABLISHING CONNECTION...', 'SYSTEM READY.'].map(t);
        for (let k = 0; k < lines.length; k++) {
            term.querySelector('.cur')?.classList.remove('cur');
            const row = document.createElement('div');
            row.className = 'cur' + (k === lines.length - 1 ? ' ok' : '');
            term.appendChild(row);
            const txt = '> ' + lines[k];
            for (let i = 1; i <= txt.length; i++) { row.textContent = txt.slice(0, i); await sleep(12); }
            await sleep(150);
        }
    };

    const finish = () => {
        if (done) return;
        done = true;
        timers.forEach(clearTimeout);
        cancelAnimationFrame(raf);
        bar.style.transform = 'scaleX(1)';
        pct.textContent = '100%';
        add('is-open');
        setTimeout(() => { root.classList.remove('intro-pending'); resolveHero(); }, 350);
        setTimeout(() => intro.remove(), 1300);
    };

    const frame = (now) => {
        const t = now - start;
        let p = Math.min(t / MIN, 1);
        if (!videoReady && t < CAP) p = Math.min(p, .96);
        bar.style.transform = `scaleX(${p})`;
        pct.textContent = Math.round(p * 100) + '%';
        if (t >= MIN && (videoReady || t >= CAP)) return finish();
        raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    T(() => add('is-lines'), 150);
    T(typeTerm, 350);
    T(() => add('is-logo'), 2150);
    T(() => add('is-scan'), 2450);
    T(() => add('is-name'), 2800);

    $('#in-skip')?.addEventListener('click', finish);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') finish(); });
}

/* ---- Menu mobile (navbar lama: #menu-btn) ---- */
const menuBtn = $('#menu-btn');
const mobileMenu = $('#mobile-menu');
if (menuBtn && mobileMenu) {
    const toggle = (open) => {
        mobileMenu.classList.toggle('hidden', !open);
        $('#icon-open')?.classList.toggle('hidden', open);
        $('#icon-close')?.classList.toggle('hidden', !open);
        menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => toggle(mobileMenu.classList.contains('hidden')));
    $$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => toggle(false)));
}

/* ---- Menu navigasi HUD: hamburger interaktif (#hx-burger + #hx-menu) ---- */
const hxNav = $('#hx-nav');
const hxBurger = $('#hx-burger');
const hxMenu = $('#hx-menu');
const hxBackdrop = $('#hx-backdrop');
if (hxNav && hxBurger && hxMenu) {
    const menuLinks = $$('a', hxMenu);

    const setOpen = (open, refocus = false) => {
        hxNav.classList.toggle('is-open', open);
        hxBackdrop?.classList.toggle('is-open', open);
        hxBurger.setAttribute('aria-expanded', String(open));
        hxBurger.tabIndex = open ? -1 : 0;
        hxBurger.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
        hxMenu.setAttribute('aria-hidden', String(!open));
        hxMenu.inert = !open;
        if (open) menuLinks[0]?.focus({ preventScroll: true });
        else if (refocus) hxBurger.focus({ preventScroll: true });
    };
    const isOpen = () => hxNav.classList.contains('is-open');

    $('#hx-close')?.addEventListener('click', () => setOpen(false, true));        // tombol X di panel
    hxBurger.addEventListener('click', () => setOpen(!isOpen()));                // buka / tutup (ikon X)
    hxBackdrop?.addEventListener('click', () => setOpen(false));                 // klik area luar
    document.addEventListener('pointerdown', (e) => {                            // klik di luar panel
        if (isOpen() && !hxNav.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {                                // tombol Escape
        if (e.key === 'Escape' && isOpen()) setOpen(false, true);
    });

    // Pilih menu: tutup panel lalu scroll ke section yang tepat
    menuLinks.forEach((a) => a.addEventListener('click', (e) => {
        const id = a.getAttribute('href') || '';
        const target = id.startsWith('#') ? $(id) : null;
        setOpen(false);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        history.pushState(null, '', id);
    }));
    // Link navbar desktop / logo: pastikan panel tertutup
    $$('.hx-links a, .hx-brand').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

/* ---- Menu aktif saat scroll (berlaku untuk kedua navbar) ---- */
const links = $$('.nav-link, #hx-nav a');
const sections = $$('main section[id]');
const navObs = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => {
            const active = l.getAttribute('href') === '#' + e.target.id;
            l.setAttribute('aria-current', String(active));
            l.classList.toggle('is-active', active);
            if (active && l.closest('#hx-menu')) { const c = $('#hx-cur'); if (c) c.textContent = l.dataset.label || l.textContent.trim(); }
        });
    }),
    { rootMargin: '-45% 0px -50% 0px' }
);
sections.forEach((s) => navObs.observe(s));

/* ---- Auto-stagger reveal untuk section (about, skills, projects, contact) ---- */
$$('main section[id]:not(#home)').forEach((sec) => {
    let i = 0;
    $$('h2, .glass, form', sec).forEach((el) => {
        if (el.classList.contains('reveal') || el.parentElement.closest('.reveal')) return;
        el.classList.add('reveal');
        if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', (i++ % 6) * 0.09 + 's');
    });
});

/* ---- Scroll reveal ---- */
const revealObs = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); revealObs.unobserve(e.target); }
    }),
    { rootMargin: '0px 0px -60px 0px' }
);
$$('.reveal').forEach((el) => revealObs.observe(el));

/* ---- Typing effect ---- */
// Navbar/hero lama: satu profesi bergantian (#typing)
const typingEl = $('#typing');
if (typingEl) {
    const words = JSON.parse(typingEl.dataset.roles || '[]');
    if (reduceMotion || !words.length) {
        typingEl.textContent = words.join(' | ');
    } else {
        typingEl.textContent = '';
        let w = 0, i = 0, deleting = false;
        const tick = () => {
            const word = words[w % words.length];
            typingEl.textContent = word.slice(0, i);
            let delay = deleting ? 35 : 75;
            if (!deleting && i === word.length) { deleting = true; delay = 1400; }
            else if (deleting && i === 0) { deleting = false; w++; delay = 300; }
            else i += deleting ? -1 : 1;
            setTimeout(tick, delay);
        };
        heroGo.then(() => setTimeout(tick, 1100));
    }
}

// Hero HUD: profesi diketik berulang (ketik -> tahan -> hapus -> ulang), tanpa tanda ">" di depan
const hxTyped = $('#hx-typed');
if (hxTyped) {
    const roleBox = hxTyped.closest('.hx-role') || hxTyped.parentElement;

    // Hapus tanda ">" di depan baris profesi
    $$('.hx-prompt', roleBox).forEach((el) => el.remove());
    [...roleBox.childNodes].forEach((n) => {
        if (n.nodeType === 3 && /^\s*>\s*$/.test(n.textContent)) n.remove();
    });

    // Daftar profesi: hapus PROGRAMMER dan FRONTEND DEVELOPER, ganti WEB DEVELOPER -> WEB FULLSTACK
    let raw = [];
    try { raw = JSON.parse(hxTyped.dataset.words || '[]'); } catch {}
    const words = raw
        .filter((w) => !/^\s*(programmer|front[\s-]?end\s+developer)\s*$/i.test(w))
        .map((w) => (/^\s*web\s+developer\s*$/i.test(w) ? (w === w.toUpperCase() ? 'WEB FULLSTACK' : 'Web Fullstack') : w));
    const full = words.join(' | ');
    const paint = (t) => { hxTyped.innerHTML = t.replace(/\|/g, '<b class="hx-sep">|</b>'); };

    if (words.length) {
        if (reduceMotion) {
            paint(full);
        } else {
            let n = 0, dir = 1, timer = 0, running = false, visible = true, ready = false;

            // Kunci tinggi baris sesuai teks utuh agar hero tidak bergeser saat mengetik
            const lock = () => {
                const cur = n;
                paint(full);
                roleBox.style.minHeight = '';
                roleBox.style.minHeight = roleBox.offsetHeight + 'px';
                paint(full.slice(0, cur));
            };
            lock();
            paint('');

            const wait = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };
            const loop = () => {
                if (!ready || !visible || document.hidden) { running = false; return; }
                running = true;
                if (dir === 1) {                                   // mengetik
                    paint(full.slice(0, ++n));
                    if (n >= full.length) { dir = -1; return wait(loop, 2600); }   // tahan teks utuh
                    return wait(loop, full[n - 1] === '|' ? 180 : 55);
                }
                paint(full.slice(0, --n));                         // menghapus
                if (n <= 0) { dir = 1; return wait(loop, 700); }   // jeda lalu ulang
                wait(loop, 22);
            };
            const kick = () => { if (!running && ready && visible && !document.hidden) wait(loop, n ? 150 : 0); };

            heroGo.then(() => setTimeout(() => { ready = true; kick(); }, 1700));
            if ('IntersectionObserver' in window) {
                new IntersectionObserver((entries) => {
                    visible = entries.some((e) => e.isIntersecting);
                    if (visible) kick();
                }).observe(roleBox);
            }
            document.addEventListener('visibilitychange', kick);
            let rz = 0;
            window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(lock, 200); });
        }
    }
}

// Greeting hero diketik setelah intro
const hxHello = $('#hx-hello-t');
if (hxHello && !reduceMotion) {
    const txt = hxHello.textContent.trim();
    hxHello.textContent = '';
    heroGo.then(() => setTimeout(() => {
        let i = 0;
        const t = () => { hxHello.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(t, 32); };
        t();
    }, 300));
}

/* ---- Progress scroll di footer ---- */
const prog = $('#hx-prog');
if (prog) {
    const upd = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        prog.style.setProperty('--p', Math.max(15, p * 100) + '%');
    };
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
}

/* ---- Navbar berubah saat scroll ---- */
const hxNavEl = $('#hx-nav');
if (hxNavEl) {
    const onScroll = () => hxNavEl.classList.toggle('is-scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* ---- Indikator HUD: uptime + scroll ---- */
const upEl = $('#fx-up');
if (upEl) {
    const t0 = Date.now();
    const pad = (n) => String(n).padStart(2, '0');
    setInterval(() => {
        const s = Math.floor((Date.now() - t0) / 1000);
        upEl.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
    }, 1000);
}
const scrollEl = $('#fx-scroll');
if (scrollEl) {
    const upd = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        scrollEl.textContent = String(Math.round(max > 0 ? (window.scrollY / max) * 100 : 0)).padStart(3, '0');
    };
    window.addEventListener('scroll', upd, { passive: true });
    upd();
}

/* ---- Lazy loading gambar ---- */
$$('img').forEach((img) => {
    if (!img.hasAttribute('loading')) img.loading = 'lazy';
    img.decoding = 'async';
});

/* ---- Animasi angka statistik di ABOUT ---- */
if (!reduceMotion) {
    const nums = $$('#about *').filter((el) => el.children.length === 0 && /^\d{1,3}(\+|%|K)?$/.test(el.textContent.trim()));
    const countObs = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        countObs.unobserve(e.target);
        const el = e.target, m = el.dataset.final.match(/^(\d+)(.*)$/), end = +m[1], suf = m[2];
        const t0 = performance.now();
        const step = (now) => {
            const k = Math.min((now - t0) / 1300, 1);
            el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf;
            if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }), { threshold: .6 });
    nums.forEach((el) => { el.dataset.final = el.textContent.trim(); el.textContent = '0' + el.dataset.final.replace(/^\d+/, ''); countObs.observe(el); });
}

/* ---- Kursor kustom, parallax, magnetic (hanya mouse) ---- */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
    const ring = $('.fx-cursor'), dot = $('.fx-dot'), hero = $('.hx-hero-inner');
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, px = 0, py = 0, cx = 0, cy = 0, scale = 1, run = false, seen = false;

    const loop = () => {
        x += (tx - x) * .18; y += (ty - y) * .18;
        cx += (px - cx) * .06; cy += (py - cy) * .06;
        if (ring) ring.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
        if (dot) dot.style.transform = `translate3d(${tx}px,${ty}px,0)`;
        if (video) video.style.transform = `scale(1.05) translate3d(${-cx * 10}px,${-cy * 7}px,0)`;
        if (hero) hero.style.transform = `translate3d(${-cx * 7}px,${-cy * 5}px,0)`;
        if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(px - cx) + Math.abs(py - cy) > .05) requestAnimationFrame(loop);
        else run = false;
    };

    let mag = null;
    const resetMag = () => { if (mag) { mag.style.removeProperty('--tx'); mag.style.removeProperty('--ty'); mag = null; } };

    window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        tx = e.clientX; ty = e.clientY;
        px = (e.clientX / innerWidth) * 2 - 1; py = (e.clientY / innerHeight) * 2 - 1;
        if (!seen) { seen = true; root.classList.add('has-cursor'); }
        if (!run) { run = true; requestAnimationFrame(loop); }

        const el = e.target.closest?.('.hx-btn, .btn, .hx-top');
        if (mag && mag !== el) resetMag();
        if (el) {
            mag = el;
            const r = el.getBoundingClientRect();
            el.style.setProperty('--tx', (e.clientX - r.left - r.width / 2) * .22 + 'px');
            el.style.setProperty('--ty', (e.clientY - r.top - r.height / 2) * .28 + 'px');
        }
        scale = e.target.closest?.('a, button, input, textarea, .glass') ? 1.6 : 1;
    }, { passive: true });
    document.addEventListener('pointerleave', resetMag);
}

/* ---- Suara hover (nonaktif sampai diaktifkan manual; tombol navbar + switch panel sinkron) ---- */
const sfxBtns = $$('#hx-sound, #hx-sound-m');
if (sfxBtns.length) {
    let on = false, ac;
    const blip = (f = 900, d = .06) => {
        if (!on) return;
        try {
            ac ||= new (window.AudioContext || window.webkitAudioContext)();
            const o = ac.createOscillator(), g = ac.createGain();
            o.type = 'sine'; o.frequency.value = f;
            g.gain.setValueAtTime(.03, ac.currentTime);
            g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + d);
            o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
        } catch {}
    };
    const sync = () => {
        sfxBtns.forEach((b) => b.setAttribute(b.getAttribute('role') === 'switch' ? 'aria-checked' : 'aria-pressed', String(on)));
        const top = $('#hx-sound'); if (top) top.textContent = on ? 'SFX ON' : 'SFX OFF';
        const label = $('#hx-sound-m .hx-sw-t'); if (label) label.textContent = on ? 'ON' : 'OFF';
    };
    sfxBtns.forEach((b) => b.addEventListener('click', () => { on = !on; sync(); blip(1200, .08); }));
    document.addEventListener('mouseover', (e) => {
        const el = e.target.closest?.('a, button, .glass');
        if (el && !sfxBtns.includes(el) && !el.contains(e.relatedTarget)) blip(700 + Math.random() * 200);
    });
}

/* ---- HUD frame nama: scanner + ujung sudut simetris (ditambah via JS) ---- */
const nameBox = $('.hx-namebox');
if (nameBox) {
    ['hx-scanline', 'hx-tick hx-tick-tl', 'hx-tick hx-tick-tr', 'hx-tick hx-tick-bl', 'hx-tick hx-tick-br'].forEach((cls) => {
        const i = document.createElement('i');
        i.className = cls;
        i.setAttribute('aria-hidden', 'true');
        nameBox.appendChild(i);
    });
    heroGo.then(() => setTimeout(() => nameBox.classList.add('hx-framed'), reduceMotion ? 0 : 900));
}

/* ===== SKILLS SECTION ===== */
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

    /* Efek ketik berulang: CURRENTLY LEARNING (ketik -> tahan -> hapus -> ulang) */
    const typed = document.getElementById('sk-typed');
    const learn = section.querySelector('.sk-learn');
    if (typed && learn && !reduce) {
      const full = typed.textContent.trim();
      const para = typed.parentElement;
      if (full) {
        let shown = 0, dir = 1, timer = 0, running = false, visible = false;

        // Kunci tinggi paragraf sesuai teks utuh agar layout tidak melompat
        const lock = () => {
          const cur = shown;
          typed.textContent = full;
          para.style.minHeight = '';
          para.style.minHeight = para.offsetHeight + 'px';
          typed.textContent = full.slice(0, cur);
        };
        lock();
        typed.textContent = '';

        const wait = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };

        const loop = () => {
          if (!visible || document.hidden) { running = false; para.classList.remove('is-typing'); return; }
          running = true;
          para.classList.add('is-typing');
          if (dir === 1) {                       // mengetik
            typed.textContent = full.slice(0, ++shown);
            if (shown >= full.length) {
              dir = -1; para.classList.remove('is-typing');
              return wait(loop, 2400);           // tahan teks utuh
            }
            return wait(loop, 26 + Math.random() * 34);
          }
          typed.textContent = full.slice(0, --shown);   // menghapus
          if (shown <= 0) {
            dir = 1; para.classList.remove('is-typing');
            return wait(loop, 700);              // jeda sebelum mengetik lagi
          }
          wait(loop, 14);
        };

        const kick = () => { if (!running && visible && !document.hidden) wait(loop, shown ? 200 : 450); };

        if ('IntersectionObserver' in window) {
          new IntersectionObserver((entries) => {
            visible = entries.some((e) => e.isIntersecting);
            if (visible) kick();
          }, { threshold: 0.4 }).observe(learn);
        } else {
          visible = true; kick();
        }
        document.addEventListener('visibilitychange', kick);

        let rz = 0;
        window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(lock, 200); });
      }
    }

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