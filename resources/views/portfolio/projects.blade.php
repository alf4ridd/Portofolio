<section id="projects" class="py-20">
    <div class="mx-auto max-w-5xl px-6">
        <h2 class="mb-10 text-center text-3xl font-bold text-white">Projects</h2>

        {{-- Kartu project: satu kolom di HP, dua kolom di layar sedang ke atas --}}
        <div class="mx-auto grid max-w-md grid-cols-1 gap-8 md:max-w-none md:grid-cols-2">
            @foreach ($p['projects'] as $pr)
                <article class="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5">

                    {{-- Foto project --}}
                    <a href="{{ $pr['demo'] ?? '#' }}" target="_blank" rel="noopener noreferrer"
                       class="block overflow-hidden bg-black/20">
                        @if (!empty($pr['thumb']) && file_exists(public_path($pr['thumb'])))
                            <img src="{{ asset($pr['thumb']) }}"
                                 alt="Tampilan {{ $pr['title'] }}"
                                 loading="lazy"
                                 class="aspect-[1349/647] w-full object-cover object-top">
                        @else
                            <div class="flex aspect-[1349/647] w-full items-center justify-center text-sm text-white/50">
                                Foto belum tersedia
                            </div>
                        @endif
                    </a>

                    <div class="flex flex-1 flex-col p-6">
                        <h3 class="text-xl font-semibold text-white">{{ $pr['title'] }}</h3>
                        <p class="mt-2 text-sm leading-relaxed text-white/70">{{ $pr['desc'] }}</p>

                        {{-- Teknologi --}}
                        <ul class="mt-4 flex flex-wrap gap-2">
                            @foreach ($pr['tech'] as $t)
                                <li class="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">{{ $t }}</li>
                            @endforeach
                        </ul>

                        {{-- Link (selalu di bagian bawah kartu agar sejajar) --}}
                        <div class="mt-auto flex flex-wrap gap-3 pt-6">
                            @if (!empty($pr['demo']) && $pr['demo'] !== '#')
                                <a href="{{ $pr['demo'] }}" target="_blank" rel="noopener noreferrer"
                                   class="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                                    Buka website
                                </a>
                            @endif
                            @if (!empty($pr['source']) && $pr['source'] !== '#')
                                <a href="{{ $pr['source'] }}" target="_blank" rel="noopener noreferrer"
                                   class="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60">
                                    Source code
                                </a>
                            @endif
                        </div>
                    </div>
                </article>
            @endforeach
        </div>
    </div>
</section>