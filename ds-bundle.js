/* @ds-bundle: {"format":4,"namespace":"BarMizrahiDesignSystem_f8cba7","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"TextLink","sourcePath":"components/actions/TextLink.jsx"},{"name":"HeroBackground","sourcePath":"components/brand/HeroBackground.jsx"},{"name":"HeroName","sourcePath":"components/brand/HeroName.jsx"},{"name":"PixelField","sourcePath":"components/brand/PixelField.jsx"},{"name":"PixelHero","sourcePath":"components/brand/PixelHero.jsx"},{"name":"Chapter","sourcePath":"components/content/Chapter.jsx"},{"name":"GoalCard","sourcePath":"components/content/GoalCard.jsx"},{"name":"Icon","sourcePath":"components/content/Icon.jsx"},{"name":"Lightbox","sourcePath":"components/content/Lightbox.jsx"},{"name":"MediaSlot","sourcePath":"components/content/MediaSlot.jsx"},{"name":"META_LIMITS","sourcePath":"components/content/MetaRow.jsx"},{"name":"MetaRow","sourcePath":"components/content/MetaRow.jsx"},{"name":"SectionLabel","sourcePath":"components/content/SectionLabel.jsx"},{"name":"Tag","sourcePath":"components/content/Tag.jsx"},{"name":"Text","sourcePath":"components/content/Text.jsx"},{"name":"Emphasis","sourcePath":"components/content/Text.jsx"},{"name":"Breakpoints","sourcePath":"components/layout/Breakpoints.jsx"},{"name":"ChapterIndex","sourcePath":"components/navigation/ChapterIndex.jsx"},{"name":"ProjectNav","sourcePath":"components/navigation/ProjectNav.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"},{"name":"PlayBoard","sourcePath":"components/work/PlayBoard.jsx"},{"name":"PlayTile","sourcePath":"components/work/PlayTile.jsx"},{"name":"PlayViewer","sourcePath":"components/work/PlayViewer.jsx"},{"name":"ProjectCard","sourcePath":"components/work/ProjectCard.jsx"},{"name":"PlayOptions","sourcePath":"explorations/PlayOptions.jsx"},{"name":"CaseStudyScreen","sourcePath":"ui_kits/case-study/CaseStudyScreen.jsx"},{"name":"OverviewOptions","sourcePath":"ui_kits/case-study/OverviewOptions.jsx"},{"name":"FooterOptions","sourcePath":"ui_kits/homepage/FooterOptions.jsx"},{"name":"HomepageScreen","sourcePath":"ui_kits/homepage/HomepageScreen.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"5cf9d3baec71","components/actions/TextLink.jsx":"88e8d63c78cb","components/brand/HeroBackground.jsx":"36303291403c","components/brand/HeroName.jsx":"e02e1b247fbe","components/brand/PixelField.jsx":"b147cae67388","components/brand/PixelHero.jsx":"e249f8788d39","components/content/Chapter.jsx":"9676ca965870","components/content/GoalCard.jsx":"9e7a82399880","components/content/Icon.jsx":"4bf70e3be3d4","components/content/Lightbox.jsx":"cda7511fbb84","components/content/MediaSlot.jsx":"7425084c7ff4","components/content/MetaRow.jsx":"7b4bd730881d","components/content/SectionLabel.jsx":"e822610c9299","components/content/Tag.jsx":"195d6fceeb83","components/content/Text.jsx":"c0b3a77329f5","components/ds-loader.js":"7c84c0914dc4","components/layout/Breakpoints.jsx":"e0910874851b","components/navigation/ChapterIndex.jsx":"85cc10b18d3c","components/navigation/ProjectNav.jsx":"4e4c99d59d31","components/navigation/SiteFooter.jsx":"4498394c3058","components/navigation/SiteHeader.jsx":"124b148adf4b","components/work/PlayBoard.jsx":"24e9b9333578","components/work/PlayTile.jsx":"677e4390aa44","components/work/PlayViewer.jsx":"f0c066bae0b6","components/work/ProjectCard.jsx":"1b91053b089c","explorations/PlayOptions.jsx":"43dee3dd4743","guidelines/bp-read.js":"e9592ff9f997","ui_kits/case-study/CaseStudyScreen.jsx":"68d584a061fa","ui_kits/case-study/OverviewOptions.jsx":"c94383386dfc","ui_kits/font-test.js":"a98382fdd244","ui_kits/homepage/FooterOptions.jsx":"0c9e052c5f63","ui_kits/homepage/HomepageScreen.jsx":"fe75c9189128","ui_kits/viewer-bar.js":"65672c91058c"},"inlinedExternals":[],"unexposedExports":[{"name":"mediaRatio","sourcePath":"components/content/MediaSlot.jsx"}]} */

