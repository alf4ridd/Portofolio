@php
    /* Menu navigasi — urutan sama di navbar desktop dan panel hamburger */
    $navItems = [
        ['id' => 'home',     'label' => 'HOME',     'icon' => '<path d="M3 11l9-8 9 8"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>'],
        ['id' => 'about',    'label' => 'ABOUT',    'icon' => '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'],
        ['id' => 'skills',   'label' => 'SKILLS',   'icon' => '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'],
        ['id' => 'projects', 'label' => 'PROJECTS', 'icon' => '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
        ['id' => 'contact',  'label' => 'CONTACT',  'icon' => '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>'],
    ];
@endphp

{{-- Backdrop gelap transparan: klik untuk menutup panel --}}
<div id="hx-backdrop" class="hx-backdrop" aria-hidden="true"></div>

<header id="hx-nav" class="hx-nav">
    <a href="#home" class="hx-brand" aria-label="Alfarid Fefrian — kembali ke Home">
        <span class="hx-logo"><span>&lt;AF /&gt;</span></span>
    </a>

    {{-- Navbar horizontal (desktop) --}}
    <nav class="hx-links" aria-label="Navigasi utama">
        @foreach ($navItems as $n)
            <a href="#{{ $n['id'] }}">{{ $n['label'] }}</a>
        @endforeach
    </nav>

    <button id="hx-burger" class="hx-burger" type="button"
            aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="hx-menu">
        <span></span><span></span><span></span>
    </button>

    {{-- Panel hamburger --}}
    <div id="hx-menu" class="hx-menu" role="dialog" aria-label="Menu navigasi" aria-hidden="true" inert>
        <i class="hx-menu-c hx-menu-c-tl"></i><i class="hx-menu-c hx-menu-c-tr"></i>
        <i class="hx-menu-c hx-menu-c-bl"></i><i class="hx-menu-c hx-menu-c-br"></i>
        <i class="hx-menu-scan" aria-hidden="true"></i>

        <div class="hx-menu-top">
            <span class="hx-menu-logo" aria-hidden="true">&lt;AF /&gt;</span>
            <button id="hx-close" class="hx-menu-x" type="button" aria-label="Tutup menu navigasi">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
            </button>
        </div>

        <div class="hx-menu-head">SYSTEM NAVIGATION</div>

        <ul>
            @foreach ($navItems as $k => $n)
                <li style="--i:{{ $k }}">
                    <a href="#{{ $n['id'] }}" data-label="{{ $n['label'] }}">
                        <svg class="hx-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{!! $n['icon'] !!}</svg>
                        <b>{{ $n['label'] }}</b>
                        <svg class="hx-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
                    </a>
                </li>
            @endforeach
        </ul>

        <div class="hx-menu-div" aria-hidden="true"></div>

        {{-- SFX control (sinkron dengan tombol SFX di navbar) --}}
        <div class="hx-menu-sfx">
            <span class="hx-menu-sfx-l">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>
                SFX CONTROL
            </span>
            <button id="hx-sound-m" class="hx-sw" type="button" role="switch" aria-checked="false" aria-label="SFX control">
                <span class="hx-sw-t">OFF</span><i></i>
            </button>
        </div>

        {{-- Status sistem --}}
        <div class="hx-menu-status">
            <div class="hx-menu-status-t"><i></i>SYSTEM ONLINE</div>
            <small>Portfolio v1.0</small>
            <span class="hx-menu-hatch" aria-hidden="true"></span>
        </div>
    </div>
</header>