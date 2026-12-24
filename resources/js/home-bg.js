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
  let hemat = lite && ((navigator.deviceMemory || 4) <= 2 || (navigator.hardwareConcurrency || 8) <= 4);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const SW = 240, SH = 320;

  /* lembaran koran (nama dan berita rekaan), digambar sekali lalu dipakai berulang */
  const NEWS = [
    ['MISTERI TENGAH MALAM', 'Warga dikejutkan kabar pembunuhan di ujung gang. Polisi memasang garis kuning dan meminta keterangan saksi. Pelaku belum diketahui. Penyelidikan masih berlanjut hingga pagi.'],
    ['PELAKU MASIH BURON', 'Tim penyidik menelusuri jejak yang tertinggal di lokasi. Sebuah topi hitam ditemukan tidak jauh dari sana. Warga diminta tetap waspada dan segera melapor.'],
    ['SAKSI KUNCI HILANG', 'Seorang saksi yang dicari polisi mendadak tidak bisa dihubungi. Lampu rumahnya padam sejak semalam. Tetangga mengaku mendengar langkah kaki menjauh.'],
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
    p.font = `900 26px ${serif}`;
    p.fillText('BERITA PEMBUNUHAN', SW / 2, 34, SW - 24);
    p.fillRect(10, 40, SW - 20, 1);
    p.font = `8px ${serif}`;
    p.fillText('Senin, 12 Mei 1997  |  Terbit 16 Halaman  |  Rp 700', SW / 2, 50);
    p.fillRect(10, 54, SW - 20, 2.5);

    const [title, body] = NEWS[n % NEWS.length];
    p.font = `900 20px ${serif}`;
    p.fillText(title, SW / 2, 77, SW - 24);
    p.fillRect(10, 85, SW - 20, 1);

    /* gambar misteri, beda di tiap lembar, tanpa adegan berdarah */
    p.textAlign = 'left';
    p.save();
    p.beginPath(); p.rect(12, 92, SW - 24, 92); p.clip();
    p.fillStyle = '#4a453a';
    p.fillRect(12, 92, SW - 24, 92);
    p.fillStyle = '#e6dcc0';
    p.beginPath(); p.arc(188, 116, 15, 0, 6.29); p.fill();
    p.fillStyle = p.strokeStyle = '#0c0a08';
    if (n % 3 === 0) {          /* sosok bertopi */
      p.beginPath(); p.arc(96, 130, 14, 0, 6.29); p.fill();
      p.fillRect(72, 118, 48, 5); p.fillRect(83, 103, 26, 17);
      p.beginPath(); p.moveTo(66, 184); p.lineTo(78, 146); p.lineTo(114, 146); p.lineTo(128, 184); p.fill();
    } else if (n % 3 === 1) {   /* kaca pembesar dan jejak kaki */
      p.lineWidth = 7;
      p.beginPath(); p.arc(92, 128, 24, 0, 6.29); p.stroke();
      p.beginPath(); p.moveTo(109, 146); p.lineTo(134, 172); p.stroke();
      [[150, 168], [170, 152], [190, 166], [208, 150]].forEach(([x, y]) => {
        p.beginPath(); p.ellipse(x, y, 5, 9, 0.5, 0, 6.29); p.fill();
      });
    } else {                    /* gang gelap dengan lampu jalan */
      p.fillRect(12, 92, 52, 92); p.fillRect(150, 134, 78, 50);
      p.fillRect(98, 108, 4, 76); p.fillRect(92, 104, 16, 6);
      p.fillStyle = 'rgba(255,238,170,.35)';
      p.beginPath(); p.moveTo(100, 110); p.lineTo(72, 184); p.lineTo(132, 184); p.fill();
    }
    p.fillStyle = '#e0ae10';    /* garis polisi */
    p.translate(SW / 2, 170); p.rotate(-0.08);
    p.fillRect(-130, -8, 260, 15);
    p.fillStyle = '#000';
    p.textAlign = 'center';
    p.font = `900 10px ${serif}`;
    p.fillText('GARIS POLISI  •  DILARANG MELINTAS', 0, 3);
    p.restore();

    /* dua kolom berita, huruf diperbesar supaya terbaca */
    p.textAlign = 'left';
    p.fillStyle = ink;
    const words = `${body} ${NEWS[(n + 1) % NEWS.length][1]} ${NEWS[(n + 2) % NEWS.length][1]}`.split(' ');
    let w = 0;
    p.font = `11px ${serif}`;
    [12, 124].forEach((x) => {
      for (let y = 198; y < SH - 6; y += 12.5) {
        let line = words[w++ % words.length];
        while (p.measureText(`${line} ${words[w % words.length]}`).width < 104) line += ` ${words[w++ % words.length]}`;
        p.fillText(line, x, y, 104);
      }
    });
    p.globalAlpha = shade;                                /* lapisan jauh lebih gelap */
    p.fillStyle = '#05070a';
    p.fillRect(0, 0, SW, SH);
    return c;
  };

  /* tiga kedalaman: jauh, tengah, dekat */
  const layers = [
    { n: 10, w: [45, 70],   v: [20, 30], sprite: page(2, 0.55, 0) },
    { n: 5,  w: [110, 140], v: [32, 44], sprite: page(0, 0.12, 1) },
    { n: 3,  w: [190, 230], v: [46, 60], sprite: page(0, 0, 2) },
  ];

  let W = 0, H = 0, k = 1, sheets = [];
  const spawn = (l, anywhere) => {
    const w = rnd(...l.w) * k;
    return {
      l, w, h: w * SH / SW,
      x: rnd(0, W), y: anywhere ? rnd(-w, H) : -w * 1.6 - rnd(0, H * 0.3),
      v: rnd(...l.v) * k, sway: rnd(18, 55) * k, ph: rnd(0, 6.28),
      sp: rnd(0.3, 0.55), tilt: rnd(-0.6, 0.6),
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
    if (hemat) sheets = sheets.filter((s, i) => i % 3 !== 0);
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
      g.rotate(s.tilt * 0.4 + Math.sin(a) * 0.15);   /* tidak pernah terbalik */
      g.scale(1, flip);
      /* lengkungan kertas: tiap irisan dimiringkan supaya tepinya menyambung mulus */
      const n = lite ? (hemat ? 1 : 4) : 14, src = s.l.sprite, sw = src.width / n, dw = s.w / n;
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

  /* HP digambar 30 kali per detik. Kalau tetap berat, jumlah koran dikurangi otomatis. */
  let raf = 0, last = 0, onScreen = true, lambat = 0;
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    const jarak = now - last;
    if (lite && jarak < 31) return;
    draw(Math.min(0.1, jarak / 1000 || 0));
    last = now;
    lambat = jarak > 55 ? lambat + 1 : Math.max(0, lambat - 1);
    if (lambat > 20 && !hemat) {
      hemat = true;
      lambat = 0;
      sheets = sheets.filter((s, i) => i % 3 !== 0);
    }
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