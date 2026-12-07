(function () {
  var p = new URLSearchParams(location.search);
  var kat = p.get('kategori') || '', q = (p.get('q') || '').trim(), hal = Math.max(1, parseInt(p.get('hal') || '1', 10));
  var PER = 6;
  var list = window.beritaTerbaru().filter(function (b) {
    return (!kat || b.kategori === kat) && (!q || (b.judul + ' ' + b.ringkasan).toLowerCase().indexOf(q.toLowerCase()) > -1);
  });
  var pages = Math.max(1, Math.ceil(list.length / PER)); if (hal > pages) hal = pages;
  var slice = list.slice((hal - 1) * PER, hal * PER);

  var info = document.getElementById('hasilInfo');
  info.textContent = (kat ? 'Kategori: ' + kat + ' · ' : '') + (q ? 'Pencarian: "' + q + '" · ' : '') + list.length + ' berita';

  var input = document.getElementById('cari'); input.value = q;
  var katHidden = document.getElementById('katHidden'); if (kat) katHidden.value = kat; else katHidden.disabled = true;

  var chips = [{ nama: 'Semua', jumlah: window.BERITA.length, href: 'berita.html' }].concat(window.daftarKategori().map(function (k) {
    return { nama: k.nama, jumlah: k.jumlah, href: 'berita.html?kategori=' + encodeURIComponent(k.nama) };
  }));
  document.getElementById('chips').innerHTML = chips.map(function (c) {
    var aktif = (c.nama === 'Semua' && !kat) || c.nama === kat;
    return '<a href="' + c.href + '" class="px-4 py-2 text-xs font-bold tracking-wide border transition ' + (aktif ? 'bg-forest text-white border-forest' : 'bg-white text-stone-600 border-stone-200 hover:border-forest hover:text-forest') + '">' + c.nama + '</a>';
  }).join('');

  var grid = document.getElementById('daftarBerita');
  if (!slice.length) {
    grid.innerHTML = '<p class="md:col-span-2 text-stone-500 py-16 text-center">Belum ada berita yang cocok. <a href="berita.html" class="text-forest font-bold underline">Lihat semua berita</a></p>';
  } else {
    grid.innerHTML = slice.map(function (b) {
      return '<article class="group bg-white shadow-soft overflow-hidden flex flex-col">' +
        '<a href="berita-detail.html?id=' + b.id + '" class="block overflow-hidden h-56"><img src="' + b.gambar + '" alt="' + window.esc(b.judul) + '" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-700"></a>' +
        '<div class="p-7 flex flex-col grow">' +
        '<div class="flex items-center gap-3 text-[11px] text-stone-400 mb-3"><a href="berita.html?kategori=' + encodeURIComponent(b.kategori) + '" class="uppercase tracking-[.16em] font-bold text-forest hover:underline">' + b.kategori + '</a><span>•</span><span>' + window.fmtTanggal(b.tanggal) + '</span></div>' +
        '<h3 class="text-xl leading-snug mb-3"><a href="berita-detail.html?id=' + b.id + '" class="hover:text-forest transition">' + window.esc(b.judul) + '</a></h3>' +
        '<p class="text-sm text-stone-500 leading-6 mb-5">' + window.esc(b.ringkasan) + '</p>' +
        '<a href="berita-detail.html?id=' + b.id + '" class="mt-auto inline-flex items-center gap-2 text-forest font-bold text-sm">Baca selengkapnya <i data-lucide="arrow-right" class="w-4 h-4"></i></a></div></article>';
    }).join('');
  }

  var pg = document.getElementById('paging');
  if (pages > 1) {
    var h = '';
    for (var i = 1; i <= pages; i++) {
      var qs = new URLSearchParams(); if (kat) qs.set('kategori', kat); if (q) qs.set('q', q); if (i > 1) qs.set('hal', i);
      var href = 'berita.html' + (qs.toString() ? '?' + qs.toString() : '');
      h += '<a href="' + href + '" class="w-10 h-10 flex items-center justify-center text-sm font-bold border ' + (i === hal ? 'bg-forest text-white border-forest' : 'bg-white text-stone-600 border-stone-200 hover:border-forest') + '">' + i + '</a>';
    }
    pg.innerHTML = h;
  }
  document.getElementById('sidebar').innerHTML = window.sidebarHTML();
  if (window.lucide) lucide.createIcons();
})();
