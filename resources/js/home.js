import '../css/home.css';
import '../css/home-land.css';
import '../css/home-loader.css';

/* =====================================================
   HOME — landing sinematik (#home)
   Urutan:
   1. foto orang naik dari bawah (di depan tulisan)
   2. nama ditulis huruf per huruf di belakang foto
   3. setelah selesai -> nyala bersih (cahaya + kilau)
   4. "Presented By" muncul, lalu tombol TINJAU
   5. hover TINJAU -> tombol & adegan zoom-in
   6. klik TINJAU -> transisi shutter -> loncat ke #about
   Mulai setelah intro selesai (html.intro-pending hilang).
   Memutar ulang setiap kali pengunjung kembali ke atas.
   ===================================================== */

const $ = (s, r = document) => r.querySelector(s);
const root = document.documentElement;

/* Ukuran poster acuan (1600x900). Foto orang & posisi tulisan dihitung dari sini. */
const POSTER = { w: 1600, y0: 40, h: 860 };            // y0: bagian atas poster yang kosong dipotong
const PERSON = { x: 337, y: 79, w: 922, h: 821 };      // kotak potongan foto di poster
const TEXT = { cx: 812.5, cy: 380, w: 1355, cap: 280 };          // pusat & lebar tulisan nama di poster
const CREDIT = { x: 1020, y: 548, w: 550, fs: 27 };    // baris "Presented By"

const TXT = {
  id: {
    cta: 'TINJAU', aria: 'Tinjau portofolio',
    scan: '> MEMINDAI PORTOFOLIO...', err: '! GALAT 0x404: AKSES DITOLAK', byp: '> MENEMBUS FIREWALL...', ok: '> AKSES DITERIMA',
    s1: 'MEMINDAI', s2: 'SINYAL HILANG', s3: 'MENCOBA ULANG', s4: 'SELESAI',
    crit: '\u26A0 GALAT SISTEM KRITIS', head: 'GALAT SISTEM', warn: 'PERINGATAN', okb: 'OKE',
    pops: ['AKSES TIDAK SAH TERDETEKSI', 'PELANGGARAN FIREWALL', 'MEMORI RUSAK 0x00A3F', 'KERNEL PANIC', 'KONEKSI TERPUTUS', 'BERKAS SISTEM HILANG', 'AUTENTIKASI GAGAL', 'DATA TERKORUPSI', 'PROSES TIDAK MERESPONS', 'PERINTAH DITOLAK'],
  },
  en: {
    cta: 'EXPLORE', aria: 'Explore portfolio',
    scan: '> SCANNING PORTFOLIO...', err: '! ERROR 0x404: ACCESS DENIED', byp: '> BYPASSING FIREWALL...', ok: '> ACCESS GRANTED',
    s1: 'SCANNING', s2: 'SIGNAL LOST', s3: 'RETRYING', s4: 'COMPLETE',
    crit: '\u26A0 CRITICAL SYSTEM ERROR', head: 'SYSTEM ERROR', warn: 'WARNING', okb: 'OK',
    pops: ['UNAUTHORIZED ACCESS DETECTED', 'FIREWALL BREACH', 'MEMORY CORRUPT 0x00A3F', 'KERNEL PANIC', 'CONNECTION LOST', 'SYSTEM FILE MISSING', 'AUTHENTICATION FAILED', 'DATA CORRUPTED', 'PROCESS NOT RESPONDING', 'COMMAND REJECTED'],
  },
};

/* Landing selalu jadi tampilan pertama: setiap kali halaman dibuka / di-refresh, mulai dari atas
   (tidak lompat ke #about, #projects, dll. dan tidak memulihkan posisi scroll lama). */
try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) { /* abaikan */ }
(function startAtLanding() {
  const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  if (location.hash && location.hash !== '#home') {
    try { history.replaceState(null, '', location.pathname + location.search + '#home'); } catch (e) { /* abaikan */ }
  }
  toTop();
  window.addEventListener('load', toTop, { once: true });
})();

