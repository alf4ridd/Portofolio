/* ===== BAHASA ID / EN =====
 * Satu halaman = satu bahasa. Pilihan disimpan di localStorage.
 * Ganti DEFAULT ke 'en' kalau ingin halaman awal berbahasa Inggris.
 * Menambah teks baru: tambah baris [Inggris, Indonesia] di DICT.
 * Tanda '#' di dalam teks = tahun (otomatis diisi tahun aslinya).
 */
const DEFAULT = 'id';
const KEY = 'af-lang';

const DICT = [
  // Navigasi + panel menu
  ['Home', 'Beranda'],
  ['About', 'Tentang'],
  ['Skills', 'Skill'],
  ['Projects', 'Proyek'],
  ['Contact', 'Kontak'],
  ['System Navigation', 'Navigasi Sistem'],
  ['SFX Control', 'Kontrol SFX'],
  ['System Online', 'Sistem Aktif'],
  ['Portfolio v1.0', 'Portofolio v1.0'],
  ['Online', 'Aktif'],

  // Intro
  ['Skip Intro', 'Lewati Intro'],
  ['Loading Portfolio', 'Memuat Portofolio'],
  ['Initializing system...', 'Menyiapkan sistem...'],
  ['Loading digital experience...', 'Memuat pengalaman digital...'],
  ['Establishing connection...', 'Menghubungkan...'],
  ['System ready.', 'Sistem siap.'],

  // Hero
  ['Hello World, welcome to my digital space', 'Halo Dunia, selamat datang di ruang digital saya'],
  ['Tech Enthusiast', 'Penggemar Teknologi'],
  [
    'I am a student at SMKN 4 PAYAKUMBUH who wants to learn to develop a website-based system, as well as a web developer interested in building modern, creative, and innovative digital experiences.',
    'Saya adalah seorang siswa dari SMKN 4 PAYAKUMBUH yang ingin belajar mengembangkan sebuah sistem berbasis website sekaligus web developer yang memiliki ketertarikan dalam membangun pengalaman digital yang modern, kreatif, dan inovatif.',
  ],
  ['Explore My Work', 'Lihat Karya Saya'],
  ['Contact Me', 'Hubungi Saya'],
  ['Scroll Down', 'Gulir ke Bawah'],

  // Skills
  ['Skill Database / Active', 'Database Skill / Aktif'],
  ['My Tech Stack', 'Stack Teknologi Saya'],
  ['Technologies and tools I use to build digital experiences.', 'Teknologi dan alat yang saya gunakan untuk membangun pengalaman digital.'],
  ['Design & Tools', 'Desain & Alat'],
  ['Building modern and responsive web interfaces.', 'Membangun tampilan web yang modern dan responsif.'],
  ['Adding interactivity and logic to websites.', 'Menambahkan interaktivitas dan logika pada website.'],
  ['Building web applications with PHP.', 'Membangun aplikasi web dengan PHP.'],
  ['A PHP framework for web application development.', 'Framework PHP untuk pengembangan aplikasi web.'],
  ['Managing and storing data efficiently.', 'Mengelola dan menyimpan data dengan efisien.'],
  ['Designing attractive, easy-to-use user interfaces.', 'Merancang antarmuka pengguna yang menarik dan mudah digunakan.'],
  ['Frontend Development', 'Pengembangan Frontend'],
  ['Programming', 'Pemrograman'],
  ['Backend Development', 'Pengembangan Backend'],
  ['PHP Framework', 'Framework PHP'],
  ['Database Management', 'Manajemen Database'],
  ['Currently Learning', 'Sedang Dipelajari'],
  ['Always exploring new technologies and improving my development skills.', 'Selalu menjelajahi teknologi baru dan meningkatkan kemampuan pengembangan saya.'],

  // Contact
  ['Communication System / Online', 'Sistem Komunikasi / Aktif'],
  ["Let's Connect", 'Mari Terhubung'],
  ["Find me on these platforms and let's connect.", 'Temukan saya di platform ini dan mari terhubung.'],
  ['// All connections ready.', '// Semua koneksi siap.'],

  // Footer
  ['© # Alfarid Fefrian. All rights reserved.', '© # Alfarid Fefrian. Semua hak dilindungi.'],
  ['// Designed & developed with passion.', '// Dirancang & dikembangkan dengan semangat.'],

  // About
  ['About Me', 'Tentang Saya'],
  [
    'A student at SMKN 4 Payakumbuh who is enthusiastic about learning to build website-based systems. I like turning ideas into applications that are neat, fast, and comfortable to use.',
    'Siswa SMKN 4 Payakumbuh yang antusias belajar membangun sistem berbasis website. Saya suka mengubah ide menjadi aplikasi yang rapi, cepat, dan nyaman digunakan.',
  ],
  ['Learning journey', 'Perjalanan belajar'],
  [
    'I started learning programming at SMKN 4 Payakumbuh, from basic logic and JavaScript to PHP and the MySQL database.',
    'Mulai belajar programming di SMKN 4 Payakumbuh, dari logika dasar, JavaScript, hingga PHP dan database MySQL.',
  ],
  ['Tech interests', 'Minat teknologi'],
  [
    'Web development, the Laravel framework, UI/UX design, and building systems that are useful for real needs.',
    'Pengembangan web, framework Laravel, UI/UX design, dan membangun sistem yang berguna untuk kebutuhan nyata.',
  ],
  ['Experience & achievements', 'Pengalaman & pencapaian'],
  [
    'I have built several website projects as practice and school assignments. Add your competitions or certificates here.',
    'Membuat beberapa proyek website sebagai latihan dan tugas sekolah. Tambahkan lomba atau sertifikat kamu di sini.',
  ],
  ['Goals', 'Tujuan'],
  [
    'To become a professional web developer who can build modern and innovative digital products.',
    'Menjadi web developer profesional yang mampu membangun produk digital modern dan inovatif.',
  ],

  // Projects (Sidesa + MediaRent)
  ['Some of the projects I have built.', 'Beberapa karya yang saya bangun.'],
  ['Live Demo', 'Demo Langsung'],
  ['Source Code', 'Kode Sumber'],
  ['Open website', 'Buka website'],
  ['Sidesa Website', 'Website Sidesa'],
  [
    'A village information system to manage village data and village services.',
    'Sistem Informasi Desa untuk mengelola data dan Layanan Desa.',
  ],
  [
    'A Village Information System to manage village data and services. Residents can submit letters, file complaints, and access village information digitally.',
    'Sistem Informasi Desa untuk mengelola data dan layanan desa. Warga bisa mengajukan surat, menyampaikan pengaduan, dan mengakses informasi desa secara digital.',
  ],
  [
    'An online system for borrowing electronic and multimedia equipment. Users can submit borrowing requests in minutes, track approvals, and return items on time.',
    'Sistem peminjaman alat elektronik dan multimedia secara online. Pengguna bisa mengajukan peminjaman dalam hitungan menit, memantau persetujuan, dan mengembalikan alat tepat waktu.',
  ],
];