(() => {

const __ds_ns = (window.BarMizrahiDesignSystem_f8cba7 = window.BarMizrahiDesignSystem_f8cba7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BTN_ARROWS = {
  right: '→',
  left: '←',
  down: '↓',
  up: '↑',
  external: '↗'
};
const BTN_NUDGE = {
  right: 'translateX(var(--hover-nudge))',
  left: 'translateX(calc(var(--hover-nudge) * -1))',
  down: 'translateY(var(--hover-nudge))',
  up: 'translateY(calc(var(--hover-nudge) * -1))',
  external: 'translate(var(--hover-nudge), calc(var(--hover-nudge) * -1))'
};
const BTN_SIZES = {
  sm: {
    h: 40,
    px: 16
  },
  md: {
    h: 44,
    px: 20
  }
};

// variant: solid · outline · accent · ghost · inverse · light. arrow: true (= right) or a direction; left/up arrows sit before the label.
// state previews a state in docs: 'hover' | 'focus'. Real hover/focus work without it.
function Button({
  children,
  href,
  variant = 'solid',
  size = 'md',
  arrow = false,
  iconOnly = false,
  disabled = false,
  state,
  onClick,
  type = 'button',
  style,
  ...rest
}) {
  const [hover, setH] = React.useState(false);
  const [focus, setF] = React.useState(false);
  const h = (hover || state === 'hover') && !disabled;
  const f = state === 'focus' && !disabled;
  const v = {
    solid: {
      bg: h ? 'var(--cherry-400)' : 'var(--paper-900)',
      fg: h ? 'var(--paper-900)' : 'var(--paper-50)',
      bd: h ? 'var(--cherry-400)' : 'var(--paper-900)'
    },
    outline: {
      bg: h ? 'var(--paper-900)' : 'transparent',
      fg: h ? 'var(--paper-50)' : 'var(--paper-900)',
      bd: 'var(--paper-900)'
    },
    accent: {
      bg: h ? 'var(--paper-900)' : 'var(--cherry-400)',
      fg: h ? 'var(--paper-50)' : 'var(--paper-900)',
      bd: h ? 'var(--paper-900)' : 'var(--cherry-400)'
    },
    ghost: {
      bg: h ? 'var(--paper-200)' : 'var(--paper-100)',
      fg: 'var(--paper-900)',
      bd: 'transparent'
    },
    inverse: {
      bg: h ? 'var(--paper-700)' : 'var(--paper-800)',
      fg: 'var(--paper-50)',
      bd: 'transparent'
    },
    light: {
      bg: h ? 'var(--paper-100)' : 'var(--paper-50)',
      fg: 'var(--paper-900)',
      bd: h ? 'var(--paper-900)' : 'var(--paper-300)'
    }
  }[variant] || {};
  const sz = BTN_SIZES[size] || BTN_SIZES.md;
  const dir = arrow === true ? 'right' : arrow;
  const before = dir === 'left' || dir === 'up';
  const El = href && !disabled ? 'a' : 'button';
  const glyph = dir === 'expand' ? /*#__PURE__*/React.createElement("i", {
    className: "iconoir-expand",
    "aria-hidden": "true",
    style: {
      fontSize: 16,
      fontStyle: 'normal',
      lineHeight: 1
    }
  }) : dir && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'inline-block',
      fontSize: iconOnly ? 16 : undefined,
      lineHeight: 1,
      transform: h ? BTN_NUDGE[dir] : 'none',
      transition: 'transform var(--dur-2) var(--ease-out)'
    }
  }, BTN_ARROWS[dir]);
  return /*#__PURE__*/React.createElement(El, _extends({
    href: El === 'a' ? href : undefined,
    type: El === 'button' ? type : undefined,
    onClick: disabled ? undefined : onClick,
    disabled: El === 'button' ? disabled : undefined,
    "aria-disabled": disabled || undefined,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onFocus: () => {
      setH(true);
      setF(true);
    },
    onBlur: () => {
      setH(false);
      setF(false);
    },
    style: {
      appearance: 'none',
      margin: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      height: sz.h,
      minWidth: sz.h,
      padding: iconOnly ? 0 : '0 ' + sz.px + 'px',
      width: iconOnly ? sz.h : undefined,
      boxSizing: 'border-box',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid ' + v.bd,
      background: v.bg,
      color: v.fg,
      fontFamily: 'var(--font-mono)',
      fontStyle: 'normal',
      fontWeight: 'var(--fw-regular)',
      fontSize: size === 'sm' ? 'var(--fs-label)' : 14,
      letterSpacing: 'var(--tr-label)',
      textTransform: 'var(--font-mono-case)',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      WebkitTapHighlightColor: 'transparent', // iOS/Android paint a dark translucent box over a tapped link; the button's own colours are the feedback
      outline: f ? 'var(--focus-width) solid var(--focus-ring)' : undefined,
      outlineOffset: f ? 'var(--focus-offset)' : undefined,
      transition: 'background-color var(--dur-1) var(--ease-out), color var(--dur-1) var(--ease-out), border-color var(--dur-1) var(--ease-out)',
      ...style
    }
  }, rest), before && glyph, !iconOnly && /*#__PURE__*/React.createElement("span", null, children), !before && glyph);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/TextLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TL_ARROWS = {
  right: '→',
  left: '←',
  down: '↓',
  up: '↑',
  external: '↗'
};
const TL_NUDGE = {
  right: 'translateX(var(--hover-nudge))',
  left: 'translateX(calc(var(--hover-nudge) * -1))',
  down: 'translateY(var(--hover-nudge))',
  up: 'translateY(calc(var(--hover-nudge) * -1))',
  external: 'translate(var(--hover-nudge), calc(var(--hover-nudge) * -1))'
};
const TL_SIZES = {
  label: {
    font: 'var(--font-mono)',
    size: 'var(--fs-label)',
    rest: 'var(--fw-regular)',
    track: 'var(--tr-label)',
    caps: 'var(--font-mono-case)'
  },
  body: {
    font: 'var(--font-body)',
    size: 'var(--fs-body)',
    rest: 500,
    track: 0,
    caps: 'none'
  },
  title: {
    font: 'var(--font-head)',
    size: 'var(--fs-title)',
    rest: 'var(--fw-title)',
    track: '-0.01em',
    caps: 'none'
  }
};
const TL_TONES = {
  ink: 'var(--paper-900)',
  muted: 'var(--text-muted)',
  inverse: 'var(--paper-50)',
  accent: 'var(--text-accent)'
};

// Weight grows to --fw-hover on hover; a hidden bold copy reserves the width so nothing around it shifts.
function TextLink({
  href = '#',
  children,
  arrow = true,
  tone = 'ink',
  size = 'label',
  underline = true,
  external = false,
  disabled = false,
  state,
  onClick,
  style,
  ...rest
}) {
  const [hov, setH] = React.useState(false);
  const h = (hov || state === 'hover') && !disabled;
  const s = TL_SIZES[size] || TL_SIZES.label;
  const dir = arrow === false ? null : arrow === true ? external ? 'external' : 'right' : arrow;
  const before = dir === 'left' || dir === 'up';
  const glyph = dir && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'inline-block',
      fontWeight: 'var(--fw-regular)',
      transform: h ? TL_NUDGE[dir] : 'none',
      transition: 'transform var(--dur-2) var(--ease-out)'
    }
  }, TL_ARROWS[dir]);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: disabled ? undefined : href,
    "aria-disabled": disabled || undefined,
    target: external ? '_blank' : undefined,
    rel: external ? 'noopener' : undefined,
    onClick: disabled ? e => e.preventDefault() : onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onFocus: () => setH(true),
    onBlur: () => setH(false),
    style: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: 8,
      paddingBottom: underline ? 4 : 0,
      textDecoration: 'none',
      color: TL_TONES[tone] || TL_TONES.ink,
      opacity: disabled ? 0.4 : 1,
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontFamily: s.font,
      fontSize: s.size,
      fontStyle: 'normal',
      lineHeight: 1.2,
      letterSpacing: s.track,
      textTransform: s.caps,
      outline: state === 'focus' ? 'var(--focus-width) solid var(--focus-ring)' : undefined,
      outlineOffset: state === 'focus' ? 'var(--focus-offset)' : undefined,
      borderRadius: state === 'focus' ? 2 : undefined,
      backgroundImage: underline ? 'linear-gradient(currentColor, currentColor)' : 'none',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: '0 100%',
      backgroundSize: '100% 1px',
      ...style
    }
  }, rest), before && glyph, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-grid'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      gridArea: '1 / 1',
      fontWeight: h ? 'var(--fw-hover)' : s.rest,
      transition: 'font-weight var(--dur-2) var(--ease-out)'
    }
  }, children), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      gridArea: '1 / 1',
      fontWeight: 'var(--fw-hover)',
      visibility: 'hidden'
    }
  }, children)), !before && glyph, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 'calc(var(--hit-y) * -1) 0'
    }
  }));
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/brand/HeroBackground.jsx
try { (() => {
// Paper (#FAF8F8) in a preset follows the page background token, so the hero blends into any page color.
function hbPage(c, el) {
  if (String(c).toUpperCase() !== '#FAF8F8') return c;
  const v = getComputedStyle(el).getPropertyValue('--surface-page').trim();
  return /^#[0-9a-f]{6}$/i.test(v) ? v : c;
}
const HB_PRESETS = {
  blossom: {
    mode: 8,
    bg: '#F7DCE8',
    colors: ['#EEA6C8', '#F9E1EC', '#F2AFB8', '#FDFAFC'],
    grain: 0.05,
    sparkle: 0
  },
  halo: {
    mode: 5,
    bg: '#CDCED9',
    colors: ['#F7B9C4', '#F6E7A8', '#BDEBD8', '#B9CDF3'],
    grain: 0.06,
    sparkle: 0
  },
  prism: {
    mode: 6,
    bg: '#D9DEEC',
    colors: ['#B7C8F0', '#E0BCE4', '#BCE2DA', '#F0DDB4'],
    grain: 0.05,
    sparkle: 0
  },
  'acid v2': {
    mode: 9,
    bg: '#E3E0EC',
    colors: ['#F6B9D3', '#D5C6F2', '#C4ECE2', '#FFF6EE'],
    grain: 0.05,
    sparkle: 0.25
  },
  'acid v3': {
    mode: 1.1,
    bg: '#FAF8F8',
    colors: ['#FAF8F8', '#FFA8D8', '#F4F6A8', '#FFD8EC'],
    grain: 0.06,
    sparkle: 0.3,
    res: 2
  },
  acid: {
    mode: 1,
    bg: '#FAF8F8',
    colors: ['#FAF8F8', '#EDF47C', '#FAD0F4', '#F8DDBD'],
    grain: 0.05,
    sparkle: 0.2
  },
  sky: {
    mode: 4,
    bg: '#FAF8F8',
    colors: ['#B4CDF6', '#BDB6F4', '#F7C6E6', '#FFFFFF'],
    grain: 0.06,
    sparkle: 0.7
  }
};
const HB_VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const HB_FRAG = `precision highp float;
uniform vec2 r,m;uniform float t,dpr,mode,grain,spark,mi,amt;uniform vec3 bg,c0,c1,c2,c3;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sq(float x){return x*x;}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 ring4(float x){x=fract(x)*4.;if(x<1.)return mix(c0,c1,smoothstep(0.,1.,x));if(x<2.)return mix(c1,c2,smoothstep(1.,2.,x));if(x<3.)return mix(c2,c3,smoothstep(2.,3.,x));return mix(c3,c0,smoothstep(3.,4.,x));}
void sparkles(inout vec3 col,vec2 px,vec2 mp,float cell,float dens,float sz0,float seed){
vec2 q=px-vec2(0.,t*6.);vec2 id=floor(q/cell);vec2 f=fract(q/cell)-.5;
float rn=h(id+seed);if(rn>dens)return;
vec2 o=(vec2(h(id+seed+3.1),h(id+seed+7.7))-.5)*.5;
float ph=h(id+seed+1.9)*6.2832;
float tw=pow(max(0.,sin(t*(.6+rn*2.)+ph)),6.);
vec2 cp=(id+.5+o)*cell+vec2(0.,t*6.);vec2 dm=cp-mp;
tw=max(tw,mi*exp(-dot(dm,dm)/25600.)*(.6+.4*sin(t*4.+ph)));
vec2 d=((f-o)*cell)/(sz0*(.6+h(id+seed+5.)*.8));
float core=exp(-dot(d,d)*4.);
float ray=exp(-abs(d.x)*12.)*exp(-abs(d.y)*1.1)+exp(-abs(d.y)*12.)*exp(-abs(d.x)*1.1);
float halo=exp(-dot(d,d)*.35);
col=mix(col,ring4(h(id+seed+9.))*.92,clamp((halo*.35+ray*.6)*tw,0.,1.));
col=mix(col,vec3(1.),clamp(core*tw,0.,1.));}
void bubbles(inout vec3 col,vec2 px){
vec2 q=px-vec2(0.,t*12.);float cell=180.;vec2 id=floor(q/cell);vec2 f=fract(q/cell)-.5;
if(h(id+40.)>.22)return;
vec2 o=(vec2(h(id+41.),h(id+43.))-.5)*.5;o.x+=sin(t*.5+h(id+44.)*6.)*.04;
float rad=4.+h(id+42.)*9.;vec2 d=(f-o)*cell;float L=length(d);vec2 hd=d-vec2(-rad*.35,rad*.35);
col=mix(col,mix(c0,vec3(1.),.3),smoothstep(1.5,0.,abs(L-rad))*.5);
col=mix(col,vec3(1.),clamp(smoothstep(rad,rad-2.,L)*.12+exp(-dot(hd,hd)/(rad*rad*.06))*.7*step(L,rad),0.,1.));}
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
vec3 ns=.142857142857*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);
vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 hh=1.-abs(x)-abs(y);
vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(hh,vec4(0.));
vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,hh.x);vec3 p1=vec3(a0.zw,hh.y);vec3 p2=vec3(a1.xy,hh.z);vec3 p3=vec3(a1.zw,hh.w);
vec4 nm=1.79284291400159-.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;
vec4 mm=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);mm=mm*mm;
return 42.*dot(mm*mm,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
float hg(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float fbm3(vec3 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*snoise(p);p=p*2.02+vec3(3.1,1.7,.9);a*=.5;}return v;}
float jl(vec2 p){vec2 w=p+.35*vec2(snoise(vec3(p*.8,t*.05)),snoise(vec3(p*.8+5.,t*.05+3.)));
float v=snoise(vec3(w*1.1,t*.04))*.6+snoise(vec3(w*2.4+3.,t*.06))*.22;
vec2 d=p-m*vec2(1.,1.2);return v+exp(-dot(d,d)*12.)*mi*1.1;}
vec3 bloom(vec3 base,vec3 L){return 1.-(1.-clamp(base,0.,1.))*exp(-L);}
float haloCore(vec2 d,float hz){float r=length(d);float L=exp(-r*r*5.)*.55+exp(-r*r*45.)*1.1+exp(-r*r*600.)*2.4;
float pn=d.x/(.03+.07*abs(d.y));L+=exp(-pn*pn)*exp(-abs(d.y)*2.2)*1.1*(.8+.4*hz);
vec2 lo=(d-vec2(0.,-.22))*vec2(.9,1.7);return L+exp(-dot(lo,lo)*90.)*.85;}
float haloArcs(vec2 d,float k,float rm,float br,float T){float r=length(d);float an=atan(d.y,d.x);
float p1=smoothstep(.15,.85,.5+.5*sin(T*.19)),p2=smoothstep(.25,.9,.5+.5*sin(T*.15+2.4));
float sw1=pow(.5+.5*cos(an-T*.9),6.)+pow(.5+.5*cos(an+T*.6+2.),8.)*.8;
float R1=.4*k*(1.+.1*sin(T*.23));
float hr=exp(-sq((r-R1)/.05))*(.06+2.4*sw1*(.35+.65*p1))*(.7+.3*rm);
float tl=.35*sin(T*.09);vec2 dr=mat2(cos(tl),-sin(tl),sin(tl),cos(tl))*(d-vec2(0.,.05*sin(T*.13)));
float ex=dr.x/(.5*k/.38);float e=length(dr*vec2(.38,2.));
float hp=exp(-sq((e-.5*k*(1.+.08*sin(T*.17+1.)))/.05))*pow(.5+.5*cos(ex*2.2-T*1.1),5.)*2.2*(.25+.75*p2);
float sx=.4*k*(1.+.1*sin(T*.29));vec2 s1=(d-vec2(sx,.03*sin(T*.31)))*vec2(1.,2.4),s2=(d+vec2(sx,-.03*sin(T*.27+2.)))*vec2(1.,2.4);
float sd=exp(-dot(s1,s1)*220.)*pow(.5+.5*sin(T*.37),2.)+exp(-dot(s2,s2)*220.)*pow(.5+.5*sin(T*.33+2.),2.);
return (hr+hp+sd*1.2)*br;}
float caus(vec2 p,float T){vec2 i=p;float cc=1.;
for(int n=0;n<5;n++){float t2=T*(1.-(3.5/float(n+1)));i=p+vec2(cos(t2-i.x)+sin(t2+i.y),sin(t2-i.y)+cos(t2+i.x));
cc+=1./length(vec2(p.x/((sin(i.x+t2)+1e-4)*200.),p.y/((cos(i.y+t2)+1e-4)*200.)));}
cc/=5.;cc=1.17-pow(cc,1.4);return pow(abs(cc),5.);}
float petal(vec2 p,float w){p.y+=.1;p.x/=mix(1.,.45,smoothstep(.25,-.6,p.y));
float d=length(p*vec2(1.2,.95))-.5;d=max(d,-(length(p-vec2(0.,.52))-.12));return smoothstep(w,-w,d);}
vec2 windOff(float sp,float seed){return vec2(t*sp+sin(t*.23+seed)*sp*2.6+sin(t*.61+seed*2.)*sp*.7,-t*sp*.12+sin(t*.37+seed)*sp*.9);}
void windPetals(inout vec3 col,vec2 px,vec2 mp,float cell,float sz,float sp,float dens,float blur,float al,float seed){
vec2 dm=px-mp;float dl=length(dm);vec2 pp=px-dm/(dl+1.)*70.*exp(-dl*dl/36000.)*mi;
vec2 q=pp-windOff(sp,seed)+seed*41.;vec2 id=floor(q/cell);vec2 f=(fract(q/cell)-.5)*cell;
float rn=h(id+seed);if(rn>dens)return;
float ph=h(id+seed+3.)*6.2832;vec2 o=(vec2(h(id+seed+1.),h(id+seed+2.))-.5)*cell*.4;o.y+=sin(t*1.1+ph)*cell*.12;
float s0=sz*(.7+h(id+seed+5.)*.6);
float gust=1.+.8*sin(t*.23+seed);vec2 wd=normalize(vec2(1.,.25*cos(t*.37+seed)));
float an=t*(.5+rn*1.3)*(h(id+seed+4.)>.5?1.:-1.)+ph;mat2 rot=mat2(cos(an),-sin(an),sin(an),cos(an));
float fl=cos(t*(.6+rn)+ph*2.);float m=0.;
for(int k=0;k<4;k++){vec2 lp=rot*(f-o+wd*(float(k)-1.5)*s0*.35*blur*gust)/s0;lp.x/=max(abs(fl),.3);m+=petal(lp,.18*blur+.06);}
m*=.25;vec2 g=(f-o)/s0;
vec3 pc=mix(c3,c1,.35+.3*sin(ph));
col=bloom(col,mix(c3,c1,.25)*(m*1.6+exp(-dot(g,g)*.35)*.45)*al);col=mix(col,pc,clamp(m*al*.6,0.,1.));}
void blooms(inout vec3 col,vec2 px,float wgt,float seed){float cell=230.;vec2 q=px-windOff(5.,seed)*.6+seed*13.;vec2 id=floor(q/cell);vec2 f=(fract(q/cell)-.5)*cell;
if(h(id+seed)>.5)return;vec2 o=(vec2(h(id+seed+1.),h(id+seed+2.))-.5)*cell*.25;float rad=40.+h(id+seed+3.)*45.;
vec2 d=(f-o)/rad;d.y+=sin(d.x*3.+t*.7+seed)*.06;float m=0.;
for(int k=0;k<3;k++){vec2 dd=d-vec2(0.,(float(k)-1.)*.18);float tip=smoothstep(.0,1.,dd.y)*(.35*abs(sin(atan(dd.y,dd.x)*3.+h(id+seed+5.)*6.)));m+=smoothstep(1.+tip,.15,length(dd*vec2(1.,.92)));}
m/=3.;float br=(.5+.5*sin(t*.35+h(id+seed+4.)*6.28))*.6+.4;
col=bloom(col,c3*m*1.6*br*wgt);col=mix(col,c3,m*.55*wgt*br);}
void droplets(inout vec3 col,vec2 c,vec2 px,vec2 ctr,float R,float cell,float ring,float seed){
float as=r.x/r.y;vec2 dc=c-ctr;float rc=length(dc);if(rc>R*1.15)return;
vec2 cpx=(ctr/vec2(as,1.)+.5)*r/dpr;vec2 q=px-cpx;vec2 id=floor(q/cell);vec2 f=(fract(q/cell)-.5)*cell;
float rn=h(id+seed);if(rn>.8)return;vec2 o=(vec2(h(id+seed+1.),h(id+seed+2.))-.5)*cell*.3;
float k=rc/R;float msk=ring>.5?smoothstep(.55,.8,k)*smoothstep(1.1,.95,k):smoothstep(1.05,.75,k);
float rad=cell*(.16+.3*h(id+seed+3.))*mix(1.15,.55,k);
vec2 dd=f-o;float L=length(dd);
float ins=smoothstep(rad,rad-1.2,L);float rim=exp(-sq((L-rad+.8)/.9));vec2 hl=dd-vec2(-rad*.35,rad*.4);
col=mix(col,col*.97+vec3(.035),ins*.6*msk);
col=mix(col,c2*.97,exp(-sq((L-rad*.65)/(rad*.25)))*step(dd.y,0.)*.18*msk);
col=mix(col,vec3(1.),clamp((rim*.55+exp(-dot(hl,hl)/(rad*rad*.05))*.8*ins)*msk,0.,1.));}
void main(){
vec2 px=gl_FragCoord.xy/dpr;float as=r.x/r.y;vec2 c=(gl_FragCoord.xy/r-.5)*vec2(as,1.);
vec2 mp=(m/vec2(as,1.)+.5)*r/dpr;
vec2 dm=c-m;float fall=exp(-dot(dm,dm)*7.)*mi;
if(abs(mode-2.)>.5&&mode<4.5)c+=(vec2(-dm.y,dm.x)*.6+dm*.25)*fall;
vec3 col=bg;float tt=t;
if(mode<1.5){
vec2 w=c+(vec2(fbm(c*1.3+tt*.05),fbm(c*1.3+7.-tt*.05))-.5)*.25;
vec2 b1=vec2(-.55+.18*sin(tt*.21),.22+.12*cos(tt*.17)),b2=vec2(.08*cos(tt*.13),-.08+.12*sin(tt*.19)),b3=vec2(.6+.12*sin(tt*.23),.28*cos(tt*.15));
float bs=mode>1.05?.81:1.;
float f=exp(-dot(w-b1,w-b1)/(.16*bs))+exp(-dot(w-b2,w-b2)/(.1*bs))+exp(-dot(w-b3,w-b3)/(.09*bs))+mi*exp(-dot(w-m,w-m)/.035);
col=mix(bg,c1,smoothstep(.32,.5,f));col=mix(col,c3,smoothstep(.55,1.,f)*.85);col=mix(col,c2,smoothstep(.85,1.5,f));
}else if(mode<2.5){
vec2 ctr=mix(vec2(.18,.06),m,mi);vec2 d=c-ctr;float rr=length(d);float an=atan(d.y,d.x)/6.2832;
float hs=tt*.12;
vec3 iri=ring4(hs+an*.3+rr*.5+fbm(d*2.+tt*.04)*.25);
col=mix(col,iri,exp(-rr*rr*3.5)*.75);col=mix(col,c1,exp(-rr*rr*18.)*.45);
col=mix(col,ring4(hs*1.3+.6)*.95,pow(abs(cos(2.*atan(d.y,d.x)+.4)),60.)*exp(-rr*5.)*.5);
float L=0.;for(int i=0;i<7;i++){float fi=float(i);float a=fi*.47+.25+sin(tt*.05+fi)*.04;vec2 dir=vec2(cos(a),sin(a));float hi=h(vec2(fi,3.));float li=exp(-abs(dot(d,vec2(-dir.y,dir.x)))*(500.+hi*900.))*exp(-abs(dot(d,dir))*(1.2+hi*2.5))*(.4+hi*.6);col=mix(col,ring4(hi+fi*.13+hs*1.6)*.82,clamp(li,0.,1.)*.55);}
col=mix(col,mix(ring4(hs+.75),vec3(1.),.4),exp(-abs(d.y)*300.)*exp(-abs(d.x))*.8);
for(int k=1;k<4;k++){float fk=float(k);vec2 gp=ctr*(1.-fk*.55);col=mix(col,vec3(1.),smoothstep(.03+fk*.012,0.,length(c-gp))*.35);}
col=mix(col,vec3(1.),clamp(exp(-rr*rr*90.)*1.1+exp(-rr*rr*700.),0.,1.));
}else if(mode<4.5){
col=mix(c0,vec3(1.),smoothstep(.45,-.55,c.y));
vec2 bp=c-vec2(.28*as,.5);col=mix(col,c1,exp(-dot(bp,bp)*2.5)*.55);
float e=length((c-vec2(0.,-.22))*vec2(.62,1.5));col=mix(col,c2,exp(-sq((e-.52)/.13))*.7);
vec2 d=c-mix(vec2(0.,-.12),m,mi*.3);float a=atan(d.x,d.y);
float rays=pow(.5+.5*cos(a*11.+sin(tt*.2)*.6),26.)*smoothstep(1.3,.6,abs(a))*exp(-length(d)*2.4)*step(0.,d.y);
col=mix(col,mix(c2,vec3(1.),.5),clamp(rays,0.,1.)*.85);
col=mix(col,vec3(1.),exp(-dot(d,d)*14.)*.85);
col=mix(col,vec3(1.),smoothstep(.018,0.,abs(length(c-vec2(0.,.06))-.36))*.3);
bubbles(col,px);
}else if(mode<5.5){
vec2 S=vec2(.1*snoise(vec3(tt*.07,0.,1.)),.05+.06*snoise(vec3(0.,tt*.07,2.)));S=mix(S,m,mi);
vec2 d=c-S;float a=atan(d.y,d.x);float r=length(d);
float hz=fbm3(vec3(c*vec2(1.1,2.),tt*.06));float hz2=fbm3(vec3(c*vec2(2.6,.9)+4.,tt*.045));
col=bg+vec3(.05,.05,.06)*exp(-dot(c*vec2(.45,.9),c*vec2(.45,.9))*2.)+hz*.03+hz2*vec3(.012,.008,.02);
float brt=.85+.25*sin(tt*.37)+.15*hz;
float rm=.5+.5*snoise(vec3(cos(a)*1.4,sin(a)*1.4,tt*.6));
float kb=1.+.035*sin(tt*.21)+.02*snoise(vec3(cos(a),sin(a),tt*.15));
float sp=.05+.04*sin(tt*.6+a*1.5+r*6.);
vec3 A=vec3(haloArcs(d,kb*(1.-sp),rm,brt,tt),haloArcs(d,kb,rm,brt,tt),haloArcs(d,kb*(1.+sp),rm,brt,tt));
vec3 hue=.5+.5*cos(6.2832*(a/6.2832*2.+tt*.16+r*3.-tt*.22+hz*.6+vec3(0.,.33,.67)));
A*=mix(vec3(1.),hue*1.5,.65);
col=bloom(col,(vec3(haloCore(d,hz))+A)*vec3(1.,.98,.95)*1.2);
col=mix(col,vec3(.93,.93,.96),smoothstep(.2,.7,hz2)*.12);
}else if(mode<6.5){
vec2 dm2=c-m;float fl=exp(-dot(dm2,dm2)*8.)*mi;
vec2 p=c*3.+vec2(tt*.012,tt*.007)-250.;
p+=dm2/(length(dm2)+1e-3)*sin(length(dm2)*18.-t*2.)*.06*fl;
float T=tt*.08+23.;
float cr=caus(p+vec2(.12,.03),T),cg=caus(p,T),cb=caus(p-vec2(.12,.03),T);
float lm=smoothstep(-.4,.7,fbm3(vec3(c*1.1,tt*.025)));
vec3 wash=mix(c0,c1,smoothstep(-.5,.5,fbm3(vec3(c*.8+3.,tt*.04))));wash=mix(wash,c2,smoothstep(.1,.6,fbm3(vec3(c*.7-5.,tt*.035)))*.6);wash=mix(wash,c3,smoothstep(.2,.7,fbm3(vec3(c*.9+9.,tt*.03)))*.5);
col=mix(bg,wash,.6+.25*lm)*.97;
col=bloom(col,clamp(vec3(cr,cg,cb)*2.6,0.,3.)*(.35+.75*lm));
vec2 g=c-vec2(-.3,.22);col=bloom(col,vec3(1.,.99,.97)*exp(-dot(g,g)*2.)*.22);
}else if(mode<8.5){
col=mix(c2,bg,smoothstep(-.55,.15,c.y));col=mix(col,c1,smoothstep(.05,.5,c.y)*.6);
float z1=fbm3(vec3(c*vec2(.9,1.3),tt*.03));col=mix(col,c0,smoothstep(-.15,.5,z1)*.6);
col=mix(col,c3,smoothstep(.2,.7,fbm3(vec3(c*vec2(1.1,.8)+5.,tt*.025)))*.22);
float sw=fbm3(vec3(c.x*16.,c.y*.55-tt*.06,tt*.05));float sw2=fbm3(vec3(c.x*34.+3.,c.y*.9-tt*.1,tt*.07));
float lowm=smoothstep(.45,-.25,c.y);
col=mix(col,vec3(1.),smoothstep(.1,.55,sw)*.22*lowm+smoothstep(.15,.6,sw2)*.12*lowm);
col=mix(col,c0*.95,smoothstep(-.1,-.5,sw)*.18*lowm);
vec2 Lp=vec2(.04*sin(tt*.07),.58);Lp=mix(Lp,vec2(m.x,max(m.y,.1)),mi*.5);vec2 ld=(c-Lp)*vec2(.75,1.);
col=bloom(col,c3*(exp(-dot(ld,ld)*3.5)*.9+exp(-dot(ld,ld)*16.)*1.2));
float pil=exp(-sq((c.x-Lp.x)/(.08+.12*(Lp.y-c.y))))*smoothstep(-.5,.5,c.y)*.35;col=bloom(col,c3*pil);
blooms(col,px,smoothstep(.35,-.1,c.y)*.9+.1,201.);
droplets(col,c,px,vec2(-.33*as+.03*sin(tt*.05),-.1+.02*sin(tt*.07)),.17,15.,0.,211.);
droplets(col,c,px,vec2(.31*as+.02*sin(tt*.04),.3+.02*cos(tt*.06)),.2,13.,1.,221.);
windPetals(col,px,mp,110.,11.,22.,.32,1.4,.55,231.);
windPetals(col,px,mp,200.,22.,38.,.34,1.,.85,241.);
windPetals(col,px,mp,380.,48.,62.,.24,2.6,.6,251.);
blooms(col,px*.6+77.,lowm*.5,261.);
}else if(mode<9.5){
col=mix(bg,c3,smoothstep(-.5,.6,c.y)*.45);
float ms=fbm3(vec3(c*vec2(1.2,1.8),tt*.04));col+=ms*.025;
vec2 w=c+(vec2(fbm(c*1.3+tt*.05),fbm(c*1.3+7.-tt*.05))-.5)*.25;
vec2 b1=vec2(-.55+.18*sin(tt*.21),.22+.12*cos(tt*.17)),b2=vec2(.08*cos(tt*.13),-.08+.12*sin(tt*.19)),b3=vec2(.6+.12*sin(tt*.23),.28*cos(tt*.15));
float f=exp(-dot(w-b1,w-b1)/.16)+exp(-dot(w-b2,w-b2)/.1)+exp(-dot(w-b3,w-b3)/.09)+mi*exp(-dot(w-m,w-m)/.035);
float iv=fbm3(vec3(w*1.4,tt*.05));
vec3 M=vec3(smoothstep(.27,.47,f),smoothstep(.31,.51,f),smoothstep(.35,.55,f));
vec3 inner=mix(c0,c1,smoothstep(.35,1.05,f+iv*.5));inner=mix(inner,c2,smoothstep(.1,.6,fbm3(vec3(w*1.1+4.,tt*.04)))*.45);
inner=bloom(inner,c3*(smoothstep(.75,1.6,f)*1.3+smoothstep(.1,.6,iv)*.35));
col=bloom(col,c3*smoothstep(.05,.4,f)*.35);
col=mix(col,inner,M*.85);
float rb=exp(-sq((f-.42)/.11));
vec3 rimc=mix(vec3(1.),.5+.5*cos(6.2832*(f*1.8+iv*.6+tt*.05+vec3(0.,.33,.67))),.4);
col=mix(col,rimc,rb*.32);
col=mix(col,vec3(.96,.95,.98),smoothstep(.15,.7,fbm3(vec3(c*vec2(2.4,1.),tt*.03+9.)))*.08);
}else{
vec2 p=c*vec2(1.,1.2);float e=.006;float h0=jl(p),hx=jl(p+vec2(e,0.)),hy=jl(p+vec2(0.,e));
vec3 N=normalize(vec3(-vec2(hx-h0,hy-h0)/e*.09,1.));float sl=length(N.xy);
vec3 Hv=normalize(normalize(vec3(-.45,.65,.6))+vec3(0.,0.,1.));float nh=max(dot(N,Hv),0.);
col=mix(c2,bg,smoothstep(-.6,.2,c.y));
col=mix(col,c0,smoothstep(-.45,.35,h0)*.85);
col=mix(col,c1,smoothstep(.2,.75,h0)*.8);
col=mix(col,c2,smoothstep(-.1,-.6,h0)*.55);
vec3 film=.5+.5*cos(6.2832*(h0*1.3+sl*4.+tt*.03+vec3(0.,.33,.67)));
col=mix(col,mix(vec3(1.),film,.55),smoothstep(.06,.3,sl)*.35);
col*=1.-smoothstep(.1,.45,sl)*.06;
col=bloom(col,c3*(pow(nh,90.)*1.6+pow(nh,14.)*.28));
vec2 Lp=vec2(-.25+.05*sin(tt*.07),.55);vec2 ld=(c-Lp)*vec2(.7,1.);col=bloom(col,c3*exp(-dot(ld,ld)*3.)*.5);
windPetals(col,px,vec2(-1e4),200.,22.,38.,.3,1.,.7,241.);
}
col=mix(bg,col,amt);
sparkles(col,px,mp,140.,spark*.45,9.,0.);
sparkles(col,px,mp,80.,spark*.3,5.,17.);
float tq=floor(t*24.);vec2 gp=floor(gl_FragCoord.xy);vec2 go=vec2(mod(tq*37.,211.),mod(tq*53.,197.));float g1=hg(gp+go)+hg(gp+go+vec2(91.7,43.1))-1.;
col+=(vec3(g1)+(vec3(hg(gp+go+3.1),hg(gp+go+7.3),hg(gp+go+11.9))-.5)*.35)*grain;
gl_FragColor=vec4(col,1.);}`;
function hbRgb(hex) {
  const v = parseInt(hex.replace('#', ''), 16);
  return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255];
}
const HB_LAYERS = [{
  n: 6,
  r: [0.03, 0.055],
  blur: 0.004,
  op: 0.75,
  sp: 0.02
}, {
  n: 5,
  r: [0.065, 0.12],
  blur: 0.0008,
  op: 0.95,
  sp: 0.03
}, {
  n: 3,
  r: [0.17, 0.27],
  blur: 0.018,
  op: 0.55,
  sp: 0.045
}];
const hbRand = (i, k) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
function HBBubble({
  R,
  uid
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    r: R,
    fill: `url(#${uid}fill)`
  }), /*#__PURE__*/React.createElement("circle", {
    r: R * 0.965,
    fill: "none",
    stroke: `url(#${uid}rim)`,
    strokeWidth: R * 0.07
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: -R * 0.36,
    cy: -R * 0.42,
    rx: R * 0.3,
    ry: R * 0.14,
    transform: `rotate(-38 ${-R * 0.36} ${-R * 0.42})`,
    fill: `url(#${uid}spec)`
  }), /*#__PURE__*/React.createElement("circle", {
    cx: R * 0.44,
    cy: R * 0.42,
    r: R * 0.07,
    fill: "#fff",
    opacity: "0.75"
  }));
}
function HBBubbles({
  pal,
  reactive
}) {
  const uid = 'hb' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const svg = React.useRef(null);
  const clk = React.useRef(0);
  const drift = React.useRef([]);
  const trail = React.useRef([]);
  const [sz, setSz] = React.useState({
    w: 0,
    h: 0
  });
  const items = React.useMemo(() => {
    const out = [];
    HB_LAYERS.forEach((L, li) => {
      for (let k = 0; k < L.n; k++) {
        const i = out.length;
        out.push({
          li,
          u: hbRand(i, 1),
          v: hbRand(i, 2),
          r: L.r[0] + (L.r[1] - L.r[0]) * hbRand(i, 3),
          ph: hbRand(i, 4) * 6.283,
          sp: L.sp * (0.7 + 0.6 * hbRand(i, 5)),
          amp: 0.01 + 0.025 * hbRand(i, 6),
          rot: hbRand(i, 7) * 360,
          dx: 0,
          dy: 0,
          vx: 0,
          vy: 0
        });
      }
    });
    return out;
  }, []);
  const pool = React.useMemo(() => Array.from({
    length: 18
  }, () => ({
    on: false
  })), []);
  React.useEffect(() => {
    const el = svg.current;
    const ro = new ResizeObserver(() => setSz({
      w: el.clientWidth,
      h: el.clientHeight
    }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  React.useEffect(() => {
    const el = svg.current,
      {
        w,
        h
      } = sz;
    if (!el || !w || !h) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ptr = {
      x: 0,
      y: 0,
      i: 0,
      ti: 0,
      lx: null,
      ly: null
    };
    let last = performance.now(),
      raf = 0,
      visible = true;
    const onMove = e => {
      const b = el.getBoundingClientRect(),
        x = e.clientX - b.left,
        y = e.clientY - b.top;
      const inside = x >= 0 && y >= 0 && x <= b.width && y <= b.height;
      ptr.ti = inside ? 1 : 0;
      ptr.x = x;
      ptr.y = y;
      if (!inside) {
        ptr.lx = null;
        return;
      }
      if (ptr.lx == null) {
        ptr.lx = x;
        ptr.ly = y;
        return;
      }
      const dx = x - ptr.lx,
        dy = y - ptr.ly;
      if (Math.hypot(dx, dy) > Math.max(14, h * 0.035)) {
        const s = pool.find(p => !p.on);
        if (s) Object.assign(s, {
          on: true,
          x,
          y,
          vx: dx * 0.6 + (Math.random() - 0.5) * 20,
          vy: dy * 0.3 - 20 - Math.random() * 30,
          age: 0,
          life: 1.4 + Math.random(),
          rad: h * (0.012 + Math.random() * 0.026),
          ph: Math.random() * 6.283
        });
        ptr.lx = x;
        ptr.ly = y;
      }
    };
    const frame = dt => {
      const t = clk.current;
      ptr.i += (ptr.ti - ptr.i) * (1 - Math.exp(-dt * 4));
      items.forEach((b, i) => {
        const g = drift.current[i];
        if (!g) return;
        const R = b.r * h;
        const yy = ((b.v * 1.7 - t * b.sp) % 1.7 + 1.7) % 1.7 - 0.35;
        const bx = b.u * w + Math.sin(t * 0.35 + b.ph) * b.amp * h,
          by = yy * h;
        let ax = -10 * b.dx - 5 * b.vx,
          ay = -10 * b.dy - 5 * b.vy;
        if (ptr.i > 0.01) {
          const ex = bx + b.dx - ptr.x,
            ey = by + b.dy - ptr.y,
            d = Math.hypot(ex, ey) + 1e-3,
            reach = R + h * 0.14;
          if (d < reach) {
            const f = (1 - d / reach) * h * 2.6 * ptr.i;
            ax += ex / d * f;
            ay += ey / d * f;
          }
        }
        b.vx += ax * dt;
        b.vy += ay * dt;
        b.dx += b.vx * dt;
        b.dy += b.vy * dt;
        const wob = Math.sin(t * 1.6 + b.ph) * 0.025 + Math.min(0.12, Math.hypot(b.vx, b.vy) / (h * 4));
        g.setAttribute('transform', `translate(${bx + b.dx} ${by + b.dy}) scale(${1 + wob} ${1 - wob})`);
        g.children[1].setAttribute('transform', `rotate(${b.rot + t * 20})`);
      });
      pool.forEach((p, i) => {
        const g = trail.current[i];
        if (!g || !p.on) return;
        p.age += dt;
        if (p.age >= p.life) {
          p.on = false;
          g.setAttribute('opacity', '0');
          return;
        }
        p.vy -= 18 * dt;
        p.vx *= Math.exp(-dt * 1.5);
        p.x += (p.vx + Math.sin(p.age * 4 + p.ph) * 14) * dt;
        p.y += p.vy * dt;
        const pop = Math.max(0, (p.age / p.life - 0.88) / 0.12);
        const s = p.rad / 10 * (0.35 + 0.65 * Math.min(1, p.age / 0.25)) * (1 + pop * 0.7);
        g.setAttribute('transform', `translate(${p.x} ${p.y}) scale(${s})`);
        g.setAttribute('opacity', String(Math.min(1, p.age / 0.12) * (1 - pop)));
      });
    };
    const loop = now => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      clk.current += dt;
      frame(dt);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    if (reduced) frame(0);else {
      if (reactive) window.addEventListener('pointermove', onMove, {
        passive: true
      });
      raf = requestAnimationFrame(loop);
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !reduced) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [sz.w, sz.h, reactive]);
  const h = sz.h;
  return /*#__PURE__*/React.createElement("svg", {
    ref: svg,
    width: "100%",
    height: "100%",
    style: {
      position: 'absolute',
      inset: 0,
      display: 'block',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
    id: uid + 'fill'
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#fff",
    stopOpacity: "0"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "0.62",
    stopColor: pal[2],
    stopOpacity: "0.1"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "0.86",
    stopColor: pal[1],
    stopOpacity: "0.3"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#fff",
    stopOpacity: "0.65"
  })), /*#__PURE__*/React.createElement("linearGradient", {
    id: uid + 'rim',
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: pal[1]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "0.35",
    stopColor: "#fff"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "0.6",
    stopColor: pal[2]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: pal[0]
  })), /*#__PURE__*/React.createElement("radialGradient", {
    id: uid + 'spec'
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#fff",
    stopOpacity: "0.95"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#fff",
    stopOpacity: "0"
  })), HB_LAYERS.map((L, li) => /*#__PURE__*/React.createElement("filter", {
    key: li,
    id: uid + 'f' + li,
    x: "-50%",
    y: "-50%",
    width: "200%",
    height: "200%",
    colorInterpolationFilters: "sRGB"
  }, /*#__PURE__*/React.createElement("feGaussianBlur", {
    stdDeviation: L.blur * h,
    result: "b"
  }), /*#__PURE__*/React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: "0.85",
    numOctaves: "2",
    seed: li + 2,
    result: "n"
  }), /*#__PURE__*/React.createElement("feColorMatrix", {
    in: "n",
    type: "matrix",
    values: "0.7 0.7 0.7 0 -0.55 0.7 0.7 0.7 0 -0.55 0.7 0.7 0.7 0 -0.55 0 0 0 0 1",
    result: "g"
  }), /*#__PURE__*/React.createElement("feComposite", {
    in: "g",
    in2: "b",
    operator: "in",
    result: "gn"
  }), /*#__PURE__*/React.createElement("feBlend", {
    in: "gn",
    in2: "b",
    mode: "overlay"
  })))), h > 0 && items.map((b, i) => /*#__PURE__*/React.createElement("g", {
    key: i,
    ref: el => drift.current[i] = el,
    filter: `url(#${uid}f${b.li})`,
    opacity: HB_LAYERS[b.li].op
  }, /*#__PURE__*/React.createElement(HBBubble, {
    R: b.r * h,
    uid: uid
  }))), h > 0 && pool.map((p, i) => /*#__PURE__*/React.createElement("g", {
    key: 't' + i,
    ref: el => trail.current[i] = el,
    filter: `url(#${uid}f1)`,
    opacity: "0"
  }, /*#__PURE__*/React.createElement(HBBubble, {
    R: 10,
    uid: uid
  }))));
}
function HeroBackground({
  preset = 'blossom',
  colors,
  speed = 1,
  grain,
  sparkle,
  intensity = 1,
  reactive = true,
  fade = false,
  style
}) {
  const ref = React.useRef(null);
  const [fallback, setFallback] = React.useState(false);
  const base = HB_PRESETS[preset] || HB_PRESETS.blossom;
  const pal = colors && colors.length === 4 ? colors : base.colors;
  const live = React.useRef({});
  live.current = {
    ...live.current,
    mode: base.mode,
    bg: base.bg,
    pal,
    speed,
    reactive,
    amt: intensity,
    grain: grain ?? base.grain,
    spark: sparkle ?? base.sparkle,
    res: base.res || 1
  };
  React.useEffect(() => {
    const cv = ref.current;
    const gl = cv && cv.getContext('webgl', {
      antialias: false,
      premultipliedAlpha: false
    });
    if (!gl) {
      setFallback(true);
      return;
    }
    const mk = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
      return s;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, HB_VERT));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, HB_FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {};
    ['r', 'm', 't', 'dpr', 'mode', 'grain', 'spark', 'mi', 'amt', 'bg', 'c0', 'c1', 'c2', 'c3'].forEach(k => U[k] = gl.getUniformLocation(pr, k));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0,
      visible = true,
      clock = 18,
      last = performance.now();
    const ptr = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      i: 0,
      ti: 0
    };
    const onMove = e => {
      const b = cv.getBoundingClientRect();
      if (!b.width || !b.height) return;
      const u = (e.clientX - b.left) / b.width,
        v = (e.clientY - b.top) / b.height;
      ptr.tx = (u - 0.5) * b.width / b.height;
      ptr.ty = 0.5 - v;
      ptr.ti = u >= 0 && u <= 1 && v >= 0 && v <= 1 && live.current.reactive ? 1 : 0;
      if (ptr.i < 0.01) {
        ptr.x = ptr.tx;
        ptr.y = ptr.ty;
      }
    };
    const onLeave = () => {
      ptr.ti = 0;
    };
    if (!reduced) {
      window.addEventListener('pointermove', onMove, {
        passive: true
      });
      document.addEventListener('pointerleave', onLeave);
    }
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, live.current.res || 1);
      const w = Math.max(1, Math.round(cv.clientWidth * dpr)),
        h = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(U.r, w, h);
      gl.uniform1f(U.dpr, dpr);
    };
    const draw = () => {
      const L = live.current;
      if (Math.min(window.devicePixelRatio || 1, L.res) !== cv.width / Math.max(1, cv.clientWidth) && cv.clientWidth) size();
      gl.uniform2f(U.m, ptr.x, ptr.y);
      gl.uniform1f(U.mi, ptr.i);
      gl.uniform1f(U.t, clock);
      gl.uniform1f(U.mode, L.mode);
      gl.uniform1f(U.grain, L.grain);
      gl.uniform1f(U.spark, L.spark);
      gl.uniform1f(U.amt, L.amt);
      gl.uniform3fv(U.bg, hbRgb(hbPage(L.bg, cv)));
      L.pal.forEach((c, i) => gl.uniform3fv(U['c' + i], hbRgb(hbPage(c, cv))));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = now => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      clock += dt * live.current.speed;
      const k = 1 - Math.exp(-dt * 4),
        ki = 1 - Math.exp(-dt * 2.5);
      ptr.x += (ptr.tx - ptr.x) * k;
      ptr.y += (ptr.ty - ptr.y) * k;
      ptr.i += (ptr.ti - ptr.i) * ki;
      draw();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const ro = new ResizeObserver(() => {
      size();
      draw();
    });
    ro.observe(cv);
    size();
    if (reduced) draw();else raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !reduced) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(cv);
    live.current.redraw = draw;
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  React.useEffect(() => {
    live.current.redraw && live.current.redraw();
  }, [preset, colors, grain, sparkle, intensity]);
  const mask = fade ? `linear-gradient(${fade === 'top' ? 'to top' : 'to bottom'}, #000 70%, transparent)` : undefined;
  return /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'relative',
      overflow: 'hidden',
      pointerEvents: 'none',
      WebkitMaskImage: mask,
      maskImage: mask,
      background: fallback ? `radial-gradient(45% 55% at 50% 50%, ${pal[1]}, transparent), radial-gradient(60% 70% at 30% 40%, ${pal[0]}, transparent), ${base.bg}` : base.bg,
      ...style
    }
  }, !fallback && /*#__PURE__*/React.createElement("canvas", {
    ref: ref,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      display: 'block'
    }
  }), base.bubbles && /*#__PURE__*/React.createElement(HBBubbles, {
    pal: pal,
    reactive: reactive
  }));
}
HeroBackground.presets = Object.keys(HB_PRESETS);
Object.assign(__ds_scope, { HeroBackground });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/HeroBackground.jsx", error: String((e && e.message) || e) }); }

