(function () {
  var IMG_E = 'images/foto-5.jpg';
  var IMG_F = 'images/foto-6.jpg';
    var UNIT = {
    tk:  { nama: 'TK Al-Irsyad',  jenjang: 'Taman Kanak-kanak', status: 'segera' },
    sd:  { nama: 'SD Al-Irsyad',  jenjang: 'Sekolah Dasar', status: 'segera' },
    smp: { nama: 'SMP Al-Irsyad', jenjang: 'Sekolah Menengah Pertama', status: 'segera' },
    sma: { nama: 'SMA Al-Irsyad', jenjang: 'Sekolah Menengah Atas', status: 'segera' },
    smk: {
      nama: 'SMK Al-Irsyad Tegal', jenjang: 'Sekolah Menengah Kejuruan', status: 'aktif', gambar: IMG_E, gambar2: IMG_F,
      deskripsi: ['SMK Al-Irsyad adalah unit pendidikan kejuruan di bawah naungan Yayasan Al-Irsyad yang berfokus pada pengembangan pengetahuan, keterampilan, dan kesiapan peserta didik menghadapi dunia kerja maupun pendidikan lanjutan.',
        'Pembelajaran dikembangkan agar peserta didik tidak hanya terampil, tetapi juga berkarakter, disiplin, dan siap berkontribusi di tengah masyarakat.'],
      profil: [['Status', 'Swasta'], ['Jenjang', 'SMK'], ['NPSN', '20360818'], ['Akreditasi', 'B'], ['Didirikan', '3 Januari 2011'], ['SK Pendirian', '421.5/007']],
      jurusan: ['Akuntansi dan Keuangan Lembaga', 'Teknik Mesin', 'Rekayasa Perangkat Lunak (RPL)', 'Teknik Komputer dan Jaringan (TKJ)'],
      alamat: 'Jalan Glatik No. 3, Randugunting, Kec. Tegal Selatan, Kota Tegal, Jawa Tengah',
      telepon: '0283341877', teleponTampil: '(0283) 341877', website: 'http://smkalirsyadtegal.sch.id/'
    }
  };
  var key = (new URLSearchParams(location.search).get('u') || 'smk').toLowerCase();
  var u = UNIT[key] || UNIT.smk;
  var root = document.getElementById('unitRoot'), esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  document.title = u.nama + ' | Yayasan Al-Irsyad';

  var head = '<section class="bg-cream py-16 lg:py-20"><div class="max-w-7xl mx-auto px-6">' +
    '<nav class="text-xs text-stone-500 mb-5"><a href="index.html" class="hover:text-forest">Beranda</a> <span class="mx-2">/</span> <a href="index.html#pendidikan" class="hover:text-forest">Pendidikan</a> <span class="mx-2">/</span> <span class="text-forest font-semibold">' + esc(u.nama) + '</span></nav>' +
    '<h1 class="text-4xl md:text-6xl leading-tight text-ink">' + esc(u.nama) + '</h1></div></section>';

  var body;
  if (u.status !== 'aktif') {
    body = '<section class="py-20 lg:py-28"><div class="max-w-3xl mx-auto px-6 text-center">' +
      '<div class="w-16 h-16 rounded-full bg-cream text-forest flex items-center justify-center mx-auto mb-8"><i data-lucide="school" class="w-8 h-8"></i></div>' +
      '<h2 class="text-3xl md:text-4xl mb-5">Informasi sedang disiapkan.</h2>' +
      '<p class="text-stone-500 leading-8 mb-9">Halaman ' + esc(u.nama) + ' akan segera dilengkapi dengan profil, program, dan kontak resmi unit pendidikan.</p>' +
      '<div class="flex flex-wrap justify-center gap-3"><a href="unit.html?u=smk" class="inline-flex items-center gap-2 bg-forest text-white px-7 py-4 rounded-full text-sm font-bold">Lihat SMK Al-Irsyad <i data-lucide="arrow-right" class="w-4 h-4"></i></a>' +
      '<a href="index.html#kontak" class="px-7 py-4 rounded-full text-sm font-bold border border-stone-300 text-stone-600 hover:border-forest hover:text-forest transition">Hubungi Yayasan</a></div></div></section>';
  } else {
    var mapQ = encodeURIComponent(u.nama + ', ' + u.alamat);
    body = '<section class="py-16 lg:py-20"><div class="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.1fr_.9fr] gap-14 items-start">' +
      '<div><img src="' + u.gambar + '" alt="' + esc(u.nama) + '" class="w-full h-[320px] md:h-[440px] object-cover mb-10">' +
      '<div class="flex items-center gap-3 mb-5"><span class="w-9 h-px bg-gold"></span><span class="text-xs uppercase tracking-[.22em] font-bold text-forest">Tentang Unit</span></div>' +
      u.deskripsi.map(function (t) { return '<p class="text-stone-600 leading-8 mb-5 text-[17px]">' + esc(t) + '</p>'; }).join('') +
      '<h2 class="text-2xl mt-12 mb-5">Kompetensi keahlian</h2><div class="grid sm:grid-cols-2 gap-4">' +
      u.jurusan.map(function (j) { return '<div class="flex items-center gap-4 border border-stone-200 p-5"><span class="w-11 h-11 rounded-full bg-cream text-forest flex items-center justify-center shrink-0"><i data-lucide="graduation-cap" class="w-5 h-5"></i></span><span class="font-semibold text-sm">' + esc(j) + '</span></div>'; }).join('') + '</div></div>' +
      '<aside class="space-y-8"><div class="bg-[#faf9f5] border border-stone-100 p-8"><h3 class="text-xl mb-6 pb-3 border-b-2 border-gold inline-block">Profil singkat</h3><dl>' +
      u.profil.map(function (r) { return '<div class="flex justify-between gap-4 py-3 border-b border-stone-100 text-sm"><dt class="text-stone-500">' + r[0] + '</dt><dd class="font-semibold text-right">' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl></div>' +
      '<div class="bg-forest text-white p-8"><h3 class="text-xl mb-6">Kontak & lokasi</h3><ul class="space-y-4 text-sm text-white/80">' +
      '<li class="flex gap-3"><i data-lucide="map-pin" class="w-5 h-5 text-gold shrink-0"></i><span>' + esc(u.alamat) + '</span></li>' +
      '<li class="flex gap-3"><i data-lucide="phone" class="w-5 h-5 text-gold shrink-0"></i><a href="tel:' + u.telepon + '" class="hover:text-gold">' + u.teleponTampil + '</a></li>' +
      '<li class="flex gap-3"><i data-lucide="globe" class="w-5 h-5 text-gold shrink-0"></i><a href="' + u.website + '" target="_blank" rel="noopener" class="hover:text-gold break-all">smkalirsyadtegal.sch.id</a></li></ul>' +
      '<a href="https://www.google.com/maps/search/?api=1&query=' + mapQ + '" target="_blank" rel="noopener" class="mt-7 inline-flex items-center gap-2 bg-gold text-forest px-6 py-3 rounded-full text-sm font-bold">Buka di Google Maps <i data-lucide="arrow-up-right" class="w-4 h-4"></i></a></div>' +
      '<div class="aspect-[4/3] bg-stone-100"><iframe title="Peta lokasi ' + esc(u.nama) + '" class="w-full h-full border-0" loading="lazy" src="https://www.google.com/maps?q=' + mapQ + '&output=embed"></iframe></div></aside></div></section>' ;
  }
  root.innerHTML = head + body;
  if (window.lucide) lucide.createIcons();
})();
