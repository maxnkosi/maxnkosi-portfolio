"use client";

import { useEffect, useRef } from "react";

/*
 * The animated "glass" shader behind the hero and footer bands, ported from
 * the design canvas. Five vertical glass strips refract a slow monochrome
 * noise field with orange highlights. Hovering a strip slows it down.
 *
 * Performance: renders only while on screen; with prefers-reduced-motion it
 * renders one still frame (and again on resize or theme change).
 */

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float d;uniform float g;uniform vec4 lg;uniform float lg4;uniform float dv;
float T;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<5;k++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
float F(vec2 uv){vec2 p=uv*vec2(r.x/r.y,1.)*1.6;
vec2 mm=(m-.5)*.6;
vec2 q=vec2(fbm(p+T*.05),fbm(p+vec2(5.2,1.3)-T*.04));
vec2 w=vec2(fbm(p+2.6*q+mm+vec2(1.7,9.2)+T*.03),fbm(p+2.6*q-mm+vec2(8.3,2.8)));
return smoothstep(.25,.85,fbm(p+3.*w));}
void main(){vec2 uv=gl_FragCoord.xy/r;T=t;
float gr=(h(gl_FragCoord.xy+t)-.5)*.06;
vec3 lo=d>.5?vec3(.05,.05,.055):vec3(.90,.905,.91);
vec3 hi=d>.5?vec3(.80,.80,.78):vec3(.15,.155,.16);
if(g<.5){float v=F(uv);gl_FragColor=vec4(mix(lo,hi,v*v)+gr,1.);return;}
float N=g>1.5?g:g>.5?1.:max(5.,floor(r.x/r.y*1.6));
float id=floor(uv.x*N),fx=fract(uv.x*N)-.5;
float k=h(vec2(id,3.7)),k2=h(vec2(id,9.1));
float k3=h(vec2(id,17.3)),k4=h(vec2(id,23.9));
T=(t-(id<.5?lg.x:id<1.5?lg.y:id<2.5?lg.z:id<3.5?lg.w:lg4))*(.6+k3*.9)+k4*60.;
float bend=fx*fx*fx*(N<1.5?1.2:4.);
vec2 gu=vec2((id+.5+fx*(N<1.5?1.:(.35+k*.9))+bend)/N,(uv.y-.5)*(N<1.5?1.:(.55+k2*1.3))+.5+(k-.5)*.9+sin(T*.12+id*1.7)*.06);
gu.y+=fx*(k2-.5)*(N<1.5?0.:.8);
float wy=fract(T*.07-id*.085)*1.7-.35;float wv=N<1.5?exp(-pow((uv.x-wy)/.08,2.)):exp(-pow((uv.y-wy)/.2,2.));
if(N<1.5){gu.x-=wv*.05;gu.y+=wv*(uv.y-.5)*.25;}else{gu.y-=wv*.16;gu.x+=wv*fx*.25/N;}
float ra=N<1.5?0.:(k3-.5)*1.6,rc=cos(ra),rs=sin(ra);gu-=.5;gu=vec2(gu.x*rc-gu.y*rs,gu.x*rs+gu.y*rc)*(.55+k4*1.1)+.5+vec2(k4*7.,k3*5.);
float ds=(.003+abs(fx)*abs(fx)*.035)/max(N,5.)*6.;
vec3 v=vec3(F(gu+vec2(ds,0.)),F(gu),F(gu-vec2(ds,0.)));
v*=v;
vec3 tr=d>.5?vec3(1.,.42,.1):vec3(.2,.35,.9);
vec3 c=mix(lo,hi,v);
c+=(v.r-v.b)*tr*.18;
float oa=smoothstep(.56,.8,fbm(gu*vec2(r.x/r.y,1.)*2.2+vec2(T*.05,id*3.1)))*smoothstep(.08,.5,v.g);
c=mix(c,vec3(1.,.416,.102),oa*.7);
float edge=smoothstep(.5,.46,abs(fx));
float sheen=pow(1.-abs(fx+.18)*2.,6.)*.06;
c=c*mix(1.,.82+.18*edge,dv)+sheen*(d>.5?1.:-1.);
c+=wv*.045*(d>.5?1.:-1.);
c*=mix(1.,mix(d>.5?.55:1.12,1.,smoothstep(.0,.035,.5-abs(fx))),dv);
gl_FragColor=vec4(c+gr,1.);}`;

const STRIPS = 5;

// Glow canvases (see <Glow>) subscribe to a band and copy part of each frame.
type GlowFn = (source: HTMLCanvasElement | HTMLImageElement) => void;
const glowSubscribers = new Map<string, Set<GlowFn>>();

export function subscribeGlow(band: string, fn: GlowFn) {
  if (!glowSubscribers.has(band)) glowSubscribers.set(band, new Set());
  glowSubscribers.get(band)!.add(fn);
  return () => {
    glowSubscribers.get(band)?.delete(fn);
  };
}

/**
 * Fallback for devices without GPU acceleration: the band keeps its CSS
 * background, a still of the shader pre-rendered by
 * scripts/make-shader-posters.cjs (public/shader/*). This only feeds that
 * still to the glow canvases.
 */
function showPoster(cv: HTMLCanvasElement, band: string, prefix = "") {
  const narrow = window.matchMedia("(max-width: 720px)");
  const update = () => {
    const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const src = `/shader/${prefix}${theme}-${narrow.matches ? "narrow" : "wide"}.webp`;
    const img = new Image();
    img.onload = () => glowSubscribers.get(band)?.forEach((fn) => fn(img));
    img.src = src;
  };
  update();
  window.addEventListener("themechange", update);
  narrow.addEventListener("change", update);
  return () => {
    window.removeEventListener("themechange", update);
    narrow.removeEventListener("change", update);
  };
}

/**
 * glass: number of glass columns (5, or 1 for one full-width glass on the All projects hero).
 * dividers: darkened edges between the columns (off on the All projects hero).
 */
export function ShaderBand({
  name,
  glass = STRIPS,
  dividers = true,
}: {
  name: string;
  glass?: number;
  dividers?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    // Without a GPU (software rendering) the shader would block the main
    // thread for seconds, so show a pre-rendered still of it instead.
    const opts = { antialias: false, premultipliedAlpha: false };
    let gl = cv.getContext("webgl", { ...opts, failIfMajorPerformanceCaveat: true }) as WebGLRenderingContext | null;
    let software = !gl;
    if (!gl) gl = cv.getContext("webgl", opts) as WebGLRenderingContext | null;
    if (gl) {
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
      if (/swiftshader|llvmpipe|software/i.test(renderer)) software = true;
    }
    if (!gl || software) return showPoster(cv, name, glass === STRIPS && dividers ? "" : `g${glass}${dividers ? "" : "-nodiv"}-`);

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (k: string) => gl.getUniformLocation(prog, k);
    const ur = U("r"), ut = U("t"), um = U("m"), ud = U("d"), ug = U("g"), ul = U("lg"), ul4 = U("lg4"), udv = U("dv");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lag = [0, 0, 0, 0, 0];
    const spd = [1, 1, 1, 1, 1];
    let pointer: [number, number] | null = null;
    let visible = false;
    let raf = 0;
    let last = performance.now();
    const t0 = performance.now();

    const size = () => {
      const dpr = 1; // soft noise field: 1 device pixel per CSS pixel is enough
      cv.width = Math.max(1, Math.round(cv.clientWidth * dpr));
      cv.height = Math.max(1, Math.round(cv.clientHeight * dpr));
      gl.viewport(0, 0, cv.width, cv.height);
    };

    let slow = false; // set when frames are too slow (see loop)
    let frame = 0;
    const isStill = () => slow || reduced.matches;

    const draw = () => {
      const still = isStill();
      const now = performance.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!still && glass === STRIPS) {
        let hover = -1;
        if (pointer) {
          const b = cv.getBoundingClientRect();
          const [x, y] = pointer;
          if (x >= b.left && x < b.right && y >= b.top && y < b.bottom) {
            hover = Math.floor(((x - b.left) / b.width) * STRIPS);
          }
        }
        for (let i = 0; i < STRIPS; i++) {
          spd[i] += ((i === hover ? 0.2 : 1) - spd[i]) * 0.06;
          lag[i] += (1 - spd[i]) * dt;
        }
      }
      gl.uniform4f(ul, lag[0], lag[1], lag[2], lag[3]);
      gl.uniform1f(ul4, lag[4]);
      gl.uniform2f(ur, cv.width, cv.height);
      gl.uniform1f(ut, still ? 12 : (now - t0) / 1000);
      gl.uniform2f(um, 0.5, 0.5);
      gl.uniform1f(ud, document.documentElement.dataset.theme === "light" ? 0 : 1);
      gl.uniform1f(ug, glass);
      gl.uniform1f(udv, dividers ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      // The glows are 24x12 and heavily blurred: refreshing every 4th frame is enough,
      // and each copy forces a GPU readback.
      if (still || frame++ % 4 === 0) glowSubscribers.get(name)?.forEach((fn) => fn(cv));
    };

    // If the device can't keep up (frames over ~50ms), settle on a still frame.
    let slowFrames = 0;
    let dirty = true; // a still frame needs (re)drawing
    const loop = () => {
      const start = performance.now();
      draw();
      dirty = false;
      if (performance.now() - start > 50 && ++slowFrames >= 5) slow = true;
      raf = visible && !isStill() ? requestAnimationFrame(loop) : 0;
    };
    // Draw only while on screen: animate, or paint a still frame when needed.
    const kick = () => {
      if (!visible || raf) return;
      if (isStill() && !dirty) return;
      raf = requestAnimationFrame(loop);
    };
    const invalidate = () => {
      dirty = true;
      kick();
    };

    size();
    const ro = new ResizeObserver(() => {
      size();
      invalidate();
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      kick();
    });
    io.observe(cv);

    const onPointer = (e: PointerEvent) => (pointer = [e.clientX, e.clientY]);
    const offPointer = () => (pointer = null);
    const onTheme = invalidate;
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("pointerleave", offPointer);
    window.addEventListener("themechange", onTheme);
    reduced.addEventListener("change", invalidate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", offPointer);
      window.removeEventListener("themechange", onTheme);
      reduced.removeEventListener("change", invalidate);
    };
  }, [name, glass, dividers]);

  return <canvas ref={ref} aria-hidden="true" />;
}

/**
 * A tiny canvas, blurred heavily in CSS, that mirrors part of a band's shader
 * so its light spills into the next section.
 * `from`: "bottom" copies the band's lower 45% (hero), "top" its upper 45% (footer).
 */
export function Glow({ band, from, className }: { band: string; from: "top" | "bottom"; className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    return subscribeGlow(band, (src) => {
      ctx.setTransform(1, 0, 0, -1, 0, el.height);
      const w = src instanceof HTMLImageElement ? src.naturalWidth : src.width;
      const h = src instanceof HTMLImageElement ? src.naturalHeight : src.height;
      const sy = from === "bottom" ? h * 0.55 : 0;
      try {
        ctx.drawImage(src, 0, sy, w, h * 0.45, 0, 0, el.width, el.height);
      } catch {}
    });
  }, [band, from]);
  return <canvas ref={ref} className={className} width={24} height={12} aria-hidden="true" />;
}
