(function () {
  var data = window.GALERI, aktif = 'Semua', view = data.slice(), cur = 0;
  var grid = document.getElementById('galeriGrid'), chips = document.getElementById('galeriChips');
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap'), lbCount = document.getElementById('lbCount');

  function renderChips() {
    var kats = ['Semua'];
    data.forEach(function (d) { if (kats.indexOf(d.kategori) < 0) kats.push(d.kategori); });
    chips.innerHTML = kats.map(function (k) {
      return '<button data-k="' + k + '" class="px-4 py-2 text-xs font-bold tracking-wide border transition ' + (k === aktif ? 'bg-forest text-white border-forest' : 'bg-white text-stone-600 border-stone-200 hover:border-forest hover:text-forest') + '">' + k + '</button>';
    }).join('');
  }
  function renderGrid() {
    view = data.filter(function (d) { return aktif === 'Semua' || d.kategori === aktif; });
    grid.innerHTML = view.map(function (d, i) {
      return '<figure class="relative mb-4 break-inside-avoid overflow-hidden group cursor-zoom-in bg-stone-100" data-i="' + i + '" tabindex="0" role="button" aria-label="Perbesar foto: ' + window.esc(d.caption) + '">' +
        '<img src="' + d.src + '" alt="' + window.esc(d.caption) + '" loading="lazy" class="w-full block group-hover:scale-105 transition duration-700">' +
        '<figcaption class="absolute inset-x-0 bottom-0 p-4 pt-10 bg-gradient-to-t from-black/70 to-transparent text-white text-xs translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition"><span class="block text-gold uppercase tracking-widest text-[10px] font-bold mb-1">' + d.kategori + '</span>' + window.esc(d.caption) + '</figcaption></figure>';
    }).join('');
  }
  chips.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    aktif = b.dataset.k; renderChips(); renderGrid();
  });
  function open(i) { cur = i; show(); lb.classList.remove('hidden'); lb.classList.add('flex'); document.body.style.overflow = 'hidden'; lb.focus(); }
  function close() { lb.classList.add('hidden'); lb.classList.remove('flex'); document.body.style.overflow = ''; }
  function show() {
    var d = view[cur];
    lbImg.src = d.src; lbImg.alt = d.caption; lbCap.textContent = d.caption + ' · ' + d.kategori;
    lbCount.textContent = (cur + 1) + ' / ' + view.length;
    [1, -1].forEach(function (s) { var n = view[(cur + s + view.length) % view.length]; if (n) new Image().src = n.src; });
  }
  function step(n) { cur = (cur + n + view.length) % view.length; show(); }
  grid.addEventListener('click', function (e) { var f = e.target.closest('figure'); if (f) open(+f.dataset.i); });
  grid.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.i) { e.preventDefault(); open(+e.target.dataset.i); } });
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
  document.getElementById('lbNext').addEventListener('click', function (e) { e.stopPropagation(); step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.id === 'lbStage') close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.classList.contains('hidden')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });
  var sx = 0;
  lb.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1); }, { passive: true });
  renderChips(); renderGrid();
  if (window.lucide) lucide.createIcons();
})();
