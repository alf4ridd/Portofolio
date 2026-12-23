@php
    /*
     * DATA SKILLS — ubah persentase di kolom 'level'.
     * 'cat' menentukan kategori filter: backend | database | design
     */
    $skillCats = [
        'backend'  => ['label' => 'BACKEND',        'icon' => '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>'],
        'database' => ['label' => 'DATABASE',       'icon' => '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>'],
        'design'   => ['label' => 'DESIGN & TOOLS', 'icon' => '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.6-2-.5-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01M17 11h.01"/>'],
    ];

    $skillIcons = [
        'html' => '<svg viewBox="0 0 24 24"><path fill="#e44d26" d="M3.6 2.5l1.6 17.8L12 22.2l6.8-1.9 1.6-17.8z"/><path fill="#f16529" d="M12 20.6l5.5-1.5 1.4-15.3H12z"/><path fill="#fff" d="M12 8.2H8.2l.2 2.2H12V8.2zm0 5.7h-.1l-1.9-.5-.1-1.4H8.2l.2 2.7 3.6 1V13.9zM7.8 5.5H12V7.2H7.7zM12 13.9v2.1l3.2-.9.3-3.6H12v1.4h1.8l-.2 1.5z" opacity=".95"/></svg>',
        'js'   => '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="1" fill="#f7df1e"/><text x="23" y="21" text-anchor="end" font-family="Arial,sans-serif" font-weight="800" font-size="13" fill="#111">JS</text></svg>',
        'php'  => '<svg viewBox="0 0 64 40"><ellipse cx="32" cy="20" rx="30" ry="17" fill="#777bb3" stroke="#a9acd6" stroke-width="2"/><text x="32" y="27" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="21" fill="#17172e">php</text></svg>',
        'laravel' => '<svg viewBox="0 0 32 32" fill="none" stroke="#ff2d20" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 7.5l7 4v8.5l-7-4zM11 11.5l7-4 7 4-7 4zM18 15.5V24l7-4v-8.5M11 20l7 4"/></svg>',
        'mysql' => '<svg viewBox="0 0 64 40"><text x="1" y="27" font-family="Arial,sans-serif" font-weight="700" font-size="19" fill="#fff">My<tspan fill="#00a8d6">SQL</tspan></text></svg>',
        'figma' => '<svg viewBox="0 0 24 24"><path fill="#0acf83" d="M8.5 23A3.5 3.5 0 0 0 12 19.5V16H8.5a3.5 3.5 0 0 0 0 7z"/><path fill="#a259ff" d="M5 12a3.5 3.5 0 0 1 3.5-3.5H12V15.5H8.5A3.5 3.5 0 0 1 5 12z"/><path fill="#f24e1e" d="M5 5a3.5 3.5 0 0 1 3.5-3.5H12v7H8.5A3.5 3.5 0 0 1 5 5z"/><path fill="#ff7262" d="M12 1.5h3.5a3.5 3.5 0 1 1 0 7H12z"/><circle fill="#1abcfe" cx="15.5" cy="12" r="3.5"/></svg>',
        'postman' => '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#ff6c37"/><path fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M7 16.5l5.2-5.2M10.3 9.6l3.2-3.2a2.3 2.3 0 0 1 3.2 3.2l-3.2 3.2"/><path fill="#fff" d="M6 18.2l2.6-.6-2-2z"/></svg>',
        'phpmyadmin' => '<svg viewBox="0 0 64 40"><text x="32" y="17" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="15" fill="#f89d1b">php</text><text x="32" y="34" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="13" fill="#4f8fbf">MyAdmin</text></svg>',
    ];

    $skills = [
        ['name' => 'PHP',           'desc' => 'Membangun aplikasi web dengan PHP.',                                'cat' => 'backend',  'label' => 'Backend Development',  'level' => 90,  'icon' => 'php'],
        ['name' => 'Laravel',       'desc' => 'Framework PHP untuk pengembangan aplikasi web.',                    'cat' => 'backend',  'label' => 'PHP Framework',        'level' => 95,  'icon' => 'laravel'],
        ['name' => 'phpMyAdmin',    'desc' => 'Mengelola dan menyimpan data dengan efisien.',                      'cat' => 'database', 'label' => 'Database Management',  'level' => 77,  'icon' => 'phpmyadmin'],
        ['name' => 'UI/UX Design',  'desc' => 'Merancang antarmuka pengguna yang menarik dan mudah digunakan.',    'cat' => 'design',   'label' => 'Design & Tools',       'level' => 100, 'icon' => 'figma'],
        ['name' => 'API Postman',   'desc' => 'Menguji dan mendokumentasikan API dengan Postman.',                 'cat' => 'backend',  'label' => 'API Testing',          'level' => 70,  'icon' => 'postman'],
    ];

    /* PENGERTIAN & FUNGSI — tampil saat kartu di-klik (kunci = nama skill di atas) */
    $skillInfo = json_decode(<<<'JSON'
{
    "PHP": {
        "id": {
            "t": "PHP (Hypertext Preprocessor)",
            "def": "PHP adalah bahasa pemrograman sisi server (server-side) yang dirancang khusus untuk pengembangan web. Kode PHP dijalankan di server, lalu hasilnya (biasanya HTML) dikirim ke browser pengunjung.",
            "use": [
                "Membuat website dinamis yang isinya berubah sesuai data dan permintaan pengguna.",
                "Memproses form: login, registrasi, pendaftaran, dan pengiriman data.",
                "Terhubung ke database (MySQL) untuk menyimpan dan menampilkan data.",
                "Mengatur sesi dan hak akses pengguna, serta membangun API untuk aplikasi lain.",
                "Menjadi dasar dari banyak framework populer, termasuk Laravel."
            ]
        },
        "en": {
            "t": "PHP (Hypertext Preprocessor)",
            "def": "PHP is a server-side programming language built specifically for web development. PHP code runs on the server and the result (usually HTML) is sent to the visitor's browser.",
            "use": [
                "Build dynamic websites whose content changes with data and user requests.",
                "Process forms: login, registration, sign-ups and data submission.",
                "Connect to databases (MySQL) to store and display data.",
                "Manage user sessions and permissions, and build APIs for other apps.",
                "Serve as the foundation of many popular frameworks, including Laravel."
            ]
        }
    },
    "Laravel": {
        "id": {
            "t": "Laravel Framework",
            "def": "Laravel adalah framework PHP open-source dengan pola MVC (Model-View-Controller). Laravel menyediakan struktur dan fitur siap pakai sehingga aplikasi web bisa dibuat lebih cepat, rapi, dan aman.",
            "use": [
                "Routing: mengatur alamat URL menuju halaman atau fungsi tertentu.",
                "Blade: sistem template untuk membuat tampilan yang rapi dan bisa dipakai ulang.",
                "Eloquent ORM dan Migration: mengelola database dengan kode, tanpa menulis SQL manual.",
                "Autentikasi, validasi form, dan proteksi keamanan bawaan (CSRF, hashing password).",
                "Membangun REST API, antrean tugas, dan pengiriman email."
            ]
        },
        "en": {
            "t": "Laravel Framework",
            "def": "Laravel is an open-source PHP framework built on the MVC (Model-View-Controller) pattern. It ships with structure and ready-made features so web apps can be built faster, cleaner and more securely.",
            "use": [
                "Routing: map URLs to pages or specific functions.",
                "Blade: a templating system for clean, reusable views.",
                "Eloquent ORM and Migrations: manage the database with code instead of hand-written SQL.",
                "Authentication, form validation and built-in security (CSRF, password hashing).",
                "Build REST APIs, job queues and send emails."
            ]
        }
    },
    "phpMyAdmin": {
        "id": {
            "t": "phpMyAdmin",
            "def": "phpMyAdmin adalah aplikasi berbasis web (ditulis dengan PHP) untuk mengelola database MySQL/MariaDB lewat antarmuka grafis, tanpa harus mengetik semua perintah lewat terminal.",
            "use": [
                "Membuat, mengubah, dan menghapus database, tabel, serta kolom.",
                "Menambah, mengedit, dan melihat data (record) pada tabel.",
                "Menjalankan query SQL dan memeriksa hasilnya.",
                "Mengatur relasi tabel, indeks, serta pengguna dan hak akses database.",
                "Backup (export) dan restore (import) database."
            ]
        },
        "en": {
            "t": "phpMyAdmin",
            "def": "phpMyAdmin is a web-based tool (written in PHP) for managing MySQL/MariaDB databases through a graphical interface, so you don't have to type every command in a terminal.",
            "use": [
                "Create, modify and delete databases, tables and columns.",
                "Add, edit and browse records in tables.",
                "Run SQL queries and inspect the results.",
                "Manage table relations, indexes, and database users and privileges.",
                "Back up (export) and restore (import) databases."
            ]
        }
    },
    "UI/UX Design": {
        "id": {
            "t": "UI/UX Design",
            "def": "UI (User Interface) adalah tampilan visual produk: warna, huruf, tombol, dan tata letak. UX (User Experience) adalah pengalaman pengguna saat memakainya: apakah mudah, jelas, dan nyaman. Keduanya bekerja bersama.",
            "use": [
                "Merancang wireframe dan prototipe sebelum aplikasi dikodekan, misalnya dengan Figma.",
                "Menyusun tata letak, warna, tipografi, dan komponen yang konsisten.",
                "Membuat alur penggunaan yang sederhana sehingga pengguna tidak bingung.",
                "Memastikan tampilan responsif di berbagai ukuran layar dan mudah diakses.",
                "Mengurangi kesalahan desain di awal, sehingga proses pengembangan lebih hemat waktu."
            ]
        },
        "en": {
            "t": "UI/UX Design",
            "def": "UI (User Interface) is the visual side of a product: colors, type, buttons and layout. UX (User Experience) is how it feels to use: easy, clear and comfortable. The two work together.",
            "use": [
                "Design wireframes and prototypes before coding, for example in Figma.",
                "Define consistent layouts, colors, typography and components.",
                "Create simple user flows so people never feel lost.",
                "Make sure the design is responsive and accessible across screen sizes.",
                "Catch design mistakes early, which saves development time."
            ]
        }
    },
    "API Postman": {
        "id": {
            "t": "API & Postman",
            "def": "API (Application Programming Interface) adalah jalur komunikasi antar aplikasi, misalnya antara tampilan web dan server. Postman adalah aplikasi untuk menguji, mencoba, dan mendokumentasikan API tersebut.",
            "use": [
                "Mengirim request (GET, POST, PUT, DELETE) ke endpoint API dan melihat responsnya.",
                "Menguji apakah API mengembalikan data dan status yang benar sebelum dipakai di aplikasi.",
                "Mengatur header, token (autentikasi), dan body data (JSON) saat pengujian.",
                "Menyimpan kumpulan request dalam Collection agar bisa dipakai ulang.",
                "Membuat dokumentasi API yang bisa dibagikan ke anggota tim."
            ]
        },
        "en": {
            "t": "API & Postman",
            "def": "An API (Application Programming Interface) is a communication channel between applications, such as a web front end and a server. Postman is a tool for testing, exploring and documenting those APIs.",
            "use": [
                "Send requests (GET, POST, PUT, DELETE) to API endpoints and inspect the responses.",
                "Verify that an API returns the right data and status codes before it is used in an app.",
                "Set headers, auth tokens and JSON bodies while testing.",
                "Save groups of requests as Collections so they can be reused.",
                "Produce API documentation that can be shared with teammates."
            ]
        }
    }
}
JSON
, true);

    // Teks yang diketik otomatis di panel CURRENTLY LEARNING
    $learningText = 'Always exploring new technologies and improving my development skills.';
