<section id="about" class="mx-auto max-w-6xl px-5 py-24">
    <div class="reveal mb-12 text-center">
        <h2 class="font-display text-3xl font-bold tracking-widest neon-text sm:text-4xl">ABOUT ME</h2>
        <div class="mx-auto mt-4 h-px w-24 bg-neon shadow-[0_0_10px_#00ff41]"></div>
        <p class="mx-auto mt-4 max-w-xl text-sm text-muted">Get to know me and my journey in the world of technology.</p>
    </div>

    <div class="grid items-start gap-8 md:grid-cols-[320px_1fr]">
        <div class="reveal glass overflow-hidden p-3">
            <div class="relative aspect-[4/5] overflow-hidden rounded-lg border border-neon/20 bg-black/60">
                @if (file_exists(public_path($p['photo'])))
                    <img src="{{ asset($p['photo']) }}" alt="Foto {{ $p['name'] }}" class="h-full w-full object-cover">
                @else
                    <div class="flex h-full w-full items-center justify-center font-display text-7xl font-black neon-text">{{ $p['initials'] }}</div>
                @endif
            </div>
            <p class="mt-3 text-center text-xs tracking-widest text-neon">{{ $p['name'] }}</p>
        </div>

        <div class="reveal glass p-6 sm:p-8" style="--d:.1s">
            <h3 class="mt-3 font-display text-xl font-bold tracking-wider">{{ $p['name'] }}</h3>
            <p class="mt-3 text-sm leading-relaxed text-white/80">{{ $p['about']['summary'] }}</p>

            <div class="mt-6 grid gap-5 sm:grid-cols-2">
                @foreach ($p['about']['blocks'] as $b)
                    <div class="flex gap-3">
                        <x-icon :name="$b['icon']" class="mt-0.5 h-5 w-5 shrink-0 text-neon" />
                        <div>
                            <h4 class="text-sm font-bold">{{ $b['title'] }}</h4>
                            <p class="mt-1 text-xs leading-relaxed text-muted">{{ $b['text'] }}</p>
                        </div>
                    </div>
                @endforeach
            </div>
        </div>
    </div>
</section>