
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" data-theme="red">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="#090909" id="theme-color-meta">

    <title>@yield('title', 'Alfarid Fefrian | Portfolio')</title>

    <meta name="description"
           content="@yield('description', 'Personal portfolio of Alfarid Fefrian.')">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Orbitron:wght@500;700;900&display=swap"
          rel="stylesheet">

    @vite([
        'resources/css/app.css',
        'resources/js/app.js'
    ])

    @stack('styles')
</head>

<body class="antialiased">

    <!-- BACKGROUND VIDEO -->
    <div class="background-video-wrapper" aria-hidden="true">
        <video
            id="bg-video"
            class="background-video"
            autoplay
            muted
            loop
            playsinline
            preload="auto"
        >
            <source src="{{ asset('videos/background.mp4') }}" type="video/mp4">
        </video>

        <div class="video-overlay"></div>
    </div>

    <!-- GLOBAL BACKGROUND EFFECTS -->
    <div class="fx-grid" aria-hidden="true"></div>
    <div class="fx-scanline" aria-hidden="true"></div>

    <!-- PAGE PROGRESS -->
    <div id="hx-prog" aria-hidden="true"></div>

    <!-- HUD INFORMATION -->
    <div class="fx-hud" aria-hidden="true">
        <span id="fx-up">SYSTEM ONLINE</span>
        <span id="fx-scroll">000</span>
    </div>

    <!-- CUSTOM CURSOR -->
    <div class="fx-cursor" aria-hidden="true"></div>
    <div class="fx-dot" aria-hidden="true"></div>

    <!-- CINEMATIC INTRO -->
    <div id="intro" class="intro-overlay">
        <div class="in-door">
            <div class="in-lines"></div>

            <div class="in-content">
                <div class="in-logo">
                    <span class="in-logo-text">AF</span>
                </div>

                <div id="in-term" class="in-terminal">
                    INITIALIZING SYSTEM...
                </div>

                <div class="in-progress">
                    <div class="in-progress-track">
                        <div id="in-bar"></div>
                    </div>

                    <span id="in-pct">0%</span>
                </div>

                <button id="in-skip" type="button">
                    SKIP INTRO
                </button>
            </div>
        </div>
    </div>

    <!-- NAVIGATION -->
    <header id="hx-nav" class="hx-nav">
        <div class="hx-nav-inner">

            <!-- BRAND -->
            <a href="#home" class="hx-brand" aria-label="Home">
                <span class="hx-brand-mark">AF</span>
                <span class="hx-brand-name">ALFARID</span>
            </a>

            <!-- DESKTOP NAVIGATION -->
            <nav class="hx-links" aria-label="Main navigation">
                <a href="#home" class="nav-link">HOME</a>
                <a href="#about" class="nav-link">ABOUT</a>
                <a href="#skills" class="nav-link">SKILLS</a>
                <a href="#projects" class="nav-link">PROJECTS</a>
                <a href="#contact" class="nav-link">CONTACT</a>
            </nav>

            <!-- NAVIGATION ACTIONS -->
            <div class="hx-nav-actions">

                <!-- THEME PICKER -->
                <div class="hx-theme" id="hx-theme">

                    <!-- THEME TOGGLE -->
                    <button
                        type="button"
                        class="hx-theme-btn"
                        id="hx-theme-toggle"
                        data-theme-toggle
                        aria-expanded="false"
                        aria-controls="hx-theme-panel"
                        aria-label="Buka pilihan warna tema"
                    >
                        <span class="hx-theme-indicator" aria-hidden="true"></span>

                        <span class="hx-theme-btn-text">
                            <small>COLOR MODE</small>
                            <strong data-theme-label>CRIMSON RED</strong>
                        </span>

                        <span class="hx-theme-arrow" aria-hidden="true">⌄</span>
                    </button>

                    <!-- THEME DROPDOWN -->
                    <div
                        class="hx-theme-panel"
                        id="hx-theme-panel"
                        aria-hidden="true"
                    >
                        <div class="hx-theme-panel-head">
                            <div>
                                <small>PERSONALIZATION</small>
                                <strong>SELECT THEME</strong>
                            </div>

                            <span class="hx-theme-live">LIVE</span>
                        </div>

                        <!-- RED THEME -->
                        <button
                            type="button"
                            class="hx-theme-option"
                            data-theme-set="red"
                            aria-pressed="true"
                        >
                            <span class="hx-theme-swatch hx-swatch-red"></span>

                            <span class="hx-theme-option-info">
                                <strong>CRIMSON RED</strong>
                                <small>Original system theme</small>
                            </span>

                            <span class="hx-theme-check" aria-hidden="true">✓</span>
                        </button>

                        <!-- GREEN THEME -->
                        <button
                            type="button"
                            class="hx-theme-option"
                            data-theme-set="green"
                            aria-pressed="false"
                        >
                            <span class="hx-theme-swatch hx-swatch-green"></span>

                            <span class="hx-theme-option-info">
                                <strong>MATRIX GREEN</strong>
                                <small>Cyber matrix theme</small>
                            </span>

                            <span class="hx-theme-check" aria-hidden="true">✓</span>
                        </button>

                        <div class="hx-theme-panel-footer">
                            <span>THEME ENGINE</span>
                            <span>● ACTIVE</span>
                        </div>
                    </div>
                </div>

                <!-- HUD MENU BUTTON -->
                <button
                    id="hx-burger"
                    type="button"
                    aria-label="Buka menu navigasi"
                    aria-expanded="false"
                    aria-controls="hx-menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

            </div>
        </div>
    </header>

    <!-- HUD MENU BACKDROP -->
    <div id="hx-backdrop" class="hx-backdrop"></div>

    <!-- HUD MENU -->
    <aside
        id="hx-menu"
        class="hx-menu"
        aria-hidden="true"
        inert
    >
        <div class="hx-menu-header">
            <span>MENU SYSTEM</span>

            <button
                id="hx-close"
                type="button"
                aria-label="Tutup menu navigasi"
            >
                ×
            </button>
        </div>

        <nav class="hx-menu-links" aria-label="Mobile navigation">
            <a href="#home">01 / HOME</a>
            <a href="#about">02 / ABOUT</a>
            <a href="#skills">03 / SKILLS</a>
            <a href="#projects">04 / PROJECTS</a>
            <a href="#contact">05 / CONTACT</a>
        </nav>

        <div class="hx-menu-footer">
            <span>CRIMSON MATRIX</span>
            <span>SYSTEM ONLINE</span>
        </div>
    </aside>

    <!-- MAIN CONTENT -->
    <main id="main-content">
        @yield('content')
    </main>

    <!-- FOOTER -->
    <footer class="hx-footer">
        <div class="hx-footer-inner">

            <div class="hx-footer-brand">
                <span>ALFARID FEFRIAN</span>
                <small>PERSONAL PORTFOLIO</small>
            </div>

            <div class="hx-footer-copy">
                &copy; {{ date('Y') }} Alfarid Fefrian.
                All rights reserved.
            </div>

            <a href="#home" class="hx-top" aria-label="Back to top">
                BACK TO TOP ↑
            </a>

        </div>
    </footer>

    <!-- SOUND CONTROLS -->
    <div class="hx-sound-controls">
        <button
            id="hx-sound"
            type="button"
            aria-label="Toggle sound"
            aria-pressed="false"
        >
            SOUND
        </button>

        <button
            id="hx-sound-m"
            type="button"
            aria-label="Mute sound"
            aria-pressed="false"
        >
            MUTE
        </button>
    </div>

    <!-- THEME STATUS -->
    <div
        data-theme-status
        class="hx-theme-status"
        aria-live="polite"
    ></div>

    @stack('scripts')

</body>
</html>