@endphp

<section id="skills" class="sk-section" aria-labelledby="skills-title">
    <div class="sk-wrap">

        {{-- Header --}}
        <div class="sk-header">
            <span class="sk-chip reveal" style="--d:0s"><i class="sk-dot"></i>SKILL DATABASE / ACTIVE</span>

            <div class="sk-head reveal" style="--d:.08s">
                <h2 id="skills-title" class="sk-title"><span>MY TECH STACK</span></h2>
                <p class="sk-sub">Technologies and tools I use to build digital experiences.</p>
            </div>

            <div class="sk-line reveal" style="--d:.16s" aria-hidden="true"><i></i><em>///</em><i></i></div>
        </div>

        {{-- Kategori (filter) --}}
        <div class="sk-tabs reveal" style="--d:.2s" role="group" aria-label="Filter kategori skill">
            @foreach ($skillCats as $key => $cat)
                <button type="button" class="sk-tab" data-cat="{{ $key }}" aria-pressed="false">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{!! $cat['icon'] !!}</svg>
                    <span>{{ $cat['label'] }}</span>
                </button>
            @endforeach
        </div>
        <p id="sk-status" class="sr-only" aria-live="polite"></p>

        {{-- Kartu teknologi --}}
        <div class="sk-grid" id="sk-grid">
            @foreach ($skills as $i => $s)
                <div class="sk-cell reveal" data-cat="{{ $s['cat'] }}" style="--d:{{ number_format(.24 + $i * .08, 2) }}s">
                    <article class="sk-card" tabindex="0" role="button" aria-haspopup="dialog" data-skill="{{ $s['name'] }}" data-icon="{{ $s['icon'] }}" data-level="{{ $s['level'] }}" data-label="{{ $s['label'] }}">
                        <span class="sk-more" aria-hidden="true">DETAIL +</span>
                        <i class="sk-c sk-c-tl"></i><i class="sk-c sk-c-tr"></i><i class="sk-c sk-c-bl"></i>
                        <i class="sk-scan" aria-hidden="true"></i>

                        <div class="sk-top">
                            <span class="sk-ico" style="--i:{{ $i }}" aria-hidden="true">{!! $skillIcons[$s['icon']] !!}</span>
                            <div class="sk-txt">
                                <h3>{{ $s['name'] }}</h3>
                                <p>{{ $s['desc'] }}</p>
                            </div>
                            <span class="sk-pct"><b data-v="{{ $s['level'] }}">{{ $s['level'] }}</b>%</span>
                        </div>

                        <div class="sk-track" role="progressbar" aria-label="{{ $s['name'] }}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="{{ $s['level'] }}">
                            <i class="sk-fill" style="--lv:{{ $s['level'] }}"></i>
                        </div>
                        <div class="sk-label"><i></i>{{ $s['label'] }}</div>
                        <i class="sk-hatch" aria-hidden="true"></i>
                    </article>
                </div>
            @endforeach
        </div>

        {{-- Currently learning --}}
        <div class="sk-learn reveal" style="--d:.7s">
            <i class="sk-c sk-c-tl"></i><i class="sk-c sk-c-tr"></i><i class="sk-c sk-c-bl"></i>
            <i class="sk-scan" aria-hidden="true"></i>
            <div class="sk-learn-body">
                <h3>
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
                    CURRENTLY LEARNING
                </h3>
                {{-- sr-only: teks utuh untuk pembaca layar. #sk-typed: teks visual yang diketik oleh JS --}}
                <p>
                    <span class="sr-only">{{ $learningText }}</span>
                    <span id="sk-typed" aria-hidden="true">{{ $learningText }}</span><span class="sk-cursor" aria-hidden="true"></span>
                </p>
            </div>
            <div class="sk-learn-deco" aria-hidden="true">
                <i class="sk-slash"></i>
                <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6"/></svg>
            </div>
        </div>
    </div>

{{-- Data & kerangka popup detail skill (diisi oleh skill-detail.js) --}}
<script type="application/json" id="sk-info">@json($skillInfo)</script>
<script type="application/json" id="sk-icons">@json($skillIcons)</script>
<div class="skd" id="skd" hidden>
    <div class="skd-bg" data-close></div>
    <div class="skd-box" role="dialog" aria-modal="true" aria-labelledby="skd-title">
        <i class="skd-c skd-c-tl"></i><i class="skd-c skd-c-tr"></i><i class="skd-c skd-c-bl"></i><i class="skd-c skd-c-br"></i>
        <button type="button" class="skd-x" data-close aria-label="Tutup">&#x2715;</button>
        <div class="skd-head">
            <span class="skd-ico" id="skd-ico"></span>
            <div>
                <small id="skd-label"></small>
                <h3 id="skd-title"></h3>
            </div>
            <span class="skd-pct"><b id="skd-pct">0</b>%</span>
        </div>
        <div class="skd-track"><i id="skd-fill"></i></div>
        <div class="skd-body">
            <h4 id="skd-h1"></h4>
            <p id="skd-def"></p>
            <h4 id="skd-h2"></h4>
            <ul id="skd-use"></ul>
        </div>
    </div>
</div>

{{-- Popup detail skill: CSS & JS disertakan di sini agar langsung jalan tanpa build ulang --}}
@verbatim
<style>
/* Popup detail skill */
.sk-card[data-skill]{cursor:pointer}
.sk-card .sk-more{position:absolute;right:14px;bottom:9px;z-index:2;font:700 .56rem var(--hx-mono,'JetBrains Mono',monospace);
  letter-spacing:.2em;color:var(--hx-g,#00ff66);opacity:.55;transition:opacity .2s,transform .2s;pointer-events:none}
.sk-card:hover .sk-more,.sk-card:focus-visible .sk-more{opacity:1;transform:translateX(-3px)}
.sk-card:focus-visible{outline:1px solid var(--hx-g,#00ff66);outline-offset:3px}

html.modal-open,html.modal-open body{overflow:hidden}

.skd{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;padding:16px;
  opacity:0;transition:opacity .25s ease}
.skd[hidden]{display:none}
.skd.is-open{opacity:1}
.skd-bg{position:absolute;inset:0;background:rgba(0,0,0,.78)}

.skd-box{position:relative;width:min(640px,100%);max-height:min(86vh,720px);overflow:auto;overscroll-behavior:contain;
  padding:24px 26px 26px;color:#d8ffe6;
  font-family:var(--hx-mono,'JetBrains Mono',monospace);
  background:linear-gradient(180deg,rgba(3,14,8,.97),rgba(1,6,3,.98));
  border:1px solid rgba(var(--hx-rgb,0,255,102),.55);
  box-shadow:0 0 40px rgba(var(--hx-rgb,0,255,102),.22),inset 0 0 50px rgba(0,0,0,.55);
  transform:translateY(18px) scale(.96);transition:transform .3s cubic-bezier(.2,1.1,.3,1)}
.skd.is-open .skd-box{transform:none}

.skd-c{position:absolute;width:14px;height:14px;border:2px solid var(--hx-g,#00ff66);pointer-events:none}
.skd-c-tl{top:-1px;left:-1px;border-right:0;border-bottom:0}.skd-c-tr{top:-1px;right:-1px;border-left:0;border-bottom:0}
.skd-c-bl{bottom:-1px;left:-1px;border-right:0;border-top:0}.skd-c-br{bottom:-1px;right:-1px;border-left:0;border-top:0}

.skd-x{position:absolute;top:10px;right:12px;width:32px;height:32px;display:grid;place-items:center;cursor:pointer;
  color:var(--hx-g,#00ff66);background:transparent;border:1px solid rgba(var(--hx-rgb,0,255,102),.4);font-size:.9rem}
.skd-x:hover,.skd-x:focus-visible{background:var(--hx-g,#00ff66);color:#001a08;outline:none}

.skd-head{display:flex;align-items:center;gap:16px;padding-right:40px}
.skd-ico{flex:none;width:58px;height:58px;display:grid;place-items:center;padding:9px;
  border:1px solid rgba(var(--hx-rgb,0,255,102),.5);background:rgba(var(--hx-rgb,0,255,102),.06)}
.skd-ico svg{width:100%;height:100%}
.skd-head small{display:block;font-size:.6rem;letter-spacing:.24em;color:var(--hx-g,#00ff66);opacity:.8}
.skd-head h3{margin:4px 0 0;font:800 clamp(1.05rem,3.6vw,1.45rem)/1.2 var(--hx-font,'Orbitron',sans-serif);letter-spacing:.04em;color:#fff}
.skd-pct{margin-left:auto;font:800 1.6rem var(--hx-font,'Orbitron',sans-serif);color:var(--hx-g,#00ff66);
  text-shadow:0 0 14px rgba(var(--hx-rgb,0,255,102),.7);white-space:nowrap}
.skd-pct b{font-weight:800}

.skd-track{height:7px;margin:18px 0 6px;background:rgba(var(--hx-rgb,0,255,102),.16);overflow:hidden}
.skd-track i{display:block;height:100%;background:var(--hx-g,#00ff66);box-shadow:0 0 14px var(--hx-g,#00ff66);
  transform:scaleX(0);transform-origin:0 50%;transition:transform .9s cubic-bezier(.2,.8,.2,1) .15s}

.skd-body h4{margin:20px 0 8px;font-size:.68rem;letter-spacing:.26em;color:var(--hx-g,#00ff66)}
.skd-body h4::before{content:"> "}
.skd-body p{margin:0;font-size:.86rem;line-height:1.75;color:#cdeedb}
.skd-body ul{margin:0;padding:0;list-style:none;display:grid;gap:9px}
.skd-body li{position:relative;padding:9px 12px 9px 30px;font-size:.82rem;line-height:1.6;color:#cdeedb;
  border-left:2px solid rgba(var(--hx-rgb,0,255,102),.5);background:rgba(var(--hx-rgb,0,255,102),.05);
  opacity:0;transform:translateX(-8px)}
.skd-body li::before{content:"\25B8";position:absolute;left:11px;top:9px;color:var(--hx-g,#00ff66)}
.skd.is-open .skd-body li{opacity:1;transform:none;transition:opacity .35s ease,transform .35s ease;transition-delay:calc(.12s + var(--i,0) * 70ms)}

@media (max-width:520px){
  .skd{padding:10px}.skd-box{padding:20px 16px 20px}.skd-ico{width:48px;height:48px}.skd-pct{font-size:1.2rem}
}
.pj-lite .skd-box{box-shadow:none}
.pj-lite .skd-body li{transition:none!important;opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.skd,.skd-box,.skd-track i,.skd-body li{transition:none!important}}
</style>
<script>
(function(){
  if (window.__skd) return; window.__skd = 1;
/* skill-detail.js — klik kartu skill: tampil pengertian & fungsi. */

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

})();
</script>
@endverbatim