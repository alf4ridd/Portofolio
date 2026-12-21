<?php

return [
    'name'      => 'ALFARID FEFRIAN',
    'initials'  => 'AF',
    'email'     => 'alfaridfefrian@gmail.com',
    'instagram' => 'ri4nnnnnnn_',
    'photo'     => 'assets/profile.jpg', // jika file tidak ada, tampil inisial

    'hero' => [
        'greeting'    => 'WELCOME TO MY DIGITAL SPACE',
        'roles'       => ['PROGRAMMER', 'WEB DEVELOPER', 'FRONTEND DEVELOPER', 'TECH ENTHUSIAST'],
        'description' => 'Saya adalah seorang siswa dari SMKN 4 PAYAKUMBUH yang ingin belajar mengembangkan sebuah sistem berbasis website sekaligus web developer yang memiliki ketertarikan dalam membangun pengalaman digital yang modern, kreatif, dan inovatif.',
    ],

    'about' => [
        'summary' => 'Siswa SMKN 4 Payakumbuh yang antusias mempelajari serta mengembangkan sebuah sistem berbasis website,dan memiliki semangat untuk terus belajar dan berkembang.',
        'blocks'  => [
            ['icon' => 'graduation', 'title' => 'Perjalanan belajar', 'text' => 'Mulai belajar programming di SMKN 4 Payakumbuh, dari logika dasar,hingga PHP dan database MySQL.'],
            ['icon' => 'cpu',        'title' => 'teknologi yang digunakan', 'text' => 'framework Laravel 13, UI/UX design, php 8.3, laragon sebagai server, dan mysql untuk mengelola database .'],
            ['icon' => 'trophy',     'title' => 'Pengalaman', 'text' => 'Membangun beberapa proyek website buat kebutuhan nyata.'],
            ['icon' => 'target',     'title' => 'Tujuan', 'text' => 'Menjadi seorang developer yang mampu membangun sistem berbasis website yang modern dan inovatif.'],
        ],
    ],

    // level 0-100, sesuaikan sendiri. icon: code, terminal, database, palette, layers
    'skills' => [
        ['name' => 'JavaScript',   'note' => 'dasar',            'icon' => 'code',     'level' => 55],
        ['name' => 'PHP',          'note' => 'backend',          'icon' => 'terminal', 'level' => 80],
        ['name' => 'MySQL',        'note' => 'database',         'icon' => 'database', 'level' => 80],
        ['name' => 'UI/UX Design', 'note' => 'desain antarmuka', 'icon' => 'palette',  'level' => 80],
        ['name' => 'Laravel',      'note' => 'framework',        'icon' => 'layers',   'level' => 90],
    ],

    // thumb: path di folder public (contoh: public/assets/sidesa.png)
    'projects' => [
        [
            'title'  => 'Website Sidesa',
            'desc'   => 'Sistem Informasi Desa untuk mengelola data dan layanan desa. Warga bisa mengajukan surat, menyampaikan pengaduan, dan mengakses informasi desa secara digital.',
            'tech'   => ['PHP', 'MySQL', 'Laravel 13', 'Blade', 'JavaScript', 'Tailwind CSS'],
            'thumb'  => 'assets/sidesa.png',
            'demo'   => 'https://sidesa.tefa-bcs.org/',
            'source' => '#', // ganti dengan link GitHub, atau kosongkan dengan ''
        ],
        [
            'title'  => 'MediaRent',
            'desc'   => 'Sistem peminjaman alat elektronik dan multimedia secara online. Pengguna bisa mengajukan peminjaman dalam hitungan menit, memantau persetujuan, dan mengembalikan alat tepat waktu.',
            'tech'   => ['PHP', 'MySQL', 'Laravel 13', 'Blade', 'JavaScript', 'Tailwind CSS'],
            'thumb'  => 'assets/mediarent.jpg',
            'demo'   => 'https://peminjamanalat-gamma.vercel.app/',
            'source' => '#', // ganti dengan link GitHub, atau kosongkan dengan ''
        ],
    ],
];