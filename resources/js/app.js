import './perf.js';   // Mode ringan untuk HP (harus paling atas)
import './logo.js';   // Logo emblem <AF /> di navbar
import './theme.js';  // Pengaturan tema Crimson Red dan Matrix Green
import './project-flip.js';  // Kartu project berputar 3D dengan QR code di belakang
import { t } from './lang.js';

/* Efek tambahan dimuat terpisah */
import('./interact.js').catch((e) => console.warn('[interact]', e));
import('./photo.js').catch((e) => console.warn('[photo]', e));

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const root = document.documentElement;
const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

root.classList.add('js');

/* ==========================================================
   BACKGROUND VIDEO
========================================================== */

const video = $('#bg-video');

if (video) {
    video.muted = true;

    const play = () => video.play().catch(() => {});

    play();

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) play();
    });
}

/* ==========================================================
   CINEMATIC INTRO + LOADING
========================================================== */

const intro = $('#intro');

if (!intro) {
    root.classList.remove('intro-pending');
} else {
    const term = $('#in-term');
    const bar = $('#in-bar');
    const pct = $('#in-pct');

    const MIN = 3700;
    const CAP = 4800;

    const start = performance.now();

    let done = false;
    let raf = 0;
    const timers = [];

    let videoReady = !video || video.readyState >= 3;

    video?.addEventListener('canplay', () => {
        videoReady = true;
    }, { once: true });

    try {
        sessionStorage.setItem('af-intro', '1');
    } catch {}

    const T = (fn, ms) => timers.push(setTimeout(fn, ms));

    const sleep = (ms) => new Promise((resolve) => T(resolve, ms));

    const add = (className) => intro.classList.add(className);

    const typeTerm = async () => {
        if (!term) return;

        const lines = [
            'INITIALIZING SYSTEM...',
            'LOADING DIGITAL EXPERIENCE...',
            'ESTABLISHING CONNECTION...',
            'SYSTEM READY.'
        ].map(t);

        for (let k = 0; k < lines.length; k++) {
            term.querySelector('.cur')?.classList.remove('cur');

            const row = document.createElement('div');

            row.className = 'cur' + (
                k === lines.length - 1 ? ' ok' : ''
            );

            term.appendChild(row);

            const txt = '> ' + lines[k];

            for (let i = 1; i <= txt.length; i++) {
                row.textContent = txt.slice(0, i);
                await sleep(12);
            }

            await sleep(150);
        }
    };

    const finish = () => {
        if (done) return;

        done = true;

        timers.forEach(clearTimeout);
        cancelAnimationFrame(raf);

        if (bar) bar.style.transform = 'scaleX(1)';
        if (pct) pct.textContent = '100%';

        add('is-open');

        setTimeout(() => {
            root.classList.remove('intro-pending');
        }, 350);

        setTimeout(() => intro.remove(), 1300);
    };

    const frame = (now) => {
        const elapsed = now - start;

        let progress = Math.min(elapsed / MIN, 1);

        if (!videoReady && elapsed < CAP) {
            progress = Math.min(progress, 0.96);
        }

        if (bar) {
            bar.style.transform = `scaleX(${progress})`;
        }

        if (pct) {
            pct.textContent = Math.round(progress * 100) + '%';
        }

        if (elapsed >= MIN && (videoReady || elapsed >= CAP)) {
            return finish();
        }

        raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    T(() => add('is-lines'), 150);
    T(typeTerm, 350);
    T(() => add('is-logo'), 2150);
    T(() => add('is-scan'), 2450);
    T(() => add('is-name'), 2800);

    $('#in-skip')?.addEventListener('click', finish);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') finish();
    });
}

/* ==========================================================
   MENU MOBILE LAMA
========================================================== */

const menuBtn = $('#menu-btn');
const mobileMenu = $('#mobile-menu');

