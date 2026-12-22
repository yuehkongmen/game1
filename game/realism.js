// 擬真場景 (realistic stage art). The original stages stay in main.js exactly as they were; this file adds a second,
// physically based set of art on top and switches between the two at any time (settings, pause screen or the O key).
//   first stage : 霧杉古殿, an optional alternative and an original design (weathered cedar, flagstone, moonlight through an open roof). It reads the
//                 stage's own collision boxes, so stairs, galleries, columns and walls stand exactly where they did.
//   night city  : the same Taipei street model; its own shaders gain weathering, wet asphalt, believable window light and air.
// Switching flips material.visible, never object.visible, so cutscenes and grapple ray tests are not disturbed.
(function () {
'use strict';
const KEY = 'titanBoss.sceneArt.'; // + hall | city, each stage remembers its own choice
const params = new URLSearchParams(location.search);
// The hall opens in its original art; the night city opens refined, except on the 流暢 preset.
const state = { hall: false, city: true };
try { state.city = (params.get('quality') || localStorage.getItem('titanBoss.quality')) !== 'low'; } catch { /* private mode */ }
for (const k in state) {
  const q = params.get('scene'); let v = q === 'original' || q === 'real' ? q : null;
  try { v ??= localStorage.getItem(KEY + k); } catch { /* private mode */ }
  if (v) state[k] = v === 'real';
}
let waiting = null; // the current battle, kept so the second set of art can be built on first use
let live = null; // art of the current battle

// ------------------------------------------------------------------ deterministic random + tileable noise
function rand(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function layer(n, cx, cy, rng) { // one tileable value-noise octave, n x n, cx by cy cells
  const g = new Float32Array(cx * cy), out = new Float32Array(n * n);
  for (let i = 0; i < g.length; i++) g[i] = rng();
  const xi = new Int32Array(n), xj = new Int32Array(n), xf = new Float32Array(n);
  for (let x = 0; x < n; x++) { const f = x * cx / n, k = Math.floor(f), t = f - k; xi[x] = k; xj[x] = (k + 1) % cx; xf[x] = t * t * (3 - 2 * t); }
  for (let y = 0; y < n; y++) {
    const f = y * cy / n, k = Math.floor(f), t = f - k, w = t * t * (3 - 2 * t), a = k * cx, b = (k + 1) % cy * cx;
    for (let x = 0, o = y * n; x < n; x++, o++) {
      const p = g[a + xi[x]], q = g[a + xj[x]], r = g[b + xi[x]], s = g[b + xj[x]], u = xf[x];
      const top = p + (q - p) * u; out[o] = top + (r + (s - r) * u - top) * w;
    }
  }
  return out;
}
function fbm(n, cx, cy, oct, rng, gain = .5) {
  const out = new Float32Array(n * n); let amp = 1, sum = 0;
  for (let k = 0; k < oct && cx <= n && cy <= n; k++, cx *= 2, cy *= 2, amp *= gain) {
    const l = layer(n, cx, cy, rng); sum += amp;
    for (let i = 0; i < out.length; i++) out[i] += l[i] * amp;
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum;
  return out;
}
// height + tone -> RG slope, B tone
function pack(T, n, height, tone, strength) {
  const cv = document.createElement('canvas'); cv.width = cv.height = n;
  const c = cv.getContext('2d'), im = c.createImageData(n, n), d = im.data;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, dx = height[y * n + (x + 1) % n] - height[y * n + (x + n - 1) % n];
    const dy = height[(y + 1) % n * n + x] - height[(y + n - 1) % n * n + x];
    d[i * 4] = 128 - 127 * Math.max(-1, Math.min(1, dx * strength));
    d[i * 4 + 1] = 128 + 127 * Math.max(-1, Math.min(1, dy * strength)); // canvas rows run downward, v runs up
    d[i * 4 + 2] = 255 * Math.max(0, Math.min(1, tone[i])); d[i * 4 + 3] = 255;
  }
  c.putImageData(im, 0, 0);
  const t = new T.CanvasTexture(cv); t.wrapS = t.wrapT = 1000; t.anisotropy = 8; return t;
}
let maps = null;
function textures(T, mobile) {
  if (maps) return maps;
  const n = mobile ? 256 : 512, r = rand(7151);
  // conifer board: sharp dark latewood lines, fine fibre, a few drying cracks. Grain runs along v.
  const wander = fbm(n, 3, 1, 4, r), fibre = fbm(n, 64, 2, 3, r), broad = fbm(n, 4, 2, 4, r), crack = fbm(n, 14, 1, 3, r);
  const wh = new Float32Array(n * n), wt = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, a = x / n * 11 + wander[i] * 3.4, saw = a - Math.floor(a);
    const ring = Math.pow(saw, 3.2) * (1 - Math.pow(Math.max(0, saw - .86) / .14, 2));
    const gap = Math.max(0, 1 - Math.abs(crack[i] - .5) * 95) * (broad[i] > .52 ? 1 : 0);
    wh[i] = .5 + .20 * ring + .34 * (fibre[i] - .5) - .5 * gap;
    wt[i] = .80 - .36 * ring + .42 * (fibre[i] - .5) + .34 * (broad[i] - .5) - .55 * gap;
  }
  // stone: broad undulation, tooled grain, pits
  const s1 = fbm(n, 4, 4, 6, r, .56), s2 = fbm(n, 48, 48, 3, r), s3 = fbm(n, 7, 7, 4, r);
  const sh = new Float32Array(n * n), st = new Float32Array(n * n);
  for (let i = 0; i < sh.length; i++) {
    const pit = Math.max(0, s2[i] - .62) * 3.2, vein = Math.max(0, 1 - Math.abs(s3[i] - .5) * 60);
    sh[i] = .55 * s1[i] + .30 * s2[i] - .5 * pit - .12 * vein;
    st[i] = .5 + 1.15 * (s1[i] - .5) + .42 * (s2[i] - .5) - .55 * pit - .13 * vein;
  }
  return maps = { wood: pack(T, n, wh, wt, 3.0), stone: pack(T, n, sh, st, 3.4), n };
}

// ------------------------------------------------------------------ shared GLSL
const VERT_PARS = `
varying vec3 vP,vS,vNo,vAx,vAy,vAz,vWp;varying float vSeed;
#ifdef CELLS
attribute vec2 aCell;varying vec2 vCell;
#endif
`;
const VERT_MAIN = `
#include <project_vertex>
{
  mat4 iM=modelMatrix;
  #ifdef USE_INSTANCING
    iM=modelMatrix*instanceMatrix;
  #endif
  vS=vec3(length(iM[0].xyz),length(iM[1].xyz),length(iM[2].xyz));
  vP=position*vS;vNo=normal;
  mat3 V=mat3(viewMatrix);
  vAx=V*(iM[0].xyz/vS.x);vAy=V*(iM[1].xyz/vS.y);vAz=V*(iM[2].xyz/vS.z);
  vWp=(iM*vec4(position,1.)).xyz;
  vSeed=fract(sin(dot(floor(iM[3].xyz*8.+.5),vec3(12.9898,78.233,37.719)))*43758.5453);
  #ifdef CELLS
    vCell=aCell;
  #endif
}
`;
const FRAG_PARS = `
varying vec3 vP,vS,vNo,vAx,vAy,vAz,vWp;varying float vSeed;
#ifdef CELLS
varying vec2 vCell;uniform sampler2D uCells;
#endif
uniform sampler2D uWood,uStone,uPool;uniform vec3 uTint,uDark;uniform float uGloss,uWorn,uTime;
vec3 sAlb,sEmi,sN;float sRough,sMetal,sAO;
float h1(float a){return fract(sin(a*127.1+3.7)*43758.5453);}
float h2(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}
// warm lamps on the ground floor (r) and contact shade (g), baked over the 178 m square
vec2 pool(vec3 w){vec2 t=texture2D(uPool,vec2(w.x,-w.z)/178.+.5).rg;return vec2(t.r*exp(-max(0.,w.y-.6)*.32),mix(1.,t.g,exp(-max(0.,w.y)*1.4)));}
`;
const BOX_FACE = `
  vec3 an=abs(vNo);vec2 q,hs;vec3 tU,tV;sN=vNo;
  if(an.x>.5){q=vP.zy;hs=vS.zy*.5;tU=vec3(0.,0.,1.);tV=vec3(0.,1.,0.);}
  else if(an.y>.5){q=vP.xz;hs=vS.xz*.5;tU=vec3(1.,0.,0.);tV=vec3(0.,0.,1.);}
  else{q=vP.xy;hs=vS.xy*.5;tU=vec3(1.,0.,0.);tV=vec3(0.,1.,0.);}
`;
const SURFACE = {
  // sawn cedar: grain along the longest side, softened and worn arrises, end grain, dust on top faces
  timber: BOX_FACE + `
  float longest=max(vS.x,max(vS.y,vS.z)),across=dot(an,vS);
  if(hs.y>hs.x){q=q.yx;hs=hs.yx;vec3 t=tU;tU=tV;tV=t;}
  bool endGrain=across>longest*.98&&longest>hs.x*3.;
  vec2 st=vec2(q.y/.62+vSeed*7.3+an.y*.37,q.x/2.7+vSeed*13.1+an.x*.21);
  vec3 g=texture2D(uWood,st).xyz;
  float big=texture2D(uStone,vec2(dot(vWp,vec3(.071,.0,.063)),vWp.y*.052)+vSeed).z;
  if(endGrain){float r=length(q-hs*vec2(.3,-.4));g=vec3(.5,.5,.45+.25*sin(r*95.+big*9.));}
  float bev=min(.045,.28*min(hs.x,hs.y));
  vec2 da=hs-abs(q)-(g.z-.6)*bev*.5,b=clamp(1.-da/bev,0.,1.);
  sN+=(tV*(g.x-.5)-tU*(g.y-.5)*.35)*1.15+(tU*b.x*b.x*sign(q.x)+tV*b.y*b.y*sign(q.y))*.8;
  float edge=max(b.x,b.y),up=smoothstep(.6,.95,dot(vNo,vec3(0.,1.,0.)));
  float tone=clamp(g.z*(.72+.5*big)+.16*(vSeed-.5),0.,1.);
  sAlb=mix(uDark,uTint,tone);
  sAlb=mix(sAlb,uTint*1.22+.02,edge*uWorn*smoothstep(.35,.7,big+.25*g.z));
  sAlb*=mix(.62,1.,smoothstep(.0,2.2,vWp.y+big));
  sAlb=mix(sAlb,vec3(.23,.21,.18),up*.26*smoothstep(.35,.75,big));
  sRough=mix(.86,.60,uGloss)-.12*(g.z-.5)+.12*up;sMetal=0.;
  sAO=.55+.45*smoothstep(.0,.55,g.z);
`,
  // round member (posts, plinth drums): grain or tooling around a cylinder
  drum: `
  sN=vNo;float a=atan(vP.z,vP.x),rad=length(vP.xz);
  vec3 g=texture2D(uWood,vec2(a*rad/.72+vSeed*3.,vP.y/3.1+vSeed)).xyz;
  float big=texture2D(uStone,vec2(a*.35+vSeed,vWp.y*.045)).z;
  vec3 tU=vec3(-sin(a),0.,cos(a));
  sN+=tU*(g.x-.5)*1.3+vec3(0.,1.,0.)*(g.y-.5)*.3;
  sAlb=mix(uDark,uTint,clamp(g.z*(.70+.55*big),0.,1.));
  sAlb*=mix(.55,1.,smoothstep(0.,4.,vWp.y+2.*big));
  float hand=smoothstep(.4,1.2,vWp.y)*(1.-smoothstep(1.6,2.8,vWp.y));
  sRough=.74-.22*hand-.1*(g.z-.5);sMetal=0.;sAO=.6+.4*g.z;
`,
  // coursed ashlar
  masonry: BOX_FACE + `
  float ch=uWorn>.2?.68:9.;float row=floor((q.y+hs.y)/ch),ry=uWorn>.2?fract((q.y+hs.y)/ch)*ch:4.;
  float sx=uWorn>.2?(q.x+h1(row+vSeed*9.)*2.)/1.42:.5,c0=floor(sx),jl=(h2(vec2(c0,row))-.5)*.44,jr=(h2(vec2(c0+1.,row))-.5)*.44;
  if(sx<c0+jl){c0-=1.;}else if(sx>c0+1.+jr){c0+=1.;}
  jl=c0+(h2(vec2(c0,row))-.5)*.44;jr=c0+1.+(h2(vec2(c0+1.,row))-.5)*.44;
  float id=h2(vec2(c0*1.7+vSeed,row*3.1));
  vec2 near=vec2(min(sx-jl,jr-sx)*1.42,min(ry,ch-ry)),side=vec2(sx-jl<jr-sx?-1.:1.,ry<ch*.5?-1.:1.);
  vec3 g=texture2D(uStone,q/1.7+vec2(id*9.,id*5.)).xyz;
  float big=texture2D(uStone,vec2(dot(vWp.xz,vec2(1.)),vWp.y)*.036).z,chip=(g.z-.5)*.05;
  vec2 b=clamp(1.-(near-.014-chip)/.045,0.,1.);float px=length(fwidth(q))*.8,joint=(1.-smoothstep(.006,.022+px,min(near.x,near.y)-chip*.5))*min(1.,.05/(px+.03));
  sN+=(tU*(g.x-.5)-tV*(g.y-.5))*1.5+(tU*b.x*b.x*side.x+tV*b.y*b.y*side.y)*.6+(tU*(h1(id*7.)-.5)+tV*(h1(id*13.)-.5))*.10;
  sAlb=mix(uDark,uTint,clamp(.18+.78*g.z+.42*(id-.5),0.,1.));
  sAlb*=.62+.62*big;
  if(uWorn<.2){vec2 dd=hs-abs(q),bb=clamp(1.-(dd-chip*.6)/.05,0.,1.);sN+=(tU*bb.x*bb.x*sign(q.x)+tV*bb.y*bb.y*sign(q.y))*.8;sAlb*=1.+.35*max(bb.x,bb.y);}
  // rain streaks and moss creeping up from the ground
  float moss=smoothstep(.52,.72,big+.22*g.z)*(1.-smoothstep(.4,5.5,vWp.y))*.75*uWorn;
  sAlb=mix(sAlb,vec3(.052,.066,.035)*(.6+g.z),moss);
  sAlb=mix(sAlb,uDark*.35,joint*.85);
  sRough=.88-.10*g.z;sMetal=0.;sAO=mix(1.,.45,joint)*(.7+.3*g.z);
`,
  // storeys of lime plaster between timbers, with deep round-headed windows; some rooms are lit
  facade: BOX_FACE + `
  float y=q.y+hs.y,storey=floor(y/5.5),sy=y-storey*5.5,bay=floor((q.x+hs.x)/3.6833),bx=(q.x+hs.x)-(bay+.5)*3.6833;
  vec4 cell=texture2D(uCells,vec2((bay+vCell.x*6.+.5)/192.,(storey+.5)/16.));float rr=h2(vec2(bay+vCell.x*6.,storey*1.7));
  vec3 g=texture2D(uStone,q/2.3+vCell.x*.31).xyz;float big=texture2D(uStone,q*.061+vCell.x*.17).z;
  vec3 plaster=vec3(.40,.365,.315)*(.55+.62*big)*(.78+.36*g.z);
  // soot and damp under each beam, runs below the sills
  float run=texture2D(uWood,vec2(q.x/2.1,q.y/9.+vCell.x)).z;
  plaster*=mix(.42,1.,smoothstep(-.1,1.5,5.2-sy+run*.5))*mix(.66,1.,smoothstep(.2,.9,run+.25*smoothstep(0.,1.7,sy)));
  float lost=smoothstep(.70,.76,big+.13*g.z);plaster=mix(plaster,vec3(.20,.155,.12)*(.5+g.z),lost);
  sN+=(tU*(g.x-.5)-tV*(g.y-.5))*(.75+lost);
  sAlb=plaster;sRough=.93;sMetal=0.;sAO=1.;
  bool face=an.z>.5&&storey>.5;
  if(face&&cell.r>.12){
    vec2 w=vec2(bx,sy-1.35);float half_=.66,rise=1.62;
    float d=w.y>rise?length(vec2(w.x,w.y-rise))-half_:max(abs(w.x)-half_,-w.y);
    d=max(d,-w.y);
    // stone surround
    if(d>0.&&d<.24&&w.y>-.02||(w.y<=0.&&w.y>-.2&&abs(w.x)<1.02)){
      vec3 k=texture2D(uStone,q/.9+.4).xyz;
      sAlb=mix(vec3(.085,.082,.078),vec3(.27,.26,.24),k.z)*(.7+.5*big);
      vec2 out_=w.y>rise?normalize(w-vec2(0.,rise)):vec2(sign(w.x),0.);
      float r=clamp(d/.24,0.,1.);
      sN=vNo+(tU*out_.x+tV*out_.y)*(smoothstep(.72,1.,r)-smoothstep(.28,0.,r))*.9+(tU*(k.x-.5)-tV*(k.y-.5))*1.2;
      sRough=.82;
    }else if(d<=0.){
      // look through the opening: a reveal .5 m deep, leaded glass at the back of it
      vec3 vd=normalize(-vViewPosition);vec3 ld=vec3(dot(vd,vAx),dot(vd,vAy),dot(vd,vAz));
      vec2 par=ld.xy/max(.18,abs(ld.z)),wi=w+par*.42;
      float di=wi.y>rise?length(vec2(wi.x,wi.y-rise))-half_:max(abs(wi.x)-half_,-wi.y);
      if(di>-.03){ // jamb
        sAlb=vec3(.17,.155,.135)*(.6+.7*g.z);sN=normalize(vNo*.35-(tU*sign(wi.x)*step(abs(wi.x),half_+9.)));
        sEmi+=vec3(1.,.50,.19)*cell.g*.36*smoothstep(1.4,.0,di);sRough=.9;sAO=.55;
      }else{
        vec2 lead=abs(fract(wi/vec2(.33,.41)+vec2(.5,.0))-.5);float bar=min((.5-lead.x)*.33,(.5-lead.y)*.41);
        float glass=smoothstep(.012,.02,bar),mull=smoothstep(.03,.045,abs(wi.x));
        vec2 pane=floor(wi/vec2(.33,.41)+vec2(.5,.0));float p=h2(pane+vCell.x*7.+bay);
        sAlb=vec3(.018);sMetal=.0;sRough=.16+.22*p;
        sN=vNo+(tU*(p-.5)+tV*(h1(p*9.)-.5))*.16;
        // room behind: warm wall, brighter near its lamp, shelves in silhouette
        vec2 deep=wi+par*1.7;float glow=exp(-dot(deep-vec2(.5*(rr*2.-1.),1.5),deep-vec2(.5*(rr*2.-1.),1.5))*.62);
        float shelf=step(.5,fract(deep.y*1.35))*step(.45,h2(floor(vec2(deep.x*4.,deep.y*1.35))+rr*31.));
        vec3 room=mix(vec3(.85,.34,.10),vec3(1.,.62,.27),glow)*(.16+1.5*glow)*(1.-.55*shelf);
        sEmi+=room*cell.g*1.35*(.72+.5*p)*glass*mull;
        sAlb=mix(vec3(.03,.028,.026),sAlb,glass*mull);sRough=mix(.55,sRough,glass);
      }
    }
  }
  if(an.z>.5&&storey<.5){ // ground floor: planked doors set back in the arcade
    vec2 w=vec2(bx,sy-.9);float d=w.y>2.1?length(vec2(w.x,w.y-2.1))-1.18:abs(w.x)-1.18;
    float pl=fract(bx/.236),pid=floor(bx/.236);vec3 k=texture2D(uWood,vec2(bx/.62+pid*.37,q.y/2.7+pid*.19)).xyz;
    if(d<0.){sAlb=mix(vec3(.030,.022,.017),vec3(.150,.108,.075),k.z)*mix(.3,1.,smoothstep(.0,.05,min(pl,1.-pl)))*mix(.45,1.,smoothstep(0.,-.22,d));
      sN=vNo+tU*((k.x-.5)*1.1+(smoothstep(.10,0.,pl)-smoothstep(.10,0.,1.-pl))*-.5);
      float band=min(abs(w.y-.55),abs(w.y-1.75));if(band<.07){sAlb=vec3(.050,.046,.043)*(.6+g.z);sMetal=.7;sRough=.55;sN=vNo+tV*sign(w.y-1.15)*smoothstep(.04,.07,band)*.4;}
    }else sAlb*=mix(.5,1.,smoothstep(0.,.3,d));
  }
  // wall lamps throw a pool of light on the plaster around them
  if(an.z>.5){vec2 l=vec2(bx+1.8417*sign(-bx),sy-3.55);float s=step(.5,texture2D(uCells,vec2((bay+step(0.,bx)-1.+vCell.x*6.+.5)/192.,(storey+.5)/16.)).b);sEmi+=sAlb*vec3(1.,.56,.24)*s*1.5*exp(-dot(l,l)*.55);}
`,
  // worn flagstones, slightly uneven and damp, with a bronze inlay
  floor: `
  sN=vec3(0.,0.,1.);vec2 w=vWp.xz;
  float rh=1.18,row=floor(w.y/rh),ry=w.y-row*rh,wd=1.35+.75*h1(row*1.3),sx=(w.x+h1(row)*5.)/wd,c0=floor(sx);
  float jl=(h2(vec2(c0,row))-.5)*.4,jr=(h2(vec2(c0+1.,row))-.5)*.4;
  if(sx<c0+jl)c0-=1.;else if(sx>c0+1.+jr)c0+=1.;
  jl=c0+(h2(vec2(c0,row))-.5)*.4;jr=c0+1.+(h2(vec2(c0+1.,row))-.5)*.4;
  float id=h2(vec2(c0*1.3+.7,row*2.9));
  float ang=floor(id*4.)*1.5708;vec2 rq=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*w;
  vec3 g=texture2D(uStone,rq/2.1+id*vec2(7.,3.)).xyz,fine=texture2D(uStone,w/.47).xyz;
  float big=texture2D(uStone,w*.021+.13).z,mid=texture2D(uStone,w*.067+.4).z;
  float chip=(fine.z-.5)*.03+(g.z-.5)*.03;
  vec2 near=vec2(min(sx-jl,jr-sx)*wd,min(ry,rh-ry)),side=vec2(sx-jl<jr-sx?-1.:1.,ry<rh*.5?-1.:1.);
  vec2 b=clamp(1.-(near-.012-chip)/.055,0.,1.)*min(1.,.03/(length(fwidth(w))+.012));float px=length(fwidth(w))*.7,joint=(1.-smoothstep(.004,.022+px,min(near.x,near.y)-chip*.6))*min(1.,.045/(px+.02));
  vec2 slope=(mat2(cos(ang),sin(ang),-sin(ang),cos(ang))*(g.xy-.5)*vec2(1.,-1.)*.55+(fine.xy-.5)*vec2(1.,-1.)*.42);
  slope+=(vec2(h1(id*7.),h1(id*13.))-.5)*.034+b*b*side*.42;
  // damp gathers in low, shaded patches: darker, smoother, flatter
  float wet=smoothstep(.50,.80,big*.62+mid*.42+.10*(1.-g.z)+.05*(id-.5))*(1.-.6*joint);
  slope*=mix(1.,.16,wet);
  sAlb=mix(uDark,uTint,clamp(.12+.62*g.z+.24*fine.z+.40*(id-.5),0.,1.))*(.70+.52*mid);
  sAlb=mix(sAlb,vec3(.105,.093,.075)*(.6+.6*fine.z),joint*.9);
  sAlb*=mix(1.,.55,wet)*mix(vec3(1.),vec3(1.06,.98,.88),mid);
  sRough=mix(.70-.20*g.z,.15+.12*fine.z,wet);sMetal=0.;sAO=mix(1.,.55,joint);
  float r=length(w);
  for(int i=0;i<2;i++){
    float c=i==0?12.2:24.55,h=i==0?.085:.06,k=abs(r-c)-h;
    float seam=abs(fract(atan(w.y,w.x)*(i==0?7.6394:15.279))-.5);
    if(k<.02){float in_=smoothstep(.0,-.02,k)*smoothstep(.004,.012,(.5-seam)*c*.13);float pat=smoothstep(.35,.72,mid*.6+fine.z*.45);
      sAlb=mix(sAlb*.4,mix(vec3(.40,.25,.115),vec3(.075,.105,.085),pat*.85),in_);sMetal=in_*(1.-.7*pat);sRough=mix(.8,mix(.30,.72,pat)+.08*fine.z,in_);slope*=.45;}
  }
  sN=vec3(slope,1.);
`,
  // cast bronze / wrought iron
  metal: `
  sN=vNo;vec3 g=texture2D(uStone,vec2(atan(vP.z,vP.x)*.6+vP.x*.7,vP.y*1.6+vP.z*.7)+vSeed).xyz;
  float pat=smoothstep(.36,.68,g.z+.12*(vSeed-.5));
  sAlb=mix(uTint,uDark,pat);sMetal=mix(.92,.35,pat);sRough=mix(.34,.70,pat);sN+=vec3(g.x-.5,g.y-.5,g.x-.5)*.25;sAO=1.;
`,
  // blown-glass lamp: bright core low in the globe, dimmer rim, slow uneven flame
  glass: `
  sN=vNo;float flick=.86+.09*sin(uTime*(5.1+3.*vSeed)+vSeed*40.)+.05*sin(uTime*13.7+vSeed*90.);
  vec3 vd=normalize(vViewPosition);float f=clamp(dot(normalize(vNo.x*vAx+vNo.y*vAy+vNo.z*vAz),vd),0.,1.);
  float hy=vP.y/vS.y;float core=pow(f,2.2)*exp(-pow((hy+.10)*3.1,2.));
  sAlb=vec3(.05,.035,.02);sRough=.12;sMetal=0.;sAO=1.;
  sEmi=(mix(vec3(.80,.24,.045),vec3(1.,.50,.17),core)*(.10+.42*f*f)*smoothstep(-.55,.1,hy+.2)+vec3(1.,.74,.38)*core*core*3.4)*flick*uGloss;
`,
  // split shakes on the roof planes
  shakes: BOX_FACE + `
  float row=floor(q.y/.42),ry=fract(q.y/.42),sx=q.x/.27+h1(row)*3.,c0=floor(sx),fx=fract(sx),id=h2(vec2(c0,row));
  vec3 g=texture2D(uWood,vec2(q.x/.62+id*3.,q.y/2.4+id)).xyz;
  sAlb=mix(uDark,uTint,clamp(g.z*.7+.5*(id-.5)+.1,0.,1.))*mix(.35,1.,smoothstep(.0,.22,ry))*mix(.45,1.,smoothstep(.0,.06,min(fx,1.-fx)));
  sN+=tU*(g.x-.5)+tV*(.30-.2*id);sRough=.88;sMetal=0.;sAO=.8;
`,
};

function makeMaterial(ctx, kind, opt = {}) {
  const { T } = ctx, m = new T.Standard({ color: 0xffffff, roughness: 1, metalness: 0 });
  const u = {
    uWood: { value: ctx.maps.wood }, uStone: { value: ctx.maps.stone }, uPool: { value: ctx.pool }, uCells: { value: ctx.cells || null },
    uTint: { value: new T.Color(opt.tint ?? 0x888888) }, uDark: { value: new T.Color(opt.dark ?? 0x222222) },
    uGloss: { value: opt.gloss ?? .3 }, uWorn: { value: opt.worn ?? .5 }, uTime: ctx.time,
  };
  m.defines = Object.assign({}, m.defines, kind === 'facade' ? { CELLS: '' } : {}, kind === 'floor' ? { ROOM: '' } : {});
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + VERT_PARS).replace('#include <project_vertex>', VERT_MAIN);
    let f = s.fragmentShader.replace('#include <common>', '#include <common>' + FRAG_PARS);
    if (kind === 'floor') {
      // the reflected ray is traced against the hall's own box, so lamps and the roof opening line up in the wet stone
      f = f.replace('#include <envmap_physical_pars_fragment>', ctx.chunk.envmap_physical_pars_fragment.replace(
        'vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );',
        `vec3 lo=(vec3(-64.,-1.,-64.)-vWp)/reflectVec,hi=(vec3(64.,92.,64.)-vWp)/reflectVec,far_=max(lo,hi);
         reflectVec=normalize(vWp+reflectVec*min(min(far_.x,far_.y),far_.z)-vec3(0.,9.,0.));
         vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`));
    }
    f = f.replace('#include <map_fragment>', `sEmi=vec3(0.);sMetal=0.;sAO=1.;sRough=.8;{${SURFACE[kind]}}
      vec2 lamp=pool(vWp);sAO*=lamp.y;diffuseColor.rgb=max(sAlb,vec3(0.));
      ${kind === 'glass' ? '' : `vec3 wn=inverseTransformDirection(normalize(vNo.x*vAx+vNo.y*vAy+vNo.z*vAz),viewMatrix);
      sEmi+=diffuseColor.rgb*(1.-sMetal)*vec3(1.,.55,.235)*lamp.x*${kind === 'floor' ? '1.7' : kind === 'masonry' ? 'mix(.45,1.2,uWorn*2.)' : '1.2'};`}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(sRough,.06,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=sMetal;')
      .replace('#include <normal_fragment_maps>', 'normal=normalize(sN.x*vAx+sN.y*vAy+sN.z*vAz);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=sEmi;')
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=sAO;reflectedLight.indirectSpecular*=sAO;reflectedLight.directDiffuse*=mix(.62,1.,sAO);reflectedLight.directSpecular*=sAO;');
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => 'real-' + kind;
  m.userData.uniforms = u; ctx.materials.push(m); return m;
}

// ------------------------------------------------------------------ geometry helpers
function lathe(ctx, pts, seg) {
  const { T } = ctx, pos = [], nor = [], idx = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    for (let k = 0; k <= seg; k++) {
      const t = k / seg * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
      pos.push(pts[i][0] * c, pts[i][1], pts[i][0] * s); nor.push(dy / l * c, -dx / l, dy / l * s);
    }
  }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < seg; k++) { const a = i * (seg + 1) + k, b = a + seg + 1; idx.push(a, b, b + 1, a, b + 1, a + 1); }
  const g = new T.Geometry(); g.setAttribute('position', new T.Attribute(new Float32Array(pos), 3)); g.setAttribute('normal', new T.Attribute(new Float32Array(nor), 3)); g.setIndex(idx);
  return g;
}
class Batch {
  constructor(ctx, geo) { this.ctx = ctx; this.geo = geo; this.items = new Map(); }
  add(mat, x, y, z, w, h, d, yaw = 0, tilt = 0, roll = 0, cell = null) {
    let l = this.items.get(mat); if (!l) this.items.set(mat, l = []); l.push([x, y, z, w, h, d, yaw, tilt, roll, cell]);
  }
  build(root, cast = () => false) {
    const { T } = this.ctx, o = new T.Object3D();
    for (const [mat, l] of this.items) {
      const mesh = new T.Instanced(this.geo, mat, l.length);
      l.forEach((e, i) => { o.position.set(e[0], e[1], e[2]); o.scale.set(e[3], e[4], e[5]); o.rotation.set(e[7], e[6], e[8], 'YXZ'); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); });
      if (l[0][9]) { mesh.geometry = this.geo.clone(); mesh.geometry.setAttribute('aCell', new T.InstancedAttribute(new Float32Array(l.flatMap(e => e[9])), 2)); this.ctx.geometries.push(mesh.geometry); }
      mesh.instanceMatrix.needsUpdate = true; mesh.computeBoundingSphere(); mesh.receiveShadow = true; mesh.castShadow = cast(mat); mesh.name = '擬真 · ' + (mat.name || ''); root.add(mesh);
    }
  }
}

// ------------------------------------------------------------------ 霧杉古殿
function buildHall(ctx) {
  const { T, scene, world, mobile } = ctx, pi = Math.PI, rng = rand(90210), root = new T.Group();
  root.name = '霧杉古殿';
  const cube = new T.Box(1, 1, 1); ctx.geometries.push(cube);
  const mainStage = world.hallObjects.filter(o => world.stageNodes.includes(o));

  // read the walkable layout from the original colliders
  const plan = { blocks: [], columns: [], decks: [], ramps: [] };
  for (const o of world.grappleTargets) {
    const s = o.scale, p = o.position, e = { x: p.x, y: p.y, z: p.z, w: s.x, h: s.y, d: s.z, yaw: o.rotation.y, tilt: o.rotation.x };
    if (Math.abs(s.x - 22.2) < .01) plan.blocks.push(e); else if (Math.abs(s.x - 1.97) < .01) plan.columns.push(e);
    else if (Math.abs(s.z - 5.22) < .01) plan.decks.push(e); else if (Math.abs(s.x - 5.37) < .01) plan.ramps.push(e);
  }
  const lampSpots = [];
  for (const o of mainStage) if (o.isInstancedMesh && o.count < 60 && o.material.isMeshBasicMaterial && !o.material.map) {
    const m = new T.Matrix4(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); lampSpots.push([m.elements[12], m.elements[14]]); }
  }

  // ---- baked ground light (r) and contact shade (g)
  const N = 512, k = N / 178, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const c = cv.getContext('2d'); c.fillStyle = '#00ff00'; c.fillRect(0, 0, N, N);
  const shade = (x, z, w, d, yaw, soft, dark) => {
    c.save(); c.globalCompositeOperation = 'multiply'; c.translate((x + 89) * k, (z + 89) * k); c.rotate(-yaw);
    for (let i = 0; i < 6; i++) { const g = soft * (1 - i / 6), v = Math.round(255 * (1 - dark / 6)); c.fillStyle = `rgb(255,${v},255)`; c.fillRect((-w / 2 - g) * k, (-d / 2 - g) * k, (w + 2 * g) * k, (d + 2 * g) * k); }
    c.restore();
  };
  for (const e of plan.blocks) shade(e.x, e.z, e.w, e.d, e.yaw, 5.5, .95);
  for (const e of plan.columns) shade(e.x, e.z, 2.3, 2.3, e.yaw, 1.9, 1.1);
  for (const e of plan.ramps) shade(e.x, e.z, e.w, e.d * Math.cos(e.tilt), e.yaw, 1.3, .8);
  for (const [x, z] of lampSpots) shade(x, z, 1.1, 1.1, 0, .8, .9);
  c.globalCompositeOperation = 'lighter';
  const pool = (x, z, r, a) => { const px = (x + 89) * k, pz = (z + 89) * k, g = c.createRadialGradient(px, pz, 0, px, pz, r * k); for (let i = 0; i <= 8; i++) { const t = i / 8; g.addColorStop(t, `rgba(${Math.round(255 * a * Math.pow(1 - t, 2) / (1 + 5 * t * t))},0,0,1)`); } c.fillStyle = g; c.fillRect(px - r * k, pz - r * k, 2 * r * k, 2 * r * k); };
  for (const [x, z] of lampSpots) pool(x, z, 12, .92);
  for (const e of plan.columns) pool(e.x, e.z, 9, .42);
  ctx.pool = new T.CanvasTexture(cv); ctx.pool.anisotropy = 2; ctx.textures.push(ctx.pool);

  // ---- rooms: which windows exist, which are lit
  const cc = document.createElement('canvas'); cc.width = 192; cc.height = 16; const cx = cc.getContext('2d'), im = cx.createImageData(192, 16);
  for (let b = 0; b < 32; b++) for (let s = 0; s < 16; s++) for (let i = 0; i < 6; i++) {
    const at = ((15 - s) * 192 + b * 6 + i) * 4, lit = rng() < .34 - .012 * s; // canvas rows are flipped on upload
    im.data[at] = rng() < .16 ? 0 : 255; im.data[at + 1] = lit ? 120 + 135 * rng() : rng() < .2 ? 22 : 0; im.data[at + 2] = 0;
    im.data[at + 3] = 255;
  }
  cx.putImageData(im, 0, 0); ctx.cells = new T.CanvasTexture(cc); ctx.cells.magFilter = ctx.cells.minFilter = 1003; ctx.cells.generateMipmaps = false; ctx.textures.push(ctx.cells);

  const M = {
    beam: makeMaterial(ctx, 'timber', { tint: 0x7d6a56, dark: 0x2a211b, gloss: .25, worn: .55 }),
    rail: makeMaterial(ctx, 'timber', { tint: 0x8b7057, dark: 0x33261d, gloss: .75, worn: .9 }),
    deck: makeMaterial(ctx, 'timber', { tint: 0x907a62, dark: 0x3b2f26, gloss: .45, worn: .7 }),
    post: makeMaterial(ctx, 'drum', { tint: 0x83705b, dark: 0x2d241d }),
    stone: makeMaterial(ctx, 'masonry', { tint: 0x8a857c, dark: 0x35332f }),
    rough: makeMaterial(ctx, 'masonry', { tint: 0x5c5953, dark: 0x201f1d }),
    plinth: makeMaterial(ctx, 'masonry', { tint: 0x77726a, dark: 0x2c2a27, worn: 0 }),
    wall: makeMaterial(ctx, 'facade'),
    flags: makeMaterial(ctx, 'floor', { tint: 0x6c665d, dark: 0x292622 }),
    roof: makeMaterial(ctx, 'shakes', { tint: 0x655a4e, dark: 0x211c18 }),
    bronze: makeMaterial(ctx, 'metal', { tint: 0x8d6238, dark: 0x25302b }),
    iron: makeMaterial(ctx, 'metal', { tint: 0x55504c, dark: 0x1c1a19 }),
    glass: makeMaterial(ctx, 'glass', { gloss: 1.15 }),
  };
  for (const n in M) M[n].name = n;
  const B = new Batch(ctx, cube), at = (x, z, a) => (u, y, v) => [x + u * Math.cos(a) + v * Math.sin(a), y, z + v * Math.cos(a) - u * Math.sin(a)];

  // floor
  const floor = new T.Mesh(new T.Plane(178, 178), M.flags); ctx.geometries.push(floor.geometry); floor.rotation.x = -pi / 2; floor.position.y = .004; floor.receiveShadow = true; floor.name = '擬真 · 石板地'; root.add(floor);

  // outer walls
  for (let s = 0; s < 4; s++) { const p = at(0, 0, s * pi / 2); B.add(M.rough, ...p(0, 44, -82.2), 178, 88, .5, s * pi / 2); B.add(M.beam, ...p(0, 88.4, -81), 178, 1.5, 3.4, s * pi / 2); }

  const lampB = [], sconce = (p, yaw, scale = 1) => lampB.push([...p, scale, yaw]);
  plan.blocks.forEach((b, i) => {
    const p = at(b.x, b.z, b.yaw), F = b.d / 2, H = b.h, floors = Math.round(H / 5.5);
    B.add(M.wall, ...p(0, H / 2, F + .02), 22.1, H, .3, b.yaw, 0, 0, [i, floors]);
    for (const e of [-1, 1]) B.add(M.rough, ...p(e * 11.02, H / 2, 0), .16, H, b.d, b.yaw); // returns between neighbours
    // stone arcade carrying the timber storeys
    B.add(M.stone, ...p(0, .45, F + .42), 22.2, .9, .62, b.yaw);
    for (let j = 0; j <= 6; j++) {
      const u = -11.05 + j * 3.6833;
      B.add(M.stone, ...p(u, 2.75, F + .42), .98, 5.5, .82, b.yaw);
      B.add(M.beam, ...p(u, 5.5 + (H - 5.5) / 2, F + .32), .36, H - 5.5, .42, b.yaw);
    }
    B.add(M.stone, ...p(0, 5.32, F + .5), 22.3, .42, 1.06, b.yaw);
    for (let s = 1; s <= floors; s++) {
      const y = s * 5.5; B.add(M.beam, ...p(0, y, F + .42), 22.3, .46, .62, b.yaw);
      if (s === floors) continue;
      if (s % 2 === (i % 2)) { // gallery on every other storey
        B.add(M.deck, ...p(0, y + .30, F + 1.55), 22.3, .13, 2.5, b.yaw);
        B.add(M.beam, ...p(0, y + .10, F + 2.62), 22.3, .3, .24, b.yaw);
        B.add(M.rail, ...p(0, y + 1.42, F + 2.66), 22.3, .13, .19, b.yaw); B.add(M.rail, ...p(0, y + .56, F + 2.66), 22.3, .09, .11, b.yaw);
        for (let j = 0; j <= 6; j++) {
          const u = -11.05 + j * 3.6833;
          B.add(M.beam, ...p(u, y + .06, F + 1.5), .26, .32, 2.7, b.yaw);
          B.add(M.beam, ...p(u, y - .86, F + 1.34), .20, 2.5, .24, b.yaw, .92); // knee brace
          B.add(M.rail, ...p(u, y + .92, F + 2.66), .22, 1.34, .22, b.yaw);
        }
        const step = mobile ? 1.2278 : .6139; if (!mobile || s < 5) for (let u = -10.44; u < 11; u += step) B.add(M.rail, ...p(u, y + .98, F + 2.66), .075, .84, .075, b.yaw);
      }
      for (let j = 1; j < 6; j++) if (rng() < (s < 6 ? .22 : .13)) { const u = -11.05 + j * 3.6833; sconce(p(u, y + 3.55, F + .95), b.yaw, 1); im.data[((15 - s) * 192 + i * 6 + j - 1) * 4 + 2] = 255; }
    }
    B.add(M.roof, ...p(0, H + 1.5, F - 1.9), 24.4, .3, 9.6, b.yaw, .33); B.add(M.beam, ...p(0, H + .15, F + 2.45), 24.2, .4, .4, b.yaw);
  });

  // columns: stone plinth, one great trunk, bronze straps, spreading brackets
  const trunk = lathe(ctx, [[1.10, -.5], [1.03, -.46], [1.0, -.3], [.97, 0], [.93, .3], [.90, .5]], 28); ctx.geometries.push(trunk);
  const D = new Batch(ctx, trunk);
  const strap = lathe(ctx, [[.98, -.5], [1.03, -.42], [1.03, .42], [.98, .5]], 28); ctx.geometries.push(strap); const S = new Batch(ctx, strap);
  for (const e of plan.columns) {
    const p = at(e.x, e.z, e.yaw);
    D.add(M.post, e.x, 36.4, e.z, 1.08, 71, 1.08, rng() * 6);
    B.add(M.plinth, ...p(0, .42, 0), 2.72, .84, 2.72, e.yaw); B.add(M.plinth, ...p(0, .98, 0), 2.38, .30, 2.38, e.yaw);
    for (const y of [1.5, 9.4, 21, 38, 55]) S.add(M.bronze, e.x, y, e.z, 1.13 - .0016 * y, y < 2 ? .46 : .30, 1.13 - .0016 * y);
    for (const y of [17.5, 33, 48, 63]) { B.add(M.beam, ...p(0, y, 0), 6.6, .62, .74, e.yaw); B.add(M.beam, ...p(0, y - .55, 0), 4.3, .52, .66, e.yaw); B.add(M.beam, ...p(0, y, 0), .74, .60, 5.4, e.yaw); }
    for (const y of [4.6, 14]) for (const s of [-1, 1]) sconce(p(0, y, 1.36 * s), e.yaw + (s < 0 ? pi : 0), 1.25);
  }

  // crossing galleries
  for (const e of plan.decks) {
    const p = at(e.x, e.z, e.yaw), y = e.y, L = e.w;
    for (let i = -3; i <= 3; i++) B.add(M.deck, ...p(0, y + .33, i * .742), L, .14, .722, e.yaw);
    for (const s of [-1, 1]) {
      B.add(M.beam, ...p(0, y - .22, 2.25 * s), L, .74, .42, e.yaw);
      B.add(M.rail, ...p(0, y + 1.78, 2.46 * s), L, .15, .21, e.yaw); B.add(M.rail, ...p(0, y + .72, 2.46 * s), L, .10, .12, e.yaw);
      for (let u = -L / 2 + .4; u < L / 2; u += 3.2) B.add(M.rail, ...p(u, y + 1.12, 2.46 * s), .22, 1.5, .22, e.yaw);
      for (let u = -L / 2 + .8; u < L / 2; u += mobile ? 1.6 : .8) B.add(M.rail, ...p(u, y + 1.24, 2.46 * s), .08, 1.0, .08, e.yaw);
      for (let u = -L / 2 + 5; u < L / 2; u += 13) sconce(p(u, y - 1.5, 2.25 * s), e.yaw, 1.3);
    }
    for (let u = -L / 2 + 1; u < L / 2; u += 4.4) B.add(M.beam, ...p(u, y - .30, 0), .30, .52, 4.9, e.yaw);
  }

  // stairs: solid treads on two raking strings, same rise as the slope underfoot
  for (const [x, z, a, h, n] of [[-34, -19.6, 0, 16, 30], [36, -18.72, 0, 16, 31], [39, 23.12, pi, 13, 26], [-39, 26.64, pi, 13, 22]]) {
    const p = at(x, z - Math.sign(z) * 2.92, a), span = n * .88, pitch = Math.atan2(h, span), len = Math.hypot(h, span);
    for (let i = 0; i < n; i++) {
      const y = i * h / n; B.add(M.deck, ...p(0, y + .07, -i * .88), 5.1, .15, 1.0, a); B.add(M.beam, ...p(0, y - .24, -i * .88 - .38), 5.0, h / n, .08, a);
      if (i % 2 === 0) for (const s of [-1, 1]) B.add(M.rail, ...p(2.55 * s, y + .74, -i * .88), .10, 1.42, .10, a);
    }
    for (const s of [-1, 1]) {
      B.add(M.beam, ...p(2.62 * s, h * .5 - .2, -span * .5), .24, .86, len, a, pitch); B.add(M.rail, ...p(2.55 * s, h * .5 + 1.47, -span * .5), .20, .16, len, a, pitch);
      B.add(M.beam, ...p(2.58 * s, .95, .42), .36, 1.9, .36, a);
    }
  }

  // open roof: king-post trusses around a square of sky
  for (let i = -3; i <= 3; i++) {
    const x = i * 23.5; for (const [a, b] of [[0, 1], [1, 0]]) {
      const yaw = a ? pi / 2 : 0, p = at(0, 0, yaw); if (b && Math.abs(i) < 2 || a && Math.abs(i) < 2) { for (const s of [-1, 1]) B.add(M.beam, ...p(s * 57, 91, x), 64, 1.5, 1.1, yaw); } else B.add(M.beam, ...p(0, 91, x), 178, 1.5, 1.1, yaw);
    }
  }
  for (let s = 0; s < 4; s++) {
    const a = s * pi / 2, p = at(0, 0, a); B.add(M.roof, ...p(0, 101, -58), 178, .5, 66, a, .33);
    B.add(M.beam, ...p(0, 111.4, -28), 58, 2, 1.6, a);
    for (let u = -84; u <= 84; u += 6) B.add(M.beam, ...p(u, 100.2, -58), .4, .8, 65, a, .33);
  }

  // lamps
  const globe = lathe(ctx, [[.02, -.5], [.19, -.47], [.36, -.34], [.45, -.12], [.45, .08], [.38, .30], [.25, .44], [.19, .5]], 18);
  const capLow = lathe(ctx, [[.0, -.66], [.05, -.62], [.05, -.56], [.24, -.52], [.27, -.47], [.2, -.44]], 14), capTop = lathe(ctx, [[.21, .44], [.31, .46], [.30, .51], [.13, .63], [.05, .70], [.05, .82], [.0, .82]], 14);
  ctx.geometries.push(globe, capLow, capTop);
  const G = new Batch(ctx, globe), CL = new Batch(ctx, capLow), CT = new Batch(ctx, capTop);
  const lamp = (x, y, z, s, yaw) => {
    G.add(M.glass, x, y, z, s, s, s, yaw); CL.add(M.bronze, x, y, z, s, s, s, yaw); CT.add(M.bronze, x, y, z, s, s, s, yaw);
    for (let i = 0; i < 4; i++) { const a = yaw + i * pi / 2 + .785; B.add(M.iron, x + Math.cos(a) * .47 * s, y, z + Math.sin(a) * .47 * s, .028 * s, .98 * s, .028 * s, -a); }
  };
  for (const [x, z] of lampSpots) { // standing lamps on stone
    B.add(M.plinth, x, .16, z, 1.30, .32, 1.30); B.add(M.plinth, x, .41, z, 1.0, .18, 1.0); B.add(M.plinth, x, 1.0, z, .66, 1.1, .66); B.add(M.plinth, x, 1.64, z, .94, .2, .94);
    S.add(M.bronze, x, 1.94, z, .16, .38, .16); lamp(x, 2.86, z, 1.12, rng() * 3);
  }
  for (const [x, y, z, s, yaw] of lampB) { lamp(x, y, z, .62 * s, yaw); const p = at(x, z, yaw); B.add(M.iron, ...p(0, y + .62 * s, -.32), .05, .05, .75, yaw); }
  for (let i = 0; i < (mobile ? 26 : 58); i++) { // chandeliers of one, on long chains
    const a = rng() * pi * 2, r = 27 + rng() * 24, x = Math.cos(a) * r, z = Math.sin(a) * r, y = 19 + rng() * 48; if (z > 15 && Math.abs(x) < 26 && y < 40) continue;
    if (plan.decks.some(e => { const dx = x - e.x, dz = z - e.z, v = dx * Math.sin(e.yaw) + dz * Math.cos(e.yaw); return Math.abs(v) < 4.5 && y > e.y - 3 && y < e.y + 7; }) || plan.columns.some(e => Math.hypot(x - e.x, z - e.z) < 4)) continue; // clear of walkways
    lamp(x, y, z, 1.15 + rng() * .5, rng() * 3); B.add(M.iron, x, (y + 96) / 2 + .6, z, .055, 96 - y, .055);
  }
  const shadows = new Set([M.post, M.deck, M.stone, M.beam, M.plinth]);
  B.build(root, m => shadows.has(m)); D.build(root, () => true); S.build(root); G.build(root); CL.build(root); CT.build(root);
  root.children.forEach(o => { if (o.material === M.wall || o.material === M.glass || o.material === M.rough) o.castShadow = false; });

  cx.putImageData(im, 0, 0); ctx.cells.needsUpdate = true; // blue now marks the posts that carry a wall lamp

  // night sky over the opening
  const sky = new T.Mesh(new T.Sphere(330, 24, 14), new T.Shader({ side: 1, depthWrite: false, fog: false, uniforms: { uStone: { value: ctx.maps.stone }, uTime: ctx.time },
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform sampler2D uStone;uniform float uTime;
      float h2(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}
      void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec2 p=v.xz/(h+.35);
        float c=texture2D(uStone,p*.16+uTime*.0006).z*.6+texture2D(uStone,p*.41-uTime*.0009).z*.4;c=smoothstep(.42,.72,c);
        vec3 sky=mix(vec3(.030,.040,.062),vec3(.006,.011,.026),h);
        float m=dot(v,normalize(vec3(-.30,.92,-.24)));
        vec2 s=floor(p*210.);float st=h2(s);vec2 f=fract(p*210.)-.5;
        sky+=vec3(.8,.9,1.)*step(.9975,st)*smoothstep(.22,.0,length(f))*(1.-c)*.8;
        sky+=vec3(.52,.62,.80)*(smoothstep(.99905,.99925,m)*1.9*(1.-.75*c)+pow(max(m,0.),60.)*.20+pow(max(m,0.),9.)*.06);
        sky=mix(sky,vec3(.050,.062,.086)+vec3(.30,.36,.46)*pow(max(m,0.),14.)*.55,c*.8);
        gl_FragColor=vec4(sky,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  sky.frustumCulled = false; sky.renderOrder = -5; ctx.geometries.push(sky.geometry); ctx.materials.push(sky.material); root.add(sky);

  // moonlight standing in the dust: three soft slabs of light through the opening
  const shaft = new T.Shader({ transparent: true, depthWrite: false, side: 2, blending: 2, fog: false, uniforms: { uTime: ctx.time, uStone: { value: ctx.maps.stone } },
    vertexShader: 'varying vec2 st;varying vec3 w,n;void main(){st=uv;w=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader: `varying vec2 st;varying vec3 w,n;uniform float uTime;uniform sampler2D uStone;
      void main(){vec3 e=cameraPosition-w;float dist=length(e);float graze=smoothstep(.04,.55,abs(dot(e/dist,n)));
        float side=pow(max(0.,sin(st.x*3.14159)),2.),dust=texture2D(uStone,vec2(w.x+w.z,w.y)*.013+vec2(uTime*.0021,uTime*-.0013)).z;
        float a=side*graze*smoothstep(0.,.10,st.y)*smoothstep(1.,.55,st.y)*(.45+1.1*dust)*smoothstep(5.,26.,dist)*.030;
        gl_FragColor=vec4(vec3(.62,.76,1.)*a,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  ctx.materials.push(shaft);
  const plane = new T.Plane(26, 118); ctx.geometries.push(plane);
  for (const [x, z, yaw] of [[-8, -4, .5], [6, 7, -.45], [1, -12, 1.35]]) { const s = new T.Mesh(plane, shaft); s.position.set(x, 55, z); s.rotation.set(-.16, yaw, .20, 'YXZ'); s.renderOrder = 4; root.add(s); }

  scene.add(root);

  // ---- reflections and ambient light come from a simplified copy of this hall
  const env = new T.Scene(), basic = (r, g, b) => { const m = new T.Basic({ side: 1 }); m.color.setRGB(r, g, b); return m; };
  const side = document.createElement('canvas'); side.width = 512; side.height = 256; const e2 = side.getContext('2d'); e2.fillStyle = '#17120e'; e2.fillRect(0, 0, 512, 256);
  const sideMaps = [];
  for (let i = 0; i < 700; i++) { const v = rng(), a = rng(); e2.fillStyle = v < .62 ? `rgba(8,7,7,${.3 + a * .5})` : `rgba(${70 + 60 * a},${46 + 34 * a},26,.35)`; e2.fillRect(rng() * 512, rng() * 256, 6 + rng() * 40, 2 + rng() * 5); }
  for (let i = 0; i < 230; i++) { const y = 30 + rng() * 222, a = .35 + rng() * .65; e2.fillStyle = `rgba(255,${150 + 40 * rng()},70,${a})`; e2.fillRect(rng() * 512, y, 2.4, 4.4); }
  const wt = new T.CanvasTexture(side); wt.colorSpace = 'srgb'; wt.wrapS = 1000; sideMaps.push(wt);
  const wallM = new T.Basic({ map: wt, side: 2 }); wallM.color.setRGB(2.1, 1.9, 1.7);
  const pg = new T.Plane(128, 92), fg = new T.Plane(128, 128), og = new T.Plane(56, 56);
  for (let s = 0; s < 4; s++) { const m = new T.Mesh(pg, wallM); m.position.set(-Math.sin(s * pi / 2) * 64, 37, -Math.cos(s * pi / 2) * 64); m.rotation.y = s * pi / 2; env.add(m); }
  const ground = new T.Mesh(fg, basic(.060, .047, .036)); ground.material.side = 2; ground.rotation.x = -pi / 2; ground.position.y = -9; env.add(ground);
  const lid = new T.Mesh(fg, basic(.012, .012, .014)); lid.material.side = 2; lid.rotation.x = pi / 2; lid.position.y = 83; env.add(lid);
  const eye = new T.Mesh(og, basic(.42, .55, .82)); eye.material.side = 2; eye.rotation.x = pi / 2; eye.position.y = 82.5; env.add(eye);
  ctx.env = ctx.pmrem.fromScene(env, .012, .1, 300);
  for (const g of [pg, fg, og]) g.dispose(); for (const m of [wallM, ground.material, lid.material, eye.material]) m.dispose(); wt.dispose();

  // ---- loose stones and casks
  const props = [], boulder = rockMaterial(ctx), cask = caskMaterial(ctx);
  for (const { mesh } of world.dynamicBodies) mesh.traverse(o => {
    if (!o.isMesh || o.name === '__anime_outline__' || !o.material.isMeshStandardMaterial) return;
    const type = o.geometry.type, mat = type === 'SphereGeometry' ? boulder : type === 'LatheGeometry' ? cask : null; if (!mat) return;
    let geo = o.geometry; if (mat === boulder) { geo = chisel(ctx, o.geometry, Math.floor(rng() * 1e6)); ctx.geometries.push(geo); }
    props.push({ o, old: [o.geometry, o.material], next: [geo, mat] });
  });
  return { root, mainStage, props, title: '霧杉古殿' };
}

// break a smooth ball into a weathered block: flatten random planes, then roughen
function chisel(ctx, src, seed) {
  const { T } = ctx, r = rand(seed), g = new T.Sphere(1, 44, 30), p = g.attributes.position, planes = [];
  src.computeBoundingBox(); const b = src.boundingBox, sx = (b.max.x - b.min.x) / 2 || 1, sy = (b.max.y - b.min.y) / 2 || 1, sz = (b.max.z - b.min.z) / 2 || 1;
  for (let i = 0; i < 19; i++) { const u = r() * 2 - 1, a = r() * 6.283, q = Math.sqrt(1 - u * u); planes.push([q * Math.cos(a), u, q * Math.sin(a), .70 + r() * .24]); }
  const wob = (x, y, z) => Math.sin(x * 7 + seed) * Math.sin(y * 9 + 1.3) * Math.sin(z * 8 + 2.1) * .035 + Math.sin(x * 19 + 2) * Math.sin(y * 17) * Math.sin(z * 21 + 1) * .022;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l; let d = 1;
    for (const [a, b2, c, k] of planes) { const t = x * a + y * b2 + z * c; if (t > .01) d = Math.min(d, k / t); }
    d = Math.max(.62, d) + wob(x, y, z); p.setXYZ(i, x * d * sx, y * d * sy, z * d * sz);
  }
  p.needsUpdate = true; g.computeVertexNormals(); return g;
}
function patched(ctx, key, body) {
  const m = new ctx.T.Standard({ color: 0xffffff, roughness: 1, metalness: 0 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uStone: { value: ctx.maps.stone }, uWood: { value: ctx.maps.wood } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 oP,oN;varying mat3 oV;').replace('#include <project_vertex>', '#include <project_vertex>\noP=position;oN=normal;oV=normalMatrix;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 oP,oN;varying mat3 oV;uniform sampler2D uStone,uWood;vec3 pAlb,pN;float pR;')
      .replace('#include <map_fragment>', `{${body}}diffuseColor.rgb=pAlb;`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=pR;')
      .replace('#include <normal_fragment_maps>', 'normal=normalize(oV*pN);');
  };
  m.customProgramCacheKey = () => 'real-' + key; ctx.materials.push(m); return m;
}
const rockMaterial = ctx => patched(ctx, 'rock', `
  vec3 w=pow(abs(normalize(oN)),vec3(5.));w/=w.x+w.y+w.z;vec3 a=texture2D(uStone,oP.zy*.62).xyz,b=texture2D(uStone,oP.xz*.62).xyz,c=texture2D(uStone,oP.xy*.62).xyz;
  vec3 g=a*w.x+b*w.y+c*w.z;float big=texture2D(uStone,oP.xz*.17+oP.y*.11).z;
  pN=normalize(oN)+(vec3(0.,-(a.y-.5),a.x-.5)*w.x+vec3(b.x-.5,0.,-(b.y-.5))*w.y+vec3(c.x-.5,-(c.y-.5),0.)*w.z)*2.2;
  pAlb=mix(vec3(.040,.038,.034),vec3(.255,.243,.222),clamp(g.z*.9+.4*(big-.5),0.,1.));
  float moss=smoothstep(.45,.85,normalize(oN).y)*smoothstep(.42,.62,big+.2*g.z);pAlb=mix(pAlb,vec3(.050,.066,.030)*(.5+g.z),moss*.8);pR=.90-.1*g.z;`);
const caskMaterial = ctx => patched(ctx, 'cask', `
  float a=atan(oP.z,oP.x)*2.8648,s=floor(a),f=fract(a),id=fract(sin(s*91.7)*4375.5);vec3 g=texture2D(uWood,vec2(f*.42+id*5.,oP.y*.36+id)).xyz;
  float gap=smoothstep(.035,.0,min(f,1.-f));vec3 t=vec3(-sin(a/2.8648),0.,cos(a/2.8648));
  pN=normalize(oN)+t*((g.x-.5)*1.1+(smoothstep(.1,0.,1.-f)-smoothstep(.1,0.,f))*.5);
  pAlb=mix(vec3(.040,.026,.016),vec3(.235,.150,.088),clamp(g.z*.85+.3*(id-.5),0.,1.))*mix(1.,.3,gap);pR=.74-.1*g.z;`);

// ------------------------------------------------------------------ night city: refine the existing street model
// One uniform drives every edit, so the original picture comes back exactly when it is 0.
const cityReal = { value: 0 };
const AIR = 'vec3 air=mix(vec3(.063,.085,.118),vec3(.042,.064,.109),high);';
const CITY_EDITS = [
  // damp city air: sodium and shop light in the haze rather than flat blue
  [AIR, AIR + 'if(uReal>.5)air=mix(vec3(.104,.090,.082),vec3(.050,.052,.064),high);'],
  ['vec3 air=vec3(.069,.09,.13);', 'vec3 air=vec3(.069,.09,.13);if(uReal>.5)air=vec3(.098,.086,.080);'],
  ['vec3 haze=mix(vec3(.025,.046,.082),vec3(.058,.075,.098),layer);', 'vec3 haze=mix(vec3(.025,.046,.082),vec3(.058,.075,.098),layer);if(uReal>.5)haze=mix(vec3(.040,.043,.056),vec3(.096,.084,.077),layer);'],
  // office floors: most rooms dim, a few bright, lit in runs instead of a checkerboard
  ['float on=smoothstep(.46,.55,group)*smoothstep(.08,.21,rng);', `float on=smoothstep(.46,.55,group)*smoothstep(.08,.21,rng);
        if(uReal>.5){float run=noise(floor(vec2(cell.x/7.,cell.y))+id*17.),lvl=noise(floor(cell*vec2(.5,1.))+id*31.);
          on=mix(smoothstep(.56,.62,run)*(.10+1.15*lvl*lvl)*smoothstep(.06,.2,rng),on,store);}`],
  ['col=mix(metal,glass,frame);', `if(uReal>.5){float wash=texture2D(uStone,vec2((wp.x+wp.z)*.083,wp.y*.0135)).z,soil=texture2D(uStone,vec2(wp.x-wp.z,wp.y)*.031).z;
          metal*=(.52+.78*wash)*(.70+.6*soil);metal=mix(vec3(dot(metal,vec3(.3,.59,.11))),metal,.78);glass*=.86+.22*soil;}
        col=mix(metal,glass,frame);`],
  ['col+=vec3(.066,.084,.027)*depth*smoothstep(1.53,1.89,coarse+fine);', `col+=vec3(.066,.084,.027)*depth*smoothstep(1.53,1.89,coarse+fine);
        if(uReal>.5){vec3 t1=texture2D(uStone,leaf*.53).xyz;float t2=texture2D(uStone,leaf*.13).z;col=face.rgb*vec3(.72,.70,.52)*(.30+1.05*t1.z)*(.55+.8*t2);}`],
  ['col=vec3(.047,.066,.092)*(.92+.26*block)+lane*(.014+lamp*.121)*vec3(1.,.53,.24);', 'col=vec3(.047,.066,.092)*(.92+.26*block)+lane*(.014+lamp*.121)*vec3(1.,.53,.24);if(uReal>.5)col=mix(vec3(dot(col,vec3(.33))),col,.6);'],
  // stone, tile and render on the station quarter: tooth, rain streaks, splash-back grime
  ['c=mix(base,albedo,.094)+', `if(uReal>.5){
       vec3 g1=texture2D(uStone,st*.46).xyz,g2=texture2D(uStone,st*1.9+.37).xyz;float big=texture2D(uStone,st*.037+.11).z,streak=texture2D(uStone,vec2(st.x*.17,st.y*.017)).z;
       vec3 along=normalize(vec3(n.z,0.,-n.x)+vec3(.0001,0.,0.));vec3 tooth=along*(g1.x-.5+.5*(g2.x-.5))+vec3(0.,1.,0.)*(g1.y-.5+.5*(g2.y-.5));
       float lampSide=dot(tooth,normalize(vec3(-.33,.8,.43)))+.6*dot(tooth,vec3(0.,-1.,0.))*exp2(-.06*square(pos.y-5.));
       float wall_=1.-smoothstep(.5,.8,N.y);
       base*=(.60+.52*g1.z+.22*g2.z)*(.66+.62*big)*mix(1.,.58+.80*streak,wall_)*(1.+1.25*lampSide);
       float splash=(1.-smoothstep(.05,1.5+big,pos.y))*wall_;base*=1.-.48*splash;
       base=mix(vec3(dot(base,vec3(.3,.59,.11))),base,.80);
       vec3 up=normalize(reflect(-V,normalize(n+tooth*.35)));base+=reflection(V,normalize(n+tooth*.35),4.2)*(1.-wall_)*(.05+.35*pow(1.-abs(dot(n,V)),3.));
     }
     c=mix(base,albedo,.094)+`],
  // foliage: dull night green, lit from the street, dark inside the crown
  ['vec3 color=lit*leaf*leaf+warmth*vec3(.113,.056,.012)*leaf;', `vec3 color=lit*leaf*leaf+warmth*vec3(.113,.056,.012)*leaf;
      if(uReal>.5){float Y=dot(color,vec3(.3,.59,.11)),in_=smoothstep(.16,.78,leaf.g);
        color=mix(vec3(Y),color,.46)*vec3(.88,.92,.58)*(.24+.92*in_)+warmth*vec3(.150,.080,.026)*leaf*in_;}`],
  // sky: overcast glow over a big city, much less saturated
  ['gl_FragColor = vec4(sky, 1.0);', `if(uReal>.5){float Y=dot(sky,vec3(.2126,.7152,.0722)),lo=exp2(-max(d.y,0.)*5.6);
          sky=mix(vec3(Y),sky,.50)*vec3(.86,.85,.92)*.74+vec3(.100,.068,.045)*lo*(.50+.9*cover)+vec3(.012,.011,.012)*cover;}
        gl_FragColor = vec4(sky, 1.0);`],
  // roads beyond the junction
  ['vec3 col=base*base*(.82-.115*wet)*grit;', 'vec3 col=base*base*(.82-.115*wet)*grit;if(uReal>.5){float t1=texture2D(uStone,wp.xz*.051).z,t2=texture2D(uStone,wp.xz*.47).z;col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,.72)*(.62+.52*t1)*(.72+.52*t2);}'],
];
const FLOOR_EDITS = [
  ['float water=dot(vec3(lowBand.b,small.r,ripple.g),vec3(.66,.25,.09));', `float water=dot(vec3(lowBand.b,small.r,ripple.g),vec3(.66,.25,.09));
      vec3 r1=texture2D(uStone,streetXZ*.053).xyz,r2=texture2D(uStone,streetXZ*.0147+.31).xyz,r3=texture2D(uStone,streetXZ*.71).xyz;
      if(uReal>.5){water=.455+(r2.z-.5)*.95+(r1.z-.5)*.55;aggregate=(r3.z-.5)*.62+(grit.b-.5)*.34;}`],
  ['float slabEdge=1.-smoothstep(.006,.033,min(edge.x,edge.y));', `float slabEdge=1.-smoothstep(.006,.033,min(edge.x,edge.y));
      if(uReal>.5){slabEdge*=.5;float sid=fract(sin(dot(floor(slab+.5),vec2(12.99,78.23)))*43758.5);
        diffuseColor.rgb*=mix(1.,.76+.44*sid,(1.-road)*(1.-lawn))*(1.02+.62*r1.z)*(1.+.75*road);diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.74);}`],
  ['float roughnessFactor=mix(.78,.245,wet)-.035*paint;', 'float roughnessFactor=mix(.78,.245,wet)-.035*paint;if(uReal>.5)roughnessFactor=mix(mix(.84,.50,wet),.13,puddle);'],
  ['vec2 chip=(grit.rg-.5)*.43+(ripple.rg-.5)*.82+(small.rg-.5)*.31;', 'vec2 chip=(grit.rg-.5)*.43+(ripple.rg-.5)*.82+(small.rg-.5)*.31;if(uReal>.5)chip=((r3.xy-.5)*vec2(1.,-1.)*1.25+(r1.xy-.5)*vec2(1.,-1.)*.4+(grit.rg-.5)*.2)*mix(1.,.10,puddle);'],
  ['float weight=(.07+grazing*.58)*broken*border.x*border.y*(1.-lawn)*clarity77;', `float weight=(.07+grazing*.58)*broken*border.x*border.y*(1.-lawn)*clarity77;
        if(uReal>.5)weight=(.025+.72*grazing)*mix(.09+.30*wet,1.,puddle)*border.x*border.y*(1.-lawn)*clarity77;`],
];
const HEAD = 'uniform float uReal;uniform sampler2D uStone;\n';
function edit(src, edits) { let n = 0; for (const [a, b] of edits) if (src.includes(a)) { src = src.replace(a, () => b); n++; } return n ? HEAD + src : src; }
function buildCity(ctx) {
  const { scene, world } = ctx, stone = { value: ctx.maps.stone }, seen = new Set(), nodes = new Set(world.stageNodes);
  for (const top of scene.children) if (nodes.has(top)) top.traverse(o => {
    const m = o.material; if (!m || seen.has(m)) return; seen.add(m);
    if (m.isShaderMaterial && !m.userData.streetArt) {
      const next = edit(m.fragmentShader, CITY_EDITS); if (next === m.fragmentShader) return;
      m.userData.streetArt = true; m.fragmentShader = next; m.uniforms.uReal = cityReal; m.uniforms.uStone = stone; m.needsUpdate = true;
    }
  });
  const floor = world.pavement?.material;
  if (floor && floor.isMeshStandardMaterial && !floor.userData.streetArt) {
    const before = floor.onBeforeCompile, key = floor.customProgramCacheKey; floor.userData.streetArt = true;
    floor.onBeforeCompile = function (shader, renderer) { before.call(this, shader, renderer); shader.uniforms.uReal = cityReal; shader.uniforms.uStone = stone; shader.fragmentShader = edit(shader.fragmentShader, FLOOR_EDITS); };
    floor.customProgramCacheKey = function () { return key.call(this) + '-art'; }; floor.needsUpdate = true;
  }
  return { root: null, mainStage: [], props: [], title: '擬真夜城', apply(v) { cityReal.value = v ? 1 : 0; } };
}

// ------------------------------------------------------------------ switch
function lightsOf(world) { const l = { points: [] }; for (const o of world.stageNodes) { if (o.isHemisphereLight) l.hemi = o; else if (o.isDirectionalLight) { if (o.castShadow) l.sun = o; else l.fill = o; } else if (o.isPointLight) l.points.push(o); } return l; }
function snapshot(ctx) {
  const { scene, world } = ctx, L = lightsOf(world), all = [L.hemi, L.sun, L.fill, ...L.points].filter(Boolean);
  return { fog: scene.fog && [scene.fog.color.clone(), scene.fog.density], bg: scene.background, env: scene.environment, ei: scene.environmentIntensity,
    lights: all.map(o => ({ o, color: o.color.clone(), ground: o.groundColor && o.groundColor.clone(), intensity: o.intensity, pos: o.position.clone(), distance: o.distance })), L };
}
const kindOf = b => b.dataset.sceneKind || waiting?.kind || 'hall';
function mark() { document.querySelectorAll('[data-scene-art]').forEach(b => { const v = (b.dataset.sceneArt === 'real') === state[kindOf(b)]; b.classList.toggle('active', v); b.setAttribute('aria-pressed', v); }); }
function apply() {
  mark();
  const a = live; if (!a) return;
  const on = state[a.kind];
  const { scene } = a.ctx, s = a.saved;
  for (const m of a.ctx.materials) m.visible = on;
  for (const m of a.oldMaterials) m.visible = !on;
  for (const p of a.art.props) { const v = on ? p.next : p.old; p.o.geometry = v[0]; p.o.material = v[1]; }
  if (a.art.apply) a.art.apply(on);
  for (const g of a.glows) { g.o.material.opacity = on ? g.opacity * .30 : g.opacity; g.o.material.color.setHex(on ? 0xffa55c : g.color); g.o.scale.setScalar(on ? g.scale * .62 : g.scale); }
  const L = s.L;
  if (a.kind === 'hall') {
    if (on) {
      scene.background = a.bg; scene.environment = a.ctx.env.texture; scene.environmentIntensity = 1.0;
      if (scene.fog) { scene.fog.color.setRGB(.040, .043, .050); scene.fog.density = .0074; }
      L.hemi.color.setRGB(.46, .56, .74); L.hemi.groundColor.setRGB(.34, .22, .13); L.hemi.intensity = .62;
      L.sun.color.setRGB(.66, .79, 1); L.sun.intensity = 2.3; L.sun.position.set(-26, 84, -21);
      L.fill.color.setRGB(1, .66, .38); L.fill.intensity = .62; L.fill.position.set(30, 13, 52);
      for (const p of L.points) { p.color.setRGB(1, .60, .28); p.intensity = 430; }
    } else restore(scene, s);
    const w = a.ctx.world; if (w.petalField) w.petalField.pts.material.opacity = on ? 0 : a.petal; if (w.emberField) w.emberField.pts.material.opacity = on ? a.ember * .35 : a.ember;
  }
}
function restore(scene, s) {
  scene.background = s.bg; scene.environment = s.env; scene.environmentIntensity = s.ei;
  if (scene.fog && s.fog) { scene.fog.color.copy(s.fog[0]); scene.fog.density = s.fog[1]; }
  for (const l of s.lights) { l.o.color.copy(l.color); if (l.ground) l.o.groundColor.copy(l.ground); l.o.intensity = l.intensity; l.o.position.copy(l.pos); }
}
function dispose() {
  waiting = null; if (!live) return; const { ctx, art } = live; live = null;
  for (const p of art.props) { p.o.geometry = p.old[0]; p.o.material = p.old[1]; }
  if (art.dispose) art.dispose();
  ctx.geometries.forEach(g => g.dispose()); ctx.materials.forEach(m => m.dispose()); ctx.textures.forEach(t => t.dispose()); if (ctx.env) ctx.env.dispose();
}
function build() {
  if (live || !waiting) return !!live;
  const { base, kind } = waiting, ctx = Object.assign({ materials: [], geometries: [], textures: [], time: { value: 0 } }, base);
  try {
    ctx.maps = textures(ctx.T, ctx.mobile);
    const saved = snapshot(ctx), art = kind === 'hall' ? buildHall(ctx) : buildCity(ctx), old = new Set(), glows = [];
    for (const o of art.mainStage) { if (o.isSprite) glows.push({ o, opacity: o.material.opacity, scale: o.scale.x, color: o.material.color.getHex() }); else if (o.isMesh && o.material) old.add(o.material); }
    if (art.root && !ctx.world.stageNodes.includes(art.root)) ctx.world.stageNodes.push(art.root); // the sealed domain retires it with the rest
    live = { ctx, art, kind, saved, oldMaterials: old, glows, bg: kind === 'hall' ? new ctx.T.Color(0x05070b) : null,
      petal: ctx.world.petalField?.pts.material.opacity, ember: ctx.world.emberField?.pts.material.opacity };
  } catch (e) { console.warn('擬真場景無法建立，改用原版', e); live = null; }
  return !!live;
}
window.SceneArt = {
  get on() { return state[waiting?.kind || 'hall']; },
  mount(base) {
    dispose();
    const kind = base.world.isHall ? 'hall' : base.world.isCity ? 'city' : null;
    waiting = kind && { base, kind };
    // an original hall costs nothing extra: its second set is only built when someone asks for it
    if (kind === 'city' || kind && state[kind]) build();
    apply();
  },
  tick(dt) { if (live) live.ctx.time.value = (live.ctx.time.value + dt) % 4000; },
  // returns the new state, or null while the sealed domain owns the stage or the art could not be built
  set(v, kind = waiting?.kind || 'hall') {
    const here = waiting?.kind === kind;
    if (here && waiting.base.world.inDomain) return null;
    if (here && v && !build()) return null;
    state[kind] = !!v; try { localStorage.setItem(KEY + kind, v ? 'real' : 'original'); } catch { /* private mode */ }
    apply(); return state[kind];
  },
  toggle() { return this.set(!this.on); },
};

// ------------------------------------------------------------------ settings, pause menu and the O key
const chips = (kind, real) => ['original', 'real'].map(v => `<button type="button" class="map-chip" data-scene-art="${v}"${kind ? ` data-scene-kind="${kind}"` : ''}>${v === 'real' ? real : '原版'}</button>`).join('');
const row = document.getElementById('map-row');
if (row) row.insertAdjacentHTML('afterend', `<h3>無限城的場景</h3><div class="pick">${chips('hall', '霧杉古殿')}</div><h3>夜城的場景</h3><div class="pick">${chips('city', '擬真')}</div>
  <p id="scene-art-note">「霧杉古殿」是另一個原創場景，樓梯、迴廊與碰撞位置和無限城相同。戰鬥中按 O 可即時切換。</p>`);
const actions = document.querySelector('#pause-screen .end-actions');
if (actions) actions.insertAdjacentHTML('beforebegin', `<div class="scene-art-pause" role="group" aria-label="場景"><span>場景</span>${chips('', '擬真')}</div>`);
const css = document.createElement('style');
css.textContent = '.scene-art-pause{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 0 2px;font-size:13px;color:#c9d3e6}.scene-art-pause .map-chip{padding:7px 16px}';
document.head.appendChild(css);
function change(v, kind) {
  const here = waiting && (!kind || kind === waiting.kind), now = window.SceneArt.set(v, kind);
  if (here && waiting.base.state() !== 'title') waiting.base.toast(now === null ? '目前無法切換場景' : '場景：' + (now ? live.art.title : '原版'));
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-scene-art]'); if (b && (b.dataset.sceneArt === 'real') !== state[kindOf(b)]) change(b.dataset.sceneArt === 'real', kindOf(b)); });
window.addEventListener('keydown', e => {
  if (e.code !== 'KeyO' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'range') return;
  if (waiting && ['playing', 'paused'].includes(waiting.base.state())) change(!window.SceneArt.on);
});
apply();
})();
