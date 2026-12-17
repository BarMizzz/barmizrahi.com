// Low Power Mode / battery saver / data saver fallback for every page.
// iPhone Low Power Mode (and some browser settings) stop muted videos from playing on their own; Safari then shows an empty frame
// or a big grey play button. When that happens, each looping video is covered by its animated WebP copy (assets/<name>.lp.webp),
// which images are still allowed to play. The WebPs load lazily (only near the screen), and the MP4s stop being prefetched.
// When a visitor taps play on a case study clip, the real video starts (a tap is always allowed) and its WebP cover is removed.
(function () {
  if (window.__lpInit) return; window.__lpInit = true;
  var LP = window.__lowPower = !!(navigator.connection && navigator.connection.saveData);
  // iOS's own start-playback button never shows over our videos.
  var st = document.createElement('style');
  st.textContent = 'video::-webkit-media-controls-start-playback-button{display:none!important;-webkit-appearance:none}';
  (document.head || document.documentElement).appendChild(st);

  function orig(v) { // the video's own .mp4 path, recorded before any blob: swap
    var s = v.getAttribute('src') || '';
    if (s && !/^(blob|data):/.test(s)) v.__lpSrc = s;
    return v.__lpSrc || '';
  }
  function webpFor(src) { var m = src.split('#')[0].split('?')[0]; return /\.mp4$/i.test(m) ? m.replace(/\.mp4$/i, '.lp.webp') : ''; }
  function cover(v) {
    if (v.__lpImg || !v.isConnected) return;
    var src = orig(v), w = webpFor(src); if (!w) return;
    if (!v.paused && v.currentTime > 0) return; // already playing: nothing to cover
    var cs = getComputedStyle(v), abs = cs.position === 'absolute' || cs.position === 'fixed';
    var img = document.createElement('img');
    img.src = w; img.alt = ''; img.setAttribute('aria-hidden', 'true'); img.loading = 'lazy'; img.decoding = 'async'; img.dataset.lp = '1';
    if (abs) { // laid over the video, in the same box
      img.style.cssText = 'position:' + cs.position + ';top:' + cs.top + ';right:' + cs.right + ';bottom:' + cs.bottom + ';left:' + cs.left + ';width:' + cs.width + ';height:' + cs.height +
        ';object-fit:' + cs.objectFit + ';object-position:' + cs.objectPosition + ';z-index:' + cs.zIndex + ';border-radius:' + cs.borderRadius + ';display:block;pointer-events:none;max-width:none';
    } else { // in the layout: the image takes the video's place (same inline styles) and the video steps aside until it plays
      img.style.cssText = (v.getAttribute('style') || '') + ';pointer-events:none;max-width:none';
      v.__lpDisp = v.style.display; v.style.display = 'none';
    }
    img.onerror = function () { uncover(v); };
    v.__lpImg = img; v.__lpFor = src;
    v.parentNode.insertBefore(img, v.nextSibling);
    if (!v.__lpPlayHook) { v.__lpPlayHook = true; v.addEventListener('playing', function () { uncover(v); }); }
  }
  function uncover(v) { if (v.__lpImg) { v.__lpImg.remove(); v.__lpImg = null; if (v.__lpDisp !== undefined) { v.style.display = v.__lpDisp; v.__lpDisp = undefined; } } }
  function sync(v) { // the page swapped this video's file (e.g. another project): follow it
    if (v.__lpImg && orig(v) && orig(v) !== v.__lpFor) { uncover(v); cover(v); }
  }
  function eligible(v) { return v.tagName === 'VIDEO' && (v.muted || v.defaultMuted || v.hasAttribute('muted')) && !v.controls; }
  function coverAll() { document.querySelectorAll('video').forEach(function (v) { if (eligible(v)) cover(v); }); }
  function goLow() { if (LP && window.__lowPower) return coverAll(); LP = window.__lowPower = true; coverAll(); }

  // Any muted video that is refused playback means autoplay is blocked: switch the whole page over.
  var play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    var v = this, p = play.apply(v, arguments);
    if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError' && eligible(v)) goLow(); });
    return p;
  };
  // Early check with a tiny built-in clip, so covers appear before the first real video is reached.
  function probe() {
    if (LP) return coverAll();
    var t = document.createElement('video');
    t.muted = true; t.defaultMuted = true; t.setAttribute('muted', ''); t.setAttribute('playsinline', ''); t.playsInline = true;
    t.style.cssText = 'position:fixed;left:-9px;top:-9px;width:1px;height:1px;opacity:0;pointer-events:none';
    t.src = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAMNbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAA+gAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAjd0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+gAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPoAAAAAAABAAAAAAGvbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAQABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABWm1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAARpzdGJsAAAAtnN0c2QAAAAAAAAAAQAAAKZhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALGF2Y0MBQsAK/+EAFWdCwAraewEQAAADABAAAAMAIPEiagEABGjOPIAAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQAAAAAAAAUgAAAFIAAAAAYc3R0cwAAAAAAAAABAAAAAQAAQAAAAAAcc3RzYwAAAAAAAAABAAAAAQAAAAEAAAABAAAAFHN0c3oAAAAAAAACkAAAAAEAAAAUc3RjbwAAAAAAAAABAAADPQAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNjAuMTYuMTAwAAAACGZyZWUAAAKYbWRhdAAAAnoGBf//dtxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjQgcjMxMDggMzFlMTlmOSAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMjMgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0wIHJlZj0xIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDE6MHgxIG1lPWhleCBzdWJtZT0yIHBzeT0xIHBzeV9yZD0xLjAwOjAuMDAgbWl4ZWRfcmVmPTAgbWVfcmFuZ2U9MTYgY2hyb21hX21lPTEgdHJlbGxpcz0wIDh4OGRjdD0wIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PTAgdGhyZWFkcz0xIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBzdGl0Y2hhYmxlPTEgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD0yNTAga2V5aW50X21pbj0xIHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9MTAgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAADmWIhAY///8PRQABQt+A';
    document.body.appendChild(t);
    var p = play.call(t);
    var done = function () { t.remove(); };
    if (p && p.then) p.then(function () { t.pause(); done(); }, function (e) { done(); if (e && e.name === 'NotAllowedError') goLow(); });
    else done();
  }
  // Watch for videos the page adds or re-points later.
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'attributes') { var v = m.target; if (v.tagName === 'VIDEO') { orig(v); if (LP && eligible(v)) { sync(v); cover(v); } } return; }
      m.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        var vs = n.tagName === 'VIDEO' ? [n] : n.querySelectorAll ? n.querySelectorAll('video') : [];
        Array.prototype.forEach.call(vs, function (v) { orig(v); if (LP && eligible(v)) requestAnimationFrame(function () { cover(v); }); });
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  if (document.body) probe(); else document.addEventListener('DOMContentLoaded', probe);
})();
