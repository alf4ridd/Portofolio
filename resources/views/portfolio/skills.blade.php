@php
    /*
     * DATA SKILLS — ubah persentase di kolom 'level'.
     * 'cat' menentukan kategori filter: frontend | backend | database | design
     */
    $skillCats = [
        'frontend' => ['label' => 'FRONTEND',       'icon' => '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'],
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
    ];

    $skills = [
        ['name' => 'HTML & CSS',    'desc' => 'Membangun tampilan web yang modern dan responsif.',                 'cat' => 'frontend', 'label' => 'Frontend Development', 'level' => 90, 'icon' => 'html'],
        ['name' => 'JavaScript',    'desc' => 'Menambahkan interaktivitas dan logika pada website.',               'cat' => 'frontend', 'label' => 'Programming',          'level' => 85, 'icon' => 'js'],
        ['name' => 'PHP',           'desc' => 'Membangun aplikasi web dengan PHP.',                                'cat' => 'backend',  'label' => 'Backend Development',  'level' => 80, 'icon' => 'php'],
        ['name' => 'Laravel',       'desc' => 'Framework PHP untuk pengembangan aplikasi web.',                    'cat' => 'backend',  'label' => 'PHP Framework',        'level' => 75, 'icon' => 'laravel'],
        ['name' => 'MySQL',         'desc' => 'Mengelola dan menyimpan data dengan efisien.',                      'cat' => 'database', 'label' => 'Database Management',  'level' => 80, 'icon' => 'mysql'],
        ['name' => 'UI/UX Design',  'desc' => 'Merancang antarmuka pengguna yang menarik dan mudah digunakan.',    'cat' => 'design',   'label' => 'Design & Tools',       'level' => 70, 'icon' => 'figma'],
    ];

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
                    <article class="sk-card">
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
</section>