if (menuBtn && mobileMenu) {
    const toggle = (open) => {
        mobileMenu.classList.toggle('hidden', !open);

        $('#icon-open')?.classList.toggle('hidden', open);
        $('#icon-close')?.classList.toggle('hidden', !open);

        menuBtn.setAttribute('aria-expanded', String(open));
    };

    menuBtn.addEventListener('click', () => {
        toggle(mobileMenu.classList.contains('hidden'));
    });

    $$('a', mobileMenu).forEach((link) => {
        link.addEventListener('click', () => toggle(false));
    });
}

/* ==========================================================
   MENU NAVIGASI HUD
========================================================== */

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

        hxBurger.setAttribute(
            'aria-label',
            open ? 'Tutup menu navigasi' : 'Buka menu navigasi'
        );

        hxMenu.setAttribute('aria-hidden', String(!open));
        hxMenu.inert = !open;

        if (open) {
            menuLinks[0]?.focus({ preventScroll: true });
        } else if (refocus) {
            hxBurger.focus({ preventScroll: true });
        }
    };

    const isOpen = () => hxNav.classList.contains('is-open');

    $('#hx-close')?.addEventListener('click', () => {
        setOpen(false, true);
    });

    hxBurger.addEventListener('click', () => {
        setOpen(!isOpen());
    });

    hxBackdrop?.addEventListener('click', () => {
        setOpen(false);
    });

    document.addEventListener('pointerdown', (e) => {
        if (isOpen() && !hxNav.contains(e.target)) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen()) {
            setOpen(false, true);
        }
    });

    menuLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            const id = link.getAttribute('href') || '';
            const target = id.startsWith('#') ? $(id) : null;

            setOpen(false);

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: reduceMotion ? 'auto' : 'smooth',
                block: 'start'
            });

            history.pushState(null, '', id);
        });
    });

    $$('.hx-links a, .hx-brand').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
    });
}

/* ==========================================================
   KEMBALI KE ATAS (logo navbar & tombol footer)
========================================================== */

$$('.hx-brand, .hx-top').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? 'auto' : 'smooth'
        });

        history.replaceState(null, '', location.pathname + location.search);
    });
});

/* ==========================================================
   MENU AKTIF SAAT SCROLL
========================================================== */

const links = $$('.nav-link, #hx-nav a');
const sections = $$('main section[id]');

if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                links.forEach((link) => {
                    const active =
                        link.getAttribute('href') === '#' + entry.target.id;

                    link.setAttribute('aria-current', String(active));
                    link.classList.toggle('is-active', active);

                    if (active && link.closest('#hx-menu')) {
                        const current = $('#hx-cur');

                        if (current) {
                            current.textContent =
                                link.dataset.label || link.textContent.trim();
                        }
                    }
                });
            });
        },
        {
            rootMargin: '-45% 0px -50% 0px'
        }
    );

    sections.forEach((section) => navObs.observe(section));
}

/* ==========================================================
   AUTO STAGGER REVEAL
========================================================== */

$$('main section[id]').forEach((section) => {
    let i = 0;

    $$('h2, .glass, form', section).forEach((element) => {
        if (
            element.classList.contains('reveal') ||
            element.parentElement.closest('.reveal')
        ) {
            return;
        }

        element.classList.add('reveal');

        if (!element.style.getPropertyValue('--d')) {
            element.style.setProperty(
                '--d',
                (i++ % 6) * 0.09 + 's'
            );
        }
    });
});

/* ==========================================================
   SCROLL REVEAL
========================================================== */

if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add('is-visible');
                revealObs.unobserve(entry.target);
            });
        },
        {
            rootMargin: '0px 0px -60px 0px'
        }
    );

    $$('.reveal').forEach((element) => revealObs.observe(element));
} else {
    $$('.reveal').forEach((element) => {
        element.classList.add('is-visible');
    });
}

/* ==========================================================
   PROGRESS SCROLL FOOTER
========================================================== */

const prog = $('#hx-prog');

