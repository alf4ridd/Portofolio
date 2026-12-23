import '../css/home-bg.css';

/* Latar foto landing (#home).
   Cukup satu gambar: public/assets/home-bg.jpg
   Dimuat setelah home-anim.js supaya asap dan debu cahaya berada di atas foto. */
const BG_URL = '/assets/home-bg.jpg';

/* ---------- hujan koran ---------- */
function koran(hm) {
  if (hm.querySelector('.hmkr')) return;
  const cv = document.createElement('canvas');
  cv.className = 'hmkr';
  cv.setAttribute('aria-hidden', 'true');
  const smoke = hm.querySelector('.hma-bg');
  if (smoke) { cv.style.zIndex = getComputedStyle(smoke).zIndex; smoke.after(cv); }
  else hm.prepend(cv);

  const g = cv.getContext('2d');
  const lite = document.documentElement.classList.contains('pj-lite');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const SW = 240, SH = 320;

  /* lembaran koran tahun 90-an (nama dan berita rekaan), digambar sekali lalu dipakai berulang */
  const NEWS = [
    ['WARNET MULAI MENJAMUR', 'Anak muda rela antre demi mencoba internet. Tarif per jam dibayar dari uang jajan. Pemilik warung menambah komputer baru karena pengunjung terus berdatangan sejak pagi hingga larut malam.'],
    ['PAGER JADI GAYA BARU', 'Bunyi bip di pinggang kini akrab terdengar di kantor dan kampus. Pengguna bergegas mencari telepon umum untuk membalas pesan. Penjual kartu koin ikut kebanjiran pembeli.'],
    ['KASET BARU LARIS MANIS', 'Toko musik dipadati pembeli sejak pintu dibuka. Lagu andalan diputar berulang kali di radio. Banyak remaja merekam sendiri dan memutar pita dengan pensil saat kusut.'],
    ['FINAL SERU DI GOR KOTA', 'Penonton memenuhi tribun hingga ke tangga. Tim tuan rumah bangkit pada babak penentuan dan disambut sorak panjang. Panitia berjanji menambah kursi musim depan.'],
  ];
  const page = (blur, shade, n) => {
    const c = document.createElement('canvas');
    c.width = (SW + 20) * 2; c.height = (SH + 20) * 2;
    const p = c.getContext('2d');
    p.scale(2, 2);
    if (blur) p.filter = `blur(${blur * 2}px)`;
    p.translate(10, 10);
    p.fillStyle = '#d8ceb2';
    p.fillRect(0, 0, SW, SH);
    const ink = '#211d16';
    const serif = '"Times New Roman", Georgia, serif';
    p.fillStyle = ink;
    p.textAlign = 'center';
    p.font = `900 30px ${serif}`;
    p.fillText('KABAR SENJA', SW / 2, 34, SW - 24);
    p.fillRect(10, 40, SW - 20, 1);
    p.font = `8px ${serif}`;
    p.fillText('Senin, 12 Mei 1997  |  Terbit 16 Halaman  |  Rp 700', SW / 2, 50);
    p.fillRect(10, 54, SW - 20, 2.5);

    const [title, body] = NEWS[n % NEWS.length];
    p.font = `900 20px ${serif}`;
    p.fillText(title, SW / 2, 77, SW - 24);
    p.fillRect(10, 85, SW - 20, 1);

    /* foto hitam putih berbintik */
    p.textAlign = 'left';
    p.fillStyle = '#8d8672';
    p.fillRect(88, 93, 140, 82);
    p.fillStyle = ink;
    for (let y = 96; y < 174; y += 4) {
      for (let x = 91; x < 227; x += 4) {
        const r = 0.4 + 1.5 * Math.abs(Math.sin(x * 0.045 + n) * Math.cos(y * 0.07));
        p.fillRect(x, y, r, r);
      }
    }

    /* tiga kolom berita */
    const words = `${body} ${NEWS[(n + 1) % NEWS.length][1]} ${NEWS[(n + 2) % NEWS.length][1]}`.split(' ');
    let w = 0;
    p.font = `7.5px ${serif}`;
    [[12, 93], [88, 186], [164, 186]].forEach(([x, top]) => {
      for (let y = top + 6; y < SH - 8; y += 8.5) {
        let line = words[w++ % words.length];
        while (p.measureText(`${line} ${words[w % words.length]}`).width < 64) line += ` ${words[w++ % words.length]}`;
        p.fillText(line, x, y, 64);
      }
    });
    p.globalAlpha = shade;                                /* lapisan jauh lebih gelap */
    p.fillStyle = '#05070a';
    p.fillRect(0, 0, SW, SH);
    return c;
  };

  /* tiga kedalaman: jauh, tengah, dekat */
  const layers = [
    { n: 14, w: [38, 62],   v: [20, 30],  sprite: page(2, 0.55, 0) },
    { n: 8,  w: [70, 105],  v: [34, 48],  sprite: page(0, 0.25, 1) },
    { n: 3,  w: [130, 180], v: [55, 72], sprite: page(1.5, 0.12, 2) },
  ];

  let W = 0, H = 0, k = 1, sheets = [];
  const spawn = (l, anywhere) => {
    const w = rnd(...l.w) * k;
    return {
      l, w, h: w * SH / SW,
      x: rnd(0, W), y: anywhere ? rnd(-w, H) : -w * 1.6 - rnd(0, H * 0.3),
      v: rnd(...l.v) * k, sway: rnd(18, 55) * k, ph: rnd(0, 6.28),
      sp: rnd(0.3, 0.55), tilt: rnd(-0.6, 0.6), spin: rnd(-0.08, 0.08),
    };
  };

  const size = () => {
    const nw = hm.clientWidth, nh = hm.clientHeight;
    if (!nw || !nh || (nw === W && nh === H)) return;
    W = nw; H = nh;
    const dpr = Math.min(devicePixelRatio || 1, lite ? 1 : 1.5);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    k = Math.min(1.15, Math.max(0.65, W / 1200));
    const many = Math.max(0.55, Math.min(1, W / 1100)) * (lite ? 0.6 : 1);
    sheets = layers.flatMap((l) => Array.from({ length: Math.round(l.n * many) }, () => spawn(l, true)));
    draw(0);
  };

  let t = 0;
  function draw(dt) {
    t += dt;
    g.clearRect(0, 0, W, H);
    sheets.forEach((s, i) => {
      s.y += s.v * dt;
      if (s.y - s.h > H) { sheets[i] = spawn(s.l, false); return; }
      const a = t * s.sp + s.ph;
      const flip = 0.72 + 0.28 * Math.cos(a * 0.9);    /* kertas membalik */
      g.save();
      g.translate(s.x + Math.sin(a) * s.sway, s.y);
      g.rotate(s.tilt + s.spin * t + Math.sin(a) * 0.35);
      g.scale(1, flip);
      /* lengkungan kertas: tiap irisan dimiringkan supaya tepinya menyambung mulus */
      const n = lite ? 8 : 14, src = s.l.sprite, sw = src.width / n, dw = s.w / n;
      const bend = (j) => Math.sin(a * 1.3 + j / n * 3.2) * s.h * 0.045;
      for (let j = 0; j < n; j++) {
        const b0 = bend(j);
        g.save();
        g.transform(1, (bend(j + 1) - b0) / dw, 0, 1, -s.w / 2 + j * dw, b0);
        g.drawImage(src, j * sw, 0, sw, src.height, 0, -s.h / 2, dw + 0.5, s.h);
        g.restore();
      }
      g.restore();
    });
  }

  let raf = 0, last = 0, onScreen = true;
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    draw(Math.min(0.05, (now - last) / 1000 || 0));
    last = now;
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    last = performance.now();
    if (!still && onScreen && !document.hidden) raf = requestAnimationFrame(loop);
  };

  size();
  addEventListener('resize', size);
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver((e) => { onScreen = e[0].isIntersecting; size(); sync(); }).observe(hm);
  sync();
}

function initHomeBg() {
  const hm = document.getElementById('home');
  if (!hm || hm.querySelector('.hmbg') || hm.querySelector('.hmkr')) return;

  koran(hm);

  const probe = new Image();
  probe.onload = () => {
    const bg = document.createElement('div');
    bg.className = 'hmbg';
    bg.setAttribute('aria-hidden', 'true');
    bg.style.setProperty('--bg', `url("${BG_URL}")`);
    bg.style.setProperty('--ratio', probe.naturalWidth / probe.naturalHeight);
    bg.innerHTML = '<i class="hmbg-fill"></i><i class="hmbg-main"></i><i class="hmbg-shade"></i>';

    const canvas = hm.querySelector('.hma-bg');
    if (canvas) bg.style.zIndex = getComputedStyle(canvas).zIndex;
    hm.prepend(bg);
    hm.classList.add('has-bg');
  };
  probe.onerror = () => console.warn(`[home-bg] gambar ${BG_URL} tidak ditemukan`);
  probe.src = BG_URL;
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initHomeBg);
else initHomeBg();