/* Aturan akhiran: untuk teks yang awalnya tidak saya ketahui. Dipakai hanya saat bahasa = Indonesia. */
const RULES = [
  ['to know me and my journey in the world of technology.', 'Mari berkenalan dengan saya dan perjalanan saya di dunia teknologi.'],
];

let lang = DEFAULT;
try {
  const saved = localStorage.getItem(KEY);
  if (saved === 'id' || saved === 'en') lang = saved;
} catch {}
document.documentElement.lang = lang;

const YEAR = /\b(?:19|20)\d{2}\b/;
// Kunci pencocokan: huruf kecil, tanpa spasi/tanda baca, tahun jadi '#'
const norm = (s) =>
  s.replace(new RegExp(YEAR.source, 'g'), '#').toLowerCase().replace(/[^\p{L}\p{N}#]+/gu, '');

const MAP = new Map();
DICT.forEach((e) => {
  if (norm(e[0]) === norm(e[1])) return;
  MAP.set(norm(e[0]), e);
  MAP.set(norm(e[1]), e);
});

/* Terjemahkan satu teks sesuai bahasa aktif (teks yang tidak ada di kamus dibiarkan) */
const fit = (core, out) => (/[a-z]/i.test(core) && core === core.toUpperCase() ? out.toUpperCase() : out);
export const t = (text) => {
  const core = String(text).trim();
  const key = norm(core);
  const entry = MAP.get(key);
  if (!entry) {
    if (lang === 'id') {
      const r = RULES.find(([suffix]) => key.endsWith(norm(suffix)));
      if (r) return fit(core, r[1]);
    }
    return text;
  }
  let out = entry[lang === 'id' ? 1 : 0];
  const year = core.match(YEAR);
  if (year) out = out.replace('#', year[0]);
  return fit(core, out);
};
export const currentLang = lang;

/* Terjemahkan semua teks di halaman */
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'SVG', 'TITLE']);
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
  acceptNode: (n) => {
    if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
    for (let p = n.parentElement; p; p = p.parentElement) {
      if (SKIP.has(p.tagName.toUpperCase()) || p.hasAttribute('data-lang-ui')) return NodeFilter.FILTER_REJECT;
    }
    return NodeFilter.FILTER_ACCEPT;
  },
});
const nodes = [];
while (walker.nextNode()) nodes.push(walker.currentNode);
nodes.forEach((n) => {
  const v = n.nodeValue, core = v.trim(), out = t(core);
  if (out !== core) n.nodeValue = v.replace(core, () => out);
});