if (prog) {
    const update = () => {
        const max =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = max > 0 ? window.scrollY / max : 0;

        prog.style.setProperty(
            '--p',
            Math.max(15, progress * 100) + '%'
        );
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    update();
}

/* ==========================================================
   NAVBAR BERUBAH SAAT SCROLL
========================================================== */

const hxNavEl = $('#hx-nav');

if (hxNavEl) {
    const onScroll = () => {
        hxNavEl.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    onScroll();
}

/* ==========================================================
   INDIKATOR HUD: UPTIME
========================================================== */

const upEl = $('#fx-up');

if (upEl) {
    const startTime = Date.now();

    const pad = (number) => String(number).padStart(2, '0');

    setInterval(() => {
        const seconds = Math.floor((Date.now() - startTime) / 1000);

        upEl.textContent =
            `${pad(Math.floor(seconds / 3600))}:` +
            `${pad(Math.floor(seconds / 60) % 60)}:` +
            `${pad(seconds % 60)}`;
    }, 1000);
}

/* ==========================================================
   INDIKATOR SCROLL
========================================================== */

const scrollEl = $('#fx-scroll');

if (scrollEl) {
    const update = () => {
        const max =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = max > 0
            ? (window.scrollY / max) * 100
            : 0;

        scrollEl.textContent = String(Math.round(progress)).padStart(3, '0');
    };

    window.addEventListener('scroll', update, { passive: true });

    update();
}

/* ==========================================================
   LAZY LOADING GAMBAR
========================================================== */

$$('img').forEach((img) => {
    if (!img.hasAttribute('loading')) {
        img.loading = 'lazy';
    }

    img.decoding = 'async';
});

/* ==========================================================
   ANIMASI ANGKA STATISTIK ABOUT
========================================================== */

if (!reduceMotion && 'IntersectionObserver' in window) {
    const nums = $$('#about *').filter((element) => {
        return (
            element.children.length === 0 &&
            /^\d{1,3}(\+|%|K)?$/.test(element.textContent.trim())
        );
    });

    const countObs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                countObs.unobserve(entry.target);

                const element = entry.target;
                const match = element.dataset.final.match(/^(\d+)(.*)$/);

                if (!match) return;

                const end = Number(match[1]);
                const suffix = match[2];

                const startTime = performance.now();

                const step = (now) => {
                    const progress = Math.min(
                        (now - startTime) / 1300,
                        1
                    );

                    const value = Math.round(
                        end * (1 - Math.pow(1 - progress, 3))
                    );

                    element.textContent = value + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(step);
                    }
                };

                requestAnimationFrame(step);
            });
        },
        {
            threshold: 0.6
        }
    );

    nums.forEach((element) => {
        element.dataset.final = element.textContent.trim();

        element.textContent =
            '0' + element.dataset.final.replace(/^\d+/, '');

        countObs.observe(element);
    });
}

/* ==========================================================
   KURSOR KUSTOM, PARALLAX, MAGNETIC
========================================================== */