function init() {
  const hm = $('#home');
  if (!hm || hm.dataset.hmInit) return;
  hm.dataset.hmInit = '1';

  const scene = $('#hm-scene');
  const wordbox = $('#hm-wordbox');
  const word = $('.hm-word', wordbox);
  const letters = [...wordbox.querySelectorAll('.hm-l')];
  const caret = $('#hm-caret');
  const credit = $('#hm-credit');
  const cta = $('#hm-cta');
  const ctaT = $('#hm-cta-t');
  const shutter = $('#hm-shutter');
  const scT = $('#hm-sc-t');
  const scS = $('#hm-sc-s');
  const scBar = $('#hm-sc-bar');
  const scPct = $('#hm-sc-pct');
  const pop = $('#hm-pop');
  const alertEl = $('#hm-alert');
  if (!scene || !wordbox || !word || !cta || !shutter) return;

  /* ---------- dua halaman: LANDING (halaman 1) dan ABOUT dst (halaman 2) ----------
     Selama landing aktif, scroll dikunci dan bagian lain tidak bisa difokus.
     Setelah masuk, landing disembunyikan; klik logo untuk kembali ke landing. */
  const restSections = () => [...document.querySelectorAll('main > section:not(#home)')];
  const lockLanding = (on) => {
    root.classList.toggle('hm-land', on);
    root.classList.toggle('hm-entered', !on);
    root.classList.toggle('hm-green', !on);        /* latar Matrix hijau hanya setelah TINJAU */
    restSections().forEach((el) => { el.inert = on; });
  };
  const toTopNow = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  lockLanding(true);

  /* shutter harus menutup seluruh layar, di atas navbar: pindahkan ke <body> */
  document.body.appendChild(shutter);

  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mqFine = matchMedia('(hover: hover) and (pointer: fine)');
  const isLite = () => root.classList.contains('pj-lite') || document.body.classList.contains('pj-lite');

  /* ---------- bahasa tombol ---------- */
  /* lang.js menyimpan pilihan di localStorage 'af-lang' dan mengisi <html lang> setelah modul ini jalan,
     jadi baca penyimpanan lebih dulu, baru atribut lang. */
  const getLang = () => {
    let v = '';
    try { v = localStorage.getItem('af-lang') || ''; } catch (e) { /* abaikan */ }
    if (v !== 'id' && v !== 'en') v = root.lang || 'id';
    return String(v).toLowerCase().startsWith('en') ? 'en' : 'id';
  };
  const applyLang = () => {
    const l = TXT[getLang()];
    ctaT.textContent = l.cta;
    cta.setAttribute('aria-label', l.aria);
  };
  applyLang();
  new MutationObserver(applyLang).observe(root, { attributes: true, attributeFilter: ['lang'] });
  document.addEventListener('langchange', applyLang);
  window.addEventListener('storage', applyLang);
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('[data-lang],[data-set-lang],[data-i18n-switch],.hx-lang')) setTimeout(applyLang, 80);
  }, true);

  /* ---------- ruang yang tertutup navbar / footer (pada scroll 0) ---------- */
  const cssPx = (name, fb) => {
    const v = parseFloat(getComputedStyle(root).getPropertyValue(name));
    return Number.isFinite(v) ? v : fb;
  };
  function chrome(H) {
    /* landing = layar penuh (navbar & footer disembunyikan, padding body dihapus) */
    if (root.classList.contains('hm-land')) return { top: 0, bot: 0 };
    const vh = innerHeight;
    let navB = 0, footH = 0, hasFoot = false, foundNav = false;
    /* offsetHeight (bukan getBoundingClientRect) agar tidak terpengaruh animasi masuk navbar */
    document.querySelectorAll('header, nav, .hx-nav').forEach((el) => {
      if (hm.contains(el)) return;
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
      const top = parseFloat(cs.top) || 0;
      if (top > 8 || el.offsetHeight < 20 || el.offsetHeight > 170) return;
      navB = Math.max(navB, top + el.offsetHeight);
      foundNav = true;
    });
    document.querySelectorAll('footer, .hx-foot').forEach((el) => {
      if (hm.contains(el)) return;
      hasFoot = true;
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
      const bottom = parseFloat(cs.bottom) || 0;
      if (bottom > 8 || el.offsetHeight < 20 || el.offsetHeight > 170) return;
      footH = Math.max(footH, bottom + el.offsetHeight);
    });
    if (!foundNav) navB = cssPx('--hx-nav-h', 84);
    if (!hasFoot) footH = cssPx('--hx-foot-h', 60);

    /* posisi section di dokumen: body biasanya sudah diberi padding oleh tinggi navbar/footer */
    const docTop = hm.getBoundingClientRect().top + window.scrollY;
    return {
      top: Math.max(0, navB - docTop),
      bot: Math.max(0, docTop + H - (vh - footH)),
    };
  }

  /* ---------- skala tulisan nama agar pas lebar ---------- */
  const ctx = document.createElement('canvas').getContext('2d');
  function fitWord(tw, cx, cy, tcap) {
    wordbox.style.fontSize = '1000px';
    const w = word.offsetWidth || 1;
    const fs = (1000 * tw) / w;
    wordbox.style.fontSize = fs + 'px';

    let cap = fs * 0.72, fa = fs * 0.9, fd = fs * 0.2;
    try {
      ctx.font = `400 ${fs}px ${getComputedStyle(wordbox).fontFamily}`;
      const m = ctx.measureText('A');
      if (m.actualBoundingBoxAscent) cap = m.actualBoundingBoxAscent;
      if (m.fontBoundingBoxAscent) { fa = m.fontBoundingBoxAscent; fd = m.fontBoundingBoxDescent; }
    } catch (e) { /* pakai perkiraan */ }

    const lh = fs * 1.1;
    const baseline = (lh - (fa + fd)) / 2 + fa;
    const capCenter = baseline - cap / 2;
    /* tinggi huruf disamakan dengan poster (apa pun fontnya) */
    const sy = Math.max(0.8, Math.min(1.3, tcap / cap));
    wordbox.style.transformOrigin = `0 ${capCenter}px`;
    wordbox.style.transform = Math.abs(sy - 1) > 0.01 ? `scaleY(${sy.toFixed(3)})` : '';
    wordbox.style.left = cx - tw / 2 + 'px';
    wordbox.style.top = cy - capCenter + 'px';
    scene.style.setProperty('--fs', fs + 'px');
  }

  /* ---------- tata letak ---------- */
  function layout() {
    const W = hm.clientWidth;
    const H = hm.clientHeight;
    if (!W || !H) return;                    /* landing sedang disembunyikan */
    const { top, bot } = chrome(H);
    const availH = Math.max(240, H - top - bot);
    const portrait = W / availH < 0.9;

    let sw, sh, P, T, C;

    if (!portrait) {
      /* Desktop / landscape: poster 16:9 utuh, dikecilkan agar muat di antara navbar & footer */
      const s = Math.min(availH / POSTER.h, W / POSTER.w);
      sw = POSTER.w * s;
      sh = POSTER.h * s;
      P = { l: PERSON.x * s, t: (PERSON.y - POSTER.y0) * s, w: PERSON.w * s, h: PERSON.h * s };
      T = { w: TEXT.w * s, cx: TEXT.cx * s, cy: (TEXT.cy - POSTER.y0) * s, cap: TEXT.cap * s };
      C = { l: CREDIT.x * s, t: (CREDIT.y - POSTER.y0) * s, w: CREDIT.w * s, fs: Math.max(11, CREDIT.fs * s) };
    } else {
      /* HP / portrait: tulisan hampir selebar layar, foto di bawah */
      sw = W;
      sh = availH;
      const pw = Math.min(W * 0.9, availH * 0.62 * (PERSON.w / PERSON.h));
      const ph = (pw * PERSON.h) / PERSON.w;
      P = { l: (W - pw) / 2, t: sh - ph, w: pw, h: ph };
      T = { w: W * 0.93, cx: W / 2, cy: P.t + ph * 0.36, cap: W * 0.93 * (TEXT.cap / TEXT.w) };
      const cw = Math.min(W * 0.8, 320);
      C = { l: (W - cw) / 2, t: P.t + ph * 0.58, w: cw, fs: 11 };
    }

    scene.style.bottom = bot + 'px';
    scene.style.setProperty('--sw', sw + 'px');
    scene.style.setProperty('--sh', sh + 'px');
    scene.style.setProperty('--pl', P.l + 'px');
    scene.style.setProperty('--pt', P.t + 'px');
    scene.style.setProperty('--pw', P.w + 'px');
    scene.style.setProperty('--ph', P.h + 2 + 'px');          /* +2px: tidak ada celah di dasar */
    scene.style.setProperty('--cb', Math.max(14, Math.min(26, sh * 0.03)) + 'px');

    credit.style.left = C.l + 'px';
    credit.style.top = C.t + 'px';
    credit.style.width = C.w + 'px';
    credit.style.fontSize = C.fs + 'px';

    fitWord(T.w, T.cx, T.cy, T.cap);
  }

  /* ---------- kursor pengetik ---------- */
  let caretAnim = null;
  function runCaret(t0, step) {
    if (!caret || !caret.animate || !letters.length) return;
    const n = letters.length;
    const total = t0 + n * step + 260;
    const x = (i) => (i < n ? letters[i].offsetLeft : letters[n - 1].offsetLeft + letters[n - 1].offsetWidth);
    const frames = [{ offset: 0, opacity: 0, transform: `translate3d(${x(0)}px,0,0)` }];
    for (let i = 0; i <= n; i++) {
      frames.push({ offset: (t0 + i * step) / total, opacity: 1, transform: `translate3d(${x(i)}px,0,0)` });
    }
    frames.push({ offset: 1, opacity: 0, transform: `translate3d(${x(n)}px,0,0)` });
    caretAnim = caret.animate(frames, { duration: total, easing: 'linear', fill: 'both' });
  }

  /* ---------- alur animasi ---------- */
  const CLS = ['hm-go', 'hm-lit', 'hm-credit-on', 'hm-cta-on', 'hm-done', 'is-leaving', 'is-glitch'];
  let state = 'wait';                       /* wait | play | done | away */
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function reset() {
    timers.forEach(clearTimeout);
    timers = [];
    if (caretAnim) { caretAnim.cancel(); caretAnim = null; }
    hm.classList.remove(...CLS);
    scene.classList.remove('is-zoom');
  }

  function play() {
    reset();
    layout();
    void hm.offsetWidth;                    /* paksa reflow agar animasi mulai dari awal */
    state = 'play';

    if (mqReduce.matches) {
      hm.classList.add('hm-go', 'hm-lit', 'hm-credit-on', 'hm-cta-on', 'hm-done');
      state = 'done';
      return;
    }

    const lite = isLite();
    const step = lite ? 100 : 150;
    const t0 = lite ? 450 : 600;
    hm.style.setProperty('--step', step + 'ms');
    hm.style.setProperty('--t0', t0 + 'ms');

    hm.classList.add('hm-go');
    runCaret(t0, step);

    const tText = t0 + (letters.length - 1) * step + 460;     /* huruf terakhir selesai ditulis */
    later(() => hm.classList.add('hm-lit'), tText + 40);          /* nyala bersih */
    later(() => hm.classList.add('hm-credit-on'), tText + 520);
    later(() => hm.classList.add('hm-cta-on'), tText + 950);
    later(() => { hm.classList.add('hm-done'); state = 'done'; }, tText + 2300);
  }

  /* putar ulang saat pengunjung kembali ke atas */
  let visible = true;
  new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      visible = e.isIntersecting;
      if (!e.isIntersecting && (state === 'play' || state === 'done')) {
        reset();
        state = 'away';
      } else if (e.isIntersecting && e.intersectionRatio >= 0.2 && state === 'away') {
        play();
      }
    });
  }, { threshold: [0, 0.2] }).observe(hm);

  /* ---------- hover: HANYA tombol yang membesar, foto dan nama diam ---------- */
  const besar = (on) => {
    if (cta.animate) cta.animate({ scale: on ? '1.1' : '1' }, { duration: 250, easing: 'ease-out', fill: 'forwards' });
  };
  cta.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') besar(true); });
  cta.addEventListener('pointerleave', () => besar(false));
  cta.addEventListener('focus', () => { if (cta.matches(':focus-visible')) besar(true); });
  cta.addEventListener('blur', () => besar(false));

  /* ---------- paralaks kursor (hanya mouse, bukan mode ringan) ---------- */
  let tx = 0, ty = 0, px = 0, py = 0, raf = 0;
  const tick = () => {
    raf = 0;
    px += (tx - px) * 0.08;
    py += (ty - py) * 0.08;
    scene.style.setProperty('--mx', px.toFixed(3));
    scene.style.setProperty('--my', py.toFixed(3));
    if (Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002) raf = requestAnimationFrame(tick);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  hm.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !mqFine.matches || mqReduce.matches || isLite() || !visible) return;
    if (e.target.closest('#hm-cta')) { tx = px; ty = py; return; }   /* diam saat di atas tombol */
    const r = hm.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    kick();
  });
  hm.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });

  /* ---------- klik TINJAU -> shutter -> #about ---------- */
  let busy = false;

  /* masuk ke halaman 2 (ABOUT): landing disembunyikan, scroll dibuka */
  function enter() {
    lockLanding(false);
    toTopNow();
    reset();
    state = 'away';
  }

  function goAbout() {
    enter();
    try { if (location.hash !== '#about') history.pushState(null, '', '#about'); } catch (e) { /* abaikan */ }
  }

  /* kembali ke halaman 1 (klik logo) */
  function showLanding() {
    if (!root.classList.contains('hm-entered')) return;
    lockLanding(true);
    toTopNow();
    try { history.replaceState(null, '', location.pathname + location.search + '#home'); } catch (e) { /* abaikan */ }
    layout();
    play();
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest ? e.target : null;
    if (!t) return;
    if (t.closest('.hx-brand')) { showLanding(); return; }
    /* klik menu navbar saat masih di landing: langsung masuk, lalu biarkan navigasi biasa jalan */
    if (root.classList.contains('hm-land') && t.closest('#hx-nav a[href^="#"]')) enter();
  }, true);

  /* progres palsu: bar & persen dianimasikan sampai nilai tertentu */
  let barVal = 0, barRaf = 0;
  const setBar = (v) => {
    barVal = v;
    scBar.style.transform = `scaleX(${v})`;
    scPct.textContent = Math.round(v * 100) + '%';
  };
  const tween = (to, ms) => {
    cancelAnimationFrame(barRaf);
    const from = barVal, t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      setBar(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) barRaf = requestAnimationFrame(step);
    };
    barRaf = requestAnimationFrame(step);
  };

  let typeTm = 0;
  const typeText = (str, speed = 16) => {
    clearInterval(typeTm);
    scT.textContent = '';
    let i = 0;
    typeTm = setInterval(() => {
      scT.textContent = str.slice(0, ++i);
      if (i >= str.length) clearInterval(typeTm);
    }, speed);
  };

  /* ---------- bunyi error (WebAudio, tanpa file) ---------- */
  let actx = null;
  const SOUND = false;                         /* ubah ke true untuk menyalakan bunyi lagi */
  const audio = () => {
    if (!SOUND) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      actx = actx || new AC();
      if (actx.state === 'suspended') actx.resume();
      return actx;
    } catch (e) { return null; }
  };
  const tone = (f, at, d, type = 'square', g = 0.05) => {
    if (!actx) return;
    const o = actx.createOscillator(), v = actx.createGain();
    o.type = type;
    o.frequency.value = f;
    v.gain.setValueAtTime(g, at);
    v.gain.exponentialRampToValueAtTime(0.0001, at + d);
    o.connect(v).connect(actx.destination);
    o.start(at);
    o.stop(at + d + 0.02);
  };
  const noise = (at, d, g = 0.07) => {
    if (!actx) return;
    const n = Math.floor(actx.sampleRate * d);
    const buf = actx.createBuffer(1, n, actx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = actx.createBufferSource(), v = actx.createGain();
    s.buffer = buf;
    v.gain.value = g;
    s.connect(v).connect(actx.destination);
    s.start(at);
  };
  const sfxAlarm = () => {
    if (!audio()) return;
    const t = actx.currentTime;
    noise(t, 0.3);
    for (let i = 0; i < 18; i++) tone(i % 2 ? 720 : 960, t + 0.05 + i * 0.14, 0.11, 'square', 0.05);
  };
  const sfxBlip = () => {
    if (actx) tone(280 + Math.random() * 520, actx.currentTime, 0.06, 'square', 0.03);
  };
  const sfxOk = () => {
    if (!audio()) return;
    const t = actx.currentTime;
    tone(660, t, 0.16, 'sine', 0.07);
    tone(990, t + 0.13, 0.28, 'sine', 0.07);
  };


  /* ---------- konsol "server error" di panel loading ---------- */
  const box = shutter.querySelector('.hm-sc-box');
  const SRV = ['SRV-01 DATABASE', 'SRV-02 API-GATEWAY', 'SRV-03 AUTH', 'SRV-04 CDN-EDGE'];
  const STATE = {
    scan: [['CEK', 'is-s'], ['CEK', 'is-s'], ['CEK', 'is-s'], ['CEK', 'is-s']],
    err:  [['DOWN', 'is-e'], ['TIMEOUT', 'is-e'], ['500', 'is-e'], ['LOST', 'is-e']],
    byp:  [['RETRY', 'is-w'], ['RETRY', 'is-w'], ['REROUTE', 'is-w'], ['RETRY', 'is-w']],
    ok:   [['ONLINE', 'is-o'], ['ONLINE', 'is-o'], ['ONLINE', 'is-o'], ['ONLINE', 'is-o']],
  };
  const hx = (n = 8) => Math.floor(Math.random() * 16 ** n).toString(16).toUpperCase().padStart(n, '0');
  const LOGS = {
    scan: () => [['INFO', 'mount /dev/af0 ... ok'], ['INFO', 'resolve alfarid.dev -> 10.0.' + (1 + Math.random() * 200 | 0) + '.' + (1 + Math.random() * 250 | 0)],
      ['INFO', 'tls handshake 1.3 ... ok'], ['INFO', 'load module portfolio.core'], ['INFO', 'check checksum 0x' + hx(6)], ['INFO', 'spawn worker #' + (1 + Math.random() * 9 | 0)]],
    err: () => [['FAIL', 'segfault at 0x' + hx(8)], ['FAIL', 'connection reset by peer'], ['WARN', 'packet loss ' + (70 + Math.random() * 29 | 0) + '%'],
      ['FAIL', 'auth token rejected'], ['FATL', 'kernel panic - not syncing'], ['FAIL', '504 upstream timeout'], ['FAIL', 'db pool exhausted'], ['WARN', 'cpu 100% mem 0x' + hx(4)], ['FAIL', 'ssl error ' + hx(4)]],
    byp: () => [['WARN', 'retry #' + (1 + Math.random() * 9 | 0)], ['INFO', 'reroute via node-0x' + hx(3)], ['INFO', 'patch firewall rule ' + (100 + Math.random() * 800 | 0)],
      ['INFO', 'restore session ' + hx(6)], ['WARN', 'flush cache']],
    ok: () => [[' OK ', 'session restored'], [' OK ', 'access granted'], [' OK ', 'loading portfolio']],
  };
  let phase = 'scan', logTm = 0, logEl = null, srvEls = [];
  if (box) {
    const head = document.createElement('div');
    head.className = 'hm-sc-head';
    head.innerHTML = '<b class="d"></b><b class="d"></b><b class="d"></b><span class="t">root@af-server:~ ssh</span><em>LIVE</em>';
    box.insertBefore(head, box.firstChild);
    const grid = document.createElement('div');
    grid.className = 'hm-sc-srv';
    grid.innerHTML = SRV.map((n) => `<div><b></b><span>${n}</span><u></u></div>`).join('');
    const log = document.createElement('div');
    log.className = 'hm-sc-log';
    box.appendChild(grid);
    box.appendChild(log);
    logEl = log;
    srvEls = [...grid.children];
  }
  const setPhase = (p) => {
    phase = p;
    srvEls.forEach((el, i) => {
      const [t, c] = STATE[p][i];
      el.className = c;
      el.lastElementChild.textContent = t;
    });
  };
  const pushLog = () => {
    if (!logEl) return;
    const list = LOGS[phase]();
    const [lv, msg] = list[Math.floor(Math.random() * list.length)];
    const d = new Date();
    const ts = [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
    const row = document.createElement('div');
    row.className = 'l-' + lv.trim().toLowerCase();
    row.textContent = `${ts} ${lv} ${msg}`;
    logEl.appendChild(row);
    while (logEl.children.length > 7) logEl.firstChild.remove();
  };
  const startLog = () => {
    clearInterval(logTm);
    if (logEl) logEl.innerHTML = '';
    logTm = setInterval(pushLog, isLite() ? 260 : 130);
  };
  const stopLog = () => { clearInterval(logTm); };

  /* ---------- banjir jendela error ---------- */
  let popTms = [];
  const addPop = (L) => {
    const w = document.createElement('div');
    const warn = Math.random() < 0.3;
    w.className = 'hm-w' + (warn ? ' is-warn' : '');
    const sc = 0.8 + Math.random() * 0.45;
    const pw = Math.min(270 * sc, innerWidth * 0.72);
    w.style.width = pw + 'px';
    w.style.left = Math.random() * Math.max(0, innerWidth - pw) + 'px';
    w.style.top = Math.random() * Math.max(0, innerHeight - 120) + 'px';
    const code = '0x' + Math.floor(Math.random() * 0xfffff).toString(16).toUpperCase().padStart(5, '0');
    w.innerHTML = `<div class="hm-w-h"><span>\u26A0 ${warn ? L.warn : L.head}</span><span>\u2715</span></div>` +
      `<div class="hm-w-b">${L.pops[Math.floor(Math.random() * L.pops.length)]}<br>${code}</div>` +
      `<span class="hm-w-ok">${L.okb}</span>`;
    pop.appendChild(w);
    if (pop.children.length > 90) pop.firstChild.remove();
    sfxBlip();
  };
  const spawnPops = (L, n, span) => {
    for (let i = 0; i < n; i++) {
      popTms.push(setTimeout(() => addPop(L), Math.pow(i / n, 1.1) * span));
    }
  };
  const clearPops = () => {
    popTms.forEach(clearTimeout);
    popTms = [];
    pop.classList.add('is-clear');
    setTimeout(() => { pop.innerHTML = ''; pop.classList.remove('is-clear'); }, 280);
  };

  cta.addEventListener('click', () => {
    if (busy) return;
    const about = $('#about') || hm.nextElementSibling;
    if (!about) return;
    busy = true;
    scene.classList.remove('is-zoom');

    if (mqReduce.matches) {
      goAbout();
      busy = false;
      return;
    }

    const lite = isLite();
    const k = lite ? 0.7 : 1;                 /* mode ringan: urutan dipercepat */
    audio();                                  /* buka AudioContext di dalam klik (syarat browser) */
    const L = TXT[getLang()];
    const timers2 = [];
    const at = (ms, fn) => timers2.push(setTimeout(fn, ms * k));

    shutter.classList.remove('is-in', 'is-out', 'is-term', 'is-err', 'is-ok');
    setBar(0);
    scT.textContent = '';
    scS.textContent = '';

    shutter.classList.add('is-on');
    void shutter.offsetWidth;
    at(120, () => shutter.classList.add('is-in'));         /* panel menutup layar */
    at(950, () => root.classList.add('hm-green'));         /* layar tertutup: navbar, footer & latar hijau menyala di baliknya */

    at(760, () => {                                        /* 1. pemindaian */
      shutter.classList.add('is-term');
      setPhase('scan'); startLog();
      typeText(L.scan);
      scS.textContent = L.s1;
      tween(0.42, 520 * k);
    });
    at(1350, () => {                                       /* 2. ERROR palsu: jendela peringatan memenuhi layar */
      shutter.classList.add('is-err');
      setPhase('err');
      alertEl.textContent = L.crit;
      typeText(L.err, 10);
      scS.textContent = L.s2;
      tween(0.46, 300 * k);
      sfxAlarm();
      spawnPops(L, lite ? 18 : 60, 2400 * k);               /* jendela muncul pelan-pelan */
    });
    at(4000, () => {                                       /* 3. coba lagi, lolos */
      shutter.classList.remove('is-err');
      setPhase('byp');
      clearPops();
      typeText(L.byp);
      scS.textContent = L.s3;
      tween(0.93, 700 * k);
    });
    at(4800, () => {                                       /* 4. akses diterima */
      shutter.classList.add('is-ok');
      setPhase('ok');
      typeText(L.ok, 14);
      scS.textContent = L.s4;
      tween(1, 260 * k);
      sfxOk();
    });
    at(5400, () => {                                       /* pindah ke halaman 2 di balik panel */
      goAbout();
      about.classList.add('hm-arrive');
      shutter.classList.remove('is-in', 'is-term', 'is-err');
      shutter.classList.add('is-out');                     /* panel terbuka */
    });
    at(6550, () => {
      shutter.classList.remove('is-on', 'is-out', 'is-ok');
      about.classList.remove('hm-arrive');
      clearInterval(typeTm);
      stopLog();
      pop.innerHTML = '';
      busy = false;
    });
  });

  /* ---------- ukuran ulang ---------- */
  let rz = 0;
  const onResize = () => {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(layout);
  };
  window.addEventListener('resize', onResize);
  if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(hm);

  layout();

  /* ---------- mulai: setelah font & intro selesai ---------- */
  const fonts = new Promise((res) => {
    const to = setTimeout(res, root.classList.contains('pj-lite') ? 500 : 1200);
    if (document.fonts && document.fonts.load) {
      document.fonts.load('400 100px "Anton"', 'ALFARID').then(() => document.fonts.ready).then(() => { clearTimeout(to); res(); }, res);
    } else {
      clearTimeout(to);
      res();
    }
  });

  const introDone = new Promise((res) => {
    setTimeout(() => {
      if (!$('#intro') || !root.classList.contains('intro-pending')) { res(); return; }
      let fin = false;
      const done = () => { if (fin) return; fin = true; mo.disconnect(); clearTimeout(tm); setTimeout(res, 150); };
      const mo = new MutationObserver(() => { if (!root.classList.contains('intro-pending')) done(); });
      mo.observe(root, { attributes: true, attributeFilter: ['class'] });
      const tm = setTimeout(done, 9000);
    }, 60);
  });

  Promise.all([fonts, introDone]).then(() => {
    if (root.classList.contains('hm-entered')) { state = 'away'; return; }
    layout();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    const r = hm.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight * 0.8) play();
    else state = 'away';
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();