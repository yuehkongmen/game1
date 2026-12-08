// Title-screen cover: a slowly evolving fluid gradient (three FBM layers, two domain-warping stages) seen
// through 12 vertical fluted ("reeded") glass strips. Plain WebGL on its own canvas behind the title card;
// the 3D town is not drawn while it shows. Same design as the React FluidGlassBackground component.
//
//  pass 1  fluid -> texture, at reduced resolution with horizontal overscan (it is smooth)
//  pass 2  glass, full resolution: each strip samples the fluid with its own sideways offset plus a
//          convex-rib bend (strips no longer line up), restrained shading, groove line, hairline highlight,
//          then fixed dark zones (top-left, bottom)
// Time only moves forward (3D noise + one-way drift), ~30 fps, a still frame under prefers-reduced-motion,
// one solid colour when WebGL is missing. The palette is a uniform so it can glide between stages.

// 7 colours, dark -> bright (sRGB)
export const COVER_PALETTES = {
  // 草原小鎮: ember / molten glass, matches the warm title buttons
  meadow: ['#080505', '#1E0A0D', '#4A1220', '#8E2A2A', '#D2553A', '#F29A5C', '#FCE3C4'],
  // 台北市: night city, indigo to neon rose and sodium-lamp apricot
  taipei: ['#07080F', '#121A3A', '#2A2F6E', '#6B3F8F', '#D9677A', '#F6B37A', '#FCE6C8'],
};

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const PRECISION = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

// 3D simplex noise: Ian McEwan, Stefan Gustavson (Ashima Arts), MIT licence.
const SIMPLEX3D = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

const FLUID_FRAG = `${PRECISION}
uniform vec2 uRes;
uniform float uAspect;
uniform float uMargin;
uniform float uTime;
uniform vec3 uPal[7];
${SIMPLEX3D}

const mat2 OCT = mat2(0.80, 0.60, -0.60, 0.80);

float fbm(vec2 p, float z) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    s += a * snoise(vec3(p, z));
    p = OCT * p * 1.97 + vec2(3.1, 1.7);
    z = z * 1.15 + 0.73;
    a *= 0.46;
  }
  return s;
}

vec3 palette(float t) {
  t = clamp(t, 0.0, 1.0) * 6.0;
  vec3 c = mix(uPal[0], uPal[1], smoothstep(0.0, 1.0, t));
  c = mix(c, uPal[2], smoothstep(1.0, 2.0, t));
  c = mix(c, uPal[3], smoothstep(2.0, 3.0, t));
  c = mix(c, uPal[4], smoothstep(3.0, 4.0, t));
  c = mix(c, uPal[5], smoothstep(4.0, 5.0, t));
  c = mix(c, uPal[6], smoothstep(5.0, 6.0, t));
  return c;
}

void main() {
  vec2 tuv = gl_FragCoord.xy / uRes;
  vec2 uv = vec2(tuv.x * (1.0 + 2.0 * uMargin) - uMargin, tuv.y);
  vec2 p = vec2(uv.x * uAspect, uv.y) * 0.82;

  vec2 drift = vec2(uTime * 0.0032, -uTime * 0.0019); // one way only
  float z = uTime * 0.0075;                            // forward through the noise's third axis

  vec2 q = vec2(fbm(p + drift, z), fbm(p + drift + vec2(5.2, 1.3), z + 17.0));
  vec2 r = vec2(fbm(p + 1.8 * q + vec2(1.7, 9.2), z * 1.12 + 31.0),
                fbm(p + 1.8 * q + vec2(8.3, 2.8), z * 1.12 + 47.0));
  float f = fbm(p + 1.7 * r - drift * 0.6, z * 0.86 + 63.0);

  // bright upper right, dark lower left
  float diag = clamp(uv.x * 0.56 + uv.y * 0.44, 0.0, 1.0);
  float v = 0.5 + 0.5 * f;
  float val = diag * 0.86 + (v - 0.5) * 0.72 + (length(r) - 0.4) * 0.16 - 0.1;
  vec3 col = palette(val);
  float corner = exp(-2.4 * length((uv - vec2(1.04, 1.06)) * vec2(min(uAspect, 1.8) * 0.62, 1.0)));
  col += uPal[5] * corner * (0.06 + 0.08 * v);
  col *= mix(0.6, 1.0, smoothstep(0.0, 0.8, diag));
  gl_FragColor = vec4(col, 1.0);
}
`;