if (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !reduceMotion
) {
    const ring = $('.fx-cursor');
    const dot = $('.fx-dot');

    let tx = innerWidth / 2;
    let ty = innerHeight / 2;

    let x = tx;
    let y = ty;

    let px = 0;
    let py = 0;

    let cx = 0;
    let cy = 0;

    let scale = 1;
    let run = false;
    let seen = false;

    const loop = () => {
        x += (tx - x) * 0.18;
        y += (ty - y) * 0.18;

        cx += (px - cx) * 0.06;
        cy += (py - cy) * 0.06;

        if (ring) {
            ring.style.transform =
                `translate3d(${x}px,${y}px,0) scale(${scale})`;
        }

        if (dot) {
            dot.style.transform =
                `translate3d(${tx}px,${ty}px,0)`;
        }

        if (video) {
            video.style.transform =
                `scale(1.05) translate3d(${-cx * 10}px,${-cy * 7}px,0)`;
        }

        if (
            Math.abs(tx - x) +
            Math.abs(ty - y) +
            Math.abs(px - cx) +
            Math.abs(py - cy) > 0.05
        ) {
            requestAnimationFrame(loop);
        } else {
            run = false;
        }
    };

    let magnetic = null;

    const resetMagnetic = () => {
        if (!magnetic) return;

        magnetic.style.removeProperty('--tx');
        magnetic.style.removeProperty('--ty');

        magnetic = null;
    };

    window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;

        tx = e.clientX;
        ty = e.clientY;

        px = (e.clientX / innerWidth) * 2 - 1;
        py = (e.clientY / innerHeight) * 2 - 1;

        if (!seen) {
            seen = true;
            root.classList.add('has-cursor');
        }

        if (!run) {
            run = true;
            requestAnimationFrame(loop);
        }

        const element = e.target.closest?.('.hx-btn, .btn, .hx-top');

        if (magnetic && magnetic !== element) {
            resetMagnetic();
        }

        if (element) {
            magnetic = element;

            const rect = element.getBoundingClientRect();

            element.style.setProperty(
                '--tx',
                (e.clientX - rect.left - rect.width / 2) * 0.22 + 'px'
            );

            element.style.setProperty(
                '--ty',
                (e.clientY - rect.top - rect.height / 2) * 0.28 + 'px'
            );
        }

        scale = e.target.closest?.(
            'a, button, input, textarea, .glass'
        ) ? 1.6 : 1;
    }, { passive: true });

    document.addEventListener('pointerleave', resetMagnetic);
}

/* ==========================================================
   SUARA HOVER
========================================================== */

const sfxBtns = $$('#hx-sound, #hx-sound-m');

if (sfxBtns.length) {
    let on = false;
    let audioContext;

    const blip = (frequency = 900, duration = 0.06) => {
        if (!on) return;

        try {
            audioContext ||= new (
                window.AudioContext || window.webkitAudioContext
            )();

            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();

            oscillator.type = 'sine';
            oscillator.frequency.value = frequency;

            gain.gain.setValueAtTime(0.03, audioContext.currentTime);

            gain.gain.exponentialRampToValueAtTime(
                0.0001,
                audioContext.currentTime + duration
            );

            oscillator.connect(gain).connect(audioContext.destination);

            oscillator.start();
            oscillator.stop(audioContext.currentTime + duration);
        } catch {}
    };

    const sync = () => {
        sfxBtns.forEach((button) => {
            const attribute =
                button.getAttribute('role') === 'switch'
                    ? 'aria-checked'
                    : 'aria-pressed';

            button.setAttribute(attribute, String(on));
        });

        const top = $('#hx-sound');

        if (top) {
            top.textContent = on ? 'SFX ON' : 'SFX OFF';
        }

        const label = $('#hx-sound-m .hx-sw-t');

        if (label) {
            label.textContent = on ? 'ON' : 'OFF';
        }
    };

    sfxBtns.forEach((button) => {
        button.addEventListener('click', () => {
            on = !on;

            sync();
            blip(1200, 0.08);
        });
    });

    document.addEventListener('mouseover', (e) => {
        const element = e.target.closest?.('a, button, .glass');

        if (
            element &&
            !sfxBtns.includes(element) &&
            !element.contains(e.relatedTarget)
        ) {
            blip(700 + Math.random() * 200);
        }
    });
}

/* ==========================================================
   SKILLS SECTION
========================================================== */