/* Daftar profesi yang diketik di hero (data-words) */
const roles = document.getElementById('hx-typed');
if (roles && roles.dataset.words) {
  try { roles.dataset.words = JSON.stringify(JSON.parse(roles.dataset.words).map(t)); } catch {}
}

/* Greeting hero: hapus tanda ">" di depan */
const hello = document.getElementById('hx-hello-t');
if (hello) {
  [...hello.childNodes].forEach((n) => {
    if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/^\s*>\s*/, '');
  });
  const box = hello.parentElement;
  if (box) {
    [...box.childNodes].forEach((n) => {
      if (n !== hello && !n.contains(hello) && n.textContent.trim() === '>') n.remove();
    });
    box.classList.add('lang-np');
  }
  hello.classList.add('lang-np');
}

/* Tombol bahasa di navbar */
const css = document.createElement('style');
css.textContent = `
#hx-hello-t::before,.lang-np::before{content:none!important}
.lang-sw{display:inline-flex;align-items:stretch;flex:none;margin-right:12px;border:1px solid rgba(0,255,65,.55);border-radius:6px;overflow:hidden;font:700 12px/1 'JetBrains Mono',monospace;letter-spacing:.12em;box-shadow:0 0 12px rgba(0,255,65,.18)}
.lang-sw button{padding:8px 10px;margin:0;border:0;background:transparent;color:#00ff41;font:inherit;letter-spacing:inherit;cursor:pointer;transition:background .2s,color .2s,text-shadow .2s,box-shadow .2s}
.lang-sw button+button{border-left:1px solid rgba(0,255,65,.35)}
.lang-sw button:hover:not([aria-pressed="true"]){background:rgba(0,255,65,.14);text-shadow:0 0 8px #00ff41}
.lang-sw button[aria-pressed="true"]{background:#00ff41;color:#020a04;box-shadow:0 0 14px rgba(0,255,65,.6)}
.lang-sw button:focus-visible{outline:2px solid #00ff41;outline-offset:-2px}
@media (max-width:480px){.lang-sw{margin-right:8px}.lang-sw button{padding:7px 8px;font-size:11px}}
`;
document.head.appendChild(css);

const nav = document.getElementById('hx-nav');
if (nav) {
  const sw = document.createElement('div');
  sw.className = 'lang-sw';
  sw.setAttribute('role', 'group');
  sw.setAttribute('aria-label', lang === 'id' ? 'Pilih bahasa' : 'Choose language');
  sw.setAttribute('data-lang-ui', '');
  [['id', 'Bahasa Indonesia'], ['en', 'English']].forEach(([code, name]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = code.toUpperCase();
    b.title = name;
    b.setAttribute('aria-pressed', String(code === lang));
    b.addEventListener('click', () => {
      if (code === lang) return;
      try { localStorage.setItem(KEY, code); } catch {}
      location.reload();
    });
    sw.appendChild(b);
  });
  const burger = document.getElementById('hx-burger');
  if (burger && burger.parentElement) burger.parentElement.insertBefore(sw, burger);
  else nav.appendChild(sw);
}