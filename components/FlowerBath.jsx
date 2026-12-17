"use client";
import { useEffect, useRef } from "react";

/* The flower bath photograph, with water that answers a finger or pointer. */
const frag = /* glsl */ `
precision highp float; uniform sampler2D t; uniform vec2 uRes, uImg; uniform vec4 uR[10]; uniform float uT; varying vec2 v;
void main(){
  vec2 asp=vec2(uRes.x/uRes.y,1.); vec2 g=vec2(0.);
  for(int i=0;i<10;i++){ vec4 r=uR[i]; float age=uT-r.z; if(age<0.||age>3.2||r.w<=0.) continue;
    vec2 d=(v-r.xy)*asp; float l=length(d)+1e-4, front=age*.34, x=l-front;
    float a=r.w*exp(-x*x*260.)*exp(-age*1.35)*smoothstep(0.,.12,age);
    g+=d/l*cos(x*64.)*a; }
  g+=.05*vec2(sin(v.y*9.+uT*.9)+sin(v.x*7.-uT*.6),cos(v.x*8.+uT*.8));
  float ra=uRes.x/uRes.y, ri=uImg.x/uImg.y; vec2 uv=v;
  if(ra>ri) uv.y=(v.y-.5)*ri/ra+.5; else uv.x=(v.x-.5)*ra/ri+.5;
  float water=1.-smoothstep(.40,.47,length((uv-vec2(.5,.47))*vec2(1.08,1.12)));
  g*=water;
  vec3 c=texture2D(t,uv+g*.016).rgb;
  float s=dot(normalize(vec3(-g*1.5,1.)),normalize(vec3(.35,.55,.75)));
  c+=pow(max(s,0.),30.)*.16*water*min(1.,length(g)*3.); c*=1.+g.y*.16;
  gl_FragColor=vec4(c,1.);
}`;

export default function FlowerBath({ src, w, h, alt }) {
  const host = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = host.current; let dead = false, cleanup = () => {}, started = false;
    const start = () => import("./three").then((T) => {
      if (dead) return;
      let r; try { r = new T.WebGLRenderer({ antialias: false }); } catch { return; }
      r.outputColorSpace = T.LinearSRGBColorSpace; r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      const tex = new T.TextureLoader().load(src, () => { if (!dead) r.compileAsync(sc, cam).catch(() => {}).then(() => { if (dead) return; el.appendChild(r.domElement); size(); on && loop(); }) });
      tex.minFilter = T.LinearFilter;
      const R = Array.from({ length: 10 }, () => new T.Vector4(0, 0, -9, 0));
      const u = { t: { value: tex }, uRes: { value: new T.Vector2(1, 1) }, uImg: { value: new T.Vector2(w, h) }, uR: { value: R }, uT: { value: 0 } };
      const m = new T.ShaderMaterial({ uniforms: u, fragmentShader: frag, vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }" });
      const g = new T.PlaneGeometry(2, 2), sc = new T.Scene(), cam = new T.Camera(); sc.add(new T.Mesh(g, m));
      const size = () => { r.setSize(el.clientWidth, el.clientHeight); u.uRes.value.set(el.clientWidth, el.clientHeight); };
      let on = true, raf = 0, i = 0, lx = 0, ly = 0, auto = 0; const t0 = performance.now(), now = () => (performance.now() - t0) / 1000;
      const drop = (x, y, a) => { R[i++ % 10].set(x, y, now(), a); };
      const pt = (e) => { const b = el.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, 1 - (e.clientY - b.top) / b.height]; };
      const mv = (e) => { const [x, y] = pt(e); if (Math.hypot(x - lx, y - ly) > 0.07) { lx = x; ly = y; drop(x, y, 0.55); } };
      const dn = (e) => { const [x, y] = pt(e); drop(x, y, 1.2); };
      el.addEventListener("pointermove", mv, { passive: true }); el.addEventListener("pointerdown", dn, { passive: true });
      const loop = () => { cancelAnimationFrame(raf); if (!on || dead) return; const t = now(); u.uT.value = t;
        if (t > auto) { auto = t + 2.6; drop(0.35 + Math.random() * 0.3, 0.35 + Math.random() * 0.3, 0.5); }
        r.render(sc, cam); raf = requestAnimationFrame(loop); };
      const ro = new ResizeObserver(size); ro.observe(el);
      const io = new IntersectionObserver(([x]) => { on = x.isIntersecting; on && loop(); }); io.observe(el);
      cleanup = () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener("pointermove", mv); el.removeEventListener("pointerdown", dn); tex.dispose(); g.dispose(); m.dispose(); r.dispose(); r.domElement.remove(); };
    });
    const near = new IntersectionObserver(([x]) => { if (x.isIntersecting && !started) { started = true; near.disconnect(); start(); } }, { rootMargin: "900px" });
    near.observe(el);
    return () => { dead = true; near.disconnect(); cleanup(); };
  }, [src, w, h]);
  return (
    <div ref={host} className="bath ph">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={w} height={h} alt={alt} loading="lazy" />
    </div>
  );
}
