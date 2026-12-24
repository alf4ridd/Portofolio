<script>
/* Tombol MERAH: latar biru pas foto diganti merah, ASLI dan FILTER tetap */
window.addEventListener('load', function () {
    var area = document.getElementById('about') || document.body;
    function cari(teks) {
        return Array.prototype.find.call(area.querySelectorAll('button, a, span, div'), function (el) {
            return !el.children.length && el.textContent.trim().toUpperCase() === teks;
        });
    }
    var a = cari('ASLI'), f = cari('FILTER');
    if (!a || !f) return;
    var asli = a.closest('button') || a, filter = f.closest('button') || f;

    var kartu = asli.parentElement;
    while (kartu && !kartu.querySelector('img')) kartu = kartu.parentElement;
    if (!kartu) return;
    var foto = kartu.querySelector('img');

    var merah = filter.cloneNode(false);
    merah.textContent = 'MERAH';
    merah.removeAttribute('id');
    Array.prototype.slice.call(merah.attributes).forEach(function (at) {
        if (at.name.indexOf('data-') === 0) merah.removeAttribute(at.name);
    });
    merah.classList.remove('active', 'is-active', 'on');
    merah.setAttribute('type', 'button');
    merah.style.cursor = 'pointer';
    filter.after(merah);
    asli.parentElement.style.zIndex = 5;

    var lapis = null, hasil = null;

    function buatMerah() {
        if (hasil) return hasil;
        var c = document.createElement('canvas');
        c.width = foto.naturalWidth; c.height = foto.naturalHeight;
        var g = c.getContext('2d');
        g.drawImage(foto, 0, 0);
        var data = g.getImageData(0, 0, c.width, c.height), d = data.data;
        for (var i = 0; i < d.length; i += 4) {
            var r = d[i], h = d[i + 1], b = d[i + 2];
            var k = Math.max(0, Math.min(1, (b - Math.max(r, h) - 15) / 50));
            if (!k) continue;
            var t = Math.min(1.15, b / 210);   /* terang-gelap latar dipertahankan */
            d[i]     = r + (205 * t - r) * k;
            d[i + 1] = h + (22 * t - h) * k;
            d[i + 2] = b + (32 * t - b) * k;
        }
        g.putImageData(data, 0, 0);
        return (hasil = c.toDataURL('image/png'));
    }

    function pasang() {
        var s = getComputedStyle(foto);
        if (!lapis) {
            lapis = document.createElement('img');
            lapis.alt = '';
            foto.after(lapis);
            if (getComputedStyle(foto.parentElement).position === 'static') foto.parentElement.style.position = 'relative';
        }
        lapis.src = buatMerah();
        lapis.style.cssText = 'position:absolute;display:block;margin:0;max-width:none;z-index:2;' +
            'left:' + foto.offsetLeft + 'px;top:' + foto.offsetTop + 'px;' +
            'width:' + foto.offsetWidth + 'px;height:' + foto.offsetHeight + 'px;' +
            'object-fit:' + s.objectFit + ';object-position:' + s.objectPosition + ';border-radius:' + s.borderRadius;
    }

    function lepas() {
        if (lapis) lapis.style.display = 'none';
        [asli, filter, merah].forEach(function (t) {
            ['background', 'color', 'transition'].forEach(function (p) { t.style.removeProperty(p); });
        });
    }

    asli.addEventListener('click', lepas);
    filter.addEventListener('click', lepas);
    merah.addEventListener('click', function (e) {
        e.stopPropagation();
        asli.click();                       /* matikan filter gelap dulu */
        pasang();
        var pudar = getComputedStyle(filter);
        asli.style.setProperty('background', pudar.backgroundColor, 'important');
        asli.style.setProperty('color', pudar.color, 'important');
        merah.style.setProperty('background', '#cd1620', 'important');
        merah.style.setProperty('color', '#fff', 'important');
    });
    window.addEventListener('resize', function () {
        if (lapis && lapis.style.display !== 'none') pasang();
    });
});
</script>