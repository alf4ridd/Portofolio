@php
    /*
     * DATA KONTAK — ubah di sini kalau ada yang berubah.
     * 'href' = tujuan link, 'value' = teks yang tampil di kartu.
     */
    $contacts = [
        [
            'name'  => 'EMAIL',
            'value' => 'alfaridfefrian@gmail.com',
            'href'  => 'mailto:alfaridfefrian@gmail.com',
            'ext'   => false,
            'icon'  => '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
        ],
        [
            'name'  => 'INSTAGRAM',
            'value' => '@ri4nnnnnnn_',
            'href'  => 'https://instagram.com/ri4nnnnnnn_',
            'ext'   => true,
            'icon'  => '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
        ],
        [
            'name'  => 'GITHUB',
            'value' => 'github.com/alf4ridd',
            'href'  => 'https://github.com/alf4ridd',
            'ext'   => true,
            'icon'  => '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
        ],
        [
            'name'  => 'WHATSAPP',
            'value' => '+62 838-0988-7630',
            'href'  => 'https://wa.me/6283809887630',
            'ext'   => true,
            'icon'  => '<path d="M3 21l1.65-4.9A8.5 8.5 0 1 1 8 19.5L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2L9 9.5z"/>',
        ],
    ];
@endphp

<section id="contact" class="ct-section" aria-labelledby="contact-title">
    <div class="ct-wrap">

        {{-- Header --}}
        <div class="ct-header">
            <span class="ct-chip reveal" style="--d:0s"><i class="ct-dot"></i>COMMUNICATION SYSTEM / ONLINE</span>

            <div class="reveal" style="--d:.08s">
                <h2 id="contact-title" class="ct-title"><span>LET'S CONNECT</span></h2>
                <p class="ct-sub">Find me on these platforms and let's connect.</p>
            </div>

            <div class="ct-line reveal" style="--d:.16s" aria-hidden="true"><i></i><em>///</em><i></i></div>
        </div>

        {{-- Empat kartu kontak --}}
        <div class="ct-grid">
            @foreach ($contacts as $i => $c)
                <a href="{{ $c['href'] }}"
                   class="ct-card reveal"
                   style="--d:{{ number_format(.24 + $i * .08, 2) }}s"
                   @if ($c['ext']) target="_blank" rel="noopener noreferrer" @endif
                   aria-label="{{ $c['name'] }}: {{ $c['value'] }}">
                    <i class="ct-c ct-c-tl"></i><i class="ct-c ct-c-tr"></i><i class="ct-c ct-c-bl"></i><i class="ct-c ct-c-br"></i>
                    <i class="ct-scan" aria-hidden="true"></i>

                    <span class="ct-ico" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">{!! $c['icon'] !!}</svg>
                    </span>

                    <span class="ct-txt">
                        <small>{{ $c['name'] }}</small>
                        <b>{{ $c['value'] }}</b>
                    </span>

                    <span class="ct-go" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>
                    </span>
                </a>
            @endforeach
        </div>

        <p class="ct-ready reveal" style="--d:.6s">// ALL CONNECTIONS READY.</p>
    </div>
</section>