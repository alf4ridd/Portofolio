@php
    /* Landing #home — foto orang naik dari bawah, nama ditulis huruf per huruf, tombol TINJAU.
     * Foto (PNG/WebP transparan): public/assets/alfarid-person.webp */
    $homeWord = strtoupper(explode(' ', trim($p['name'] ?? 'ALFARID FEFRIAN'))[0]);
    $homeLetters = mb_str_split($homeWord);
    $homeImg = 'assets/alfarid-person.webp';
    $homeHasImg = file_exists(public_path($homeImg));
@endphp

<section id="home" class="hm" aria-label="Beranda">
    <h1 class="sr-only">{{ $p['name'] ?? 'Alfarid Fefrian' }} — Web Developer Laravel</h1>

    <div class="hm-vig" aria-hidden="true"></div>

    {{-- Koran animasi: BERITA PEMBUNUHAN --}}
    @include('portfolio.koran')

    <div class="hm-scene" id="hm-scene">
        <div class="hm-zoom">
            {{-- Cahaya di belakang orang --}}
            <div class="hm-back" aria-hidden="true"></div>

            {{-- Tulisan nama (di belakang foto) --}}
            <div class="hm-par hm-par-t" aria-hidden="true">
                <div class="hm-wordbox" id="hm-wordbox" data-word="{{ $homeWord }}">
                    <div class="hm-glowtext">@foreach ($homeLetters as $ch)<span>{{ $ch }}</span>@endforeach</div>
                    <div class="hm-word">@foreach ($homeLetters as $i => $ch)<span class="hm-l" style="--i:{{ $i }}">{{ $ch }}</span>@endforeach</div>
                    <div class="hm-shine">@foreach ($homeLetters as $ch)<span>{{ $ch }}</span>@endforeach</div>
                    <i class="hm-caret" id="hm-caret"></i>
                </div>
            </div>

            {{-- Foto orang (di depan tulisan) --}}
            <div class="hm-pclip">
                <div class="hm-par hm-par-p">
                    <div class="hm-person" id="hm-person">
                        @if ($homeHasImg)
                            <img src="{{ asset($homeImg) }}" alt="Foto {{ $p['name'] ?? 'Alfarid Fefrian' }}"
                                 width="922" height="821" loading="eager" decoding="async" fetchpriority="high" draggable="false">
                        @endif
                    </div>
                </div>
            </div>
        </div>

        <div class="hm-credit" id="hm-credit" aria-hidden="true">
            <i class="hm-cl hm-cl-l"></i>
            <span style="position:relative">
                Presented By: <b>alf4ridd</b>
                <small style="position:absolute; top:100%; left:50%; transform:translateX(-50%); margin-top:4px; white-space:nowrap; font-size:.75em; letter-spacing:.18em; text-transform:uppercase; color:#fff; text-shadow:0 1px 6px #000;">Web Developer · Laravel</small>
            </span>
            <i class="hm-cl hm-cl-r"></i>
        </div>

        <button type="button" class="hm-cta" id="hm-cta" aria-label="Tinjau portofolio">
            <span class="hm-cta-in">
                <span class="hm-cta-t" id="hm-cta-t">TINJAU</span>
                <span class="hm-cta-ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7l10 10M17 8v9H8"/></svg>
                </span>
            </span>
        </button>
    </div>

    {{-- Transisi klik TINJAU. Dipindah ke <body> oleh home.js supaya menutup seluruh layar. --}}
    <div class="hm-shutter" id="hm-shutter" aria-hidden="true">
        @for ($k = 0; $k < 7; $k++)<i style="--k:{{ $k }}"></i>@endfor
        <div class="hm-sc">
            <i class="hm-sc-scan"></i>
            <div class="hm-alert" id="hm-alert"></div>
            <div class="hm-sc-box">
                <div class="hm-sc-t" id="hm-sc-t"></div>
                <div class="hm-sc-track"><b id="hm-sc-bar"></b></div>
                <div class="hm-sc-row"><span id="hm-sc-s"></span><span id="hm-sc-pct">0%</span></div>
            </div>
        </div>
        <div class="hm-pop" id="hm-pop"></div>
    </div>
</section>