const GLASS_FRAG = `${PRECISION}
uniform sampler2D uFluid;
uniform vec2 uRes;
uniform float uDpr;
uniform float uFlutes;
uniform float uMargin;
uniform float uSeed;
uniform float uLogoShade;
uniform float uCopyShade;

float hash11(float n) { return fract(sin(n * 127.1 + uSeed * 311.7) * 43758.5453); }
float hash12(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

vec3 fluidAt(float x, float y) {
  return texture2D(uFluid, vec2((x + uMargin) / (1.0 + 2.0 * uMargin), y)).rgb;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float N = uFlutes;
  float w = 1.0 / N;
  float sx = uv.x * N;
  float i = floor(sx);
  float u = sx - i;
  float n = u * 2.0 - 1.0;

  // per-strip sideways offset + convex rib bend = refraction mismatch between strips
  float shift = (hash11(i) - 0.5) * w * 1.3;
  float bend = w * (0.30 * n + 0.10 * n * n * n);
  float x = (i + 0.5) * w + shift + bend;
  float disp = 0.0014 * n;
  vec3 col = vec3(fluidAt(x + disp, uv.y).r, fluidAt(x, uv.y).g, fluidAt(x - disp, uv.y).b);

  float shade = (1.0 + 0.05 * n - 0.07 * n * n) * (0.97 + 0.06 * uv.y);
  col *= shade;
  float sheen = exp(-pow((u - 0.70) / 0.075, 2.0));
  col += vec3(1.0, 0.95, 0.9) * sheen * 0.028 * (0.5 + 0.5 * uv.y);

  float wpx = uRes.x / N;
  float d0 = u * wpx;
  float d1 = (1.0 - u) * wpx;
  float px = uDpr;
  float groove = 1.0 - smoothstep(0.0, 1.2 * px, min(d0, d1));
  col *= 1.0 - 0.32 * groove;
  float edge = smoothstep(0.8 * px, 1.5 * px, d0) * (1.0 - smoothstep(1.8 * px, 2.8 * px, d0));
  col += vec3(1.0, 0.97, 0.92) * edge * (0.06 + 0.10 * uv.y);

  // fixed dark zones: top-left and the bottom band
  vec2 css = gl_FragCoord.xy / uDpr;
  vec2 cssRes = uRes / uDpr;
  vec2 lz = vec2(css.x / max(380.0, cssRes.x * 0.34), (cssRes.y - css.y) / max(180.0, cssRes.y * 0.28));
  float logoMask = 1.0 - smoothstep(0.3, 1.0, length(lz));
  float copyH = clamp(300.0 / cssRes.y, 0.36, 0.55);
  float copyMask = 1.0 - smoothstep(0.0, copyH, uv.y);
  copyMask = copyMask * copyMask * (3.0 - 2.0 * copyMask);
  col *= 1.0 - max(logoMask * uLogoShade, copyMask * uCopyShade);

  col += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

const FLUID_SCALE = 0.6;
const FLUID_MAX_W = 1400;

const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn('cover shader:', gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function program(gl, frag) {
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, frag);
  if (!vs || !fs) return null;
  const p = gl.createProgram();
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.bindAttribLocation(p, 0, 'aPos');
  gl.linkProgram(p);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn('cover link:', gl.getProgramInfoLog(p));
    gl.deleteProgram(p);
    return null;
  }
  return p;
}

export class CoverBackground {
  constructor({ palette = COVER_PALETTES.meadow, flutes = 12, fps = 30, logoShade = 0.35, copyShade = 0.45, maxDpr = 2 } = {}) {
    this.flutes = flutes;
    this.interval = 1000 / fps;
    this.logoShade = logoShade;
    this.copyShade = copyShade;
    this.maxDpr = maxDpr;
    this.margin = Math.min(0.4, 1.2 / flutes);
    this.seed = Math.random() * 100;
    this.time = 150 + Math.random() * 900; // every visit starts at a different moment of the flow
    this.pal = new Float32Array(palette.flatMap(hexToRgb));
    this.palTarget = this.pal.slice();
    this.running = false;
    this.ok = false;
    this.raf = 0;
    this.last = 0;
    this.fw = 2;
    this.fh = 2;
    this.dpr = 1;

    this.el = document.createElement('div');
    this.el.id = 'cover-bg';
    this.el.setAttribute('aria-hidden', 'true');
    this.el.style.background = palette[1];
    this.canvas = document.createElement('canvas');
    this.el.appendChild(this.canvas);

    this.reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    this._frame = (now) => this._tick(now);
    this._onMotion = () => this._schedule();
    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.ok = false;
      cancelAnimationFrame(this.raf);
      this.canvas.style.visibility = 'hidden';
    });
    this.canvas.addEventListener('webglcontextrestored', () => {
      this._initGL();
      if (this.running) this._schedule();
    });
  }

  mount(parent, before = null) {
    parent.insertBefore(this.el, before);
    this._initGL();
    this.ro = new ResizeObserver(() => {
      if (!this.running || !this.ok) return;
      this._resize();
      this._draw(); // resizing clears the canvas: repaint at once
    });
    this.ro.observe(this.el);
    if (this.reduce) {
      if (this.reduce.addEventListener) this.reduce.addEventListener('change', this._onMotion);
      else this.reduce.addListener(this._onMotion);
    }
  }

  _initGL() {
    const gl =
      this.canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false }) ||
      this.canvas.getContext('experimental-webgl');
    this.gl = gl;
    this.ok = false;
    if (!gl) {
      this.canvas.style.visibility = 'hidden'; // the solid colour behind shows instead
      return;
    }
    this.fluidProg = program(gl, FLUID_FRAG);
    this.glassProg = program(gl, GLASS_FRAG);
    if (!this.fluidProg || !this.glassProg) {
      this.canvas.style.visibility = 'hidden';
      return;
    }
    const loc = (p, names) => Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(p, n)]));
    this.uF = loc(this.fluidProg, ['uRes', 'uAspect', 'uMargin', 'uTime', 'uPal']);
    this.uG = loc(this.glassProg, ['uFluid', 'uRes', 'uDpr', 'uFlutes', 'uMargin', 'uSeed', 'uLogoShade', 'uCopyShade']);

    this.quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    this.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 2, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    this.fw = 2;
    this.fh = 2;
    this.fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0);
    const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (!complete) {
      this.canvas.style.visibility = 'hidden';
      return;
    }
    this.canvas.style.visibility = '';
    this.ok = true;
  }

  // glide to another palette (instant under reduced motion)
  setPalette(palette) {
    this.palTarget = new Float32Array(palette.flatMap(hexToRgb));
    this.el.style.background = palette[1];
    if ((this.reduce && this.reduce.matches) || !this.running) {
      this.pal = this.palTarget.slice();
      if (this.running && this.ok) this._draw();
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.el.classList.remove('hidden');
    document.body.classList.add('cover-on');
    if (this.ok) {
      this._resize();
      this._draw();
    }
    this._schedule();
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.el.classList.add('hidden');
    document.body.classList.remove('cover-on');
  }

  _schedule() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.last = 0;
    if (!this.running || !this.ok) return;
    if (this.reduce && this.reduce.matches) {
      this.pal = this.palTarget.slice();
      this._draw(); // one still frame
    } else {
      this.raf = requestAnimationFrame(this._frame);
    }
  }

  _tick(now) {
    this.raf = requestAnimationFrame(this._frame);
    if (!this.last) this.last = now;
    const elapsed = now - this.last;
    if (elapsed < this.interval - 1) return; // ~30 fps
    this.last = now - (elapsed >= this.interval ? elapsed % this.interval : 0);
    const dt = Math.min(elapsed, 100) / 1000; // never jumps after a pause
    this.time += dt;
    const k = 1 - Math.exp(-dt / 0.45);
    for (let i = 0; i < this.pal.length; i++) this.pal[i] += (this.palTarget[i] - this.pal[i]) * k;
    this._draw();
  }

  _resize() {
    const gl = this.gl;
    const cssW = Math.max(1, this.el.clientWidth);
    const cssH = Math.max(1, this.el.clientHeight);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    const w = Math.max(1, Math.round(cssW * this.dpr));
    const h = Math.max(1, Math.round(cssH * this.dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    let fw = Math.round(cssW * (1 + 2 * this.margin) * FLUID_SCALE);
    let fh = Math.round(cssH * FLUID_SCALE);
    if (fw > FLUID_MAX_W) {
      fh = Math.round((fh * FLUID_MAX_W) / fw);
      fw = FLUID_MAX_W;
    }
    fw = Math.max(2, fw);
    fh = Math.max(2, fh);
    if (fw !== this.fw || fh !== this.fh) {
      this.fw = fw;
      this.fh = fh;
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, fw, fh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    }
  }

  _draw() {
    const gl = this.gl;
    const c = this.canvas;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, this.fw, this.fh);
    gl.useProgram(this.fluidProg);
    gl.uniform2f(this.uF.uRes, this.fw, this.fh);
    gl.uniform1f(this.uF.uAspect, c.width / c.height);
    gl.uniform1f(this.uF.uMargin, this.margin);
    gl.uniform1f(this.uF.uTime, this.time);
    gl.uniform3fv(this.uF.uPal, this.pal);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, c.width, c.height);
    gl.useProgram(this.glassProg);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.uniform1i(this.uG.uFluid, 0);
    gl.uniform2f(this.uG.uRes, c.width, c.height);
    gl.uniform1f(this.uG.uDpr, this.dpr);
    gl.uniform1f(this.uG.uFlutes, this.flutes);
    gl.uniform1f(this.uG.uMargin, this.margin);
    gl.uniform1f(this.uG.uSeed, this.seed);
    gl.uniform1f(this.uG.uLogoShade, this.logoShade);
    gl.uniform1f(this.uG.uCopyShade, this.copyShade);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
