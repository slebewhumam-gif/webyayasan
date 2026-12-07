(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEL = 'main .grid > *, main article, main figure, main h1, main h2, main h3, main > section p, main aside > *, main form, main dl > *, main li, main table, footer .grid > *';
  var EXCL = '#beranda, .reveal, .hero-slide, #lightbox, #w_hasil, #galeriGrid, #daftarBerita, #paging, #chips, #galeriChips, #mobileMenu';

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      el.classList.remove('a-pre'); el.classList.add('a-in');
    });
  }, { threshold: .1, rootMargin: '0px 0px -6% 0px' }) : null;

  function prep(root) {
    if (reduce || !io) return;
    (root || document).querySelectorAll(SEL).forEach(function (el) {
      if (el.dataset.a || el.closest(EXCL)) return;
      var p = el.parentElement;
      if (p && p.closest('[data-a]')) return;
      el.dataset.a = '1';
      var sibs = p ? Array.prototype.indexOf.call(p.children, el) : 0;
      el.style.setProperty('--d', Math.min(sibs, 6) * 90 + 'ms');
      if (p && p.classList.contains('grid') && p.children.length === 2) el.classList.add(sibs ? 'a-right' : 'a-left');
      else if (el.tagName === 'FIGURE' || el.tagName === 'TABLE') el.classList.add('a-zoom');
      el.classList.add('a-pre');
      io.observe(el);
    });
  }
  prep();
  var main = document.querySelector('main');
  if (main && window.MutationObserver) {
    var t;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(prep, 60); }).observe(main, { childList: true, subtree: true });
  }

  var header = document.querySelector('header.sticky');
  var bar = document.createElement('div'); bar.id = 'scrollBar'; document.body.appendChild(bar);
  var top = document.createElement('button'); top.id = 'toTop'; top.setAttribute('aria-label', 'Kembali ke atas');
  top.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(top);
  var tick = false;
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    if (header) header.classList.toggle('scrolled', y > 10);
    top.classList.toggle('show', y > 600);
    var hero = document.querySelector('#beranda .hero-slide.active img');
    if (hero && !reduce && y < 900) hero.style.objectPosition = '50% ' + (50 + y * .03) + '%';
    tick = false;
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(function () { location.href = u.href; }, 230);
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('leaving'); });
})();