// components/brand/HeroName.jsx
try { (() => {
function HeroName({
  name = 'Bar Mizrahi',
  handle = 'aka @cherrytabasco',
  reactive = true,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!reactive || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const Ls = Array.from(el.querySelectorAll('[data-l]'));
    const cur = Ls.map(() => 0),
      last = Ls.map(() => 0);
    const css = getComputedStyle(el);
    let px = -1e4,
      py = -1e4,
      raf = 0,
      running = false;
    const tick = () => {
      const hi = parseFloat(css.getPropertyValue('--name-wght')) || 800,
        lo = parseFloat(css.getPropertyValue('--name-wght-thin')) || 220;
      const rects = Ls.map(L => L.getBoundingClientRect());
      let moving = false;
      Ls.forEach((L, i) => {
        const r = rects[i];
        const d = Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py);
        const target = Math.max(0, 1 - d / Math.max(r.height * 0.85, 150));
        let s = cur[i] + (target - cur[i]) * 0.18;
        if (Math.abs(target - s) < 0.01) s = target;else moving = true;
        cur[i] = s;
        const e = s * s * (3 - 2 * s);
        const w = Math.round((hi - (hi - lo) * e) / 10) * 10;
        if (w !== last[i]) {
          last[i] = w;
          L.style.setProperty('--l-wght', w);
        }
      });
      if (moving) raf = requestAnimationFrame(tick);else running = false;
    };
    const onMove = e => {
      px = e.clientX;
      py = e.clientY;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    window.addEventListener('pointermove', onMove, {
      passive: true
    });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reactive]);
  return /*#__PURE__*/React.createElement("h1", {
    ref: ref,
    "aria-label": handle ? name + ', ' + handle : name,
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: 'var(--font-name)',
      fontWeight: 400,
      fontStyle: 'var(--name-style)',
      fontVariationSettings: "'wght' var(--name-wght), var(--name-axes)",
      fontSize: 'var(--fs-name)',
      lineHeight: 0.8,
      letterSpacing: '-0.02em',
      userSelect: 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'flex',
      isolation: 'isolate'
    }
  }, Array.from(name).map((c, i, a) => /*#__PURE__*/React.createElement("span", {
    key: i,
    "data-l": "1",
    style: {
      display: 'inline-block',
      whiteSpace: 'pre',
      padding: '0.15em 0.25em',
      marginTop: '-0.15em',
      marginBottom: '-0.15em',
      marginLeft: '-0.25em',
      marginRight: c === 'z' && a[i + 1] === 'r' ? 'calc(var(--name-kern-zr) - 0.25em)' : '-0.25em',
      fontVariationSettings: "'wght' var(--l-wght, var(--name-wght)), var(--name-axes)"
    }
  }, c === ' ' ? '\u00A0' : c))), handle && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      alignSelf: 'flex-start',
      paddingLeft: 'calc(var(--fs-name) * 0.04)',
      marginTop: '0.12em',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontVariationSettings: 'normal',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-handle)',
      lineHeight: 1.3,
      letterSpacing: '0.02em'
    }
  }, handle));
}
Object.assign(__ds_scope, { HeroName });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/HeroName.jsx", error: String((e && e.message) || e) }); }

