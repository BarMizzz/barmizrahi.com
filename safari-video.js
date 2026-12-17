// Safari won't stream mp4s from the preview host, so in Safari each video is fetched whole
// (when it nears the viewport) and played from a local blob URL. Other browsers are untouched.
(function () {
  var ua = navigator.userAgent;
  if (!/safari/i.test(ua) || /chrome|chromium|crios|fxios|android|edg/i.test(ua)) return;
  var cache = {};
  function blobFor(url) {
    if (!cache[url]) cache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then(function (b) { return URL.createObjectURL(b.type ? b : new Blob([b], { type: 'video/mp4' })); });
    return cache[url];
  }
  function swap(v) {
    if (window.__lowPower) return; // Low Power Mode: the WebP covers show instead, so don't download whole MP4s (see low-power.js)
    var s = v.getAttribute('src');
    if (!s || /^(blob|data):/.test(s) || v.__svFor === s) return;
    v.__svFor = s;
    var hash = s.indexOf('#') > -1 ? s.slice(s.indexOf('#')) : '', base = hash ? s.slice(0, s.indexOf('#')) : s;
    blobFor(base).then(function (u) {
      if (v.getAttribute('src') !== s) return;
      var t = v.currentTime, play = !v.paused || v.autoplay;
      v.__svFor = u + hash;
      v.src = u + hash;
      if (t) v.addEventListener('loadedmetadata', function () { try { v.currentTime = t; } catch (e) {} }, { once: true });
      if (play) v.play().catch(function () {});
    }).catch(function () { v.__svFor = null; });
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) swap(e.target); }); }, { rootMargin: '400px' });
  function watch(v) { if (v.__svWatched) { swap(v); return; } v.__svWatched = true; io.observe(v); }
  function scan(root) { if (root.tagName === 'VIDEO') watch(root); if (root.querySelectorAll) root.querySelectorAll('video').forEach(watch); }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'attributes') { if (m.target.tagName === 'VIDEO' && m.target.__svWatched) { var r = m.target.getBoundingClientRect(); if (r.bottom > -400 && r.top < innerHeight + 400) swap(m.target); } }
      else m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); });
    });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  if (document.body) scan(document.body); else document.addEventListener('DOMContentLoaded', function () { scan(document.body); });
})();
