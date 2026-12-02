// ToolHatch ad loader. Served from our own domain so the CSP needs no inline scripts.
// Loads each slot only when it scrolls near the viewport, so tools load first.
(function () {
  if (window.__thAds) return;
  window.__thAds = true;

  function loadAdsense(ins) {
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* blocked or not approved yet */ }
    ins.dataset.thLoaded = '1';
  }

  function loadAdsterra(box) {
    var narrow = window.matchMedia('(max-width: 760px)').matches;
    var key = (narrow && box.dataset.narrow) || box.dataset.wide || box.dataset.narrow;
    if (!key || !box.dataset.host) return;
    var size = key === box.dataset.narrow ? [320, 50] : [728, 90];
    // Adsterra's invoke.js reads a global atOptions when it runs; set it right before each load.
    window.atOptions = { key: key, format: 'iframe', height: size[1], width: size[0], params: {} };
    var s = document.createElement('script');
    s.src = 'https://' + box.dataset.host + '/' + key + '/invoke.js';
    s.async = false;
    box.appendChild(s);
    box.dataset.thLoaded = '1';
  }

  function load(el) {
    if (el.dataset.thLoaded) return;
    if (el.classList.contains('adsbygoogle')) loadAdsense(el); else loadAdsterra(el);
  }

  var slots = document.querySelectorAll('ins.adsbygoogle, .adsterra');
  if (!('IntersectionObserver' in window)) { slots.forEach(load); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } });
  }, { rootMargin: '300px 0px' });
  slots.forEach(function (el) { io.observe(el); });
})();