// components/brand/PixelField.jsx
try { (() => {
// Pixel field background: the PixelHero's resting band (noisy cells hugging the edges, cherry tones with a checker
// light step) as a fill-the-parent canvas. fade="top" keeps the top edge clear so the band rises from the bottom and sides.
const PF_WAYS = {
  cherry: ['#FEA1DF', '#FE7DD7', '#FF2CBD'],
  sunset: ['#FF5FA8', '#FF8C6B', '#FFC46A', '#F7F08C'],
  aura: ['#FF8AD8', '#D9A6FF', '#9CD3FF', '#A8F0C6'],
  candy: ['#FF3DB5', '#FF9BDC', '#FFD2A8', '#FFF1B8'],
  sorbet: ['#FF7ACB', '#FFB1D9', '#E7C6FF', '#FFE9A8']
};
const pfClamp = t => Math.min(1, Math.max(0, t));
const pfMix = (a, b, t) => a + (b - a) * t;
function pfHash(x, y, z) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967295;
}
function pfNoise(x, y, z) {
  const xi = Math.floor(x),
    yi = Math.floor(y),
    zi = Math.floor(z);
  let u = x - xi,
    v = y - yi,
    w = z - zi;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  w = w * w * (3 - 2 * w);
  const a = pfMix(pfMix(pfHash(xi, yi, zi), pfHash(xi + 1, yi, zi), u), pfMix(pfHash(xi, yi + 1, zi), pfHash(xi + 1, yi + 1, zi), u), v);
  const b = pfMix(pfMix(pfHash(xi, yi, zi + 1), pfHash(xi + 1, yi, zi + 1), u), pfMix(pfHash(xi, yi + 1, zi + 1), pfHash(xi + 1, yi + 1, zi + 1), u), v);
  return pfMix(a, b, w);
}
const pfHex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const pfRgb = c => 'rgb(' + c.map(Math.round).join(',') + ')';
const pfLerp = (a, b, f) => a.map((v, j) => pfMix(v, b[j], f));
const pfRamp = (stops, u) => {
  const c = stops.map(pfHex);
  u = pfClamp(u) * (c.length - 1);
  const i = Math.min(c.length - 2, Math.floor(u));
  return pfLerp(c[i], c[i + 1], u - i);
};
function PixelField({
  colorway = 'cherry',
  shape = 'square',
  cell = 28,
  fade = 'none',
  reach = 1,
  style
}) {
  const canvas = React.useRef(null);
  React.useEffect(() => {
    const cv = canvas.current,
      ctx = cv.getContext('2d'),
      box = cv.parentElement;
    const stops = PF_WAYS[colorway] || PF_WAYS.cherry,
      mono = colorway === 'cherry' || !PF_WAYS[colorway],
      NK = mono ? 1 : 10,
      PAPER = [250, 248, 248];
    const tones = Array.from({
      length: NK
    }, (_, k) => {
      if (mono) return stops.map(pfHex);
      const c = pfRamp(stops, k / (NK - 1));
      return [pfLerp(c, PAPER, .4), c, pfLerp(c, pfHex(stops[0]), .45)];
    });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let patterns = [],
      raf = 0,
      dpr = 1,
      ps = 4,
      visible = true;
    // Hover: the field swells toward the cursor; the bloom follows with easing and fades out when the pointer leaves or stops.
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, a: 0, ta: 0, last: 0 };
    const onMove = ev => { const r = cv.getBoundingClientRect(); const inside = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom; ptr.tx = (ev.clientX - r.left) * dpr; ptr.ty = (ev.clientY - r.top) * dpr; if (inside && !ptr.a) { ptr.x = ptr.tx; ptr.y = ptr.ty; } ptr.ta = inside ? 1 : 0; ptr.last = performance.now(); };
    const onLeave = () => { ptr.ta = 0; };
    if (!still && window.matchMedia('(hover: hover)').matches) { window.addEventListener('pointermove', onMove, { passive: true }); document.documentElement.addEventListener('pointerleave', onLeave); }
    const measure = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      const q = Math.max(1, Math.round(dpr)) * 2;
      ps = q * 2;
      patterns = tones.map(tn => {
        const pc = document.createElement('canvas');
        pc.width = pc.height = ps;
        const p = pc.getContext('2d');
        p.fillStyle = pfRgb(tn[1]);
        p.fillRect(0, 0, q, q);
        p.fillRect(q, q, q, q);
        return ctx.createPattern(pc, 'repeat');
      });
    };
    const draw = time => {
      if (!still) raf = requestAnimationFrame(draw);
      if (!visible && !still) return;
      const t = still ? 0 : time / 1000;
      if (ptr.ta && performance.now() - ptr.last > 1600) ptr.ta = 0;
      ptr.x += (ptr.tx - ptr.x) * 0.05; ptr.y += (ptr.ty - ptr.y) * 0.05; ptr.a += (ptr.ta - ptr.a) * 0.03; if (ptr.a < 0.01) ptr.a = 0;
      const c = Math.max(ps, Math.round(cell * dpr / ps) * ps),
        CW = Math.ceil(cv.width / c),
        CH = Math.ceil(cv.height / c);
      const cx = CW / 2,
        top = fade === 'top',
        cy = top ? 0 : CH / 2,
        mx = CW / 2,
        my = top ? CH : CH / 2;
      const r0 = 1 - 0.05 * reach - 0.35 * reach,
        r1 = 1.6;
      const rects = Array.from({
        length: NK
      }, () => [[], [], [], []]);
      // keep-outs: elements marked data-pixel-avoid near the canvas only get the light checker step, never solid cells
      const cr = cv.getBoundingClientRect(),
        root = cv.parentElement && cv.parentElement.parentElement || document.body,
        pad = 0;
      const avoid = Array.from(root.querySelectorAll('[data-pixel-avoid]')).map(el => {
        const b = el.getBoundingClientRect();
        return [(b.left - cr.left) * dpr - pad, (b.top - cr.top) * dpr - pad, (b.right - cr.left) * dpr + pad, (b.bottom - cr.top) * dpr + pad];
      });
      const hardKeep = avoid.length && cr.width < 768, km = 8 * dpr;
      const push = (x, y, nz) => {
        let best = 0;
        for (const a of avoid) {
          const ddx = Math.max(a[0] - x, 0, x - a[2]),
            ddy = Math.max(a[1] - y, 0, y - a[3]),
            d = Math.hypot(ddx, ddy);
          if (d <= c * 0.5) return 1;
          best = Math.max(best, 1 - d / (c * (2.5 + 2 * nz)));
        }
        return best;
      };
      const G = new Int16Array(CW * CH).fill(-1),
        GK = new Int8Array(CW * CH);
      for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) {
        const r = Math.max(Math.abs(i + 0.5 - cx) / mx, Math.abs(j + 0.5 - cy) / my);
        const n = pfClamp((0.65 * pfNoise(i / 14, j / 14, t * 0.1) + 0.35 * pfNoise(i / 5 + 31, j / 5 + 17, t * 0.16) - 0.5) * 2.2 + 0.5);
        let m = r + (n - 0.5) - r0;
        // fade top: pull the band down from the top edge with a noisy, rounded upper boundary so nothing touches it
        if (top) {
          const yy = (j + 0.5) / CH,
            lim = 0.22 + 0.18 * pfNoise(i / 9 + 50, 7, t * 0.08);
          m -= Math.max(0, (lim - yy) / lim) * 1.4 + (yy < 0.08 ? 9 : 0);
        }
        let boost = 0;
        if (ptr.a) {
          // an irregular, drifting blob: its radius depends on direction and time, so the outline keeps changing
          const ddx = (i + 0.5) * c - ptr.x, ddy = (j + 0.5) * c - ptr.y, d = Math.hypot(ddx, ddy) / c, an = Math.atan2(ddy, ddx);
          const R = 6 * (0.55 + 0.9 * pfNoise(Math.cos(an) * 1.3 + 40, Math.sin(an) * 1.3 + 40, t * 0.35)) + 1.5 * (pfNoise(i / 2.5 + 11, j / 2.5 + 4, t * 0.3) - 0.5);
          if (d < R) { const f = 1 - d / R; boost = ptr.a * f * f * (3 - 2 * f); m += boost * 0.75; }
        }
        // fade top: the bottom edge is never bare. The last two rows always carry cells and the third gets a jagged, noisy fill,
        // so the band always meets the bottom of the page (behind Safari's toolbar on iPhone) instead of breaking off above it.
        if (top) { const fb = CH - 1 - j; if (fb < 2) m = Math.max(m, 0.1 - fb * 0.03); else if (fb === 2 && n > 0.45) m = Math.max(m, 0.05); }
        if (m <= 0 || (!boost && r > r1 + 0.6 * (n - 0.5))) continue;
        // Phones (field under 768px): no cell at all within 8px of a keep-out (the footer links), not even the light checker step.
        if (hardKeep) { const x = i * c, y = j * c; let hit = false; for (const k of avoid) if (x < k[2] + km && x + c > k[0] - km && y < k[3] + km && y + c > k[1] - km) { hit = true; break; } if (hit) continue; }
        const n2 = pfClamp((pfNoise(i / 2.6 + 90, j / 2.6 + 40, t * 0.3) - 0.5) * 2.2 + 0.5);
        const L = pfMix(pfClamp(m * 3.2), n2, 0.25);
        const key = mono ? 0 : Math.round(pfClamp(Math.pow(pfClamp((r - r0) / Math.max(0.05, 1 - r0)), 0.7) + (pfNoise(i / 22 + 9, j / 22 + 3, t * 0.07) - 0.5) * 0.3) * (NK - 1));
        let tone = L < 0.3 ? 0 : L < 0.58 ? 1 : L < 0.88 ? 2 : 3;
        // under text: a patchy mix of empty cells and the light checker step; around it solid tones step down through a soft, noisy margin
        if (tone && avoid.length && true) {
          const w = push((i + 0.5) * c, (j + 0.5) * c, pfNoise(i / 3 + 70, j / 3, t * 0.2));
          if (w >= 1) {
            if (pfNoise(i / 2.5 + 20, j / 2.5 + 5, t * 0.15) < 0.5) continue;
            tone = 0;
          } else if (w > 0) tone = Math.min(tone, Math.floor((1 - w) * 3.2));
        }
        G[j * CW + i] = tone;
        GK[j * CW + i] = key;
      }
      for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) {
        const v = G[j * CW + i];
        if (v < 0) continue;
        let nb = 0;
        for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
          if (!ox && !oy) continue;
          const X = i + ox,
            Y = j + oy;
          if (X >= 0 && Y >= 0 && X < CW && Y < CH && G[Y * CW + X] >= 0) nb++;
        }
        if (nb < 3) continue;
        rects[GK[j * CW + i]][v].push(i * c, j * c);
      }
      ctx.clearRect(0, 0, cv.width, cv.height);
      rects.forEach((rk, k) => [patterns[k], pfRgb(tones[k][0]), pfRgb(tones[k][1]), pfRgb(tones[k][2])].forEach((fill, b) => {
        const a = rk[b];
        if (!a.length) return;
        ctx.fillStyle = fill;
        ctx.beginPath();
        if (shape === 'circle') {
          const rr = c * 0.46,
            hc = c / 2;
          for (let q = 0; q < a.length; q += 2) {
            ctx.moveTo(a[q] + hc + rr, a[q + 1] + hc);
            ctx.arc(a[q] + hc, a[q + 1] + hc, rr, 0, 6.2832);
          }
        } else for (let q = 0; q < a.length; q += 2) ctx.rect(a[q], a[q + 1], c, c);
        ctx.fill();
      }));
    };
    measure();
    const ro = new ResizeObserver(() => {
      measure();
      if (still) draw(0);
    });
    const offPtr = () => { window.removeEventListener('pointermove', onMove); document.documentElement.removeEventListener('pointerleave', onLeave); };
    ro.observe(box || cv);
    const io = new IntersectionObserver(es => {
      visible = es[0].isIntersecting;
    });
    io.observe(cv);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      offPtr();
    };
  }, [colorway, shape, cell, fade, reach]);
  return /*#__PURE__*/React.createElement("canvas", {
    ref: canvas,
    "aria-hidden": "true",
    style: {
      display: 'block',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      ...style
    }
  });
}
Object.assign(__ds_scope, { PixelField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/PixelField.jsx", error: String((e && e.message) || e) }); }

// components/brand/PixelHero.jsx
try { (() => {
// Pixel hero: a scroll-driven pixel field on one grid anchored to a tile slot between the first and last name.
// At rest a noisy band of cells hugs the screen edges; scrolling closes it in until only the N x N tile in the slot is filled.
const PX_WAYS = {
  cherry: ['#FEA1DF', '#FE7DD7', '#FF2CBD'],
  sunset: ['#FF5FA8', '#FF8C6B', '#FFC46A', '#F7F08C'],
  aura: ['#FF8AD8', '#D9A6FF', '#9CD3FF', '#A8F0C6'],
  candy: ['#FF3DB5', '#FF9BDC', '#FFD2A8', '#FFF1B8'],
  sorbet: ['#FF7ACB', '#FFB1D9', '#E7C6FF', '#FFE9A8']
};
const pxClamp = t => Math.min(1, Math.max(0, t));
const pxEase = t => {
  t = pxClamp(t);
  return t * t * (3 - 2 * t);
};
const pxMix = (a, b, t) => a + (b - a) * t;
const PX_SPILL = 160;
function pxHash(x, y, z) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967295;
}
function pxNoise(x, y, z) {
  const xi = Math.floor(x),
    yi = Math.floor(y),
    zi = Math.floor(z);
  let u = x - xi,
    v = y - yi,
    w = z - zi;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  w = w * w * (3 - 2 * w);
  const a = pxMix(pxMix(pxHash(xi, yi, zi), pxHash(xi + 1, yi, zi), u), pxMix(pxHash(xi, yi + 1, zi), pxHash(xi + 1, yi + 1, zi), u), v);
  const b = pxMix(pxMix(pxHash(xi, yi, zi + 1), pxHash(xi + 1, yi, zi + 1), u), pxMix(pxHash(xi, yi + 1, zi + 1), pxHash(xi + 1, yi + 1, zi + 1), u), v);
  return pxMix(a, b, w);
}
const pxHex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const pxRgb = c => 'rgb(' + c.map(Math.round).join(',') + ')';
const pxLerp = (a, b, f) => a.map((v, j) => pxMix(v, b[j], f));
const pxRamp = (stops, u) => {
  const c = stops.map(pxHex);
  u = pxClamp(u) * (c.length - 1);
  const i = Math.min(c.length - 2, Math.floor(u));
  return pxLerp(c[i], c[i + 1], u - i);
};
let pxMaskCache = null;
const pxShift = new WeakMap();
function PixelHero({
  name = ['Bar', 'Mizrahi'],
  handle = 'aka @cherrytabasco',
  eyebrow = null,
  mark = null,
  nameScale = 1,
  colorway = 'cherry',
  shape = 'square',
  length = '230svh',
  children,
  style
}) {
  const section = React.useRef(null),
    sticky = React.useRef(null),
    canvas = React.useRef(null),
    h1 = React.useRef(null),
    gap = React.useRef(null),
    measureRef = React.useRef(null);
  // nameScale can change the name's size without the hero resizing: measure again then, after the new size is in the DOM.
  React.useEffect(() => { if (measureRef.current) measureRef.current(); }, [nameScale]);
  React.useEffect(() => {
    const cv = canvas.current,
      ctx = cv.getContext('2d');
    const stops = PX_WAYS[colorway] || PX_WAYS.cherry,
      mono = colorway === 'cherry' || !PX_WAYS[colorway],
      NK = mono ? 1 : 10,
      PAPER = [250, 248, 248];
    const tones = Array.from({
      length: NK
    }, (_, k) => {
      if (mono) return stops.map(pxHex);
      const c = pxRamp(stops, k / (NK - 1));
      return [pxLerp(c, PAPER, .4), c, pxLerp(c, pxHex(stops[0]), .45)];
    });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let patterns = [],
      raf = 0,
      W = 0,
      H = 0,
      dpr = 1,
      ps = 4,
      F = 100,
      visible = true,
      pSm = -1,
      lastT = 0;
    const measure = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = sticky.current.clientWidth;
      H = sticky.current.clientHeight;
      cv.width = Math.round(W * dpr);
      // The canvas runs PX_SPILL px past the sticky frame's bottom (see the canvas style), into the strip behind Safari's floating toolbar.
      cv.height = Math.round((H + PX_SPILL) * dpr);
      F = parseFloat(getComputedStyle(h1.current).fontSize);
      const q = Math.max(1, Math.round(dpr)) * 2;
      ps = q * 2;
      patterns = tones.map(tn => {
        const pc = document.createElement('canvas');
        pc.width = pc.height = ps;
        const p = pc.getContext('2d');
        p.fillStyle = pxRgb(tn[1]);
        p.fillRect(0, 0, q, q);
        p.fillRect(q, q, q, q);
        return ctx.createPattern(pc, 'repeat');
      });
    };
    const draw = time => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const t = still ? 0 : time / 1000;
      const sr = section.current.getBoundingClientRect();
      // iOS scrolls on the compositor and hands the page its scroll position in steps, so the raw progress jumps.
      // Ease toward it (frame-rate independent) so the band glides instead of stepping.
      const pT = pxClamp(-sr.top / Math.max(1, sr.height - H)),
        dt = lastT ? Math.min(100, time - lastT) : 16.7;
      lastT = time;
      pSm = pSm < 0 || still ? pT : pSm + (pT - pSm) * (1 - Math.pow(0.78, dt / 16.7));
      if (Math.abs(pT - pSm) < 0.0004) pSm = pT;
      const p = pSm,
        e = pxEase(p);
      const mk = gap.current.firstChild, base = mk ? F * 0.9 : F * 0.6;
      const N = Math.min(7, Math.max(3, Math.round(base / 20)));
      const cell = Math.max(ps, Math.round(base / N * dpr / ps) * ps),
        tile = cell * N;
      if (!mk) gap.current.style.height = tile / dpr + 'px';
      const mw = mk ? mk.offsetWidth + F * 0.4 : F * 0.2;
      gap.current.style.width = pxMix(mw, Math.max(mw, tile / dpr + F * 0.3), pxEase((p - 0.12) / 0.5)) + 'px';
      const gr = gap.current.getBoundingClientRect(),
        hr = sticky.current.getBoundingClientRect();
      let x0 = Math.round(((gr.left + gr.width / 2 - hr.left) * dpr - tile / 2) / ps) * ps;
      // With a mark, the end state is not a full square: only cells over the glyph (plus one cell around it) stay, so the pixels trace its shape.
      // The glyph is rasterized once with the same font and weight, then placed from the DOM's real text origin and baseline.
      let gm = null, gLo = null, gHi = null, gJ0 = 0, gJ1 = 0;
      let y0 = Math.round(((gr.bottom - hr.top) * dpr - tile) / ps) * ps;
      if (mk) {
        const cs = getComputedStyle(mk), wv = (getComputedStyle(document.documentElement).getPropertyValue('--name-wght') || '600').trim();
        const font = cs.fontStyle + ' ' + wv + ' ' + F + 'px ' + cs.fontFamily, key = font + '|' + mk.firstChild.textContent;
        if (!pxMaskCache || pxMaskCache.key !== key) {
          const S = Math.ceil(F * 2.4), oc = document.createElement('canvas'); oc.width = oc.height = S;
          const o = oc.getContext('2d'); o.font = font; const ox = Math.round(S * 0.3), oy = Math.round(S * 0.7);
          o.fillText(mk.firstChild.textContent, ox, oy);
          const d = o.getImageData(0, 0, S, S).data, A8 = new Uint8Array(S * S);
          let l = S, t = S, r = -1, bt = -1;
          for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = d[(y * S + x) * 4 + 3] > 80 ? 1 : 0; A8[y * S + x] = v; if (v) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > bt) bt = y; } }
          pxMaskCache = { key, A8, S, ox, oy, cx: (l + r + 1) / 2 - ox, cy: (t + bt + 1) / 2 - oy };
        }
        const c = pxMaskCache, mr = mk.getBoundingClientRect(), bl = mk.lastChild.getBoundingClientRect().top;
        const gx = mr.left - hr.left, gy = bl - hr.top;
        // Square: vertically on the mark's text box; horizontally midway between the two words, so both gaps match, with the glyph's ink moved to the square's centre.
        // The words' DOM boxes are used, not canvas measureText: canvas can't apply Fraunces' opsz/SOFT axes and overstated the ink of "Web" by up to 0.3em, pushing the mark toward "Brand".
        // In Fraunces Italic at these axes the ink of the last letter overhangs its box by ~0.01em and the first letter's ink starts at its box, so the box edges are the ink edges.
        const wr = gap.current.previousSibling.getBoundingClientRect(), br = gap.current.nextSibling.getBoundingClientRect();
        // The face slants 16°: measured along the slant, the left gap reads about 0.046em tighter than the right, so the centre moves 0.023em right.
        const mid = ((wr.right + F * 0.01) + br.left) / 2 + F * 0.023;
        // The glyph's ink centre sits about 0.04em right of its box centre (measured on the rendered face).
        const sh = pxShift.get(mk) || 0, shift = mid - (mr.left - sh + mr.width / 2 + F * 0.04);
        if (Math.abs(shift - sh) > 0.25) { mk.style.transform = 'translateX(' + shift + 'px)'; pxShift.set(mk, shift); }
        x0 = Math.round(((mid - hr.left) * dpr - tile / 2) / ps) * ps;
        y0 = Math.round((((mr.top + mr.bottom) / 2 - hr.top) * dpr - tile / 2) / ps) * ps;
        const cc0 = cell / dpr, raw = new Uint8Array(N * N);
        for (let cj = 0; cj < N; cj++) for (let ci = 0; ci < N; ci++) {
          const rx0 = Math.floor(x0 / dpr + ci * cc0 - gx + c.ox), ry0 = Math.floor(y0 / dpr + cj * cc0 - gy + c.oy), n = Math.max(1, Math.round(cc0));
          let cnt = 0;
          for (let y = ry0; y < ry0 + n; y++) for (let x = rx0; x < rx0 + n; x++) if (x >= 0 && y >= 0 && x < c.S && y < c.S && c.A8[y * c.S + x]) cnt++;
          raw[cj * N + ci] = cnt > n * n * 0.06 ? 1 : 0;
        }
        // Solid silhouette: grow 2 cells, fill the counters, shrink 1, so the pixels form one stepped blob around the glyph.
        const grow = (src, r, v) => { const o = new Uint8Array(N * N); for (let cj = 0; cj < N; cj++) for (let ci = 0; ci < N; ci++) { let hit = 0; for (let p2 = -r; p2 <= r && !hit; p2++) for (let q2 = -r; q2 <= r && !hit; q2++) { if (Math.abs(p2) + Math.abs(q2) > r + 0.5) continue; const y = cj + p2, x = ci + q2; const inside = y >= 0 && y < N && x >= 0 && x < N; if ((inside ? src[y * N + x] : 0) === v) hit = 1; } o[cj * N + ci] = v ? hit : (hit ? 0 : 1); } return o; };
        let g = grow(raw, 2, 1);
        const out = new Uint8Array(N * N), st = [];
        for (let k = 0; k < N; k++) st.push([k, 0], [k, N - 1], [0, k], [N - 1, k]);
        while (st.length) { const [x, y] = st.pop(); if (x < 0 || y < 0 || x >= N || y >= N) continue; const q = y * N + x; if (out[q] || g[q]) continue; out[q] = 1; st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
        for (let q = 0; q < N * N; q++) g[q] = out[q] ? 0 : 1;
        gm = null; // full square around the mark (the traced blob is kept below, switched off)
        // Row extents of the blob, so the closing band measures its distance from the blob's stepped edge, not from the square.
        if (gm) { gLo = new Int16Array(N).fill(-1); gHi = new Int16Array(N).fill(-1); gJ0 = N; gJ1 = -1;
        for (let cj = 0; cj < N; cj++) for (let ci = 0; ci < N; ci++) if (gm[cj * N + ci]) { if (gLo[cj] < 0) gLo[cj] = ci; gHi[cj] = ci; if (cj < gJ0) gJ0 = cj; if (cj > gJ1) gJ1 = cj; }
        for (let cj = gJ0 + 1; cj <= gJ1; cj++) if (gLo[cj] < 0) { gLo[cj] = gLo[cj - 1]; gHi[cj] = gHi[cj - 1]; } }
      }
      const iMin = Math.floor(-x0 / cell),
        iMax = Math.ceil((cv.width - x0) / cell),
        jMin = Math.floor(-y0 / cell),
        jMax = Math.ceil((cv.height - y0) / cell),
        jMaxV = Math.ceil((H * dpr - y0) / cell);
      // The band is sized to the frame (one screen), not the canvas: the spill rows below just continue it outward, as if the screen were taller.
      // Nothing is drawn past the bottom of the hero section, so the spill never covers what follows it.
      const mx = Math.max(1, -iMin, iMax - N),
        my = Math.max(1, -jMin, jMaxV - N),
        yLim = (sr.bottom - hr.top) * dpr;
      const A = 1 - e,
        r0 = 0.95 * A - 0.08 * e,
        r1 = r0 + 0.6 * A + 0.08 * e;
      const rects = Array.from({
        length: NK
      }, () => [[], [], [], []]);
      // keep-outs: children marked data-pixel-avoid push the band away. No cell sits under them, and the band's edge bends around them
      // with a soft, noisy falloff (about 3 cells), so the clearing reads as part of the shape, not a rectangle cut out of it.
      const pad = 0,
        avoid = Array.from(sticky.current.querySelectorAll('[data-pixel-avoid]')).map(el => {
          const b = el.getBoundingClientRect();
          return [(b.left - hr.left) * dpr - pad, (b.top - hr.top) * dpr - pad, (b.right - hr.left) * dpr + pad, (b.bottom - hr.top) * dpr + pad];
        });
      const push = (x, y, nz) => {
        let best = 0;
        for (const a of avoid) {
          const ddx = Math.max(a[0] - x, 0, x - a[2]),
            ddy = Math.max(a[1] - y, 0, y - a[3]),
            d = Math.hypot(ddx, ddy);
          if (d <= cell * 0.5) return 1;
          best = Math.max(best, 1 - d / (cell * (2.5 + 2 * nz)));
        }
        return best;
      };
      // Phones and tablets (hero under 1024px): at the very top of the page the band must not touch any text. The title spans almost the
      // whole width there, so the band's noisy edge would run into it. Every text block (eyebrow, the two words, subtitle, button, the
      // header's nav pill) gets a hard clear zone 8px out, with no cells at all. Over the first 8% of the scroll the cells drift back in,
      // so from there on the band behaves as before. Desktop keeps its layout: the band never reaches the text at that width.
      const quiet = hr.width < 1024 ? 1 - pxClamp(p / 0.08) : 0;
      let keep = null;
      if (quiet > 0) {
        const col = h1.current.parentElement, km = 8 * dpr, els = [];
        Array.from(h1.current.children).forEach(c => { if (c.contains(gap.current)) els.push(gap.current.previousSibling, gap.current.nextSibling); else els.push(c); });
        Array.from(col.children).forEach(c => { if (c !== h1.current) els.push(c); });
        const pill = document.querySelector('header > div'); if (pill) els.push(pill);
        keep = els.filter(Boolean).map(el => { const b = el.getBoundingClientRect(); return [(b.left - hr.left) * dpr - km, (b.top - hr.top) * dpr - km, (b.right - hr.left) * dpr + km, (b.bottom - hr.top) * dpr + km]; }).filter(k => k[2] > k[0] && k[3] > k[1]);
      }
      const cc = cell / dpr,
        GW = iMax - iMin,
        GH = jMax - jMin,
        G = new Int16Array(GW * GH).fill(-1),
        GK = new Int8Array(GW * GH);
      for (let j = jMin; j < jMax; j++) for (let i = iMin; i < iMax; i++) {
        if (y0 + (j + 1) * cell > yLim) continue;
        let dx = i < 0 ? -i : i >= N ? i - N + 1 : 0,
          dy = j < 0 ? -j : j >= N ? j - N + 1 : 0;
        if (gm && gJ1 >= 0) {
          dy = j < gJ0 ? gJ0 - j : j > gJ1 ? j - gJ1 : 0;
          const jr = Math.min(gJ1, Math.max(gJ0, j));
          dx = i < gLo[jr] ? gLo[jr] - i : i > gHi[jr] ? i - gHi[jr] : 0;
          if (dx === 0 && dy === 0 && !gm[j * N + i]) dx = 1;
        }
        const n2 = pxClamp((pxNoise(i / 2.6 + 90, j / 2.6 + 40, t * 0.3) - 0.5) * 2.2 + 0.5);
        let L,
          key = 0;
        if (dx === 0 && dy === 0) {
          if (e < 0.5 + 0.4 * pxHash(i, j, 7)) continue;
          L = n2;
        } else {
          const r = Math.max(dx / mx, dy / my),
            u = i * cc,
            v = j * cc;
          const n = pxClamp((0.65 * pxNoise(u / 240, v / 240, t * 0.1) + 0.35 * pxNoise(u / 85 + 31, v / 85 + 17, t * 0.16) - 0.5) * 2.2 + 0.5);
          let m = r + A * (n - 0.5) - r0;
          if (m <= 0 || r > r1 + 0.6 * A * (n - 0.5)) continue;
          L = pxMix(pxClamp(m * 3.2), n2, 0.25 + 0.75 * e);
          if (!mono) key = Math.round(pxClamp(Math.pow(pxClamp((r - r0) / Math.max(0.05, 1 - r0)), 0.7) + (pxNoise(u / 370 + 9, v / 370 + 3, t * 0.07) - 0.5) * 0.3) * (1 - e * 0.7) * (NK - 1));
        }
        if (keep && !(dx === 0 && dy === 0) && pxHash(i, j, 11) < quiet) {
          const inKeep = (cx, cy) => { for (const k of keep) if (cx < k[2] && cx + cell > k[0] && cy < k[3] && cy + cell > k[1]) return true; return false; };
          const cx = x0 + i * cell, cy = y0 + j * cell;
          // A cell cut off by the screen edge goes with the full cell beside it: if that one is cleared, no thin sliver is left on its own.
          const ex = cx < 0 ? cell : cx + cell > cv.width ? -cell : 0, ey = cy < 0 ? cell : cy + cell > cv.height ? -cell : 0;
          if (inKeep(cx, cy) || (ex && inKeep(cx + ex, cy)) || (ey && inKeep(cx, cy + ey))) continue;
        }
        let tone = L < 0.3 ? 0 : L < 0.58 ? 1 : L < 0.88 ? 2 : 3;
        // under text: a patchy mix of empty cells and the light checker step; around it solid tones step down through a soft, noisy margin
        if (tone && avoid.length && !(dx === 0 && dy === 0)) {
          const w = push(x0 + (i + 0.5) * cell, y0 + (j + 0.5) * cell, pxNoise(i / 3 + 70, j / 3, t * 0.2));
          if (w >= 1) {
            if (pxNoise(i / 2.5 + 20, j / 2.5 + 5, t * 0.15) < 0.5) continue;
            tone = 0;
          } else if (w > 0) tone = Math.min(tone, Math.floor((1 - w) * 3.2));
        }
        const g = (j - jMin) * GW + (i - iMin);
        G[g] = tone + (dx === 0 && dy === 0 ? 8 : 0);
        GK[g] = key;
      }
      for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) {
        const g = gy * GW + gx,
          v = G[g];
        if (v < 0) continue;
        if (v < 8) {
          let nb = 0;
          for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
            if (!ox && !oy) continue;
            const X = gx + ox,
              Y = gy + oy;
            if (X >= 0 && Y >= 0 && X < GW && Y < GH && G[Y * GW + X] >= 0) nb++;
          }
          if (nb < 3) continue;
        }
        rects[GK[g]][v & 7].push(x0 + (gx + iMin) * cell, y0 + (gy + jMin) * cell);
      }
      ctx.clearRect(0, 0, cv.width, cv.height);
      rects.forEach((rk, k) => [patterns[k], pxRgb(tones[k][0]), pxRgb(tones[k][1]), pxRgb(tones[k][2])].forEach((fill, b) => {
        const a = rk[b];
        if (!a.length) return;
        ctx.fillStyle = fill;
        ctx.beginPath();
        if (shape === 'circle') {
          const rr = cell * 0.46,
            hc = cell / 2;
          for (let q = 0; q < a.length; q += 2) {
            ctx.moveTo(a[q] + hc + rr, a[q + 1] + hc);
            ctx.arc(a[q] + hc, a[q + 1] + hc, rr, 0, 6.2832);
          }
        } else for (let q = 0; q < a.length; q += 2) ctx.rect(a[q], a[q + 1], cell, cell);
        ctx.fill();
      }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sticky.current);
    measureRef.current = measure;
    const io = new IntersectionObserver(es => {
      visible = es[0].isIntersecting;
    });
    io.observe(section.current);
    document.fonts && document.fonts.ready.then(measure);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [colorway, shape]);
  const [first, last] = name;
  return /*#__PURE__*/React.createElement("section", {
    ref: section,
    "aria-label": "Intro",
    style: {
      position: 'relative',
      height: length,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: sticky,
    style: {
      position: 'sticky',
      top: 0,
      // Full (large) viewport height: on iPhone Safari the pixels then run behind the floating bottom toolbar instead of stopping above it.
      height: '100lvh',
      // Clip sideways only: the canvas spills below the frame into the area behind Safari's bottom toolbar.
      overflowX: 'clip',
      overflowY: 'visible'
    }
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: canvas,
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: 'calc(100% + ' + PX_SPILL + 'px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%',
      display: 'grid',
      gridTemplateRows: 'minmax(0, 1fr)',
      justifyItems: 'center',
      padding: 'calc(var(--header-h) + var(--space-6)) var(--pad-x, var(--page-x)) var(--space-8)',
      boxSizing: 'border-box',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-5)',
      maxWidth: '100%'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    ref: h1,
    "aria-label": (eyebrow ? eyebrow + ', ' : '') + first + ' ' + (mark ? mark + ' ' : '') + last + (handle ? ', ' + handle : ''),
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: 'var(--font-name)',
      fontWeight: 400,
      fontStyle: 'var(--name-style)',
      fontVariationSettings: "'wght' var(--name-wght), var(--name-axes)",
      fontSize: 'calc(var(--fs-name) * ' + nameScale + ')',
      lineHeight: 0.8,
      letterSpacing: '-0.02em',
      userSelect: 'none'
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      marginBottom: 'var(--space-5)', // same as the gap under the name, so the pixel square sits evenly between the two
      fontFamily: 'var(--font-head)',
      fontStyle: 'normal',
      fontVariationSettings: 'normal',
      fontWeight: 'var(--fw-title)',
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2,
      letterSpacing: '-0.02em'
    }
  }, eyebrow), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'flex',
      alignItems: 'baseline',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("span", null, first), /*#__PURE__*/React.createElement("span", {
    ref: gap,
    style: mark ? {
      display: 'inline-flex',
      justifyContent: 'center',
      flex: 'none'
    } : {
      display: 'inline-block',
      flex: 'none',
      width: '0.2em',
      height: '0.6em'
    }
  }, mark ? /*#__PURE__*/React.createElement("span", { style: { position: 'relative', zIndex: 1 } }, /*#__PURE__*/React.createElement("span", null, mark), /*#__PURE__*/React.createElement("span", { "aria-hidden": "true", style: { display: 'inline-block', width: 0, height: 0 } })) : null), /*#__PURE__*/React.createElement("span", null, last === 'Mizrahi' ? /*#__PURE__*/React.createElement(React.Fragment, null, "Miz", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'var(--name-kern-zr)'
    }
  }, "rahi")) : last)), handle && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      alignSelf: 'flex-start',
      paddingLeft: 'calc(var(--fs-name) * 0.04)',
      marginTop: '0.12em',
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontVariationSettings: 'normal',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-handle)',
      lineHeight: 1.3,
      letterSpacing: '0.02em'
    }
  }, handle)), children))));
}
Object.assign(__ds_scope, { PixelHero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/PixelHero.jsx", error: String((e && e.message) || e) }); }

// components/content/Chapter.jsx
try { (() => {
function Chapter({
  id,
  label,
  title,
  children,
  aside,
  divider = true,
  style
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    "data-chapter": id,
    "aria-label": label,
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(var(--cols-2), minmax(0, 1fr))',
      gap: 'var(--space-3) var(--gutter)',
      alignItems: 'start',
      paddingTop: divider ? 'var(--chapter-rule-pad)' : 0,
      borderTop: divider ? 'var(--chapter-rule) solid var(--chapter-line, var(--border))' : 'none',
      scrollMarginTop: 'calc(var(--header-h) + 24px)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--cs-block-gap)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-head)',
      fontWeight: 'var(--fw-title)',
      fontSize: 'var(--fs-title)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
      textWrap: 'balance',
      maxWidth: '28ch'
    }
  }, title), aside), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      lineHeight: 'var(--lh-paragraph)',
      maxWidth: '46ch',
      textWrap: 'pretty',
      color: 'var(--chapter-body, var(--text-paragraph))',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.8em'
    }
  }, children));
}
Object.assign(__ds_scope, { Chapter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Chapter.jsx", error: String((e && e.message) || e) }); }

// components/content/GoalCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Compact design goal. Sits right under the paragraph it belongs to (inside the Chapter body). No numbers.
// layout 'row' (default): title, description under it; stack one per row.
// layout 'stack': same content for 3 across with repeat(var(--cols-3), 1fr); optional `label` on top (e.g. "Insight").
function GoalCard({
  title,
  children,
  layout = 'row',
  label,
  style,
  index,
  ...rest
}) {
  const titleS = {
    margin: 0,
    fontFamily: 'var(--font-head)',
    fontWeight: 'var(--fw-title)',
    fontSize: 'var(--fs-small)',
    lineHeight: 1.4,
    letterSpacing: '-0.005em',
    textWrap: 'balance'
  };
  const textS = {
    margin: 0,
    fontSize: 'var(--fs-caption)',
    lineHeight: 'var(--lh-paragraph)',
    color: 'var(--text-paragraph)',
    textWrap: 'pretty'
  };
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      boxSizing: 'border-box',
      padding: 'var(--goal-pad)',
      background: 'var(--surface-sunken)',
      color: 'var(--text-body)',
      borderRadius: 'var(--radius-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      ...style
    }
  }), layout === 'stack' && label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-label)',
      lineHeight: 1.4,
      color: 'var(--text-accent)',
      marginBottom: 'var(--space-2)'
    }
  }, label), /*#__PURE__*/React.createElement("h3", {
    style: titleS
  }, title), /*#__PURE__*/React.createElement("p", {
    style: textS
  }, children));
}
Object.assign(__ds_scope, { GoalCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/GoalCard.jsx", error: String((e && e.message) || e) }); }

// components/content/Icon.jsx
try { (() => {
function Icon({
  name,
  size = '1em',
  label,
  style
}) {
  return /*#__PURE__*/React.createElement("i", {
    className: 'iconoir-' + name,
    role: label ? 'img' : undefined,
    "aria-label": label,
    "aria-hidden": label ? undefined : 'true',
    style: {
      display: 'inline-flex',
      fontSize: size,
      lineHeight: 1,
      color: 'inherit',
      flexShrink: 0,
      ...style
    }
  });
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Icon.jsx", error: String((e && e.message) || e) }); }

// components/content/MediaSlot.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  paper: ['var(--surface-placeholder)', 'var(--paper-300)'],
  soft: ['var(--cherry-50)', 'var(--paper-200)'],
  dark: ['var(--paper-800)', 'var(--paper-700)']
};

// Case-study images are 3:2 or 4:5: any ratio passed in snaps to the matching orientation.
function mediaRatio(r) {
  const [a, b] = String(r || '3 / 2').split('/').map(parseFloat);
  return a && b && a < b ? '4 / 5' : '3 / 2';
}

// src: image or .mp4 loop. Without src: striped placeholder with its label.
// fit 'cover' crops to the frame; 'inset' sits the asset uncropped on the tinted surface with padding (website screenshots).
// Video player bar (controls): Pause / Play, sound toggle, Full screen, progress. Plays while on screen, muted until asked.
// Full screen opens the Lightbox through onZoom when given, otherwise the browser's native full screen.
const MS_BTN = {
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
  fontWeight: 'var(--fw-regular)',
  fontSize: 14,
  lineHeight: '20px',
  whiteSpace: 'nowrap',
  flex: 'none',
  textShadow: '0 1px 8px color-mix(in srgb, var(--paper-900) 40%, transparent)',
  cursor: 'pointer',
  transition: 'font-weight var(--dur-2) var(--ease-out)'
};
function MsCtl({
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
    onKeyDown: e => e.stopPropagation(),
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      ...MS_BTN,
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
function MediaSlot({
  label,
  title,
  caption,
  src,
  alt,
  poster,
  ratio = '3 / 2',
  tone = 'paper',
  fit = 'cover',
  playing = false,
  controls,
  hoverScale = false,
  fill = false,
  onZoom,
  zoomId,
  style
}) {
  const [bg, stripe] = TONES[tone] || TONES.paper;
  const [hover, setHover] = React.useState(false);
  const vid = React.useRef(null),
    frame = React.useRef(null),
    prog = React.useRef(null),
    userPaused = React.useRef(false);
  const [vPaused, setVPaused] = React.useState(true);
  const [vMuted, setVMuted] = React.useState(true);
  const [compact, setCompact] = React.useState(false);
  const dark = tone === 'dark';
  const isVid = src && /\.(mp4|webm)(\?|$)/.test(src);
  const player = isVid && (controls ?? true);
  const text = alt || caption || title || label;
  React.useEffect(() => {
    const el = vid.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!player) {
      if (playing && !reduced) el.play().catch(() => {});else el.pause();
      return;
    }
    const sync = () => setVPaused(el.paused);
    const tick = () => {
      if (prog.current && el.duration) prog.current.style.width = el.currentTime / el.duration * 100 + '%';
    };
    el.addEventListener('play', sync);
    el.addEventListener('pause', sync);
    el.addEventListener('timeupdate', tick);
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        if (!userPaused.current && !reduced) el.play().catch(() => {});
      } else el.pause();
    }, {
      threshold: 0.4
    });
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeEventListener('play', sync);
      el.removeEventListener('pause', sync);
      el.removeEventListener('timeupdate', tick);
    };
  }, [playing, src, player]);
  // Under 420px wide the bar drops its text labels and keeps the icons (aria-labels stay), so it never wraps.
  React.useEffect(() => {
    const el = frame.current;
    if (!player || !el) return;
    const ro = new ResizeObserver(([en]) => setCompact(en.contentRect.width < 420));
    ro.observe(el);
    return () => ro.disconnect();
  }, [player]);
  const togglePlay = () => {
    const el = vid.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  };
  const toggleSound = () => {
    const el = vid.current;
    if (!el) return;
    el.muted = !el.muted;
    setVMuted(el.muted);
    if (!el.muted && el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    }
  };
  const fullScreen = () => {
    const el = vid.current;
    if (!el) return;
    if (onZoom && frame.current) {
      el.pause();
      onZoom(frame.current);
      return;
    }
    const fs = el.requestFullscreen || el.webkitRequestFullscreen || el.webkitEnterFullscreen;
    if (fs) fs.call(el);
  };
  const zoom = player ? {
    role: 'group',
    'aria-label': text,
    'data-zoom-id': zoomId,
    onClick: toggleSound
  } : onZoom ? {
    role: 'button',
    tabIndex: 0,
    'aria-label': 'Enlarge' + (text ? ': ' + text : ''),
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
    'aria-label': text
  };
  const scaled = hoverScale || onZoom && hover;
  const inset = fit === 'inset';
  const mediaS = {
    position: 'absolute',
    inset: inset ? '8%' : 0,
    width: inset ? '84%' : '100%',
    height: inset ? '84%' : '100%',
    objectFit: inset ? 'contain' : 'cover',
    display: 'block',
    borderRadius: inset ? 'var(--radius-xs)' : 0
  };
  const chip = {
    fontFamily: 'var(--font-mono)',
    fontStyle: 'normal',
    fontSize: 12,
    lineHeight: 1.4,
    padding: '4px 8px',
    borderRadius: 'var(--radius-xs)'
  };
  const box = /*#__PURE__*/React.createElement("div", _extends({
    ref: frame
  }, zoom, {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-sm)',
      aspectRatio: fill ? undefined : mediaRatio(ratio),
      height: fill ? '100%' : undefined,
      background: bg,
      cursor: player ? 'pointer' : onZoom ? 'zoom-in' : undefined
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: src && !inset ? 'none' : 'repeating-linear-gradient(135deg, ' + stripe + ' 0 1.5px, transparent 1.5px 20px)',
      transform: scaled ? 'scale(var(--hover-scale-media))' : 'none',
      transition: 'transform var(--dur-3) var(--ease-out)'
    }
  }, src && (isVid ? /*#__PURE__*/React.createElement("video", {
    ref: vid,
    src: src,
    poster: poster,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "metadata",
    "aria-hidden": "true",
    style: mediaS
  }) : /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "",
    "aria-hidden": "true",
    style: mediaS
  }))), /*#__PURE__*/React.createElement("div", {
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
  }, !src && (label || title) && /*#__PURE__*/React.createElement("span", {
    style: {
      ...chip,
      minWidth: 0,
      textWrap: 'pretty',
      color: dark ? 'var(--paper-50)' : 'var(--text-muted)',
      background: dark ? 'var(--paper-900)' : 'var(--paper-50)'
    }
  }, label || title), (!src || isVid && !player) && /*#__PURE__*/React.createElement("span", {
    style: {
      ...chip,
      marginLeft: 'auto',
      flex: 'none',
      background: 'var(--paper-50)',
      color: 'var(--paper-900)',
      opacity: playing ? 1 : 0,
      transition: 'opacity var(--dur-1)'
    }
  }, "Loop playing")), onZoom && !player && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: 12,
      right: 12,
      display: 'grid',
      placeItems: 'center',
      width: 32,
      height: 32,
      borderRadius: 'var(--radius-pill)',
      background: 'color-mix(in srgb, var(--paper-900) 72%, transparent)',
      color: 'var(--paper-50)',
      opacity: hover ? 1 : 0,
      transition: 'opacity var(--dur-1) var(--ease-out)',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-expand",
    style: {
      fontSize: 16,
      fontStyle: 'normal',
      lineHeight: 1
    }
  })), player && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 96,
      background: 'linear-gradient(to top, color-mix(in srgb, var(--paper-900) 44%, transparent), transparent)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(MsCtl, {
    compact: compact,
    label: vPaused ? 'Play' : 'Pause',
    icon: vPaused ? 'play' : 'pause',
    onClick: togglePlay
  }, vPaused ? 'Play' : 'Pause'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: compact ? 16 : 24
    }
  }, /*#__PURE__*/React.createElement(MsCtl, {
    compact: compact,
    label: vMuted ? 'Muted, click for sound' : 'Sound on',
    icon: vMuted ? 'sound-off' : 'sound-high',
    onClick: toggleSound
  }, vMuted ? 'Muted, click for sound' : 'Sound on'), /*#__PURE__*/React.createElement(MsCtl, {
    compact: true,
    icon: "expand",
    onClick: fullScreen,
    label: "Full screen"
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
    ref: prog,
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      width: '0%',
      background: 'var(--paper-50)'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      boxShadow: 'inset 0 0 0 1px ' + (dark ? 'var(--line-inverse)' : 'var(--paper-100)'),
      pointerEvents: 'none'
    }
  }));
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
      gap: 2,
      fontSize: 'var(--fs-caption)',
      lineHeight: 1.4,
      textWrap: 'pretty'
    }
  }, title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: dark ? 'var(--text-inverse)' : 'var(--text-body)'
    }
  }, title), caption && /*#__PURE__*/React.createElement("span", {
    style: {
      color: dark ? 'var(--paper-400)' : 'var(--paper-600)'
    }
  }, caption)));
}
Object.assign(__ds_scope, { mediaRatio, MediaSlot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/MediaSlot.jsx", error: String((e && e.message) || e) }); }

// components/content/MetaRow.jsx
try { (() => {
// Character limits per field (see readme, Project details limits). Over-limit values log a warning; nothing is cut off.
const META_LIMITS = {
  Year: 9,
  Disciplines: 48,
  Context: 40,
  Role: 60,
  Team: 60
};
function MetaRow({
  items = [],
  style
}) {
  React.useEffect(() => {
    items.forEach(it => {
      const max = META_LIMITS[it.label];
      if (max && String(it.value).length > max) console.warn('MetaRow: "' + it.label + '" is ' + String(it.value).length + ' characters (limit ' + max + '). Shorten it in the source copy.');
    });
  }, [items]);
  return /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: 0,
      display: 'grid',
      gridTemplateColumns: 'repeat(var(--cols-meta), minmax(0, 1fr))',
      gap: 'var(--space-4) var(--gutter)',
      borderTop: '1px solid currentColor',
      paddingTop: 'var(--space-3)',
      ...style
    }
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.label,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--meta-label-gap)'
    }
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontSize: 'var(--fs-meta-label)',
      lineHeight: 1.4,
      letterSpacing: 'var(--tr-label)',
      textTransform: 'var(--font-mono-case)',
      color: 'var(--meta-label, var(--text-label))'
    }
  }, it.label), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-body)',
      lineHeight: 1.4,
      color: 'var(--text-value)',
      maxWidth: '40ch',
      textWrap: 'pretty'
    }
  }, it.value))));
}
Object.assign(__ds_scope, { META_LIMITS, MetaRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/MetaRow.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionLabel.jsx
try { (() => {
function SectionLabel({
  children,
  index,
  as = 'p',
  tone = 'muted',
  style
}) {
  const El = as;
  const color = tone === 'ink' ? 'var(--text-body)' : tone === 'inverse' ? 'var(--text-inverse-muted)' : tone === 'inherit' ? 'inherit' : 'var(--text-label)';
  return /*#__PURE__*/React.createElement(El, {
    style: {
      margin: 0,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontWeight: 'var(--fw-regular)',
      lineHeight: 1.4,
      color,
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontSize: 'var(--fs-label)',
      letterSpacing: 'var(--tr-label)',
      textTransform: 'var(--font-mono-case)',
      ...style
    }
  }, index != null && /*#__PURE__*/React.createElement("span", null, "(", String(index).padStart(2, '0'), ")"), /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { SectionLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionLabel.jsx", error: String((e && e.message) || e) }); }

// components/content/Tag.jsx
try { (() => {
const TONES = {
  outline: {
    border: '1px solid var(--border-strong)',
    background: 'transparent',
    color: 'var(--text-body)'
  },
  solid: {
    border: '1px solid var(--paper-900)',
    background: 'var(--paper-900)',
    color: 'var(--paper-50)'
  },
  accent: {
    border: '1px solid var(--cherry-400)',
    background: 'var(--cherry-400)',
    color: 'var(--paper-900)'
  },
  soft: {
    border: '1px solid transparent',
    background: 'var(--cherry-50)',
    color: 'var(--paper-900)'
  }
};
function Tag({
  children,
  tone = 'outline',
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: 28,
      padding: '0 12px',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontSize: 12,
      letterSpacing: 'var(--tr-label)',
      textTransform: 'var(--font-mono-case)',
      whiteSpace: 'nowrap',
      ...(TONES[tone] || TONES.outline),
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/Text.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Every text style on the site, by role. Sizes come from the breakpoint tokens, so one variant reads right at all five points.
const TX = {
  'hero-sub': {
    el: 'p',
    s: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-hero-sub)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
      fontWeight: 'var(--fw-regular)',
      textWrap: 'balance'
    }
  },
  'title-lg': {
    el: 'h2',
    s: {
      fontFamily: 'var(--font-head)',
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
      fontWeight: 'var(--fw-title)',
      textWrap: 'balance'
    }
  },
  title: {
    el: 'h2',
    s: {
      fontFamily: 'var(--font-head)',
      fontSize: 'var(--fs-title)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
      fontWeight: 'var(--fw-title)',
      textWrap: 'balance'
    }
  },
  subtitle: {
    el: 'h3',
    s: {
      fontFamily: 'var(--font-head)',
      fontSize: 'var(--fs-small)',
      lineHeight: 1.4,
      fontWeight: 'var(--fw-title)'
    }
  },
  body: {
    el: 'p',
    s: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: 'var(--lh-paragraph)',
      fontWeight: 'var(--fw-regular)',
      textWrap: 'pretty',
      maxWidth: '52ch'
    }
  },
  caption: {
    el: 'p',
    s: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-caption)',
      lineHeight: 1.4,
      fontWeight: 'var(--fw-regular)',
      textWrap: 'pretty'
    }
  },
  meta: {
    el: 'span',
    s: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      lineHeight: 1.4,
      fontWeight: 'var(--fw-regular)'
    }
  },
  label: {
    el: 'span',
    s: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-label)',
      lineHeight: 1.4,
      letterSpacing: 'var(--tr-label)',
      textTransform: 'var(--font-mono-case)',
      fontWeight: 'var(--fw-regular)'
    }
  }
};
const TX_TONES = {
  ink: 'var(--text-body)',
  value: 'var(--text-value)',
  paragraph: 'var(--text-paragraph)',
  label: 'var(--text-label)',
  muted: 'var(--text-muted)',
  subtle: 'var(--text-subtle)',
  accent: 'var(--text-accent)',
  inverse: 'var(--text-inverse)',
  'inverse-muted': 'var(--text-inverse-muted)',
  inherit: 'inherit'
};
const TX_DEFAULT_TONE = {
  body: 'paragraph',
  caption: 'paragraph',
  meta: 'muted',
  label: 'label'
};
function Text({
  variant = 'body',
  tone,
  as,
  children,
  style,
  ...rest
}) {
  const v = TX[variant] || TX.body;
  const El = as || v.el;
  return /*#__PURE__*/React.createElement(El, _extends({
    style: {
      margin: 0,
      fontStyle: 'normal',
      color: TX_TONES[tone || TX_DEFAULT_TONE[variant] || 'ink'],
      ...v.s,
      ...style
    }
  }, rest), children);
}

// Accent word inside a sentence (hero line): 500, cherry-600, upright.
function Emphasis({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("em", {
    style: {
      fontStyle: 'normal',
      fontWeight: 500,
      color: 'var(--text-accent)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Text, Emphasis });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Text.jsx", error: String((e && e.message) || e) }); }

// components/ds-loader.js
try { (() => {
// Loads design-system .jsx files in the browser (needs React + Babel standalone on the page).
// Usage: await loadDS('../components/', ['content/Tag', 'work/PlayTile']) -> window.DS
// Every `export function` / `export const` in a file lands on DS (e.g. Text and Emphasis).
window.loadDS = async function (base, paths) {
  const DS = window.DS = window.DS || {};
  for (const p of paths) {
    let src = await (await fetch(base + p + '.jsx', {
      cache: 'no-store'
    })).text();
    const names = [...src.matchAll(/export (?:function|const) (\w+)/g)].map(m => m[1]);
    if (!names.length) names.push(p.split('/').pop());
    src = src.replace(/^\s*import [^;]*;?\s*$/gm, '').replace(/export (function|const) /g, '$1 ');
    const deps = Object.keys(DS).filter(k => !names.includes(k) && /^[A-Za-z_$][\w$]*$/.test(k));
    const wrapped = 'DS.__out = (function(){' + (deps.length ? 'const {' + deps.join(',') + '} = DS;' : '') + src + '\nreturn {' + names.join(',') + '};})()';
    const code = Babel.transform(wrapped, {
      presets: ['react']
    }).code;
    new Function('React', 'DS', code)(React, DS);
    Object.assign(DS, DS.__out);
    delete DS.__out;
  }
  return DS;
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ds-loader.js", error: String((e && e.message) || e) }); }

// components/layout/Breakpoints.jsx
try { (() => {
// The five design points. Each range runs from its point up to the next one.
// Layout lives in the tokens (tokens/breakpoints.css); use this only for behavior JS has to decide.
const BP_ORDER = ['mobile', 'tablet', 'laptop', 'desktop', 'wide'];
const BP_POINTS = {
  mobile: 390,
  tablet: 768,
  laptop: 1024,
  desktop: 1440,
  wide: 1920
};
const BP_MIN = {
  mobile: 0,
  tablet: 768,
  laptop: 1024,
  desktop: 1440,
  wide: 1920
};
function bpAt(w) {
  let n = BP_ORDER[0];
  for (const k of BP_ORDER) if (w >= BP_MIN[k]) n = k;
  return n;
}
function useBreakpoint() {
  const [w, setW] = React.useState(() => typeof window === 'undefined' ? BP_POINTS.desktop : window.innerWidth);
  React.useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    on();
    return () => window.removeEventListener('resize', on);
  }, []);
  return {
    name: bpAt(w),
    width: w,
    up: k => w >= BP_MIN[k],
    down: k => w < BP_MIN[k]
  };
}
const Breakpoints = {
  order: BP_ORDER,
  points: BP_POINTS,
  min: BP_MIN,
  at: bpAt,
  use: useBreakpoint
};
Object.assign(__ds_scope, { Breakpoints });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Breakpoints.jsx", error: String((e && e.message) || e) }); }

// components/content/Lightbox.jsx
try { (() => {
const LB_DUR = 450;
const LB_EASE = 'cubic-bezier(0.22, 0.8, 0.24, 1)';
const LB_PAD = {
  mobile: 16,
  tablet: 32,
  laptop: 48,
  desktop: 64,
  wide: 96
};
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
function Lightbox({
  items = [],
  index = null,
  onClose,
  getOrigin
}) {
  const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [paused, setPaused] = React.useState(false);
  const [muted, setMuted] = React.useState(true);
  const [natural, setNatural] = React.useState(null);
  const videoRef = React.useRef(null);
  const [vp, setVp] = React.useState({
    w: window.innerWidth,
    h: window.innerHeight
  });
  const [phase, setPhase] = React.useState(null);
  const mediaRef = React.useRef(null);
  const closeRef = React.useRef(null);
  const returnFocus = React.useRef(null);
  const open = index != null;
  const mounted = phase != null && open;
  const item = items[index] || {};
  const bp = __ds_scope.Breakpoints.at(vp.w);
  const narrow = bp === 'mobile';
  // Real media: natural ratio, never cropped. Placeholders: snapped 3:2 / 4:5.
  const ratio = item.src ? natural || lbRatio(item.ratio || '3 / 2') : lbRatio(lbSnap(item.ratio));
  const isVideo = item.kind === 'video' || /\.(mp4|webm|mov)(\?|$)/i.test(item.src || '');
  const padX = LB_PAD[bp],
    top = narrow ? 64 : 80,
    bottom = narrow ? 128 : 112;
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
  const requestClose = () => {
    if (phase !== 'open') return;
    const t = originTransform();
    animate(t || (reduced ? 'none' : 'scale(0.94)'), t ? 1 : 0);
    setPhase('exit');
    setTimeout(() => onClose && onClose(), LB_DUR);
  };
  React.useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement;
      setPaused(false);
      setMuted(true);
      setNatural(null);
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
    "aria-label": caption ? 'Enlarged image: ' + caption : 'Enlarged image',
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
      background: 'color-mix(in srgb, var(--paper-900) 80%, transparent)',
      backdropFilter: 'blur(4px)',
      WebkitBackdropFilter: 'blur(4px)',
      cursor: 'zoom-out',
      ...fade
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: top,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 16,
      padding: '0 ' + (narrow ? 16 : 24) + 'px',
      pointerEvents: 'none',
      ...fade
    }
  }, isVideo && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      const v = videoRef.current;
      if (!v) return;
      if (v.paused) {
        v.play();
        setPaused(false);
      } else {
        v.pause();
        setPaused(true);
      }
    },
    style: btn
  }, paused ? 'Play' : 'Pause'), isVideo && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      const v = videoRef.current;
      if (v) v.muted = !muted;
      setMuted(!muted);
    },
    style: btn
  }, muted ? 'Sound on' : 'Sound off'), /*#__PURE__*/React.createElement("button", {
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
  }, item.src && isVideo ? /*#__PURE__*/React.createElement("video", {
    ref: videoRef,
    src: item.src,
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    "aria-label": caption || undefined,
    onLoadedMetadata: e => e.target.videoWidth && setNatural(e.target.videoWidth / e.target.videoHeight),
    onClick: e => e.stopPropagation(),
    style: {
      display: 'block',
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      borderRadius: 'var(--radius-sm)'
    }
  }) : item.src ? /*#__PURE__*/React.createElement("img", {
    src: item.src,
    alt: caption || '',
    onLoad: e => e.target.naturalWidth && setNatural(e.target.naturalWidth / e.target.naturalHeight),
    style: {
      display: 'block',
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      borderRadius: 'var(--radius-sm)'
    }
  }) : /*#__PURE__*/React.createElement(__ds_scope.MediaSlot, {
    label: item.label || item.title,
    ratio: item.ratio,
    tone: item.tone,
    fill: true,
    style: {
      height: '100%'
    }
  }), item.src && /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'inset 0 0 0 1px var(--paper-800)',
      pointerEvents: 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: x,
      width: w,
      top: y + h + 16,
      display: 'flex',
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
Object.assign(__ds_scope, { Lightbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Lightbox.jsx", error: String((e && e.message) || e) }); }

// components/navigation/ChapterIndex.jsx
try { (() => {
// Smooth-scroll to a chapter, leaving room for the sticky header (+ the tab strip at 390 / 768) and 24px of air.
function goTo(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  const css = getComputedStyle(document.documentElement);
  const header = parseFloat(css.getPropertyValue('--header-h')) || 56;
  const strip = window.innerWidth < 1024 ? 44 : 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - header - strip - 24,
    behavior: reduce ? 'auto' : 'smooth'
  });
  history.replaceState(null, '', '#' + id);
}
function SideItem({
  it,
  a,
  ink,
  idle
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: '#' + it.id,
    onClick: e => goTo(e, it.id),
    "aria-current": a ? 'true' : undefined,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onFocus: () => setH(true),
    onBlur: () => setH(false),
    style: {
      position: 'relative',
      alignSelf: 'flex-start',
      fontSize: 'var(--fs-small)',
      lineHeight: 1.3,
      color: a ? ink : idle,
      fontWeight: h ? 'var(--fw-hover)' : 'var(--fw-regular)',
      textDecoration: 'none',
      transition: 'color var(--dur-1), font-weight var(--dur-2) var(--ease-out)'
    }
  }, it.label);
}

// Top orientation (390 and 768): full-bleed tab strip right under the header. Label-type tabs, ink underline on the active one, hairline under the strip; the active tab scrolls into view.
function TopTabs({
  items,
  activeId,
  ink,
  idle,
  line,
  style
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const nav = ref.current,
      a = nav && nav.querySelector('[aria-current="true"]');
    if (!a) return;
    const l = a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2;
    nav.scrollTo({
      left: Math.max(0, l),
      behavior: 'smooth'
    });
  }, [activeId]);
  return /*#__PURE__*/React.createElement("nav", {
    ref: ref,
    "aria-label": "Chapters",
    style: {
      display: 'flex',
      overflowX: 'auto',
      scrollbarWidth: 'none',
      padding: '0 var(--pad-x)',
      boxShadow: 'inset 0 -1px 0 ' + line,
      ...style
    }
  }, items.map(it => {
    const a = it.id === activeId;
    return /*#__PURE__*/React.createElement("a", {
      key: it.id,
      href: '#' + it.id,
      onClick: e => goTo(e, it.id),
      "aria-current": a ? 'true' : undefined,
      style: {
        position: 'relative',
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        height: 44,
        padding: '0 12px',
        fontFamily: 'var(--font-body)',
        fontStyle: 'normal',
        fontSize: 12,
        letterSpacing: 'var(--tr-label)',
        textTransform: 'var(--font-mono-case)',
        lineHeight: 1,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        color: a ? ink : idle,
        fontWeight: a ? 'var(--fw-strong)' : 'var(--fw-regular)',
        transition: 'color var(--dur-1)'
      }
    }, it.label, /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 2,
        background: a ? ink : 'transparent',
        transition: 'background-color var(--dur-2) var(--ease-out)'
      }
    }));
  }));
}
function ChapterIndex({
  groups = [],
  activeId,
  orientation = 'side',
  tone = 'light',
  style
}) {
  const ink = tone === 'dark' ? 'var(--paper-50)' : 'var(--paper-900)';
  const muted = tone === 'dark' ? 'var(--paper-400)' : 'var(--text-muted)';
  const idle = tone === 'dark' ? 'var(--paper-500)' : 'var(--text-subtle)';
  if (orientation === 'top') return /*#__PURE__*/React.createElement(TopTabs, {
    items: groups.flatMap(g => g.items),
    activeId: activeId,
    ink: ink,
    idle: muted,
    line: tone === 'dark' ? 'var(--paper-800)' : 'var(--border)',
    style: style
  });
  return /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Chapters",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      ...style
    }
  }, groups.map((g, gi) => /*#__PURE__*/React.createElement("div", {
    key: gi,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, g.part && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontSize: 12,
      letterSpacing: 'var(--tr-label)',
      textTransform: 'var(--font-mono-case)',
      color: muted
    }
  }, g.part), g.items.map(it => /*#__PURE__*/React.createElement(SideItem, {
    key: it.id,
    it: it,
    a: it.id === activeId,
    ink: ink,
    idle: idle
  })))));
}
Object.assign(__ds_scope, { ChapterIndex });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/ChapterIndex.jsx", error: String((e && e.message) || e) }); }

// components/navigation/ProjectNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Previous / next project at the end of a case study. Both sides mirror each other exactly:
// label, then title with an outward arrow. Hover: title to --fw-hover (width reserved, nothing shifts), arrow nudges outward.
function PnSide({
  side,
  label,
  title,
  href,
  hovered
}) {
  const [hov, setH] = React.useState(false);
  const h = hov || hovered;
  const next = side === 'next';
  const arrow = /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'inline-block',
      fontWeight: 'var(--fw-regular)',
      transform: h ? 'translateX(calc(var(--hover-nudge) * ' + (next ? 1 : -1) + '))' : 'none',
      transition: 'transform var(--dur-2) var(--ease-out)'
    }
  }, next ? '→' : '←');
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    rel: next ? 'next' : 'prev',
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onFocus: () => setH(true),
    onBlur: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: next ? 'flex-end' : 'flex-start',
      textAlign: next ? 'right' : 'left',
      gap: 8,
      minWidth: 0,
      color: 'inherit',
      textDecoration: 'none',
      gridColumn: next ? 2 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontStyle: 'normal',
      fontSize: 'var(--fs-label)',
      letterSpacing: 'var(--tr-label)',
      textTransform: 'var(--font-mono-case)',
      color: 'var(--pn-muted, var(--text-muted))'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: 12,
      flexDirection: next ? 'row' : 'row',
      fontFamily: 'var(--font-head)',
      fontSize: 'var(--fs-title)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em'
    }
  }, !next && arrow, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-grid',
      justifyItems: next ? 'end' : 'start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      gridArea: '1 / 1',
      fontWeight: h ? 'var(--fw-hover)' : 'var(--fw-title)',
      transition: 'font-weight var(--dur-2) var(--ease-out)'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      gridArea: '1 / 1',
      fontWeight: 'var(--fw-hover)',
      visibility: 'hidden'
    }
  }, title)), next && arrow));
}
function ProjectNav({
  prev,
  next,
  prevLabel = 'Previous project',
  nextLabel = 'Next project',
  hovered,
  divider = true,
  style
}) {
  return /*#__PURE__*/React.createElement("nav", {
    "aria-label": "More projects",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: 'var(--gutter)',
      paddingTop: divider ? 'var(--space-4)' : 0,
      borderTop: divider ? '1px solid var(--pn-line, var(--border))' : 'none',
      ...style
    }
  }, prev && /*#__PURE__*/React.createElement(PnSide, _extends({
    side: "prev",
    label: prevLabel
  }, prev, {
    hovered: hovered === 'prev'
  })), next && /*#__PURE__*/React.createElement(PnSide, _extends({
    side: "next",
    label: nextLabel
  }, next, {
    hovered: hovered === 'next'
  })));
}
Object.assign(__ds_scope, { ProjectNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/ProjectNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function SiteFooter({
  email = 'cherrytabasco.bar@gmail.com',
  linkedin = 'https://www.linkedin.com/in/bar-mizrahi-y2k/',
  cvHref,
  name = 'Bar Mizrahi',
  background,
  style
}) {
  const [h, setH] = React.useState(false);
  const label = {
    fontFamily: 'var(--font-mono)',
    fontStyle: 'var(--font-mono-style)',
    fontSize: 'var(--fs-label)',
    letterSpacing: 'var(--tr-label)',
    textTransform: 'var(--font-mono-case)'
  };
  const at = email.indexOf('@');
  const lt = !!background;
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      position: 'relative',
      zIndex: 1,
      background: lt ? 'transparent' : 'var(--surface-inverse)',
      color: lt ? 'var(--paper-900)' : 'var(--text-inverse)',
      padding: 'var(--space-7) var(--pad-x) 0',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)',
      ...style
    }
  }, lt && /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: -1
    }
  }, background), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: 'mailto:' + email,
    "data-pixel-avoid": "",
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onFocus: () => setH(true),
    onBlur: () => setH(false),
    style: {
      color: lt ? 'var(--paper-900)' : 'var(--paper-50)',
      textDecoration: 'none',
      fontFamily: 'var(--font-head)',
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2,
      fontWeight: h ? 'var(--fw-hover)' : 'var(--fw-title)',
      transition: 'font-weight var(--dur-2) var(--ease-out)'
    }
  }, at > 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, email.slice(0, at + 1), /*#__PURE__*/React.createElement("wbr", null), email.slice(at + 1)) : email), /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Elsewhere",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px 24px'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TextLink, {
    href: linkedin,
    tone: lt ? undefined : 'inverse',
    external: true
  }, "LinkedIn"), cvHref ? /*#__PURE__*/React.createElement(__ds_scope.TextLink, {
    href: cvHref,
    tone: lt ? undefined : 'inverse'
  }, "CV") : /*#__PURE__*/React.createElement("span", {
    style: {
      ...label,
      color: lt ? 'var(--text-muted)' : 'var(--text-inverse-muted)'
    }
  }, "CV (coming soon)"))), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      fontFamily: 'var(--font-name)',
      fontStyle: 'var(--name-style)',
      fontVariationSettings: "'wght' var(--name-wght), var(--name-axes)",
      fontSize: '19vw',
      lineHeight: 0.72,
      letterSpacing: '-0.04em',
      marginBottom: '-0.06em',
      whiteSpace: 'nowrap',
      userSelect: 'none'
    }
  }, name.split(/(?<=z)(?=r)/).map((p, i, a) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      marginRight: i < a.length - 1 ? 'var(--name-kern-zr)' : undefined
    }
  }, p))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function NavItem({
  label,
  href,
  current,
  hovered,
  onClick
}) {
  const [hov, setH] = React.useState(false);
  const bold = hov || hovered || current;
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onClick: onClick,
    "aria-current": current ? 'page' : undefined,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onFocus: () => setH(true),
    onBlur: () => setH(false),
    style: {
      position: 'relative',
      display: 'inline-grid',
      alignItems: 'center',
      color: 'var(--paper-900)',
      textDecoration: 'none',
      fontFamily: 'var(--font-mono)',
      fontStyle: 'normal',
      fontSize: 'var(--fs-nav)',
      lineHeight: 1.2,
      letterSpacing: 'var(--tr-label)',
      textTransform: 'var(--font-mono-case)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      gridArea: '1 / 1',
      fontWeight: current ? 'var(--fw-hover)' : 'var(--fw-regular)',
      color: (hov || hovered) ? 'var(--text-accent)' : 'var(--paper-900)',
      transition: 'color var(--dur-3) var(--ease-out)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      gridArea: '1 / 1',
      fontWeight: 'var(--fw-hover)',
      visibility: 'hidden'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 'calc(var(--hit-y) * -1) 0'
    }
  }));
}

