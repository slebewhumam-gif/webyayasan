(function () {
  var $ = function (id) { return document.getElementById(id); };
  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
  function Fr(n, d) { d = d === undefined ? 1 : d; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; this.n = n / g; this.d = d / g; }
  Fr.prototype.add = function (o) { return new Fr(this.n * o.d + o.n * this.d, this.d * o.d); };
  Fr.prototype.sub = function (o) { return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); };
  Fr.prototype.mul = function (o) { return new Fr(this.n * o.n, this.d * o.d); };
  Fr.prototype.div = function (o) { return new Fr(this.n * o.d, this.d * o.n); };
  Fr.prototype.val = function () { return this.n / this.d; };
  Fr.prototype.str = function () { return this.d === 1 ? String(this.n) : this.n + '/' + this.d; };

  var rp = function (x) { return 'Rp ' + Math.floor(x + 1e-6).toLocaleString('id-ID'); };
  var num = function (id) { return parseInt(($(id).value || '0').replace(/\D/g, ''), 10) || 0; };

  function hitung(i) {
    var notes = [], sh = {}, zero = new Fr(0), one = new Fr(1);
    var desc = i.anakL + i.anakP > 0, sib = i.sdrL + i.sdrP, spouse = zero;
    if (i.pasangan > 0) {
      if (i.gender === 'P') { sh.suami = desc ? new Fr(1, 4) : new Fr(1, 2); spouse = sh.suami; }
      else { sh.istri = desc ? new Fr(1, 8) : new Fr(1, 4); spouse = sh.istri; }
    }
    if (i.ibu) {
      if (desc || sib >= 2) { sh.ibu = new Fr(1, 6); }
      else if (i.ayah && i.pasangan > 0 && sib === 0) { sh.ibu = one.sub(spouse).mul(new Fr(1, 3)); notes.push('Kasus Umariyatain: ibu mendapat 1/3 dari sisa harta setelah bagian pasangan.'); }
      else sh.ibu = new Fr(1, 3);
    }
    if (i.ayah && desc) sh.ayah = new Fr(1, 6);
    if (i.anakL === 0 && i.anakP > 0) sh.anakP = i.anakP === 1 ? new Fr(1, 2) : new Fr(2, 3);
    var sdrAshabah = false;
    if (sib > 0) {
      if (i.ayah || i.anakL > 0) notes.push('Saudara tidak mendapat bagian karena terhalang oleh ayah atau anak laki-laki.');
      else if (!desc) { if (i.sdrL > 0) sdrAshabah = true; else sh.sdrP = i.sdrP === 1 ? new Fr(1, 2) : new Fr(2, 3); }
      else sdrAshabah = true;
    }
    var total = Object.keys(sh).reduce(function (a, k) { return a.add(sh[k]); }, zero);
    var rem = one.sub(total);
    if (rem.val() < -1e-9) {
      var f = one.div(total); Object.keys(sh).forEach(function (k) { sh[k] = sh[k].mul(f); });
      notes.push("Terjadi 'aul: jumlah bagian melebihi harta, sehingga setiap bagian dikurangi secara proporsional.");
    } else if (rem.val() > 1e-9) {
      if (i.anakL > 0) {
        var u = 2 * i.anakL + i.anakP; sh.anakL = rem.mul(new Fr(2 * i.anakL, u)); if (i.anakP) sh.anakP = rem.mul(new Fr(i.anakP, u));
        notes.push('Anak laki-laki dan perempuan menerima sisa harta dengan perbandingan 2 : 1.');
      } else if (i.ayah) {
        sh.ayah = (sh.ayah || zero).add(rem);
      } else if (sdrAshabah) {
        if (i.sdrL > 0) { var u2 = 2 * i.sdrL + i.sdrP; sh.sdrL = rem.mul(new Fr(2 * i.sdrL, u2)); if (i.sdrP) sh.sdrP = rem.mul(new Fr(i.sdrP, u2)); }
        else { sh.sdrP = rem; notes.push("Saudara perempuan menerima sisa harta bersama anak perempuan (ashabah ma'al ghair)."); }
      } else {
        var keys = Object.keys(sh).filter(function (k) { return k !== 'suami' && k !== 'istri'; });
        if (keys.length) {
          var sumN = keys.reduce(function (a, k) { return a.add(sh[k]); }, zero);
          var g = one.sub(spouse).div(sumN); keys.forEach(function (k) { sh[k] = sh[k].mul(g); });
          notes.push('Terjadi radd: sisa harta dikembalikan kepada ahli waris selain pasangan secara proporsional.');
        } else notes.push('Sisa harta tidak memiliki penerima dalam kalkulator ini (kerabat lain atau baitul mal). Konsultasikan dengan ulama atau Pengadilan Agama.');
      }
    }
    var cnt = { suami: 1, istri: i.pasangan, ayah: 1, ibu: 1, anakL: i.anakL, anakP: i.anakP, sdrL: i.sdrL, sdrP: i.sdrP };
    var lab = { suami: 'Suami', istri: 'Istri', ayah: 'Ayah', ibu: 'Ibu', anakL: 'Anak laki-laki', anakP: 'Anak perempuan', sdrL: 'Saudara laki-laki kandung', sdrP: 'Saudara perempuan kandung' };
    var rows = Object.keys(lab).filter(function (k) { return sh[k] && sh[k].val() > 0; }).map(function (k) { return { label: lab[k], count: cnt[k], share: sh[k] }; });
    return { rows: rows, notes: notes };
  }

  function ambil() {
    return { gender: $('w_gender').value, pasangan: num('w_pasangan'), ayah: Math.min(1, num('w_ayah')), ibu: Math.min(1, num('w_ibu')),
      anakL: num('w_anakL'), anakP: num('w_anakP'), sdrL: num('w_sdrL'), sdrP: num('w_sdrP') };
  }

  function sinkronPasangan() {
    var p = $('w_pasangan'), l = $('w_pasanganLabel');
    if ($('w_gender').value === 'P') { l.textContent = 'Suami (0 atau 1)'; p.max = 1; if (+p.value > 1) p.value = 1; }
    else { l.textContent = 'Istri (0 sampai 4)'; p.max = 4; if (+p.value > 4) p.value = 4; }
  }

  function render() {
    var out = $('w_hasil'), i = ambil();
    var harta = num('w_harta'), utang = num('w_utang'), wasiat = num('w_wasiat');
    if (harta <= 0) { out.innerHTML = '<p class="text-sm text-red-600">Isi total harta peninggalan terlebih dahulu.</p>'; return; }
    var sisa = Math.max(0, harta - utang);
    var wasiatEfektif = Math.min(wasiat, sisa / 3);
    var bersih = sisa - wasiatEfektif;
    var r = hitung(i);
    if (!r.rows.length) { out.innerHTML = '<p class="text-sm text-red-600">Pilih minimal satu ahli waris yang masih hidup.</p>'; return; }
    var notes = r.notes.slice();
    if (wasiat > sisa / 3) notes.unshift('Wasiat dibatasi maksimal 1/3 dari harta setelah utang (' + rp(sisa / 3) + ').');
    var html = '<div class="grid grid-cols-2 gap-3 mb-6 text-sm">' +
      '<div class="bg-white/10 p-4"><p class="text-white/60 text-xs mb-1">Total harta</p><p class="font-bold">' + rp(harta) + '</p></div>' +
      '<div class="bg-white/10 p-4"><p class="text-white/60 text-xs mb-1">Utang & biaya</p><p class="font-bold">' + rp(utang) + '</p></div>' +
      '<div class="bg-white/10 p-4"><p class="text-white/60 text-xs mb-1">Wasiat</p><p class="font-bold">' + rp(wasiatEfektif) + '</p></div>' +
      '<div class="bg-gold text-forest p-4"><p class="text-forest/70 text-xs mb-1">Harta dibagikan</p><p class="font-bold">' + rp(bersih) + '</p></div></div>';
    html += '<div class="overflow-x-auto"><table class="w-full text-sm text-left"><thead><tr class="text-white/60 text-xs uppercase tracking-wider border-b border-white/20"><th class="py-3 pr-3">Ahli waris</th><th class="py-3 pr-3">Bagian</th><th class="py-3 pr-3 text-right">Jumlah</th><th class="py-3 text-right">Per orang</th></tr></thead><tbody>';
    r.rows.forEach(function (x) {
      var jumlah = bersih * x.share.val();
      html += '<tr class="border-b border-white/10"><td class="py-3 pr-3 font-semibold">' + x.label + (x.count > 1 ? ' <span class="text-white/50 font-normal">(' + x.count + ' orang)</span>' : '') + '</td>' +
        '<td class="py-3 pr-3 whitespace-nowrap">' + x.share.str() + ' <span class="text-white/50 text-xs">(' + (x.share.val() * 100).toFixed(1).replace('.', ',') + '%)</span></td>' +
        '<td class="py-3 pr-3 text-right whitespace-nowrap">' + rp(jumlah) + '</td>' +
        '<td class="py-3 text-right whitespace-nowrap font-bold text-gold">' + rp(jumlah / x.count) + '</td></tr>';
    });
    html += '</tbody></table></div>';
    if (notes.length) html += '<ul class="mt-6 space-y-2 text-xs text-white/70 leading-5 list-disc pl-5">' + notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>';
    html += '<p class="mt-6 text-[11px] text-white/45 leading-5">Hasil ini hanya alat bantu hitung berdasarkan kaidah faraidh umum. Kasus dengan kakek, nenek, cucu, saudara seayah atau seibu, dan ahli waris lain belum tercakup. Untuk keputusan resmi, konsultasikan dengan ulama atau Pengadilan Agama.</p>';
    out.innerHTML = html;
  }

  document.querySelectorAll('.rupiah').forEach(function (el) {
    el.addEventListener('input', function () { var d = el.value.replace(/\D/g, ''); el.value = d ? parseInt(d, 10).toLocaleString('id-ID') : ''; });
  });
  $('w_gender').addEventListener('change', sinkronPasangan);
  $('w_form').addEventListener('submit', function (e) { e.preventDefault(); render(); $('w_hasil').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });
  $('w_reset').addEventListener('click', function () {
    $('w_form').reset(); sinkronPasangan();
    $('w_hasil').innerHTML = '<p class="text-white/60 text-sm leading-7">Isi data di samping lalu tekan <b class="text-white">Hitung Waris</b>. Hasil pembagian akan tampil di sini.</p>';
  });
  sinkronPasangan();
})();
