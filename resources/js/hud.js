// Typing animation, menu mobile, link aktif
document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('hx-typed');
    if (el) {
        const words = JSON.parse(el.dataset.words || '[]');
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            el.textContent = words.join(' / ');
        } else if (words.length) {
            let w = 0, c = 0, del = false;
            el.textContent = '';
            const tick = () => {
                const word = words[w];
                c += del ? -1 : 1;
                el.textContent = word.slice(0, c);
                let t = del ? 40 : 90;
                if (!del && c === word.length) { del = true; t = 1400; }
                else if (del && c === 0) { del = false; w = (w + 1) % words.length; t = 350; }
                setTimeout(tick, t);
            };
            setTimeout(tick, 1200);
        }
    }

    const burger = document.getElementById('hx-burger');
    const nav = document.getElementById('hx-nav');
    burger?.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open);
    });
    document.querySelectorAll('#hx-links a').forEach(a =>
        a.addEventListener('click', () => nav.classList.remove('is-open')));

    const links = [...document.querySelectorAll('#hx-links a')];
    const spy = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) links.forEach(l =>
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach(s => spy.observe(s));
});