// Floating pills, no bar. Left: logo + links on a light pill.
// Header height --header-h; pill height --nav-pill-h (44 / 44 / 48 / 48 / 52); links --fs-nav.
function SiteHeader({
  current,
  hovered,
  links = [{
    label: 'Work',
    href: '#work'
  }, {
    label: 'Play',
    href: '#play'
  }, {
    label: 'About',
    href: '#about'
  }],
  homeHref = '#top',
  logo = '🍒',
  sticky = true,
  style
}) {
  const bp = __ds_scope.Breakpoints.use();
  const compact = bp.name === 'mobile';
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: sticky ? 'sticky' : 'relative',
      top: 0,
      zIndex: 20,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8,
      minHeight: 'var(--header-h)',
      padding: '0 var(--pad-x)',
      boxSizing: 'border-box',
      pointerEvents: 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: compact ? 20 : 'var(--nav-logo-gap)',
      height: 'var(--nav-pill-h)',
      padding: compact ? '0 18px 0 12px' : '0 28px 0 16px',
      borderRadius: 999,
      background: 'color-mix(in srgb, var(--paper-100) 88%, transparent)',
      backdropFilter: 'blur(var(--blur-nav)) saturate(1.2)',
      WebkitBackdropFilter: 'blur(var(--blur-nav)) saturate(1.2)',
      pointerEvents: 'auto',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: homeHref,
    "aria-label": "Bar Mizrahi, home",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
      fontSize: 24,
      lineHeight: 1,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, logo)), /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Main",
    style: {
      display: 'flex',
      gap: 'var(--nav-gap)'
    }
  }, links.map(l => /*#__PURE__*/React.createElement(NavItem, _extends({
    key: l.label
  }, l, {
    current: current === l.label,
    hovered: hovered === l.label
  }))))));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// components/work/PlayBoard.jsx
