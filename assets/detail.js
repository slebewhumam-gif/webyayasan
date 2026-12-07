(function () {
  var id = new URLSearchParams(location.search).get('id');
  var all = window.beritaTerbaru();
  var idx = all.findIndex(function (b) { return b.id === id; });
  var wrap = document.getElementById('artikel');
  document.getElementById('sidebar').innerHTML = window.sidebarHTML();
  if (idx < 0) {
    wrap.innerHTML = '<div class="py-24 text-center"><h1 class="text-3xl mb-4">Berita tidak ditemukan</h1><p class="text-stone-500 mb-8">Tautan yang Anda buka mungkin sudah tidak berlaku.</p><a href="berita.html" class="inline-flex bg-forest text-white px-6 py-3 rounded-full text-sm font-bold">Kembali ke daftar berita</a></div>';
    if (window.lucide) lucide.createIcons(); return;
  }
  var b = all[idx];
  document.title = b.judul + ' | Yayasan Al-Irsyad';
  var url = location.href.split('#')[0];
  var enc = encodeURIComponent;
  document.getElementById('crumbJudul').textContent = b.judul;
  wrap.innerHTML =
    '<a href="berita.html?kategori=' + enc(b.kategori) + '" class="inline-block bg-gold text-forest text-[10px] font-bold uppercase tracking-widest px-4 py-2 mb-6">' + b.kategori + '</a>' +
    '<h1 class="text-3xl md:text-5xl leading-tight text-ink mb-6">' + window.esc(b.judul) + '</h1>' +
    '<div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-500 mb-8 pb-8 border-b border-stone-100">' +
    '<span class="inline-flex items-center gap-2"><i data-lucide="calendar" class="w-4 h-4 text-forest"></i>' + window.fmtTanggal(b.tanggal) + '</span>' +
    '<span class="inline-flex items-center gap-2"><i data-lucide="user" class="w-4 h-4 text-forest"></i>' + window.esc(b.penulis) + '</span>' +
    '<span class="inline-flex items-center gap-2"><i data-lucide="folder" class="w-4 h-4 text-forest"></i>' + b.kategori + '</span></div>' +
    '<img src="' + b.gambar + '" alt="' + window.esc(b.judul) + '" class="w-full max-h-[480px] object-cover mb-10">' +
    '<div class="text-stone-700 leading-8 space-y-6 text-[17px]">' + b.isi.map(function (t) { return '<p>' + window.esc(t) + '</p>'; }).join('') + '</div>' +
    '<div class="mt-12 pt-8 border-t border-stone-100 flex flex-wrap items-center gap-3"><span class="text-sm font-bold mr-2">Bagikan:</span>' +
    '<a target="_blank" rel="noopener" href="https://wa.me/?text=' + enc(b.judul + ' ' + url) + '" class="px-4 py-2 text-xs font-bold bg-[#25D366] text-white">WhatsApp</a>' +
    '<a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + enc(url) + '" class="px-4 py-2 text-xs font-bold bg-[#1877F2] text-white">Facebook</a>' +
    '<button id="salin" class="px-4 py-2 text-xs font-bold bg-stone-800 text-white">Salin Tautan</button></div>' +
    '<div class="mt-10 grid sm:grid-cols-2 gap-4">' +
    (all[idx + 1] ? '<a href="berita-detail.html?id=' + all[idx + 1].id + '" class="border border-stone-200 p-5 hover:border-forest transition"><p class="text-[11px] uppercase tracking-widest text-stone-400 mb-2">← Berita sebelumnya</p><p class="font-semibold text-sm">' + window.esc(all[idx + 1].judul) + '</p></a>' : '<span></span>') +
    (all[idx - 1] ? '<a href="berita-detail.html?id=' + all[idx - 1].id + '" class="border border-stone-200 p-5 hover:border-forest transition text-right"><p class="text-[11px] uppercase tracking-widest text-stone-400 mb-2">Berita berikutnya →</p><p class="font-semibold text-sm">' + window.esc(all[idx - 1].judul) + '</p></a>' : '') + '</div>';

  document.getElementById('salin').addEventListener('click', function (e) {
    var t = e.target;
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { t.textContent = 'Tersalin ✓'; }).catch(function () { prompt('Salin tautan:', url); });
  });

  var rel = all.filter(function (x) { return x.id !== b.id && x.kategori === b.kategori; });
  all.forEach(function (x) { if (rel.length < 3 && x.id !== b.id && rel.indexOf(x) < 0) rel.push(x); });
  document.getElementById('terkait').innerHTML = rel.slice(0, 3).map(function (x) {
    return '<a href="berita-detail.html?id=' + x.id + '" class="group block"><div class="overflow-hidden h-44 mb-4"><img src="' + x.gambar + '" alt="" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-700"></div>' +
      '<p class="text-[11px] text-stone-400 mb-2">' + window.fmtTanggal(x.tanggal) + '</p><h3 class="text-lg leading-snug group-hover:text-forest transition">' + window.esc(x.judul) + '</h3></a>';
  }).join('');
  if (window.lucide) lucide.createIcons();
})();
