function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  paper: ['var(--surface-placeholder)', 'color-mix(in srgb, var(--paper-900) 8%, transparent)'],
  soft: ['rgba(255,255,255,0.45)', 'color-mix(in srgb, var(--paper-900) 9%, transparent)'],
  dark: ['color-mix(in srgb, var(--paper-800) 50%, var(--paper-900))', 'color-mix(in srgb, var(--paper-50) 7%, transparent)']
};

// Every image is 3:2 or 4:5: any ratio passed in snaps to the matching orientation.
function mediaRatio(r) {
  const [a, b] = String(r || '3 / 2').split('/').map(parseFloat);
  return a && b && a < b ? '4 / 5' : '3 / 2';
}
function MediaSlot({
  label,
  title,
  caption,
  ratio = '3 / 2',
  tone = 'paper',
  playing = false,
  hoverScale = false,
  fill = false,
  onZoom,
  zoomId,
  style
}) {
  const [bg, stripe] = TONES[tone] || TONES.paper;
  const [hover, setHover] = React.useState(false);
  const dark = tone === 'dark';
  const alt = caption || title || label;
  const zoom = onZoom ? {
    role: 'button',
    tabIndex: 0,
    'aria-label': 'Enlarge' + (alt ? ': ' + alt : ''),
    'data-zoom-id': zoomId,
    onClick: e => onZoom(e.currentTarget),
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onZoom(e.currentTarget);
      }
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  } : {
    role: 'img',
    'aria-label': alt
  };
  const box = /*#__PURE__*/React.createElement("div", _extends({}, zoom, {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-sm)',
      aspectRatio: fill ? undefined : mediaRatio(ratio),
      height: fill ? '100%' : undefined,
      background: bg,
      cursor: onZoom ? 'zoom-in' : undefined
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'repeating-linear-gradient(135deg, ' + stripe + ' 0 1.5px, transparent 1.5px 20px)',
      transform: hoverScale || onZoom && hover ? 'scale(var(--hover-scale-media))' : 'none',
      transition: 'transform var(--dur-3) var(--ease-out)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 16,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 12
    }
  }, (label || title) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontSize: 12,
      lineHeight: 1.4,
      color: dark ? 'var(--paper-50)' : 'var(--text-muted)',
      background: dark ? 'rgba(0,0,0,0.4)' : 'var(--paper-50)',
      padding: '4px 8px',
      borderRadius: 'var(--radius-xs)'
    }
  }, label || title), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flex: 'none',
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontSize: 12,
      background: 'var(--paper-50)',
      color: 'var(--paper-900)',
      padding: '4px 8px',
      borderRadius: 'var(--radius-xs)',
      opacity: playing ? 1 : 0,
      transition: 'opacity var(--dur-1)'
    }
  }, "Loop playing")));
  if (!caption && !title) return /*#__PURE__*/React.createElement("div", {
    style: style
  }, box);
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      ...style
    }
  }, box, /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      fontSize: 'var(--fs-small)',
      lineHeight: 1.4
    }
  }, title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600
    }
  }, title), caption && /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.78
    }
  }, caption)));
}
const LB_DUR = 450;
const LB_PAD = {
  mobile: 16,
  tablet: 32,
  laptop: 48,
  desktop: 64,
  wide: 96
};
const LB_EASE = 'cubic-bezier(0.22, 0.8, 0.24, 1)';
const LB_MONO = {
  fontFamily: 'var(--font-mono)',
  fontStyle: 'var(--font-mono-style)',
  fontSize: 12,
  letterSpacing: 'var(--tr-label)',
  textTransform: 'var(--font-mono-case)'
};
function lbSnap(r) {
  const [a, b] = String(r || '3 / 2').split('/').map(parseFloat);
  return a && b && a < b ? '4 / 5' : '3 / 2';
}
function lbRatio(r) {
  const [a, b] = String(r || '16 / 10').split('/').map(parseFloat);
  return a && b ? a / b : 1.6;
}
const LB_CTL = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  padding: 0,
  margin: 0,
  border: 0,
  background: 'none',
  color: 'var(--paper-50)',
  fontFamily: 'var(--font-body)',
  fontStyle: 'normal',
  fontSize: 14,
  lineHeight: '20px',
  whiteSpace: 'nowrap',
  flex: 'none',
  textShadow: '0 1px 8px color-mix(in srgb, var(--paper-900) 40%, transparent)',
  cursor: 'pointer',
  transition: 'font-weight var(--dur-2) var(--ease-out)'
};
function LbCtl({
  icon,
  children,
  onClick,
  label,
  compact
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": label,
    onClick: e => {
      e.stopPropagation();
      onClick(e);
    },
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      ...LB_CTL,
      fontWeight: h ? 'var(--fw-hover)' : 'var(--fw-regular)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: 'iconoir-' + icon,
    "aria-hidden": "true",
    style: {
      fontSize: 20,
      fontStyle: 'normal'
    }
  }), !compact && children);
}
function Lightbox({
  items = [],
  index = null,
  onClose,
  getOrigin
}) {
  const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [vp, setVp] = React.useState({
    w: window.innerWidth,
    h: window.innerHeight
  });
  const [phase, setPhase] = React.useState(null);
  const mediaRef = React.useRef(null);
  const closeRef = React.useRef(null);
  const vidRef = React.useRef(null);
  const [vPaused, setVPaused] = React.useState(false);
  const [vSound, setVSound] = React.useState(false);
  const [nat, setNat] = React.useState({});
  const measure = (k, w, hh) => {
    if (k && w && hh && !nat[k]) setNat(n => ({
      ...n,
      [k]: w / hh
    }));
  };
  React.useEffect(() => {
    (items || []).forEach(it => {
      if (it && it.src && !nat[it.src]) {
        const im = new Image();
        im.onload = () => measure(it.src, im.naturalWidth, im.naturalHeight);
        im.src = it.src;
      }
    });
  }, [items]);
  const returnFocus = React.useRef(null);
  const open = index != null;
  const mounted = phase != null && open;
  const item = items[index] || {};
  const bpName = vp.w >= 1920 ? 'wide' : vp.w >= 1440 ? 'desktop' : vp.w >= 1024 ? 'laptop' : vp.w >= 768 ? 'tablet' : 'mobile';
  const narrow = bpName === 'mobile';
  const natKey = item.src || item.video || null;
  const ratio = natKey && nat[natKey] ? nat[natKey] : lbRatio(natKey ? item.ratio : lbSnap(item.ratio));
  const isVideo = !!item.video;
  const padX = isVideo ? 0 : LB_PAD[bpName],
    top = isVideo ? 0 : narrow ? 64 : 80,
    bottom = isVideo ? 0 : narrow ? 128 : 112;
  const maxW = Math.max(vp.w - padX * 2, 100),
    maxH = Math.max(vp.h - top - bottom, 100);
  const w = Math.min(maxW, maxH * ratio),
    h = w / ratio;
  const x = (vp.w - w) / 2,
    y = top + (maxH - h) / 2;
  const originTransform = () => {
    if (reduced) return null;
    const el = getOrigin && getOrigin(index);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > vp.h) return null;
    return 'translate(' + (r.left - x) + 'px, ' + (r.top - y) + 'px) scale(' + r.width / w + ')';
  };
  const animate = (transform, opacity, dur = LB_DUR) => {
    const m = mediaRef.current;
    if (!m) return;
    m.style.transition = 'transform ' + dur + 'ms ' + LB_EASE + ', opacity ' + dur + 'ms ' + LB_EASE;
    m.style.transform = transform;
    m.style.opacity = opacity;
  };
  const jump = (transform, opacity) => {
    const m = mediaRef.current;
    if (!m) return;
    m.style.transition = 'none';
    m.style.transform = transform;
    m.style.opacity = opacity;
    m.getBoundingClientRect();
  };

  // Full-screen video: take over from the page video (same moment, same sound), silence every other video on the page while open, hand back on close.
  const silenced = React.useRef(null),
    progRef = React.useRef(null);
  const srcVideo = () => {
    const o = getOrigin && index != null ? getOrigin(index) : null;
    return !o ? null : o.tagName === 'VIDEO' ? o : o.querySelector ? o.querySelector('video') : null;
  };
  const release = () => {
    const s = silenced.current;
    if (!s) return;
    silenced.current = null;
    const lv = vidRef.current,
      t = lv ? lv.currentTime : null,
      m = lv ? lv.muted : true;
    if (lv) {
      lv.pause();
      lv.muted = true;
    }
    s.list.forEach(o => {
      o.v.removeEventListener('play', o.hold);
      if (o.v === s.src && t != null) {
        try {
          o.v.currentTime = t;
        } catch (_) {}
        o.v.muted = m;
        o.v.play().catch(() => {});
      } else {
        o.v.muted = o.muted;
        if (o.playing) o.v.play().catch(() => {});
      }
    });
  };
  const togglePlay = () => {
    const v = vidRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});else v.pause();
  };
  const toggleSound = () => {
    const v = vidRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setVSound(!v.muted);
    if (!v.muted && v.paused) v.play().catch(() => {});
  };
  const requestClose = () => {
    if (phase !== 'open') return;
    release();
    const t = originTransform();
    animate(t || (reduced ? 'none' : 'scale(0.94)'), t ? 1 : 0);
    setPhase('exit');
    setTimeout(() => onClose && onClose(), LB_DUR);
  };
  React.useEffect(() => {
    if (open) {
      setVp({
        w: window.innerWidth,
        h: window.innerHeight
      });
      returnFocus.current = document.activeElement;
      setPhase('enter');
    } else setPhase(null);
  }, [open]);
  React.useLayoutEffect(() => {
    if (phase !== 'enter') return;
    const t = originTransform();
    jump(t || (reduced ? 'none' : 'scale(0.94)'), t ? 1 : 0);
    const raf = requestAnimationFrame(() => {
      animate('none', 1);
      setPhase('open');
    });
    return () => cancelAnimationFrame(raf);
  }, [phase]);
  React.useLayoutEffect(() => {
    if (!mounted) return;
    const el = getOrigin && getOrigin(index);
    if (!el) return;
    el.style.visibility = 'hidden';
    return () => {
      el.style.visibility = '';
    };
  }, [index, mounted]);
  React.useEffect(() => {
    if (!mounted) return;
    const d = document.documentElement,
      b = document.body;
    const sw = window.innerWidth - d.clientWidth;
    const prev = [d.style.overflow, b.style.paddingRight];
    d.style.overflow = 'hidden';
    b.style.paddingRight = sw + 'px';
    const onResize = () => setVp({
      w: window.innerWidth,
      h: window.innerHeight
    });
    window.addEventListener('resize', onResize);
    return () => {
      d.style.overflow = prev[0];
      b.style.paddingRight = prev[1];
      window.removeEventListener('resize', onResize);
      const f = returnFocus.current;
      if (f && f.focus) f.focus({
        preventScroll: true
      });
    };
  }, [mounted]);
  React.useEffect(() => {
    if (phase === 'open' && closeRef.current && !closeRef.current.contains(document.activeElement)) closeRef.current.focus({
      preventScroll: true
    });
    if (!mounted) return;
    const onKey = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        requestClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, index, mounted, vp]);
  React.useEffect(() => {
    if (!mounted || !isVideo) return;
    const lv = vidRef.current,
      src = srcVideo();
    if (lv) {
      lv.muted = src ? src.muted : true;
      setVSound(!lv.muted);
    }
    if (lv && src) {
      const t = src.currentTime;
      const apply = () => {
        try {
          lv.currentTime = t;
        } catch (_) {}
      };
      if (lv.readyState >= 1) apply();else lv.addEventListener('loadedmetadata', apply, {
        once: true
      });
    }
    const list = [...document.querySelectorAll('video')].filter(v => v !== lv).map(v => {
      const o = {
        v,
        playing: !v.paused,
        muted: v.muted,
        hold: () => v.pause()
      };
      v.pause();
      v.muted = true;
      v.addEventListener('play', o.hold);
      return o;
    });
    silenced.current = {
      list,
      src
    };
    const tick = () => {
      if (progRef.current && lv.duration) progRef.current.style.width = lv.currentTime / lv.duration * 100 + '%';
    };
    const sync = () => setVPaused(lv.paused);
    if (lv) {
      lv.addEventListener('timeupdate', tick);
      lv.addEventListener('play', sync);
      lv.addEventListener('pause', sync);
    }
    return () => {
      if (lv) {
        lv.removeEventListener('timeupdate', tick);
        lv.removeEventListener('play', sync);
        lv.removeEventListener('pause', sync);
      }
      release();
    };
  }, [mounted, isVideo, index]);
  if (!mounted) return null;
  const vis = phase === 'open';
  const fade = {
    opacity: vis ? 1 : 0,
    transition: 'opacity ' + LB_DUR + 'ms ' + LB_EASE
  };
  const btn = {
    ...LB_MONO,
    appearance: 'none',
    border: 0,
    margin: 0,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 44,
    minWidth: 44,
    padding: '0 16px',
    borderRadius: 'var(--radius-pill)',
    background: 'var(--paper-800)',
    color: 'var(--paper-50)',
    pointerEvents: 'auto'
  };
  const caption = item.caption || item.title || item.label;
  return /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    "aria-label": (isVideo ? 'Full screen video' : 'Enlarged image') + (caption ? ': ' + caption : ''),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      color: 'var(--paper-50)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: requestClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'color-mix(in srgb, var(--paper-900) 92%, transparent)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      cursor: 'zoom-out',
      ...fade
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 2,
      height: narrow ? 64 : 80,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 16,
      padding: '0 ' + (narrow ? 16 : 24) + 'px',
      pointerEvents: 'none',
      ...fade
    }
  }, /*#__PURE__*/React.createElement("button", {
    ref: closeRef,
    type: "button",
    "aria-label": "Close",
    onClick: requestClose,
    style: {
      ...btn,
      padding: 0,
      width: 44
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: 20,
      lineHeight: 1
    }
  }, "\xD7"))), /*#__PURE__*/React.createElement("div", {
    ref: mediaRef,
    onClick: requestClose,
    style: {
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      transformOrigin: '0 0',
      cursor: 'zoom-out',
      willChange: 'transform'
    }
  }, item.video ? /*#__PURE__*/React.createElement("video", {
    ref: vidRef,
    src: item.video,
    onLoadedMetadata: e => measure(item.video, e.currentTarget.videoWidth, e.currentTarget.videoHeight),
    onClick: item.noBar ? undefined : e => {
      e.stopPropagation();
      toggleSound();
    },
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    style: {
      display: 'block',
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      cursor: item.noBar ? 'zoom-out' : 'pointer'
    }
  }) : item.src ? /*#__PURE__*/React.createElement("img", {
    src: item.src,
    alt: caption || '',
    style: {
      display: 'block',
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      borderRadius: 'var(--radius-sm)'
    }
  }) : /*#__PURE__*/React.createElement(MediaSlot, {
    label: item.label || item.title,
    ratio: item.ratio,
    tone: item.tone,
    fill: true,
    style: {
      height: '100%'
    }
  }), item.src && !isVideo && /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'inset 0 0 0 1px var(--paper-800)',
      pointerEvents: 'none'
    }
  })), isVideo && !item.noBar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: x,
      width: w,
      top: y,
      height: h,
      pointerEvents: 'none',
      ...fade
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 128,
      background: 'linear-gradient(to top, color-mix(in srgb, var(--paper-900) 56%, transparent), transparent)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: narrow ? 16 : 24,
      right: narrow ? 16 : 24,
      bottom: narrow ? 16 : 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      pointerEvents: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(LbCtl, {
    compact: w < 420,
    label: vPaused ? 'Play' : 'Pause',
    icon: vPaused ? 'play' : 'pause',
    onClick: togglePlay
  }, vPaused ? 'Play' : 'Pause'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: w < 420 ? 16 : 24
    }
  }, /*#__PURE__*/React.createElement(LbCtl, {
    compact: w < 420,
    label: !vSound ? 'Muted, click for sound' : 'Sound on',
    icon: !vSound ? 'sound-off' : 'sound-high',
    onClick: toggleSound
  }, !vSound ? 'Muted, click for sound' : 'Sound on'), /*#__PURE__*/React.createElement(LbCtl, {
    compact: true,
    icon: "collapse",
    onClick: requestClose,
    label: "Exit full screen"
  }))), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'relative',
      height: 4,
      borderRadius: 'var(--radius-pill)',
      overflow: 'hidden',
      background: 'color-mix(in srgb, var(--paper-50) 32%, transparent)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: progRef,
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      width: '0%',
      background: 'var(--paper-50)'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: x,
      width: w,
      top: y + h + 16,
      display: isVideo ? 'none' : 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 16,
      fontSize: 'var(--fs-small)',
      lineHeight: 1.4,
      pointerEvents: 'none',
      ...fade
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      minWidth: 0
    }
  }, item.title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600
    }
  }, item.title), item.caption && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-inverse-muted)',
      textWrap: 'pretty'
    }
  }, item.caption))));
}
module.exports = {
  Lightbox,
  MediaSlot
};

