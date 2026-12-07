(function () {
  var IMG = {
    a: 'images/foto-1.jpg',
    b: 'images/foto-2.jpg',
    c: 'images/foto-3.jpg',
    d: 'images/foto-4.jpg',
    e: 'images/foto-5.jpg',
    f: 'images/foto-6.jpg'
  };


  var AUTHOR = 'Admin Yayasan';

  window.BERITA = [
    { id: 'membangun-lingkungan-belajar-inspiratif', judul: 'Membangun lingkungan belajar yang inspiratif', kategori: 'Kegiatan Pendidikan', tanggal: '2026-11-28', penulis: AUTHOR, gambar: IMG.a,
      ringkasan: 'Ruang informasi untuk membagikan kegiatan dan kabar terbaru dari lingkungan pendidikan Al-Irsyad.',
      isi: ['Lingkungan belajar yang nyaman dan tertata menjadi salah satu fondasi penting dalam proses pendidikan. Melalui berbagai kegiatan, unit pendidikan di bawah naungan Yayasan Al-Irsyad terus berupaya menghadirkan suasana yang mendorong peserta didik untuk aktif bertanya dan berani mencoba.',
        'Guru, tenaga kependidikan, dan peserta didik bekerja bersama menjaga budaya belajar yang positif. Kegiatan di kelas maupun di luar kelas dirancang agar ilmu pengetahuan dan nilai-nilai karakter tumbuh beriringan.',
        'Artikel ini adalah contoh isi berita. Silakan ganti dengan naskah asli, lengkap dengan nama kegiatan, waktu, tempat, dan narasumber.'] },
    { id: 'mengembangkan-potensi-melalui-pengalaman', judul: 'Mengembangkan potensi melalui pengalaman', kategori: 'Pengembangan Siswa', tanggal: '2026-11-21', penulis: AUTHOR, gambar: IMG.b,
      ringkasan: 'Dokumentasi program, prestasi, dan aktivitas peserta didik dapat ditampilkan di bagian ini.',
      isi: ['Pengalaman langsung adalah guru yang baik. Melalui kegiatan pengembangan diri, peserta didik belajar bekerja sama, memimpin, dan menyelesaikan masalah dengan cara mereka sendiri.',
        'Program pengembangan siswa mencakup kegiatan keagamaan, kepramukaan, olahraga, seni, hingga kegiatan kewirausahaan sederhana yang melatih tanggung jawab dan kreativitas.',
        'Artikel ini adalah contoh isi berita. Ganti dengan laporan kegiatan yang sebenarnya.'] },
    { id: 'bersinergi-untuk-pendidikan-lebih-baik', judul: 'Bersinergi untuk pendidikan yang lebih baik', kategori: 'Informasi Yayasan', tanggal: '2026-11-14', penulis: AUTHOR, gambar: IMG.c,
      ringkasan: 'Publikasi pengumuman dan informasi resmi yayasan dalam satu kanal yang mudah diakses.',
      isi: ['Kolaborasi antara yayasan, sekolah, orang tua, dan masyarakat menjadi kunci keberlanjutan pendidikan. Komunikasi yang terbuka membantu setiap pihak memahami arah dan kebutuhan bersama.',
        'Melalui kanal informasi ini, yayasan berharap pengumuman, agenda, dan kabar penting dapat tersampaikan dengan cepat dan jelas.',
        'Artikel ini adalah contoh isi berita. Ganti dengan pengumuman resmi yayasan.'] },
    { id: 'prestasi-siswa-tingkat-kota', judul: 'Prestasi siswa di ajang tingkat kota', kategori: 'Prestasi', tanggal: '2026-11-07', penulis: AUTHOR, gambar: IMG.e,
      ringkasan: 'Semangat berlatih dan dukungan guru mengantarkan peserta didik meraih capaian membanggakan.',
      isi: ['Prestasi lahir dari proses latihan yang konsisten dan dukungan dari lingkungan sekitar. Peserta didik yang terlibat telah mempersiapkan diri melalui bimbingan guru pendamping.',
        'Capaian ini diharapkan menjadi motivasi bagi seluruh peserta didik untuk terus mengembangkan minat dan bakatnya.',
        'Artikel ini adalah contoh isi berita. Ganti dengan nama lomba, juara, dan nama peserta yang sebenarnya.'] },
    { id: 'pembiasaan-karakter-di-sekolah', judul: 'Pembiasaan karakter dalam keseharian di sekolah', kategori: 'Kegiatan Pendidikan', tanggal: '2026-10-30', penulis: AUTHOR, gambar: IMG.d,
      ringkasan: 'Disiplin, kejujuran, dan kepedulian dibiasakan lewat kegiatan sederhana setiap hari.',
      isi: ['Karakter tidak cukup diajarkan, tetapi perlu dibiasakan. Salam, doa bersama, menjaga kebersihan, dan menghargai teman adalah contoh kebiasaan kecil yang membentuk watak peserta didik.',
        'Guru berperan sebagai teladan agar nilai-nilai tersebut terasa nyata dalam keseharian.',
        'Artikel ini adalah contoh isi berita.'] },
    { id: 'pengumuman-agenda-semester-genap', judul: 'Pengumuman agenda kegiatan semester genap', kategori: 'Pengumuman', tanggal: '2026-10-24', penulis: AUTHOR, gambar: IMG.f,
      ringkasan: 'Informasi jadwal kegiatan belajar dan agenda penting untuk semester genap.',
      isi: ['Yayasan menyampaikan agenda kegiatan untuk semester genap. Orang tua dan peserta didik diharapkan memantau informasi resmi dari masing-masing unit pendidikan.',
        'Untuk keterangan lebih lanjut, silakan menghubungi bagian administrasi sekolah.',
        'Artikel ini adalah contoh pengumuman. Ganti dengan tanggal dan keterangan yang sebenarnya.'] },
    { id: 'kegiatan-keagamaan-bersama', judul: 'Kegiatan keagamaan bersama warga sekolah', kategori: 'Pengembangan Siswa', tanggal: '2026-10-16', penulis: AUTHOR, gambar: IMG.b,
      ringkasan: 'Pembinaan keimanan dan akhlak melalui kegiatan keagamaan yang rutin dilaksanakan.',
      isi: ['Kegiatan keagamaan menjadi bagian dari pembinaan akhlak peserta didik. Melalui kebersamaan, nilai ukhuwah dan kepedulian tumbuh di antara warga sekolah.',
        'Kegiatan ini diikuti oleh peserta didik, guru, dan tenaga kependidikan dengan penuh khidmat.',
        'Artikel ini adalah contoh isi berita.'] },
    { id: 'kunjungan-dan-kerja-sama-lembaga', judul: 'Kunjungan dan penjajakan kerja sama lembaga', kategori: 'Informasi Yayasan', tanggal: '2026-10-09', penulis: AUTHOR, gambar: IMG.a,
      ringkasan: 'Yayasan membuka ruang kerja sama untuk memperkaya pengalaman belajar peserta didik.',
      isi: ['Kerja sama dengan berbagai lembaga membuka peluang pengalaman belajar yang lebih luas bagi peserta didik, mulai dari pelatihan hingga kunjungan industri.',
        'Yayasan terus menjajaki kemitraan yang sejalan dengan nilai dan tujuan pendidikan Al-Irsyad.',
        'Artikel ini adalah contoh isi berita.'] },
    { id: 'juara-lomba-antar-sekolah', judul: 'Juara lomba antar sekolah, bukti kerja keras bersama', kategori: 'Prestasi', tanggal: '2026-10-02', penulis: AUTHOR, gambar: IMG.e,
      ringkasan: 'Kerja keras peserta didik dan pembimbing berbuah hasil dalam lomba antar sekolah.',
      isi: ['Keberhasilan ini adalah buah dari kerja sama peserta didik, pembimbing, dan dukungan keluarga. Yayasan menyampaikan apresiasi atas dedikasi semua pihak.',
        'Semoga prestasi ini mendorong semakin banyak peserta didik berani mengembangkan potensinya.',
        'Artikel ini adalah contoh isi berita.'] }
  ];

  window.GALERI = [
    { src: IMG.d, kategori: 'Kegiatan Belajar', caption: 'Suasana kegiatan pendidikan' },
    { src: IMG.e, kategori: 'Prestasi', caption: 'Peserta didik berprestasi' },
    { src: IMG.f, kategori: 'Acara Sekolah', caption: 'Kegiatan siswa di acara sekolah' },
    { src: IMG.a, kategori: 'Kegiatan Belajar', caption: 'Kolaborasi siswa di kelas' },
    { src: IMG.b, kategori: 'Lingkungan', caption: 'Lingkungan pendidikan' },
    { src: IMG.c, kategori: 'Acara Sekolah', caption: 'Kegiatan komunitas sekolah' },
    { src: IMG.b, kategori: 'Acara Sekolah', caption: 'Aktivitas siswa bersama' },
    { src: IMG.a, kategori: 'Prestasi', caption: 'Dokumentasi kegiatan unggulan' },
    { src: IMG.e, kategori: 'Kegiatan Belajar', caption: 'Belajar bersama di sekolah' },
    { src: IMG.d, kategori: 'Lingkungan', caption: 'Suasana halaman sekolah' },
    { src: IMG.f, kategori: 'Kegiatan Belajar', caption: 'Praktik dan pengalaman langsung' },
    { src: IMG.c, kategori: 'Prestasi', caption: 'Penghargaan dan capaian' }
  ];

    window.fmtTanggal = function (d) {
    return new Date(d + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };
  window.beritaTerbaru = function () {
    return window.BERITA.slice().sort(function (a, b) { return a.tanggal < b.tanggal ? 1 : -1; });
  };
  window.daftarKategori = function () {
    var m = {};
    window.BERITA.forEach(function (b) { m[b.kategori] = (m[b.kategori] || 0) + 1; });
    return Object.keys(m).map(function (k) { return { nama: k, jumlah: m[k] }; });
  };
  window.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
  };
  window.sidebarHTML = function () {
    var terbaru = window.beritaTerbaru().slice(0, 5).map(function (b) {
      return '<a href="berita-detail.html?id=' + b.id + '" class="flex gap-4 group">' +
        '<img src="' + b.gambar + '" alt="" class="w-20 h-16 object-cover shrink-0" loading="lazy">' +
        '<div><p class="text-sm font-semibold leading-snug text-ink group-hover:text-forest transition line-clamp-2">' + window.esc(b.judul) + '</p>' +
        '<p class="text-[11px] text-stone-400 mt-1">' + window.fmtTanggal(b.tanggal) + '</p></div></a>';
    }).join('');
    var kat = window.daftarKategori().map(function (k) {
      return '<li><a href="berita.html?kategori=' + encodeURIComponent(k.nama) + '" class="flex justify-between py-3 border-b border-stone-100 text-sm text-stone-600 hover:text-forest transition"><span>' + k.nama + '</span><span class="text-stone-400">' + k.jumlah + '</span></a></li>';
    }).join('');
    return '<div class="mb-12"><h3 class="text-xl mb-6 pb-3 border-b-2 border-gold inline-block">Berita Terbaru</h3><div class="space-y-5">' + terbaru + '</div></div>' +
      '<div><h3 class="text-xl mb-4 pb-3 border-b-2 border-gold inline-block">Kategori Berita</h3><ul>' + kat + '</ul></div>';
  };
})();