try { (() => {
// Playground pinboard: prints at their own ratio, slightly turned and offset; hover straightens one and shows its name on a paper label.
const SCATTER = [{
  r: -4,
  x: 1.5,
  y: 1
}, {
  r: 3,
  x: -1,
  y: -1
}, {
  r: -2,
  x: 0.5,
  y: 1.5
}, {
  r: 4,
  x: -0.5,
  y: -1
}, {
  r: 2,
  x: 1.5,
  y: 0.5
}, {
  r: -5,
  x: 0,
  y: -0.5
}];
const U = 'clamp(0px, 1vw, 14px)';
function Print({
  item,
  i,
  mediaRef,
  onOpen
}) {
  const [h, setH] = React.useState(false);
  const vid = React.useRef(null);
  const s = SCATTER[i % SCATTER.length];
  const ratio = item.ratio || item.media && item.media[0] && item.media[0].ratio || 'var(--ratio-portrait)';
  const isVid = item.cover && /\.mp4(\?|$)/.test(item.cover);
  React.useEffect(() => {
    const el = vid.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.volume = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) el.play().catch(() => {});else el.pause();
    }, {
      threshold: 0.4
    });
    io.observe(el);
    return () => io.disconnect();
  }, [item.cover]);
  const fill = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  };
  return /*#__PURE__*/React.createElement("a", {
    href: item.href || '#',
    onClick: onOpen ? e => {
      e.preventDefault();
      onOpen(i);
    } : undefined,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onFocus: () => setH(true),
    onBlur: () => setH(false),
    "aria-label": item.title,
    style: {
      position: 'relative',
      zIndex: h ? 5 : 1,
      display: 'block',
      textDecoration: 'none',
      color: 'var(--paper-900)',
      transform: `translate(calc(${s.x} * ${U}), calc(${s.y} * ${U})) rotate(${h ? 0 : s.r}deg)`,
      transition: 'transform var(--dur-2) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: mediaRef,
    style: {
      borderRadius: 'var(--radius-sm)',
      boxShadow: h ? 'var(--shadow-lift)' : 'var(--shadow-rest)',
      transform: h ? 'scale(var(--hover-scale-tile))' : 'none',
      transition: 'transform var(--dur-2) var(--ease-out), box-shadow var(--dur-1) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-sm)',
      aspectRatio: ratio,
      background: 'var(--cherry-50)'
    }
  }, item.cover && (isVid ? /*#__PURE__*/React.createElement("video", {
    ref: vid,
    src: item.cover,
    "aria-hidden": "true",
    muted: true,
    loop: true,
    playsInline: true,
    preload: "metadata",
    style: fill
  }) : /*#__PURE__*/React.createElement("img", {
    src: item.cover,
    alt: "",
    "aria-hidden": "true",
    style: fill
  })), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      boxShadow: 'inset 0 0 0 1px var(--paper-100)',
      pointerEvents: 'none'
    }
  }))), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: 'calc(100% + 12px)',
      left: 0,
      maxWidth: '100%',
      boxSizing: 'border-box',
      padding: '8px 16px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--surface-page)',
      boxShadow: 'var(--shadow-rest), inset 0 0 0 1px var(--paper-100)',
      fontFamily: 'var(--font-head)',
      fontWeight: 'var(--fw-title)',
      fontSize: 16,
      lineHeight: 1.3,
      opacity: h ? 1 : 0,
      transform: h ? 'none' : 'translateY(-8px)',
      transition: 'opacity var(--dur-1) var(--ease-out), transform var(--dur-2) var(--ease-out)',
      pointerEvents: 'none'
    }
  }, item.title));
}
function PlayBoard({
  items = [],
  onOpen,
  mediaRefs,
  style
}) {
  const bp = __ds_scope.Breakpoints.use();
  const c = bp.name === 'mobile' ? 2 : 3;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${c}, minmax(0, 1fr))`,
      gap: `clamp(32px, ${c === 2 ? 8 : 4}vw, 72px) clamp(24px, 5vw, 88px)`,
      alignItems: 'center',
      padding: 'clamp(16px, 2vw, 32px) clamp(0px, 2vw, 32px) 72px',
      ...style
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement(Print, {
    key: it.title + i,
    item: it,
    i: i,
    mediaRef: mediaRefs && mediaRefs[i],
    onOpen: onOpen
  })));
}
Object.assign(__ds_scope, { PlayBoard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/work/PlayBoard.jsx", error: String((e && e.message) || e) }); }

// components/work/PlayTile.jsx
try { (() => {
// Playground tile: 4:5 thumbnail (image or muted loop, striped placeholder until supplied), title, then tags as one dot-separated line (hidden at 390).
function PlayTile({
  title,
  tag,
  line,
  href = '#',
  label,
  cover,
  onOpen,
  mediaRef,
  style
}) {
  const bp = __ds_scope.Breakpoints.use();
  const [h, setH] = React.useState(false);
  const [ht, setHt] = React.useState(false);
  const [m, setM] = React.useState({
    x: 0,
    y: 0
  });
  const vid = React.useRef(null);
  const isVid = cover && /\.mp4(\?|$)/.test(cover);
  React.useEffect(() => {
    const el = vid.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.volume = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) el.play().catch(() => {});else el.pause();
    }, {
      threshold: 0.4
    });
    io.observe(el);
    return () => io.disconnect();
  }, [cover]);
  const onMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    setM({
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5
    });
  };
  const shadow = h ? Math.round(-m.x * 24) + 'px ' + Math.round(24 - m.y * 16) + 'px 40px -24px color-mix(in srgb, var(--paper-900) 28%, transparent)' : 'var(--shadow-rest)';
  const tagLine = (tag || '').split(',').map(s => s.trim()).filter(Boolean).join(' · ');
  const alt = label || title + ': thumbnail';
  const fill = {
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  };
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onClick: onOpen ? e => {
      e.preventDefault();
      onOpen();
    } : undefined,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setM({
        x: 0,
        y: 0
      });
    },
    onMouseMove: onMove,
    onFocus: () => setH(true),
    onBlur: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      textDecoration: 'none',
      color: 'var(--paper-900)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: mediaRef,
    style: {
      borderRadius: 'var(--radius-sm)',
      boxShadow: shadow,
      transform: h ? 'scale(var(--hover-scale-tile))' : 'none',
      transition: 'transform var(--dur-2) var(--ease-out), box-shadow var(--dur-1) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "img",
    "aria-label": alt,
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-sm)',
      aspectRatio: 'var(--ratio-portrait)',
      background: 'var(--cherry-50)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'repeating-linear-gradient(135deg, var(--paper-200) 0 1.5px, transparent 1.5px 20px)'
    }
  }), !cover && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 16,
      bottom: 16,
      maxWidth: 'calc(100% - 32px)',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontSize: 12,
      lineHeight: 1.4,
      color: 'var(--text-muted)',
      background: 'var(--paper-50)',
      padding: '4px 8px',
      borderRadius: 'var(--radius-xs)'
    }
  }, alt), cover && (isVid ? /*#__PURE__*/React.createElement("video", {
    ref: vid,
    src: cover,
    "aria-hidden": "true",
    muted: true,
    loop: true,
    playsInline: true,
    preload: "metadata",
    style: fill
  }) : /*#__PURE__*/React.createElement("img", {
    src: cover,
    alt: "",
    "aria-hidden": "true",
    style: fill
  })), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 2,
      borderRadius: 'inherit',
      boxShadow: 'inset 0 0 0 1px var(--paper-100)',
      pointerEvents: 'none'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setHt(true),
    onMouseLeave: () => setHt(false),
    style: {
      fontFamily: 'var(--font-head)',
      fontWeight: ht ? 'var(--fw-hover)' : 'var(--fw-title)',
      fontSize: 16,
      lineHeight: 1.4,
      transition: 'font-weight var(--dur-2) var(--ease-out)'
    }
  }, title), line && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-small)',
      lineHeight: 1.4
    }
  }, line), tagLine && bp.name !== 'mobile' && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontStyle: 'normal',
      fontSize: 12,
      lineHeight: 1.4,
      color: 'var(--text-muted)'
    }
  }, tagLine)));
}
Object.assign(__ds_scope, { PlayTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/work/PlayTile.jsx", error: String((e && e.message) || e) }); }

// components/work/PlayViewer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Playground project view. Grows out of the clicked tile to fill the viewport.
// layout: 'stack' (one column) · 'split' (text in a side column, media grid) · 'rail' (horizontal media row). Arrow keys switch projects.
const PV_EASE = 'cubic-bezier(0.22, 0.8, 0.24, 1)';
const PV_DUR = 520;
const pvMono = {
  fontFamily: 'var(--font-mono)',
  fontStyle: 'var(--font-mono-style)',
  fontSize: 12,
  color: 'var(--text-muted)'
};

// Window padding per breakpoint (matches Lightbox). Mobile stays full screen.
const PV_PAD = {
  mobile: 0,
  tablet: 32,
  laptop: 48,
  desktop: 64,
  wide: 96
};
function pvClip(el, P = 0) {
  if (!el) return 'inset(50% 50% 50% 50% round 8px)';
  const r = el.getBoundingClientRect(),
    W = window.innerWidth - 2 * P,
    H = window.innerHeight - 2 * P;
  return 'inset(' + (r.top - P) + 'px ' + (W - (r.right - P)) + 'px ' + (H - (r.bottom - P)) + 'px ' + (r.left - P) + 'px round 8px)';
}

// metaPosition 'title' (default): tags · year under the title. 'below': only the year under the title, tags under the description.
function PvText({
  item,
  metaPosition = 'title'
}) {
  const bp = __ds_scope.Breakpoints.use();
  const row = bp.up('laptop');
  const meta = (item.tag || '').split(',').map(t => t.trim()).filter(Boolean).join(' · ');
  const inline = metaPosition === 'below-inline' && !!item.text; // tags + year together under the description, smaller
  const below = (metaPosition === 'below' || inline) && !!item.text;
  const metaS = {
    fontFamily: 'var(--font-body)',
    fontStyle: 'normal',
    fontSize: 12,
    lineHeight: 1.4,
    color: 'var(--text-muted)'
  };
  const titleMeta = below ? null : meta;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: row ? 'row' : 'column',
      alignItems: row ? 'stretch' : 'flex-start',
      gap: row ? 32 : 12,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      flex: '0 1 auto',
      maxWidth: row ? '45%' : 'none',
      minWidth: 0,
      justifyContent: below && !inline && row ? 'space-between' : undefined
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-head)',
      fontWeight: 'var(--fw-title)',
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em'
    }
  }, item.title), (titleMeta || item.year && !inline) && /*#__PURE__*/React.createElement("span", {
    style: {
      ...metaS,
      ...(below ? {
        fontSize: 'var(--fs-meta-label)',
        color: 'var(--text-label)'
      } : {}),
      display: 'flex',
      flexWrap: 'wrap',
      gap: '4px 16px'
    }
  }, titleMeta && /*#__PURE__*/React.createElement("span", null, titleMeta), item.year && !inline && /*#__PURE__*/React.createElement("span", null, item.year))), row && item.text && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 1,
      flex: 'none',
      background: 'var(--border)'
    }
  }), item.text && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      paddingTop: row ? 4 : 0,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 'var(--lh-paragraph)',
      color: 'var(--text-paragraph)',
      maxWidth: '80ch',
      textWrap: 'pretty'
    }
  }, item.text), below && !inline && meta && /*#__PURE__*/React.createElement("span", {
    style: {
      ...metaS,
      fontSize: 'var(--fs-meta-label)',
      color: 'var(--text-label)',
      marginTop: row ? 'auto' : undefined
    }
  }, meta), inline && (meta || item.year) && /*#__PURE__*/React.createElement("span", {
    style: {
      ...metaS,
      fontSize: 'var(--fs-label)',
      color: 'var(--text-label)',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '4px 16px'
    }
  }, meta && /*#__PURE__*/React.createElement("span", null, meta), item.year && /*#__PURE__*/React.createElement("span", null, item.year))));
}

// Real stills and loops open full screen in the Lightbox, the same way case-study images do.
// Click (or Enter) anywhere on a still or loop; videos with controls get an Enlarge pill so their controls stay usable.
function PvMedia({
  item,
  m,
  i,
  fill,
  onZoom
}) {
  const [hov, setHov] = React.useState(false);
  if (m.src) {
    const box = {
      width: '100%',
      aspectRatio: fill ? undefined : m.ratio,
      height: fill ? '100%' : undefined,
      objectFit: 'cover',
      display: 'block',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-placeholder)'
    };
    const alt = item.title + ': ' + (m.kind === 'loop' ? 'loop' : 'still ' + (i + 1));
    const media = m.kind === 'loop' ? /*#__PURE__*/React.createElement("video", {
      ref: el => {
        if (el && !el.dataset.m) {
          el.dataset.m = 1;
          el.muted = true;
          el.defaultMuted = true;
          if (!m.controls) el.volume = 0;
        }
      },
      src: m.src,
      autoPlay: true,
      muted: true,
      loop: true,
      playsInline: true,
      controls: !!m.controls,
      "aria-label": alt,
      style: box
    }) : /*#__PURE__*/React.createElement("img", {
      src: m.src,
      alt: alt,
      style: box
    });
    if (!onZoom) return media;
    const whole = !m.controls;
    const zoomProps = {
      role: 'button',
      tabIndex: 0,
      'aria-label': 'Enlarge: ' + alt,
      onClick: () => onZoom(i),
      onKeyDown: e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onZoom(i);
        }
      }
    };
    return /*#__PURE__*/React.createElement("div", _extends({
      "data-pv-zoom": i
    }, whole ? zoomProps : {}, {
      onMouseEnter: () => setHov(true),
      onMouseLeave: () => setHov(false),
      style: {
        position: 'relative',
        height: fill ? '100%' : undefined,
        cursor: whole ? 'zoom-in' : undefined,
        borderRadius: 'var(--radius-sm)'
      }
    }), media, /*#__PURE__*/React.createElement("button", {
      type: "button",
      tabIndex: whole ? -1 : 0,
      "aria-hidden": whole || undefined,
      "aria-label": whole ? undefined : 'Full screen: ' + alt,
      onClick: e => {
        e.stopPropagation();
        onZoom(i);
      },
      style: {
        position: 'absolute',
        top: 12,
        right: 12,
        appearance: 'none',
        border: 0,
        margin: 0,
        padding: 0,
        cursor: 'zoom-in',
        display: 'grid',
        placeItems: 'center',
        width: 32,
        height: 32,
        borderRadius: 'var(--radius-pill)',
        background: 'color-mix(in srgb, var(--paper-900) 72%, transparent)',
        color: 'var(--paper-50)',
        opacity: hov || !whole ? 1 : 0,
        transition: 'opacity var(--dur-1) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: "iconoir-expand",
      "aria-hidden": "true",
      style: {
        fontSize: 16,
        fontStyle: 'normal',
        lineHeight: 1
      }
    })));
  }
  return /*#__PURE__*/React.createElement(__ds_scope.MediaSlot, {
    label: item.title + ': ' + (m.kind === 'loop' ? 'loop' : 'still ' + (i + 1)),
    ratio: m.ratio,
    tone: "soft",
    playing: m.kind === 'loop',
    fill: fill
  });
}
function PlayViewer({
  items = [],
  index = null,
  onIndex,
  onClose,
  getOrigin,
  layout: layoutProp,
  metaPosition = 'below-inline',
  textTop = true,
  arrowsAlign = 'center'
}) {
  const bp = __ds_scope.Breakpoints.use();
  const layout = layoutProp || (bp.up('laptop') ? 'rail' : 'stack'); // default: rail from 1024, stack at 768 and under
  const narrow = bp.down('laptop');
  const P = PV_PAD[bp.name] || 0,
    windowed = P > 0,
    R = windowed ? 12 : 0;
  const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [shown, setShown] = React.useState(null);
  const [phase, setPhase] = React.useState(null);
  const [zoom, setZoom] = React.useState(null);
  const panel = React.useRef(null),
    scroller = React.useRef(null),
    closeRef = React.useRef(null),
    returnFocus = React.useRef(null);
  const open = index != null;

  // Same zoom as Lightbox: the window scales out of the clicked tile, cropped to the tile's shape.
  const from = i => {
    if (reduced) return null;
    const el = getOrigin && getOrigin(i);
    if (!el) return null;
    const r = el.getBoundingClientRect(),
      H = window.innerHeight;
    if (!r.width || r.bottom < 0 || r.top > H) return null;
    const w = window.innerWidth - 2 * P,
      h = H - 2 * P,
      k = r.width / w;
    return {
      t: 'translate(' + (r.left - P) + 'px, ' + (r.top - P) + 'px) scale(' + k + ')',
      c: 'inset(0px 0px ' + Math.max(0, h - r.height / k) + 'px 0px round ' + 8 / k + 'px)'
    };
  };
  const set = (o, anim) => {
    const m = panel.current;
    if (!m) return;
    m.style.transition = anim ? ['transform', 'clip-path', 'opacity'].map(p => p + ' ' + PV_DUR + 'ms ' + PV_EASE).join(', ') : 'none';
    m.style.transform = o ? o.t : o === false || reduced ? 'none' : 'scale(0.94)';
    m.style.clipPath = o ? o.c : 'inset(0px round ' + R + 'px)';
    m.style.opacity = o || o === false ? 1 : 0;
    if (!anim) m.getBoundingClientRect();
  };
  React.useEffect(() => {
    if (!open) return;
    if (shown == null) {
      returnFocus.current = document.activeElement;
      setShown(index);
      setPhase('enter');
    } else {
      setZoom(null);
      setShown(index);
      if (scroller.current) scroller.current.scrollTo({
        top: 0,
        left: 0
      });
    }
  }, [index]);
  React.useLayoutEffect(() => {
    if (phase !== 'enter') return;
    set(from(shown), false);
    const raf = requestAnimationFrame(() => {
      set(false, true);
      setPhase('open');
    });
    return () => cancelAnimationFrame(raf);
  }, [phase]);
  const close = React.useCallback(() => {
    if (phase !== 'open') return;
    set(from(shown), true);
    setPhase('exit');
    setTimeout(() => {
      setShown(null);
      setPhase(null);
      onClose && onClose();
    }, PV_DUR);
  }, [phase, shown, getOrigin, onClose, P]);
  React.useEffect(() => {
    if (phase === 'open') set(false, false);
  }, [P]);
  React.useEffect(() => {
    if (shown == null) return;
    const d = document.documentElement,
      prev = d.style.overflow;
    d.style.overflow = 'hidden';
    return () => {
      d.style.overflow = prev;
      const f = returnFocus.current;
      if (f && f.focus) f.focus({
        preventScroll: true
      });
    };
  }, [shown == null]);
  React.useEffect(() => {
    if (shown == null) return;
    if (phase === 'open' && closeRef.current) closeRef.current.focus({
      preventScroll: true
    });
    const key = e => {
      if (zoom != null) return; // Lightbox on top handles Esc
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
      if (e.key === 'ArrowRight') onIndex && onIndex((shown + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex && onIndex((shown - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [shown, phase, close, items.length, zoom]);
  const [railEnds, setRailEnds] = React.useState({
    start: true,
    end: false
  });
  React.useEffect(() => {
    const el = scroller.current;
    if (el) {
      el.scrollLeft = 0;
      setRailEnds({
        start: true,
        end: el.scrollWidth <= el.clientWidth + 2
      });
    }
  }, [shown, phase]);
  if (shown == null) return null;
  const item = items[shown],
    media = item.media || [];
  const vis = phase === 'open';
  const fade = {
    opacity: vis ? 1 : 0,
    transition: 'opacity ' + PV_DUR + 'ms ' + PV_EASE
  };
  const inner = {
    mobile: 24,
    tablet: 32,
    laptop: 40,
    desktop: 48,
    wide: 56
  }[bp.name] || 48; // window inner padding: top, bottom and sides
  const pad = inner + 'px';
  const btn = {
    fontFamily: 'var(--font-mono)',
    fontStyle: 'normal',
    fontSize: 12,
    letterSpacing: 'var(--tr-label)',
    textTransform: 'var(--font-mono-case)',
    appearance: 'none',
    margin: 0,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 44,
    minWidth: 44,
    padding: '0 16px',
    boxSizing: 'border-box',
    borderRadius: 'var(--radius-pill)',
    border: '1px solid var(--paper-300)',
    background: 'var(--paper-50)',
    color: 'var(--paper-900)',
    transition: 'background-color var(--dur-1) var(--ease-out), border-color var(--dur-1) var(--ease-out)'
  };
  const btnHover = {
    onMouseEnter: e => {
      e.currentTarget.style.background = 'var(--paper-100)';
      e.currentTarget.style.borderColor = 'var(--paper-900)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.background = 'var(--paper-50)';
      e.currentTarget.style.borderColor = 'var(--paper-300)';
    }
  };
  const arrows = items.length > 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": "Previous project",
    onClick: () => onIndex && onIndex((shown - 1 + items.length) % items.length)
  }, btnHover, {
    style: {
      ...btn,
      padding: 0,
      width: 44
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: 16,
      lineHeight: 1,
      fontStyle: 'normal'
    }
  }, "\u2190")), /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": "Next project",
    onClick: () => onIndex && onIndex((shown + 1) % items.length)
  }, btnHover, {
    style: {
      ...btn,
      padding: 0,
      width: 44
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: 16,
      lineHeight: 1,
      fontStyle: 'normal'
    }
  }, "\u2192")));
  // Footer (textTop): light ← → buttons that scroll the image rail one image at a time (not projects). Centered under the rail.
  const railStep = dir => {
    const el = scroller.current;
    if (!el) return;
    const kids = Array.from(el.children),
      x = el.scrollLeft,
      pl = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const offs = kids.map(k => k.offsetLeft - pl);
    const target = dir > 0 ? offs.find(o => o > x + 4) : [...offs].reverse().find(o => o < x - 4);
    el.scrollTo({
      left: target == null ? dir > 0 ? el.scrollWidth : 0 : target,
      behavior: reduced ? 'auto' : 'smooth'
    });
  };
  const onRailScroll = e => {
    const el = e.currentTarget;
    const st = el.scrollLeft <= 2,
      en = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    if (st !== railEnds.start || en !== railEnds.end) setRailEnds({
      start: st,
      end: en
    });
  };
  const railBtn = (d, label, glyph, off) => /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    disabled: off,
    onClick: () => railStep(d)
  }, off ? {} : btnHover, {
    style: {
      ...btn,
      padding: 0,
      width: 44,
      opacity: off ? 0.4 : 1,
      cursor: off ? 'default' : 'pointer'
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: 16,
      lineHeight: 1,
      fontStyle: 'normal'
    }
  }, glyph));
  const footerNav = media.length > 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flex: 'none'
    }
  }, railBtn(-1, 'Previous image', '←', railEnds.start), railBtn(1, 'Next image', '→', railEnds.end));
  // textTop (default, rail only) puts title + description in the top bar beside ×, and the ← → buttons under the media.
  const top = textTop && layout === 'rail';
  let body;
  if (layout === 'split') {
    body = /*#__PURE__*/React.createElement("div", {
      ref: scroller,
      style: {
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        display: 'grid',
        gridTemplateColumns: narrow ? 'minmax(0, 1fr)' : 'minmax(0, 320px) minmax(0, 1fr)',
        gap: 'var(--space-6) var(--gutter)',
        padding: '0 ' + pad + ' var(--space-8)',
        alignItems: 'start'
      }
    }, /*#__PURE__*/React.createElement("aside", {
      style: {
        position: narrow ? 'static' : 'sticky',
        top: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-6)'
      }
    }, /*#__PURE__*/React.createElement(PvText, {
      item: item,
      metaPosition: metaPosition
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        columnCount: bp.name === 'mobile' ? 1 : 2,
        columnGap: 'var(--gutter)'
      }
    }, media.map((m, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        breakInside: 'avoid',
        marginBottom: 'var(--gutter)'
      }
    }, /*#__PURE__*/React.createElement(PvMedia, {
      item: item,
      m: m,
      i: i,
      onZoom: setZoom
    })))));
  } else if (layout === 'rail') {
    // Rail fills whatever height is left after the text, so the window never scrolls vertically.
    body = /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: top ? pad : 'var(--space-6)',
        paddingBottom: pad,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      ref: scroller,
      onScroll: onRailScroll,
      style: {
        flex: '1 1 0',
        minHeight: 160,
        display: 'flex',
        justifyContent: media.length === 1 ? 'safe center' : 'flex-start',
        gap: 'var(--gutter)',
        overflowX: 'auto',
        overflowY: 'hidden',
        scrollSnapType: 'x mandatory',
        padding: '0 ' + pad,
        scrollPaddingInline: pad,
        scrollbarWidth: 'none'
      }
    }, media.map((m, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        flex: 'none',
        height: '100%',
        aspectRatio: m.ratio,
        maxWidth: 'calc(100vw - ' + 2 * (P + inner) + 'px)',
        scrollSnapAlign: 'start'
      }
    }, /*#__PURE__*/React.createElement(PvMedia, {
      item: item,
      m: m,
      i: i,
      fill: true,
      onZoom: setZoom
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 ' + pad,
        flex: 'none',
        display: top ? 'flex' : undefined,
        justifyContent: top ? 'center' : undefined
      }
    }, top ? footerNav : /*#__PURE__*/React.createElement(PvText, {
      item: item,
      metaPosition: metaPosition
    })));
  } else {
    body = /*#__PURE__*/React.createElement("div", {
      ref: scroller,
      style: {
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        padding: '0 ' + pad + ' var(--space-8)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 880,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-6)'
      }
    }, /*#__PURE__*/React.createElement(PvText, {
      item: item,
      metaPosition: metaPosition
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: bp.name === 'mobile' ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
        gap: 'var(--gutter)',
        alignItems: 'start'
      }
    }, media.map((m, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        gridColumn: bp.name !== 'mobile' && (i === 0 || m.ratio === '3 / 2') ? '1 / -1' : 'auto'
      }
    }, /*#__PURE__*/React.createElement(PvMedia, {
      item: item,
      m: m,
      i: i,
      onZoom: setZoom
    }))))));
  }
  return /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    "aria-label": item.title,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 60
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    onClick: close,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'color-mix(in srgb, var(--paper-900) 80%, transparent)',
      backdropFilter: 'blur(4px)',
      WebkitBackdropFilter: 'blur(4px)',
      cursor: 'zoom-out',
      ...fade
    }
  }), /*#__PURE__*/React.createElement("div", {
    ref: panel,
    style: {
      position: 'absolute',
      inset: P,
      transformOrigin: '0 0',
      willChange: 'transform',
      background: 'var(--surface-page)',
      color: 'var(--text-body)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: top ? 'flex-start' : 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-5)',
      padding: pad + ' ' + pad + ' ' + pad,
      boxSizing: 'border-box',
      ...fade
    }
  }, top ? /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(PvText, {
    item: item,
    metaPosition: metaPosition
  })) : arrows || /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("button", _extends({
    ref: closeRef,
    type: "button",
    "aria-label": "Close",
    onClick: close
  }, btnHover, {
    style: {
      ...btn,
      padding: 0,
      width: 44
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: 20,
      lineHeight: 1
    }
  }, "\xD7"))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...fade,
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column'
    }
  }, body)), /*#__PURE__*/React.createElement(__ds_scope.Lightbox, {
    items: media.map(m => ({
      src: m.src,
      kind: m.kind === 'loop' ? 'video' : 'image',
      ratio: m.ratio,
      title: item.title,
      tone: 'soft'
    })),
    index: zoom,
    onClose: () => setZoom(null),
    getOrigin: i => panel.current && panel.current.querySelector('[data-pv-zoom="' + i + '"]')
  }));
}
Object.assign(__ds_scope, { PlayViewer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/work/PlayViewer.jsx", error: String((e && e.message) || e) }); }

// components/work/ProjectCard.jsx
try { (() => {
// Columns come from --work-cols. Mobile and tablet: compact title + meta above the cover, no headline or rule. From laptop: info 320 / 400 beside the cover.
// Cover is a 16:9 frame: image when `cover` is set, otherwise the striped placeholder with its label and "Loop playing" chip.
function ProjectCard({
  title,
  headline,
  disciplines,
  year,
  href = '#',
  cover,
  coverLabel,
  playing = false,
  stickyInfo = true,
  onActivate,
  onDeactivate,
  coverRef,
  id,
  style
}) {
  const [h, setH] = React.useState(false);
  const [hc, setHc] = React.useState(false);
  const enterCover = () => {
    setHc(true);
    onActivate && onActivate();
  };
  const leaveCover = () => {
    setHc(false);
    onDeactivate && onDeactivate();
  };
  const label = coverLabel || title + ': cover image';
  const chip = {
    fontFamily: 'var(--font-mono)',
    fontStyle: 'var(--font-mono-style)',
    fontSize: 12,
    lineHeight: 1.4,
    background: 'var(--paper-50)',
    padding: '4px 8px',
    borderRadius: 'var(--radius-xs)'
  };
  return /*#__PURE__*/React.createElement("article", {
    id: id,
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--work-cols)',
      gap: 'var(--work-gap) var(--space-7)',
      alignItems: 'start',
      scrollMarginTop: 80,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      maxWidth: 'var(--work-info-max)',
      position: stickyInfo ? 'var(--work-info-position)' : 'static',
      top: 'calc(var(--header-h) + 32px)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--work-info-gap)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-head)',
      fontWeight: 'var(--fw-title)',
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: href,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onFocus: () => setH(true),
    onBlur: () => setH(false),
    style: {
      color: 'inherit',
      textDecoration: 'none',
      fontWeight: h ? 'var(--fw-hover)' : 'var(--fw-title)',
      transition: 'font-weight var(--dur-2) var(--ease-out)'
    }
  }, title)), /*#__PURE__*/React.createElement("p", {
    style: {
      display: 'var(--work-headline-display)',
      margin: 0,
      fontSize: 16,
      lineHeight: 'var(--lh-paragraph)',
      color: 'var(--text-paragraph)',
      maxWidth: '32ch',
      textWrap: 'pretty'
    }
  }, headline), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: '8px 16px',
      paddingTop: 'var(--work-meta-pad)',
      borderTop: 'var(--work-meta-rule) solid var(--border)',
      fontFamily: 'var(--font-body)',
      fontStyle: 'normal',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, disciplines), /*#__PURE__*/React.createElement("span", null, year))), /*#__PURE__*/React.createElement("a", {
    href: href,
    "aria-label": title,
    ref: coverRef,
    onMouseEnter: enterCover,
    onMouseLeave: leaveCover,
    onFocus: enterCover,
    onBlur: leaveCover,
    style: {
      minWidth: 0,
      position: 'relative',
      display: 'block',
      overflow: 'hidden',
      borderRadius: 'var(--radius-sm)',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "img",
    "aria-label": label,
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-sm)',
      aspectRatio: 'var(--ratio-cover)',
      background: 'var(--surface-placeholder)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'repeating-linear-gradient(135deg, var(--paper-300) 0 1.5px, transparent 1.5px 20px)',
      transform: hc ? 'scale(var(--hover-scale-media))' : 'none',
      transition: 'transform var(--dur-3) var(--ease-out)'
    }
  }, cover && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: "url('" + cover + "')",
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }
  })), !cover && /*#__PURE__*/React.createElement("div", {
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
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...chip,
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      ...chip,
      flex: 'none',
      color: 'var(--paper-900)',
      opacity: playing ? 1 : 0,
      transition: 'opacity var(--dur-1)'
    }
  }, "Loop playing")), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 2,
      borderRadius: 'inherit',
      boxShadow: 'inset 0 0 0 1px var(--paper-100)',
      pointerEvents: 'none'
    }
  }))));
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/work/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// explorations/PlayOptions.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LABEL = {
  fontFamily: 'var(--font-mono)',
  fontStyle: 'var(--font-mono-style)',
  fontSize: 'var(--fs-label)',
  letterSpacing: 'var(--tr-label)',
  textTransform: 'var(--font-mono-case)'
};
const H2 = {
  margin: 0,
  fontFamily: 'var(--font-head)',
  fontWeight: 'var(--fw-title)',
  fontSize: 'var(--fs-title-lg)',
  lineHeight: 1.2,
  letterSpacing: '-0.01em'
};
const INTRO = 'Identity, illustration, motion and covers: the projects where I get to play.';
const PLAY = [{
  title: 'Ruthie',
  tag: 'Identity, Illustration',
  year: '2025'
}, {
  title: 'Ginatime',
  tag: 'Identity, Social',
  year: '2024'
}, {
  title: "Asufa's Passover Haggadah",
  tag: 'Illustration',
  year: '2024'
}, {
  title: 'Everybody Loves Me',
  tag: 'Motion',
  year: '2023'
}];
const SEC = {
  padding: 'var(--section-y) var(--pad-x)'
};
function Intro() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 1.4,
      color: 'var(--text-muted)',
      maxWidth: '40ch'
    }
  }, INTRO), /*#__PURE__*/React.createElement(TextLink, {
    href: "#play"
  }, "See all Play"));
}
function Head() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
      gap: 'var(--space-3) var(--gutter)',
      alignItems: 'start',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: H2
  }, "After hours"), /*#__PURE__*/React.createElement(Intro, null));
}

// A: current
function PlayA() {
  return /*#__PURE__*/React.createElement("section", {
    style: SEC
  }, /*#__PURE__*/React.createElement(Head, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
      gap: 'var(--gutter)'
    }
  }, PLAY.map(t => /*#__PURE__*/React.createElement(PlayTile, _extends({
    key: t.title
  }, t)))));
}

// B: one featured tile, the other three small under the intro
function PlayB() {
  const [first, ...rest] = PLAY;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      ...SEC,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
      gap: 'var(--space-6) var(--gutter)',
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement(PlayTile, first), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: H2
  }, "After hours"), /*#__PURE__*/React.createElement(Intro, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
      gap: 'var(--gutter)'
    }
  }, rest.map(t => /*#__PURE__*/React.createElement(PlayTile, _extends({
    key: t.title
  }, t))))));
}

// C: staggered columns
function PlayC() {
  return /*#__PURE__*/React.createElement("section", {
    style: SEC
  }, /*#__PURE__*/React.createElement(Head, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
      gap: 'var(--gutter)',
      alignItems: 'start'
    }
  }, PLAY.map((t, i) => /*#__PURE__*/React.createElement(PlayTile, _extends({
    key: t.title
  }, t, {
    style: {
      marginTop: i % 2 ? 'var(--space-8)' : 0
    }
  })))));
}

// D: sticky intro, horizontal strip of large tiles
function PlayD() {
  const ref = React.useRef(null);
  const nudge = d => {
    const el = ref.current;
    if (el) el.scrollBy({
      left: d * el.clientWidth * 0.6,
      behavior: 'smooth'
    });
  };
  const btn = {
    appearance: 'none',
    width: 44,
    height: 44,
    borderRadius: 'var(--radius-pill)',
    border: '1px solid var(--paper-900)',
    background: 'transparent',
    color: 'var(--paper-900)',
    cursor: 'pointer',
    fontSize: 16
  };
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--section-y) 0 var(--section-y) var(--pad-x)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
      gap: 'var(--space-6) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 'var(--space-6)',
      paddingRight: 'var(--pad-x)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: H2
  }, "After hours"), /*#__PURE__*/React.createElement(Intro, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Scroll back",
    onClick: () => nudge(-1),
    style: btn
  }, "\u2190"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Scroll forward",
    onClick: () => nudge(1),
    style: btn
  }, "\u2192"))), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      gridColumn: 'span 2',
      display: 'flex',
      gap: 'var(--gutter)',
      overflowX: 'auto',
      scrollSnapType: 'x mandatory',
      paddingRight: 'var(--pad-x)',
      paddingBottom: 'var(--space-3)',
      scrollbarWidth: 'none'
    }
  }, [...PLAY, ...PLAY.slice(0, 2).map(t => ({
    ...t,
    title: t.title + ' '
  }))].map((t, i) => /*#__PURE__*/React.createElement(PlayTile, _extends({
    key: i
  }, t, {
    title: t.title.trim(),
    style: {
      flex: '0 0 min(380px, 80vw)',
      scrollSnapAlign: 'start'
    }
  })))));
}

// E: index list, thumbnail follows the cursor
function PlayE() {
  const [hov, setHov] = React.useState(null);
  const [pos, setPos] = React.useState({
    x: 0,
    y: 0
  });
  return /*#__PURE__*/React.createElement("section", {
    style: SEC,
    onMouseMove: e => setPos({
      x: e.clientX,
      y: e.clientY
    })
  }, /*#__PURE__*/React.createElement(Head, null), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--paper-900)'
    }
  }, PLAY.map((t, i) => /*#__PURE__*/React.createElement("a", {
    key: t.title,
    href: "#",
    onMouseEnter: () => setHov(i),
    onMouseLeave: () => setHov(null),
    style: {
      display: 'grid',
      gridTemplateColumns: '48px minmax(0, 1fr) auto auto',
      alignItems: 'center',
      gap: 'var(--gutter)',
      padding: 'var(--space-4) 0',
      borderBottom: '1px solid var(--line)',
      color: 'var(--paper-900)',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...LABEL,
      color: 'var(--text-muted)'
    }
  }, "(", String(i + 1).padStart(2, '0'), ")"), /*#__PURE__*/React.createElement("span", {
    style: {
      ...H2,
      fontWeight: hov === i ? 700 : 'var(--fw-title)',
      transition: 'font-weight var(--dur-2) var(--ease-out)'
    }
  }, t.title), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, t.tag.split(',').map(s => /*#__PURE__*/React.createElement(Tag, {
    key: s,
    tone: "soft"
  }, s.trim()))), /*#__PURE__*/React.createElement("span", {
    style: {
      ...LABEL,
      color: 'var(--text-muted)',
      minWidth: 40,
      textAlign: 'right'
    }
  }, t.year)))), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'fixed',
      left: pos.x + 24,
      top: pos.y - 160,
      width: 256,
      zIndex: 50,
      pointerEvents: 'none',
      opacity: hov == null ? 0 : 1,
      transform: hov == null ? 'scale(0.96)' : 'none',
      transition: 'opacity var(--dur-1) var(--ease-out), transform var(--dur-2) var(--ease-out)',
      boxShadow: 'var(--shadow-lift)',
      borderRadius: 'var(--radius-sm)'
    }
  }, /*#__PURE__*/React.createElement(MediaSlot, {
    label: (PLAY[hov ?? 0] || {}).title + ': thumbnail',
    ratio: "4 / 5",
    tone: "soft"
  })));
}

// F: mixed ratios, two rows that mirror each other
function PlayF() {
  const row = (a, b, flip) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--gutter)',
      alignItems: 'flex-start',
      flexDirection: flip ? 'row-reverse' : 'row'
    }
  }, /*#__PURE__*/React.createElement(PlayTile, _extends({}, a, {
    ratio: "3 / 2",
    style: {
      flex: '15 1 0',
      minWidth: 'min(100%, 320px)'
    }
  })), /*#__PURE__*/React.createElement(PlayTile, _extends({}, b, {
    ratio: "4 / 5",
    style: {
      flex: '8 1 0',
      minWidth: 'min(100%, 170px)'
    }
  })));
  return /*#__PURE__*/React.createElement("section", {
    style: SEC
  }, /*#__PURE__*/React.createElement(Head, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-7)'
    }
  }, row(PLAY[0], PLAY[1], false), row(PLAY[2], PLAY[3], true)));
}

// G: pinboard on a cherry band; tiles straighten on hover
function Pinned({
  t,
  r,
  y
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      transform: h ? 'none' : 'rotate(' + r + 'deg) translateY(' + y + 'px)',
      transition: 'transform var(--dur-2) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement(PlayTile, t));
}
function PlayG() {
  const R = [[-2.5, 0], [1.5, 32], [-1, 8], [2, 40]];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      ...SEC,
      background: 'var(--surface-play)'
    }
  }, /*#__PURE__*/React.createElement(Head, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
      gap: 'var(--space-6) var(--space-6)',
      padding: '0 var(--space-3) var(--space-6)'
    }
  }, PLAY.map((t, i) => /*#__PURE__*/React.createElement(Pinned, {
    key: t.title,
    t: t,
    r: R[i][0],
    y: R[i][1]
  }))));
}
const OPTIONS = [['A', 'Current', 'Title and intro on top, four equal portrait tiles.', PlayA], ['B', 'Featured', 'One large tile beside the intro; the other three sit small underneath it.', PlayB], ['C', 'Staggered', 'Same four tiles, every second one dropped, so the row reads looser.', PlayC], ['D', 'Strip', 'Intro on the left, larger tiles in a sideways scroll that bleeds off the page edge.', PlayD], ['E', 'Index', 'A typographic list of projects; the thumbnail follows the cursor on hover.', PlayE], ['F', 'Mixed ratios', 'Landscape and portrait pairs at equal height, mirrored row to row.', PlayF], ['G', 'Pinboard', 'Cherry band, tiles slightly tilted and offset; each straightens on hover.', PlayG]];
function PlayOptions() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-9)',
      padding: 'var(--space-7) 0 var(--space-9)',
      background: 'var(--surface-page)'
    }
  }, OPTIONS.map(([id, name, desc, F]) => /*#__PURE__*/React.createElement("section", {
    key: id,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 16,
      flexWrap: 'wrap',
      padding: '0 var(--pad-x)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
      borderRadius: 'var(--radius-xs)',
      border: '1px solid var(--paper-900)',
      ...LABEL
    }
  }, id), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 'var(--fs-body-lg)'
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-small)',
      color: 'var(--text-muted)'
    }
  }, desc)), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px dashed var(--paper-300)',
      borderBottom: '1px dashed var(--paper-300)'
    }
  }, /*#__PURE__*/React.createElement(F, null)))));
}
Object.assign(__ds_scope, { PlayOptions });
})(); } catch (e) { __ds_ns.__errors.push({ path: "explorations/PlayOptions.jsx", error: String((e && e.message) || e) }); }

// guidelines/bp-read.js
try { (() => {
// Reads the :root tokens from this page's stylesheets and resolves any token at the five design points.
// Mobile-first: a value holds from its @media (min-width) up until a later rule overrides it.
window.readBreakpoints = function () {
  const POINTS = [{
    w: 390,
    h: 844,
    name: 'Mobile',
    range: '0-767'
  }, {
    w: 768,
    h: 1024,
    name: 'Tablet',
    range: '768-1023'
  }, {
    w: 1024,
    h: 768,
    name: 'Laptop',
    range: '1024-1439'
  }, {
    w: 1440,
    h: 900,
    name: 'Desktop',
    range: '1440-1919'
  }, {
    w: 1920,
    h: 1080,
    name: 'Wide',
    range: '1920+'
  }];
  const layers = [];
  const walk = (rules, min) => {
    for (const r of rules) {
      if (r.styleSheet) {
        try {
          walk(r.styleSheet.cssRules, min);
        } catch (e) {}
        continue;
      }
      if (r.media && r.cssRules) {
        const m = /^\(min-width:\s*(\d+)px\)$/.exec(r.media.mediaText.trim());
        if (m) walk(r.cssRules, +m[1]);
        continue;
      }
      if (r.selectorText === ':root') {
        const d = {};
        for (let i = 0; i < r.style.length; i++) {
          const p = r.style[i];
          if (p.startsWith('--')) d[p] = r.style.getPropertyValue(p).trim();
        }
        layers.push({
          min,
          d
        });
      }
    }
  };
  for (const s of document.styleSheets) {
    try {
      walk(s.cssRules, 0);
    } catch (e) {}
  }
  const raw = (name, w) => {
    let v;
    for (const L of layers) if (L.min <= w && name in L.d) v = L.d[name];
    return v;
  };
  const value = (name, w) => {
    const v = raw(name, w);
    if (!v) return v;
    const c = /^clamp\(\s*([\d.]+)px\s*,\s*([\d.]+)vw\s*,\s*([\d.]+)px\s*\)$/.exec(v);
    return c ? Math.round(Math.max(+c[1], Math.min(+c[3], +c[2] * w / 100))) + 'px' : v;
  };
  const responsive = [...new Set(layers.filter(L => L.min > 0).flatMap(L => Object.keys(L.d)))];
  const short = v => v == null ? '-' : String(v).replace(/minmax\(0,\s*([\d.]+fr)\)/g, '$1').replace(/(\d)px/g, '$1');
  return {
    points: POINTS,
    value,
    raw,
    responsive,
    short
  };
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "guidelines/bp-read.js", error: String((e && e.message) || e) }); }

// ui_kits/case-study/CaseStudyScreen.jsx
try { (() => {
const PARTS = [{
  id: 'intro',
  bg: 'var(--paper-50)',
  dark: false
}, {
  id: 'homepage',
  part: 'Homepage',
  bg: 'var(--paper-50)',
  dark: false,
  chapters: [{
    id: 'responsive-system',
    label: 'Responsive System',
    title: 'One desktop direction, a responsive system',
    body: 'Starting with the desktop concepts developed by our VP of Design, I refined the layouts and translated them into a responsive system for desktop, tablet and mobile. I defined how each section adapts across breakpoints, using an 8-point grid and 4-point spacing adjustments to preserve hierarchy and consistency.'
  }, {
    id: 'typography',
    label: 'Typography',
    title: 'Gellix for expression, Inter for clarity',
    body: 'I developed a responsive type system that balances character with readability. Gellix replaced Nekst in headlines, where the previous display face struggled at smaller sizes, while Inter brought clarity to body copy. The type scale adjusts at each breakpoint so the hierarchy stays strong on mobile.'
  }, {
    id: 'navigation',
    label: 'Navigation',
    title: 'A nav that steps aside',
    body: 'The navigation makes room for the hero video: transparent over the footage, hidden while scrolling down, and visible again in white when scrolling up. On mobile it switches to a solid color that works with the video. The sticky section menu moves from the side of larger screens to a top bar on mobile.'
  }, {
    id: 'components',
    label: 'Components',
    title: 'Built to adapt',
    body: 'I designed components to change their behavior, not just their size, across screens. Cards adjust their crops around the subject, security badges reconfigure at each breakpoint, and the IT Essentials suite shifts from multiple columns to one on mobile. I also worked closely with development and SEO teams to resolve implementation details, such as hover shadows that needed room beyond card boundaries.'
  }],
  visuals: [{
    layout: 'full',
    ratio: '3 / 2',
    title: 'Homepage / responsive views',
    caption: 'One system across desktop, tablet and mobile'
  }, {
    layout: 'pair',
    items: [{
      ratio: '3 / 2',
      title: 'Typography',
      caption: 'Gellix Semibold headlines and Inter Regular body copy'
    }, {
      ratio: '3 / 2',
      title: 'Navigation behavior',
      caption: 'Transparent on hero, hidden on scroll down, white on scroll up'
    }]
  }, {
    layout: 'wide-narrow',
    items: [{
      ratio: '3 / 2',
      title: 'Section navigation',
      caption: 'Side rail on desktop, top bar on mobile'
    }, {
      ratio: '4 / 5',
      title: 'Security badges',
      caption: 'Shared content, responsive arrangements'
    }]
  }]
}, {
  id: 'hero',
  part: 'Hero',
  bg: 'var(--paper-50)',
  dark: false,
  chapters: [{
    id: 'layout',
    label: 'Layout',
    title: 'A headline that leads',
    body: 'I designed the hero section layout and wrote the technical brief for implementation. Aligning the headline with the Atera logo created a shared visual edge between content and navigation; on smaller screens, a dark overlay protects text contrast over the moving video.'
  }, {
    id: 'photography',
    label: 'Photography',
    title: 'Real moments, never posed',
    body: 'Because the imagery was AI-generated, credibility depended on art direction. I gathered real enterprise workplace references, selected the strongest compositions and color-graded the images to feel like a single shoot: medium close-ups, shallow depth of field, soft foreground blur and cool offices punctuated by warm light leaks.'
  }, {
    id: 'product-ui',
    label: 'Product UI',
    title: 'Robin’s work, made visible',
    body: 'I designed wireframes for three Robin scenarios - phishing checks, Bluetooth repair and access approval, which our motion designer brought into the hero video in After Effects. Each follows the same visual narrative: a request, Robin’s checks and a confirmed action. A restrained dark interface keeps the focus on the moment of execution, marked with a single pink accent.'
  }],
  visuals: [{
    layout: 'full',
    ratio: '3 / 2',
    title: 'Hero layouts',
    caption: 'Shared alignment across desktop, tablet and mobile'
  }, {
    layout: 'grid',
    items: [{
      ratio: '3 / 2',
      title: 'Photographic direction',
      caption: 'Workplace references, explorations and final graded frames'
    }, {
      ratio: '3 / 2',
      title: 'Robin scenarios',
      caption: 'Phishing check, Bluetooth repair and access approval'
    }]
  }]
}, {
  id: 'robin-page',
  part: 'Robin page',
  bg: 'var(--paper-50)',
  dark: false,
  chapters: [{
    id: 'system-at-scale',
    label: 'System at Scale',
    title: 'From a homepage teaser to a full product story',
    body: 'To extend the homepage system into a dedicated Robin page, we built it from a shared component library with a Page property that switches modules between the two contexts. The hero, "hello to fixed" flow and statistics carry across directly. Homepage previews expand into full product sections, such as the learning loop and integrations map, while new dashboard and ROI calculator modules follow the same typography, spacing and color rules.'
  }],
  visuals: [{
    layout: 'pair',
    items: [{
      ratio: '3 / 2',
      title: 'Shared library',
      caption: 'One component system serving homepage and Robin page'
    }, {
      ratio: '3 / 2',
      title: 'From homepage teaser to Robin section',
      caption: 'The same idea, expanded'
    }]
  }]
}];
const MEDIA = [{
  label: 'Atera homepage: hero image',
  ratio: '3 / 2',
  tone: 'paper'
}];
PARTS.forEach(p => (p.visuals || []).forEach(v => (v.items || [v]).forEach(it => {
  it.zi = MEDIA.length;
  MEDIA.push({
    title: it.title,
    caption: it.caption,
    ratio: it.ratio,
    tone: p.dark ? 'dark' : 'paper'
  });
})));
const zoomEl = i => document.querySelector('[data-zoom-id="' + i + '"]');
const GROUPS = [{
  items: [{
    id: 'overview',
    label: 'Overview'
  }].concat(PARTS.filter(p => p.chapters).flatMap(p => p.chapters.map(c => ({
    id: c.id,
    label: c.label
  }))))
}];
// Columns per breakpoint come from tokens: pairs 1 col on mobile, 2 from tablet; wide-narrow 15fr / 8fr (3:2 + 4:5 at the same height) from tablet.
const COLS = {
  full: 'minmax(0, 1fr)',
  pair: 'repeat(var(--cols-2), minmax(0, 1fr))',
  grid: 'repeat(var(--cols-2), minmax(0, 1fr))',
  'wide-narrow': 'var(--track-wide-narrow)'
};
function Visuals({
  v,
  dark,
  wide,
  onZoom
}) {
  const items = v.items || [v];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: COLS[v.layout],
      gap: 'var(--gutter)',
      alignItems: 'start'
    }
  }, items.map(it => /*#__PURE__*/React.createElement(MediaSlot, {
    key: it.title,
    label: it.title,
    caption: it.caption,
    ratio: it.ratio,
    tone: dark ? 'dark' : 'paper',
    zoomId: it.zi,
    onZoom: () => onZoom(it.zi)
  })));
}
function interleave(p) {
  const out = [];
  const n = Math.max(p.chapters.length, p.visuals.length);
  for (let i = 0; i < n; i++) {
    out.push({
      k: i,
      c: p.chapters[i],
      v: p.visuals[i]
    });
  }
  return out;
}
const MONO = {
  fontFamily: 'var(--font-mono)',
  fontStyle: 'var(--font-mono-style)',
  fontSize: 12,
  letterSpacing: 'var(--tr-label)',
  textTransform: 'var(--font-mono-case)'
};
function CaseStudyScreen() {
  const bp = Breakpoints.use();
  const [activeId, setActiveId] = React.useState('overview');
  const [part, setPart] = React.useState(PARTS[0]);
  const [zoom, setZoom] = React.useState(null);
  const wide = bp.up('laptop'); // chapter pill bar below 1024; no side menu
  React.useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      let a = 'overview';
      document.querySelectorAll('[data-chapter]').forEach(el => {
        if (el.getBoundingClientRect().top < vh * 0.5) a = el.getAttribute('data-chapter');
      });
      if (!GROUPS.some(g => g.items.some(it => it.id === a))) a = 'overview';
      setActiveId(a);
      let p = PARTS[0];
      document.querySelectorAll('[data-part]').forEach(el => {
        if (el.getBoundingClientRect().top < vh * 0.5) p = PARTS.find(x => x.id === el.getAttribute('data-part'));
      });
      setPart(p);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onResize = () => onScroll();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    window.addEventListener('resize', onResize);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);
  const dark = false; // one page background throughout: no dark or pink parts
  const fg = dark ? 'var(--paper-50)' : 'var(--paper-900)';
  const muted = dark ? 'var(--text-inverse-muted)' : 'var(--text-muted)';
  const line = dark ? 'var(--paper-800)' : 'var(--border)';
  const chip = dark ? 'var(--paper-800)' : 'var(--paper-100)';
  const tr = 'background-color var(--dur-bg) var(--ease-out), color var(--dur-bg) var(--ease-out), border-color var(--dur-bg) var(--ease-out)';
  const titleBlock = /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-head)',
      fontWeight: 'var(--fw-title)',
      fontSize: 'var(--fs-title)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em'
    }
  }, "Atera homepage");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      background: part.bg,
      color: fg,
      transition: tr,
      overflowX: 'clip',
      '--pad-x': 'var(--page-x)',
      '--chapter-line': line,
      '--chapter-body': 'var(--text-paragraph)',
      '--meta-label': 'var(--text-label)'
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    current: "Work",
    homeHref: "../homepage/index.html"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr)',
      gap: wide ? 32 : 24,
      padding: '32px var(--pad-x)'
    }
  }, titleBlock, /*#__PURE__*/React.createElement("main", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--cs-part-gap)',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("section", {
    id: "overview",
    "data-chapter": "overview",
    "data-part": "intro",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      scrollMarginTop: 'calc(var(--header-h) + 16px)'
    }
  }, /*#__PURE__*/React.createElement(MediaSlot, {
    label: "Atera homepage: hero image",
    ratio: "3 / 2",
    zoomId: 0,
    onZoom: () => setZoom(0)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(var(--cols-2), minmax(0, 1fr))',
      gap: 'var(--cs-block-gap) var(--gutter)',
      alignItems: 'stretch',
      paddingTop: wide ? 'var(--space-4)' : 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-head)',
      fontWeight: 'var(--fw-title)',
      fontSize: 'var(--fs-title)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
      textWrap: 'balance',
      maxWidth: '22ch'
    }
  }, "Rebuilding Atera\u2019s homepage around Robin"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 'var(--lh-paragraph)',
      color: 'var(--text-paragraph)',
      textWrap: 'pretty',
      maxWidth: '52ch'
    }
  }, "Atera was bringing Robin, its AI agent, to the forefront of its website while strengthening its enterprise story. I developed a responsive homepage system spanning layouts, Gellix\u2013Inter typography, reusable components and key hero elements. The homepage launched in March 2026 after a two-month design-to-launch timeline. Its components became a foundation for new Atera pages, including Robin\u2019s dedicated product page with dashboard and ROI calculator modules, while the typography and photographic direction extended across the wider website and brand materials.")), /*#__PURE__*/React.createElement("dl", {
    style: {
      minWidth: 0,
      margin: 0,
      alignSelf: 'start',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      ...(bp.name === 'mobile' ? {
        padding: '4px 0 0'
      } : {
        paddingLeft: 'var(--space-5)',
        borderLeft: '1px solid ' + line
      })
    }
  }, [['Year', '2026'], ['Disciplines', 'Web design, Design system, Art direction'], ['Context', 'In-house at Atera'], ['Role', 'UX/UI design, Design System, Brand Identity'], ['Team', 'Aviran Revach, Ira Vasilyeva, Yotam Rapaport']].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: bp.name === 'mobile' ? {
      display: 'grid',
      gridTemplateColumns: '112px minmax(0, 1fr)',
      gap: 16,
      alignItems: 'baseline'
    } : {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--meta-label-gap)'
    }
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      ...MONO,
      fontSize: 'var(--fs-meta-label)',
      lineHeight: 1.4,
      color: 'var(--text-label)'
    }
  }, l), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-small)',
      lineHeight: 1.4,
      color: 'var(--text-value)',
      maxWidth: '40ch',
      textWrap: 'pretty'
    }
  }, v)))))), /*#__PURE__*/React.createElement(Chapter, {
    id: "challenge",
    label: "The challenge",
    title: "The challenge"
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, "The homepage needed to put Robin at the center of Atera\u2019s story, communicate clearly with enterprise IT buyers, and scale beyond a single launch. The team had two months to design and ship it alongside the \u201CLet People Work\u201D brand campaign."), /*#__PURE__*/React.createElement("div", {
    role: "list",
    "aria-label": "Design goals",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginTop: 'calc(var(--space-3) - 0.8em)'
    }
  }, /*#__PURE__*/React.createElement(GoalCard, {
    role: "listitem",
    index: 1,
    title: "Robin first"
  }, "make the AI agent the starting point of the homepage story."), /*#__PURE__*/React.createElement(GoalCard, {
    role: "listitem",
    index: 2,
    title: "One system, every screen"
  }, "use shared layout rules and components across breakpoints and future pages."), /*#__PURE__*/React.createElement(GoalCard, {
    role: "listitem",
    index: 3,
    title: "Real, never posed"
  }, "create a credible photographic language rooted in contemporary workplaces."))), PARTS.filter(p => p.chapters).map(p => /*#__PURE__*/React.createElement("section", {
    key: p.id,
    "data-part": p.id,
    "aria-label": p.part,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--cs-section-gap)'
    }
  }, interleave(p).map(x => /*#__PURE__*/React.createElement("div", {
    key: x.k,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--cs-block-gap)'
    }
  }, x.c && /*#__PURE__*/React.createElement(Chapter, {
    id: x.c.id,
    label: x.c.label,
    title: x.c.title
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, x.c.body)), x.v && /*#__PURE__*/React.createElement(Visuals, {
    v: x.v,
    dark: p.dark,
    wide: wide,
    onZoom: setZoom
  }))))), /*#__PURE__*/React.createElement(ProjectNav, {
    prev: {
      title: 'Mishala',
      href: '#'
    },
    next: {
      title: 'Full Autonomous IT',
      href: '#'
    },
    style: {
      paddingBottom: 'var(--space-9)'
    }
  }))), /*#__PURE__*/React.createElement(SiteFooter, {
    background: /*#__PURE__*/React.createElement(PixelField, {
      fade: "top",
      style: {
        position: 'absolute',
        inset: 0
      }
    })
  }), /*#__PURE__*/React.createElement(Lightbox, {
    items: MEDIA,
    index: zoom,
    onClose: () => setZoom(null),
    getOrigin: zoomEl
  }));
}
Object.assign(__ds_scope, { CaseStudyScreen });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/case-study/CaseStudyScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/case-study/OverviewOptions.jsx
try { (() => {
const TITLE = 'Rebuilding Atera’s homepage around Robin';
const BODY = 'Atera was bringing Robin, its AI agent, to the forefront of its website while strengthening its enterprise story. I developed a responsive homepage system spanning layouts, Gellix–Inter typography, reusable components and key hero elements. The homepage launched in March 2026 after a two-month design-to-launch timeline. Its components became a foundation for new Atera pages, including Robin’s dedicated product page with dashboard and ROI calculator modules, while the typography and photographic direction extended across the wider website and brand materials.';
const META = [['Year', '2026'], ['Disciplines', 'Web design, Design system, Art direction'], ['Context', 'In-house at Atera'], ['Role', 'Responsive design, design system, hero layout, photographic language, Robin wireframes'], ['Team', "Aviran Revach, Ira Vasilyeva, Yotam Rapaport, Atera's Web and SEO teams"]];
const MONO = {
  fontFamily: 'var(--font-mono)',
  fontStyle: 'var(--font-mono-style)',
  fontSize: 12,
  letterSpacing: 'var(--tr-label)',
  textTransform: 'var(--font-mono-case)',
  color: 'var(--text-muted)'
};
const H = {
  margin: 0,
  fontFamily: 'var(--font-head)',
  fontWeight: 500,
  fontSize: 'var(--fs-h3)',
  lineHeight: 1.15,
  letterSpacing: '-0.015em',
  textWrap: 'balance'
};
const P = {
  margin: 0,
  fontSize: 'var(--fs-body-lg)',
  lineHeight: 1.5,
  color: 'var(--text-muted)',
  textWrap: 'pretty'
};
const LINE = '1px solid var(--border)';
const COLS2 = 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))';
function MetaList({
  items = META,
  style
}) {
  return /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, items.map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: 'grid',
      gridTemplateColumns: '120px minmax(0, 1fr)',
      gap: 16,
      padding: '12px 0',
      borderTop: LINE
    }
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      ...MONO,
      paddingTop: 4
    }
  }, l), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-body)',
      lineHeight: 1.4
    }
  }, v))));
}
function MetaStacked({
  items = META,
  cols,
  style
}) {
  return /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: 0,
      display: 'grid',
      gridTemplateColumns: cols,
      gap: 'var(--space-4) var(--gutter)',
      ...style
    }
  }, items.map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("dt", {
    style: MONO
  }, l), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-body)',
      lineHeight: 1.4
    }
  }, v))));
}

// A: current
function OptA() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: COLS2,
      gap: 'var(--space-3) var(--gutter)',
      paddingTop: 'var(--space-4)',
      borderTop: LINE
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      ...H,
      maxWidth: '22ch'
    }
  }, TITLE), /*#__PURE__*/React.createElement(MetaList, {
    style: {
      maxWidth: 460
    }
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      ...P,
      maxWidth: '46ch'
    }
  }, BODY));
}

// B: statement title across, then paragraph + meta side by side
function OptB() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-7)',
      paddingTop: 'var(--space-4)',
      borderTop: LINE
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      ...H,
      fontSize: 'var(--fs-h2)',
      fontWeight: 500,
      lineHeight: 1.05,
      letterSpacing: 'var(--tr-head)',
      maxWidth: '18ch'
    }
  }, TITLE), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: COLS2,
      gap: 'var(--space-6) var(--gutter)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      ...P,
      maxWidth: '46ch'
    }
  }, BODY), /*#__PURE__*/React.createElement(MetaList, null)));
}

// C: title + paragraph, then a horizontal meta strip
function OptC() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: COLS2,
      gap: 'var(--space-3) var(--gutter)',
      paddingTop: 'var(--space-4)',
      borderTop: LINE
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      ...H,
      maxWidth: '22ch'
    }
  }, TITLE), /*#__PURE__*/React.createElement("p", {
    style: {
      ...P,
      maxWidth: '46ch'
    }
  }, BODY)), /*#__PURE__*/React.createElement(MetaStacked, {
    cols: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))",
    style: {
      paddingTop: 'var(--space-3)',
      borderTop: LINE
    }
  }));
}

// D: lead paragraph as the statement, meta grid underneath
function OptD() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)',
      paddingTop: 'var(--space-4)',
      borderTop: LINE
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: MONO
  }, TITLE), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-head)',
      fontWeight: 500,
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-lead)',
      letterSpacing: '-0.01em',
      maxWidth: '40ch',
      textWrap: 'pretty'
    }
  }, BODY), /*#__PURE__*/React.createElement(MetaStacked, {
    cols: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
    style: {
      marginTop: 'var(--space-4)',
      paddingTop: 'var(--space-3)',
      borderTop: LINE
    }
  }));
}

// E: title with paragraph underneath (spans two columns), meta in the third
function OptE() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-6) var(--gutter)',
      alignItems: 'stretch',
      paddingTop: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '2 1 520px',
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      ...H,
      maxWidth: '22ch'
    }
  }, TITLE), /*#__PURE__*/React.createElement("p", {
    style: {
      ...P,
      maxWidth: '52ch'
    }
  }, BODY)), /*#__PURE__*/React.createElement(MetaStacked, {
    cols: "1fr",
    style: {
      flex: '1 1 260px',
      minWidth: 0,
      gap: 'var(--space-3)',
      alignContent: 'start',
      paddingLeft: 'var(--space-5)',
      borderLeft: LINE
    }
  }));
}
const OPTIONS = [['A', 'Current', 'Title and meta list left, paragraph right.', OptA], ['B', 'Statement title', 'Large title across the top; paragraph and meta list share the row below.', OptB], ['C', 'Meta strip', 'Title left, paragraph right; all five meta items in one row underneath.', OptC], ['D', 'Lead paragraph', 'Title shrinks to a label; the paragraph becomes the large statement; meta grid below.', OptD], ['E', 'Title over paragraph', 'Title with the paragraph underneath across two columns; meta in the third.', OptE]];
function OverviewOptions() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-9)',
      padding: 'var(--space-7) var(--pad-x) var(--space-9)',
      maxWidth: 1120,
      margin: '0 auto'
    }
  }, OPTIONS.map(([id, name, desc, Opt]) => /*#__PURE__*/React.createElement("section", {
    key: id,
    id: 'opt-' + id,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
      borderRadius: 'var(--radius-xs)',
      border: '1px solid var(--paper-900)',
      color: 'var(--paper-900)',
      fontFamily: 'var(--font-mono)',
      fontStyle: 'var(--font-mono-style)',
      fontSize: 12
    }
  }, id), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-head)',
      fontWeight: 600,
      fontSize: 'var(--fs-body-lg)'
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-small)',
      color: 'var(--text-muted)'
    }
  }, desc)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '3 / 2',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-placeholder)'
    }
  }), /*#__PURE__*/React.createElement(Opt, null)))));
}
Object.assign(__ds_scope, { OverviewOptions });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/case-study/OverviewOptions.jsx", error: String((e && e.message) || e) }); }

// ui_kits/font-test.js
try { (() => {
// Font test override: ?font=<key> (or a {fontTest:key} postMessage) swaps the General Sans roles (head, body, labels) for a candidate family.
(() => {
  const FONTS = {
    'inter': ['Inter', 'https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,400..700;1,14..32,400..700&display=swap', 400, 400],
    'instrument-sans': ['Instrument Sans', 'https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap'],
    'switzer': ['Switzer', 'https://api.fontshare.com/v2/css?f[]=switzer@400,401,500,501,600,601,700,701&display=swap'],
    'plus-jakarta-sans': ['Plus Jakarta Sans', 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400..800;1,400..800&display=swap'],
    'ibm-plex-sans': ['IBM Plex Sans', 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap'],
    'source-sans-3': ['Source Sans 3', 'https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,400..900;1,400..900&display=swap']
  };
  const loaded = {};
  let style;
  const apply = key => {
    const f = FONTS[key];
    if (!style) {
      style = document.createElement('style');
      document.head.appendChild(style);
    }
    if (!f) {
      style.textContent = '';
      return;
    }
    if (!loaded[key]) {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = f[1];
      document.head.appendChild(l);
      loaded[key] = 1;
    }
    const v = "'" + f[0] + "', system-ui, sans-serif";
    style.textContent = ':root{--font-head:' + v + ';--font-body:' + v + ';--font-mono:' + v + '}' + ':root{--fw-regular:' + (f[2] || 400) + ';--fw-title:' + (f[3] || 400) + '}';
  };
  const q = new URLSearchParams(location.search).get('font');
  if (q) apply(q);
  window.addEventListener('message', e => {
    if (!e.data || typeof e.data !== 'object') return;
    if (e.data && 'fontTest' in e.data) apply(e.data.fontTest);
    if (e.data && 'nameTest' in e.data) applyName(e.data.nameTest);
    if (e.data && 'pageBg' in e.data) applyBg(e.data.pageBg);
  });
  // Page background test: { pageBg: 'paper-100' }
  let bgStyle;
  const applyBg = t => {
    if (!bgStyle) {
      bgStyle = document.createElement('style');
      document.head.appendChild(bgStyle);
    }
    bgStyle.textContent = t ? ':root{--surface-page:var(--' + t + ')}' : '';
  };
  const qb = new URLSearchParams(location.search).get('bg');
  if (qb) applyBg(qb);
  // Heading (name) font test: { family, css?: url, faces?: [[url, style]], wght, thin, axes, italic }
  let nameStyle;
  const nameLoaded = {};
  const applyName = n => {
    if (!nameStyle) {
      nameStyle = document.createElement('style');
      document.head.appendChild(nameStyle);
    }
    if (!n) {
      nameStyle.textContent = '';
      return;
    }
    let faces = '';
    if (n.css && !nameLoaded[n.css]) {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = n.css;
      document.head.appendChild(l);
      nameLoaded[n.css] = 1;
    }
    (n.faces || []).forEach(([url, st, w]) => {
      faces += "@font-face{font-family:'" + n.family + "';src:url('" + url + "') format('woff2');font-style:" + st + ";font-weight:" + (w || '100 900') + ";font-display:block}";
    });
    nameStyle.textContent = faces + ":root{--font-name:'" + n.family + "', system-ui, sans-serif;--name-wght:" + n.wght + ";--name-wght-thin:" + n.thin + ";--name-axes:" + n.axes + ";--name-style:" + (n.italic ? 'italic' : 'normal') + "}";
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/font-test.js", error: String((e && e.message) || e) }); }

// ui_kits/homepage/FooterOptions.jsx
try { (() => {
const EMAIL = 'cherrytabasco.bar@gmail.com';
const LI = 'https://www.linkedin.com/in/bar-mizrahi-y2k/';
const LABEL = {
  fontFamily: 'var(--font-mono)',
  fontStyle: 'var(--font-mono-style)',
  fontSize: 'var(--fs-label)',
  letterSpacing: 'var(--tr-label)',
  textTransform: 'var(--font-mono-case)'
};
const PAGES = ['Work', 'Play', 'About'];
function useTime() {
  const f = () => new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Jerusalem',
    hour: '2-digit',
    minute: '2-digit'
  });
  const [t, setT] = React.useState(f());
  React.useEffect(() => {
    const id = setInterval(() => setT(f()), 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}
function HoverLink({
  href,
  children,
  style,
  color = 'inherit',
  heavy = 'var(--fw-hover)'
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      color,
      textDecoration: 'none',
      fontWeight: h ? heavy : 400,
      transition: 'font-weight var(--dur-2) var(--ease-out)',
      ...style
    }
  }, children);
}
function Links({
  muted
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px 24px',
      ...LABEL
    }
  }, /*#__PURE__*/React.createElement(HoverLink, {
    href: LI
  }, "LinkedIn"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: muted
    }
  }, "CV (coming soon)"));
}

// A: name cropped at the bottom edge
function FooterA() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--paper-900)',
      color: 'var(--paper-50)',
      padding: 'var(--space-7) var(--pad-x) 0',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(HoverLink, {
    href: 'mailto:' + EMAIL,
    style: {
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2
    }
  }, EMAIL), /*#__PURE__*/React.createElement(Links, {
    muted: "var(--text-inverse-muted)"
  })), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      fontFamily: 'var(--font-name)',
      fontStyle: 'var(--name-style)',
      fontVariationSettings: "'wght' var(--name-wght), var(--name-axes)",
      fontSize: '19vw',
      lineHeight: 0.72,
      letterSpacing: '-0.04em',
      marginBottom: '-0.06em',
      whiteSpace: 'nowrap'
    }
  }, "Bar Mizrahi"));
}

// B: email marquee
function FooterB() {
  const [paused, setPaused] = React.useState(false);
  const item = /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-6)',
      paddingRight: 'var(--space-6)'
    }
  }, EMAIL, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--cherry-400)'
    }
  }, "\u2733"));
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--paper-900)',
      color: 'var(--paper-50)',
      padding: 'var(--space-7) 0 var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-7)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: 'mailto:' + EMAIL,
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    style: {
      color: paused ? 'var(--cherry-400)' : 'inherit',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
      fontSize: 'clamp(48px, 8vw, 128px)',
      lineHeight: 1,
      letterSpacing: '-0.03em',
      transition: 'color var(--dur-1)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      animation: 'fo-marquee 24s linear infinite',
      animationPlayState: paused ? 'paused' : 'running'
    }
  }, item, item, item, item)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 'var(--space-3)',
      padding: '0 var(--pad-x)'
    }
  }, /*#__PURE__*/React.createElement(Links, {
    muted: "var(--text-inverse-muted)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      ...LABEL,
      color: 'var(--text-inverse-muted)'
    }
  }, "Bar Mizrahi")));
}

// C: click to copy + local time
function FooterC() {
  const [copied, setCopied] = React.useState(false);
  const t = useTime();
  const copy = () => {
    navigator.clipboard && navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--paper-900)',
      color: 'var(--paper-50)',
      padding: 'var(--space-8) var(--pad-x) var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...LABEL,
      color: 'var(--text-inverse-muted)'
    }
  }, copied ? 'Copied to clipboard' : 'Click to copy'), /*#__PURE__*/React.createElement("button", {
    onClick: copy,
    style: {
      all: 'unset',
      cursor: 'copy',
      fontSize: 'clamp(32px, 5vw, 80px)',
      lineHeight: 1.1,
      letterSpacing: '-0.03em',
      color: copied ? 'var(--cherry-400)' : 'var(--paper-50)',
      overflowWrap: 'anywhere',
      transition: 'color var(--dur-1)'
    }
  }, EMAIL)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 'var(--space-3)',
      borderTop: '1px solid color-mix(in srgb, var(--paper-50) 20%, transparent)',
      paddingTop: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(Links, {
    muted: "var(--text-inverse-muted)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      ...LABEL,
      color: 'var(--text-inverse-muted)'
    }
  }, "Tel Aviv ", t)));
}

// D: cherry block
function FooterD() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--cherry-400)',
      color: 'var(--paper-900)',
      padding: 'var(--space-8) var(--pad-x) var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
      gap: 'var(--space-4) var(--gutter)',
      alignItems: 'end'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-name)',
      fontStyle: 'var(--name-style)',
      fontVariationSettings: "'wght' var(--name-wght), var(--name-axes)",
      fontSize: 'clamp(64px, 10vw, 160px)',
      lineHeight: 0.85,
      letterSpacing: '-0.03em'
    }
  }, "Say hi"), /*#__PURE__*/React.createElement(HoverLink, {
    href: 'mailto:' + EMAIL,
    style: {
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2
    }
  }, "cherrytabasco.bar@", /*#__PURE__*/React.createElement("wbr", null), "gmail.com")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 'var(--space-3)',
      borderTop: '1px solid var(--paper-900)',
      paddingTop: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(Links, {
    muted: "var(--paper-900)"
  }), /*#__PURE__*/React.createElement("span", {
    style: LABEL
  }, "Bar Mizrahi")));
}

// E: colophon index
function FooterE() {
  const t = useTime();
  const col = (label, body) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      paddingTop: 'var(--space-3)',
      borderTop: '1px solid color-mix(in srgb, var(--paper-50) 20%, transparent)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...LABEL,
      color: 'var(--text-inverse-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      fontSize: 16
    }
  }, body));
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--paper-900)',
      color: 'var(--paper-50)',
      padding: 'var(--space-8) var(--pad-x) var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
      gap: 'var(--space-6) var(--gutter)'
    }
  }, col('Contact', /*#__PURE__*/React.createElement(HoverLink, {
    href: 'mailto:' + EMAIL
  }, EMAIL)), col('Elsewhere', /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(HoverLink, {
    href: LI
  }, "LinkedIn"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-inverse-muted)'
    }
  }, "CV (coming soon)"))), col('Pages', PAGES.map(p => /*#__PURE__*/React.createElement(HoverLink, {
    key: p,
    href: '#' + p.toLowerCase()
  }, p))), col('Tel Aviv', /*#__PURE__*/React.createElement("span", null, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 'var(--space-3)',
      ...LABEL,
      color: 'var(--text-inverse-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Bar Mizrahi"), /*#__PURE__*/React.createElement(HoverLink, {
    href: "#top"
  }, "Back to top \u2191")));
}

// F: inset dark card on paper
function FooterF() {
  const t = useTime();
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--paper-50)',
      padding: '0 var(--pad-x) var(--pad-x)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--paper-900)',
      color: 'var(--paper-50)',
      borderRadius: 'var(--radius-sm)',
      padding: 'var(--space-7) var(--space-5) var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
      gap: 'var(--space-4) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2
    }
  }, "Have a project in mind?"), /*#__PURE__*/React.createElement(HoverLink, {
    href: 'mailto:' + EMAIL,
    style: {
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2,
      color: 'var(--cherry-400)'
    }
  }, "cherrytabasco.bar@", /*#__PURE__*/React.createElement("wbr", null), "gmail.com")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(Links, {
    muted: "var(--text-inverse-muted)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      ...LABEL,
      color: 'var(--text-inverse-muted)'
    }
  }, "Bar Mizrahi \xB7 Tel Aviv ", t))));
}
const OPTIONS = [['A', 'Cropped name', 'Email and links on top; "Bar Mizrahi" in the hero face, sliced by the page edge.', FooterA], ['B', 'Marquee', 'The email scrolls across the full width; hover pauses it and turns it cherry.', FooterB], ['C', 'Click to copy', 'Large email copies to clipboard on click; live Tel Aviv time in the bottom row.', FooterC], ['D', 'Cherry block', 'Full cherry background, a big "Say hi" in the hero face, email beside it.', FooterD], ['E', 'Colophon', 'Four small columns: contact, elsewhere, pages, Tel Aviv time; back to top.', FooterE], ['F', 'Inset card', 'A rounded dark card sitting on paper, with a one-line prompt and the email in cherry.', FooterF]];
function FooterOptions() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-9)',
      padding: 'var(--space-7) 0 var(--space-9)'
    }
  }, /*#__PURE__*/React.createElement("style", null, '@keyframes fo-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}'), OPTIONS.map(([id, name, desc, F]) => /*#__PURE__*/React.createElement("section", {
    key: id,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 16,
      flexWrap: 'wrap',
      padding: '0 var(--pad-x)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
      borderRadius: 'var(--radius-xs)',
      border: '1px solid var(--paper-900)',
      ...LABEL
    }
  }, id), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 'var(--fs-body-lg)'
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-small)',
      color: 'var(--text-muted)'
    }
  }, desc)), /*#__PURE__*/React.createElement(F, null))));
}
Object.assign(__ds_scope, { FooterOptions });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/homepage/FooterOptions.jsx", error: String((e && e.message) || e) }); }

// ui_kits/homepage/HomepageScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const PROJECTS = [{
  title: 'Atera homepage',
  headline: 'Rebuilding Atera’s homepage around Robin',
  year: '2026',
  disciplines: 'Web design, Design system, Art direction'
}, {
  title: 'Full Autonomous IT',
  headline: 'Showing what real autonomy looks like',
  year: '2026',
  disciplines: 'Visual language, UI design, Motion'
}, {
  title: 'PeerUp and Impact',
  headline: 'Two ways to say thank you',
  year: '2026',
  disciplines: 'Brand identity, Print, Internal campaign'
}, {
  title: 'twig',
  headline: 'A play kit that sends kids outside',
  year: '2025',
  disciplines: 'Brand identity, Packaging, Illustration'
}, {
  title: 'Mishala',
  headline: 'A newspaper logo, grown into a typeface',
  year: '2026',
  disciplines: 'Type design'
}];
const A = '../../assets/';
const COVERS = [null, null, A + 'peerup-hero.png', A + 'twig-hero.png', A + 'mishala-hero.png'];
const S = '3 / 2',
  P = '4 / 5';
const PLAY = [{
  title: 'Ruthie',
  tag: 'Brand Identity, Illustration, Packaging Design, Exhibition Design',
  year: '2025',
  text: 'Ruthie is a fashion doll that blends Western toy aesthetics with Israeli imagery to explore the gap between idealized femininity and women’s everyday lives in Israel.',
  cover: A + 'ruthie-backs.mp4',
  media: [{
    kind: 'loop',
    ratio: P,
    src: A + 'ruthie-backs.mp4'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ruthie-1.jpg'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ruthie-2.jpg'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ruthie-3.jpg'
  }, {
    kind: 'loop',
    ratio: P,
    src: A + 'ruthie-dolls.mp4'
  }]
}, {
  title: 'Ginatime',
  tag: 'Brand Identity, Print Design, Photography, Social Media Design',
  year: '2024',
  text: 'A visual identity for Givatime, a therapeutic community garden open to all Givatayim residents, from a custom logotype to a welcome guide for new gardeners.',
  cover: A + 'ginatime-poster-blue.png',
  media: [{
    kind: 'image',
    ratio: P,
    src: A + 'ginatime-poster-blue.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ginatime-poster-cherry.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ginatime-wall.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ginatime-tote.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ginatime-tote-wall.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ginatime-sign.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ginatime-booklet.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'ginatime-hat.png'
  }]
}, {
  title: "Asufa's Passover Haggadah",
  tag: 'Illustration, Print Design',
  year: '2025',
  text: 'I designed the “Vehi She’amda” spread for the 2025 edition of Asufa’s annual Passover Haggadah, a collaboration between the Israeli design retailer and 45 designers and illustrators.',
  cover: A + 'asufa-spread.png',
  media: [{
    kind: 'image',
    ratio: P,
    src: A + 'asufa-spread.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'asufa-pyramid.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'asufa-cup.png'
  }]
}, {
  title: 'Everybody Loves Me',
  tag: 'Animation, Pixel Art, Music Video',
  year: '2023',
  text: 'An animated music video for Israeli artist Noga’s “כולם מאוהבים בי” (Everybody Loves Me) using vector graphics in a pixel art style.',
  cover: A + 'everybody-loves-me.mp4',
  media: [{
    kind: 'loop',
    ratio: '16 / 9',
    src: A + 'everybody-loves-me.mp4',
    controls: true
  }]
}, {
  title: 'Albums & Singles Covers',
  tag: '',
  year: '',
  text: '',
  cover: A + 'covers-2.png',
  media: [{
    kind: 'image',
    ratio: '1 / 1',
    src: A + 'covers-2.png'
  }, {
    kind: 'image',
    ratio: '1 / 1',
    src: A + 'covers-1.png'
  }, {
    kind: 'image',
    ratio: '1 / 1',
    src: A + 'covers-3.png'
  }, {
    kind: 'image',
    ratio: '1 / 1',
    src: A + 'covers-4.png'
  }]
}, {
  title: 'Posters',
  tag: '',
  year: '',
  text: '',
  cover: A + 'posters-flamingo.png',
  media: [{
    kind: 'image',
    ratio: P,
    src: A + 'posters-flamingo.png'
  }, {
    kind: 'image',
    ratio: P,
    src: A + 'posters-promised-land.png'
  }, {
    kind: 'image',
    ratio: '7 / 10',
    src: A + 'posters-atwd.png'
  }]
}];
const EM = {
  fontStyle: 'normal',
  fontWeight: 500,
  color: 'var(--text-accent)'
};

// Smooth-scroll to the first project, landing where its sticky info column sits (header + 32px).
function scrollToWork(e) {
  e.preventDefault();
  const el = document.getElementById('p1');
  if (!el) return;
  const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - hh - 32,
    behavior: reduced ? 'auto' : 'smooth'
  });
}
function HomepageScreen() {
  const bp = Breakpoints.use();
  const [active, setActive] = React.useState(null);
  const covers = React.useRef(PROJECTS.map(() => React.createRef())).current;
  const tiles = React.useRef(PLAY.map(() => React.createRef())).current;
  const [openPlay, setOpenPlay] = React.useState(null);
  const touch = bp.down('laptop') || !window.matchMedia('(hover: hover)').matches; // cover loops: hover from 1024, centered below

  React.useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      if (window.innerWidth < Breakpoints.min.laptop || !window.matchMedia('(hover: hover)').matches) {
        let best = null,
          bd = Infinity;
        covers.forEach((r, i) => {
          if (!r.current) return;
          const b = r.current.getBoundingClientRect();
          const d = Math.abs(b.top + b.height / 2 - vh / 2);
          if (d < bd) {
            bd = d;
            best = i;
          }
        });
        setActive(bd < vh * 0.3 ? best : null);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onResize = () => onScroll();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    window.addEventListener('resize', onResize);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      overflowX: 'clip',
      background: 'var(--surface-page)',
      '--pad-x': 'var(--page-x)'
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    current: "Work"
  }), /*#__PURE__*/React.createElement("main", {
    id: "top",
    style: {
      position: 'relative',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(PixelHero, {
    style: {
      marginTop: 'calc(-1 * var(--header-h))'
    }
  }, /*#__PURE__*/React.createElement("p", {
    "data-pixel-avoid": "",
    style: {
      margin: 0,
      maxWidth: '100%',
      fontSize: 'var(--fs-hero-sub)',
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
      textWrap: 'balance'
    }
  }, "I craft new brands and push existing ones further.", bp.name === 'mobile' ? ' ' : /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("em", {
    style: EM
  }, "Websites"), ", ", /*#__PURE__*/React.createElement("em", {
    style: EM
  }, "campaigns"), " and ", /*#__PURE__*/React.createElement("em", {
    style: {
      ...EM,
      whiteSpace: 'nowrap'
    }
  }, "visual systems"), ",", bp.name === 'mobile' ? ' ' : /*#__PURE__*/React.createElement("br", null), "imagined vividly and finished precisely."), /*#__PURE__*/React.createElement(Button, {
    href: "#p1",
    variant: "solid",
    size: "md",
    arrow: "down",
    onClick: scrollToWork,
    style: {
      transition: 'background-color var(--dur-3) var(--ease-in-out), color var(--dur-3) var(--ease-in-out), border-color var(--dur-3) var(--ease-in-out)'
    }
  }, "See all work")), /*#__PURE__*/React.createElement("section", {
    id: "work",
    "aria-labelledby": "work-h",
    style: {
      padding: 'var(--space-6) var(--pad-x) var(--section-y)',
      scrollMarginTop: 'var(--header-h)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    id: "work-h",
    style: {
      position: 'absolute',
      width: 1,
      height: 1,
      overflow: 'hidden',
      clip: 'rect(0 0 0 0)',
      whiteSpace: 'nowrap'
    }
  }, "Selected work"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--stack-y)'
    }
  }, PROJECTS.map((p, i) => /*#__PURE__*/React.createElement(ProjectCard, _extends({
    key: p.title,
    id: 'p' + (i + 1)
  }, p, {
    cover: COVERS[i],
    coverRef: covers[i],
    playing: active === i,
    coverLabel: p.title + ': cover image, ' + (touch ? 'loop plays when centered' : 'loop on hover'),
    onActivate: () => !touch && setActive(i),
    onDeactivate: () => !touch && setActive(null)
  }))))), /*#__PURE__*/React.createElement("section", {
    id: "play",
    "aria-labelledby": "play-h",
    style: {
      padding: (bp.name === 'mobile' ? '8px' : '0') + ' var(--pad-x) var(--section-y)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(var(--cols-2), minmax(0, 1fr))',
      gap: 'var(--space-3) var(--gutter)',
      alignItems: 'start',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    id: "play-h",
    style: {
      margin: 0,
      fontFamily: 'var(--font-head)',
      fontWeight: 'var(--fw-title)',
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em'
    }
  }, "Playground"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 'var(--lh-paragraph)',
      color: 'var(--text-paragraph)',
      maxWidth: '40ch'
    }
  }, "Visual identities, illustration, motion and cover art. These projects give me room to experiment with style and technique."))), /*#__PURE__*/React.createElement(PlayBoard, {
    items: PLAY,
    mediaRefs: tiles,
    onOpen: setOpenPlay
  })), /*#__PURE__*/React.createElement("section", {
    id: "about",
    "aria-labelledby": "about-h",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(var(--cols-2), minmax(0, 1fr))',
      gap: 'var(--space-4) var(--gutter)',
      padding: (bp.name === 'mobile' ? '8px' : '0') + ' var(--pad-x) var(--section-y)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    id: "about-h",
    style: {
      margin: 0,
      fontFamily: 'var(--font-head)',
      fontWeight: 'var(--fw-title)',
      fontSize: 'var(--fs-title-lg)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em'
    }
  }, "Hi, I'm Bar"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 'var(--lh-paragraph)',
      color: 'var(--text-paragraph)',
      maxWidth: '52ch',
      textWrap: 'pretty'
    }
  }, "I'm a multidisciplinary designer, working across web, brand, campaigns and type. I studied Visual Communication at Shenkar and fell hard for branding and typography: I love the small details, deep research and playing with letters without end."), /*#__PURE__*/React.createElement(TextLink, {
    href: "#about"
  }, "More about me")))), /*#__PURE__*/React.createElement(PlayViewer, {
    items: PLAY,
    index: openPlay,
    onIndex: setOpenPlay,
    onClose: () => setOpenPlay(null),
    getOrigin: i => tiles[i] && tiles[i].current
  }), /*#__PURE__*/React.createElement(SiteFooter, {
    background: /*#__PURE__*/React.createElement(PixelField, {
      fade: "top",
      style: {
        position: 'absolute',
        inset: 0
      }
    })
  }));
}
Object.assign(__ds_scope, { HomepageScreen });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/homepage/HomepageScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.HeroBackground = __ds_scope.HeroBackground;

__ds_ns.HeroName = __ds_scope.HeroName;

__ds_ns.PixelField = __ds_scope.PixelField;

__ds_ns.PixelHero = __ds_scope.PixelHero;

__ds_ns.Chapter = __ds_scope.Chapter;

__ds_ns.GoalCard = __ds_scope.GoalCard;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Lightbox = __ds_scope.Lightbox;

__ds_ns.MediaSlot = __ds_scope.MediaSlot;

__ds_ns.META_LIMITS = __ds_scope.META_LIMITS;

__ds_ns.MetaRow = __ds_scope.MetaRow;

__ds_ns.SectionLabel = __ds_scope.SectionLabel;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Text = __ds_scope.Text;

__ds_ns.Emphasis = __ds_scope.Emphasis;

__ds_ns.Breakpoints = __ds_scope.Breakpoints;

__ds_ns.ChapterIndex = __ds_scope.ChapterIndex;

__ds_ns.ProjectNav = __ds_scope.ProjectNav;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.PlayBoard = __ds_scope.PlayBoard;

__ds_ns.PlayTile = __ds_scope.PlayTile;

__ds_ns.PlayViewer = __ds_scope.PlayViewer;

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

__ds_ns.PlayOptions = __ds_scope.PlayOptions;

__ds_ns.CaseStudyScreen = __ds_scope.CaseStudyScreen;

__ds_ns.OverviewOptions = __ds_scope.OverviewOptions;

__ds_ns.FooterOptions = __ds_scope.FooterOptions;

__ds_ns.HomepageScreen = __ds_scope.HomepageScreen;

})();