(function initSkills() {
    const run = () => {
        const section = document.getElementById('skills');

        if (!section) return;

        const reduce = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        const tabs = section.querySelectorAll('.sk-tab');
        const cells = section.querySelectorAll('.sk-cell');
        const status = document.getElementById('sk-status');

        /* Filter kategori */
        tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const active =
                    tab.getAttribute('aria-pressed') === 'true';

                tabs.forEach((item) => {
                    item.setAttribute('aria-pressed', 'false');
                });

                const category = active ? null : tab.dataset.cat;

                if (category) {
                    tab.setAttribute('aria-pressed', 'true');
                }

                let shown = 0;

                cells.forEach((cell) => {
                    const match =
                        !category || cell.dataset.cat === category;

                    cell.classList.toggle('sk-hide', !match);

                    if (match) shown++;
                });

                if (status) {
                    status.textContent = category
                        ? `Menampilkan ${shown} skill kategori ${tab.textContent.trim()}`
                        : `Menampilkan semua ${shown} skill`;
                }
            });
        });

        /* Efek ketik CURRENTLY LEARNING */
        const typed = document.getElementById('sk-typed');
        const learn = section.querySelector('.sk-learn');

        if (typed && learn && !reduce) {
            const full = typed.textContent.trim();
            const paragraph = typed.parentElement;

            if (full) {
                let shown = 0;
                let direction = 1;
                let timer = 0;
                let running = false;
                let visible = false;

                const lock = () => {
                    const current = shown;

                    typed.textContent = full;

                    paragraph.style.minHeight = '';
                    paragraph.style.minHeight =
                        paragraph.offsetHeight + 'px';

                    typed.textContent = full.slice(0, current);
                };

                lock();
                typed.textContent = '';

                const wait = (fn, ms) => {
                    clearTimeout(timer);
                    timer = setTimeout(fn, ms);
                };

                const loop = () => {
                    if (!visible || document.hidden) {
                        running = false;
                        paragraph.classList.remove('is-typing');
                        return;
                    }

                    running = true;
                    paragraph.classList.add('is-typing');

                    if (direction === 1) {
                        typed.textContent = full.slice(0, ++shown);

                        if (shown >= full.length) {
                            direction = -1;

                            paragraph.classList.remove('is-typing');

                            return wait(loop, 2400);
                        }

                        return wait(
                            loop,
                            26 + Math.random() * 34
                        );
                    }

                    typed.textContent = full.slice(0, --shown);

                    if (shown <= 0) {
                        direction = 1;

                        paragraph.classList.remove('is-typing');

                        return wait(loop, 700);
                    }

                    wait(loop, 14);
                };

                const kick = () => {
                    if (!running && visible && !document.hidden) {
                        wait(loop, shown ? 200 : 450);
                    }
                };

                if ('IntersectionObserver' in window) {
                    new IntersectionObserver((entries) => {
                        visible = entries.some(
                            (entry) => entry.isIntersecting
                        );

                        if (visible) kick();
                    }, { threshold: 0.4 }).observe(learn);
                } else {
                    visible = true;
                    kick();
                }

                document.addEventListener('visibilitychange', kick);

                let resizeTimer = 0;

                window.addEventListener('resize', () => {
                    clearTimeout(resizeTimer);
                    resizeTimer = setTimeout(lock, 200);
                });
            }
        }

        /* Animasi bar + hitung persen */
        const countUp = () => {
            section.querySelectorAll('.sk-pct b[data-v]').forEach((el) => {
                const target = Number(el.dataset.v);

                if (reduce) {
                    el.textContent = target;
                    return;
                }

                const startTime = performance.now();
                const duration = 1300;

                const step = (now) => {
                    const progress = Math.min(
                        (now - startTime) / duration,
                        1
                    );

                    el.textContent = Math.round(
                        target * (1 - Math.pow(1 - progress, 3))
                    );

                    if (progress < 1) {
                        requestAnimationFrame(step);
                    }
                };

                el.textContent = 0;

                requestAnimationFrame(step);
            });
        };

        if (!('IntersectionObserver' in window)) {
            section.classList.add('sk-in');
            countUp();
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    section.classList.add('sk-in');

                    countUp();

                    observer.disconnect();
                }
            },
            {
                threshold: 0.2
            }
        );

        observer.observe(section);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();