"use client";
import { useEffect, useRef } from "react";
import { plume, introOn } from "./plumeState";

/* The resort's logo is a peacock feather. This grows a real one, strand by strand,
   then lets the same strands settle into the rice terraces of Sebali valley. */

const common = /* glsl */ `
uniform float uTime, uIntro, uMorph, uForce, uTilt;
uniform vec2 uPtr;
const float PI = 3.14159265;
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
vec3 rachis(float u){
  float y = -3.35 + u*5.45;
  return vec3(.42*sin((u-.08)*2.3)-.28, y, .22*sin(u*3.1));
}
vec3 rot(vec3 p){ float c=cos(uTilt), s=sin(uTilt); return vec3(c*p.x+s*p.y, -s*p.x+c*p.y, p.z); }
// hillside of stepped paddies: three planted rows to a level, then a grass bank
float lev(float k){ float t=k/3.; return floor(t)+smoothstep(.70,1.,fract(t)); }
vec3 terrace(float k, float x){
  float bowl=.09*x*x, ph=k*.10;
  float w=sin(x*1.0+ph)*.46+sin(x*2.1-ph*1.4+1.3)*.17+sin(x*.5-ph*.6)*.35;
  return vec3(x, -2.15+lev(k)*.375+k*.004, 2.3-k*.21+bowl*1.5+w);
}
// the hill dissolves into mist before it reaches the frame
float mist(vec4 c){ vec2 n=abs(c.xy/c.w); return 1.-smoothstep(.30,.98,pow(pow(n.x,2.6)+pow(n.y*.97,2.6),1./2.6)); }
`;

const barbVert = /* glsl */ `
attribute vec4 aA; // u, side, rand, rand2
attribute vec2 aT; // row, x start
uniform float uShadow, uPx;
varying vec2 vUv; varying vec3 vTan; varying vec4 vR; varying vec2 vEye; varying float vM; varying float vRow; varying vec3 vP; varying float vRim;
${common}
vec3 barb(float s){
  float u=aA.x, side=aA.y;
  vec3 R=rachis(u), T=normalize(rachis(u+.01)-R), N=normalize(vec3(T.y,-T.x,0.));
  float open = smoothstep(u*.62, u*.62+.38, uIntro);
  float crown = smoothstep(.70,1.,u);
  float ang = mix(1.0,.015,pow(crown,1.15)) + (aA.w-.5)*mix(.34,.05,crown);
  // low barbs run free; high barbs end on a circle round the eye, so the crown closes
  float bb=(u-.965)*5.45, sb=bb*sin(ang);
  float L = mix(mix(.8,1.95,smoothstep(.05,.45,u)), -bb*cos(ang)+sqrt(max(.04,1.22-sb*sb)), smoothstep(.66,.84,u));
  L *= mix(mix(.72,1.12,aA.z),mix(.93,1.05,aA.z),crown)*mix(.35,1.,open);
  float gust = sin(uTime*1.15+u*4.2+aA.z*1.6)*.045 + sin(uTime*.47+u*2.)*.05;
  float th = (ang - mix(.36,.05,crown)*s*(.5+aA.z))*mix(.06,1.,open) + gust*s*side;
  vec3 p = R + L*s*(T*cos(th)+N*side*sin(th));
  p.z += -.24*s*s*L + (aA.z-.5)*mix(.5,.10,crown)*s + .05*sin(uTime*.9+u*7.)*s;
  p = rot(p);
  vec2 d = p.xy-uPtr; float g = exp(-dot(d,d)*1.5)*uForce*s;
  p.xy += normalize(d+1e-4)*g*.42; p.z += g*.55;
  return p;
}
vec3 field(float s){
  vec3 p = terrace(aT.x, aT.y + s*.30);
  p.x += (aA.z-.5)*.03; 
  return p;
}
void main(){
  float s=position.x, w=position.y;
  float m = smoothstep(0.,1.,clamp(uMorph*1.7-aA.w*.7,0.,1.));
  vec3 a=barb(s), b=field(s);
  vec3 a2=barb(s+.03), b2=field(s+.03);
  vec3 p=mix(a,b,m), q=mix(a2,b2,m);
  float lift=sin(PI*m);
  vec3 sw=vec3(sin(aA.z*17.+m*3.)*.5, cos(aA.w*13.)*.35, .7+aA.z*.6)*lift;
  p+=sw; q+=sw;
  vec3 t=normalize(q-p+1e-5);
  vec3 wide=normalize(cross(t,vec3(0.,0.,1.))+1e-5);
  // eye, measured on the flat feather
  vec3 c=rot(rachis(.965)), ct=normalize(rot(rachis(.985))-c); vec2 cn=vec2(ct.y,-ct.x);
  vec2 e=a.xy-c.xy; vEye=vec2(dot(e,cn)/.66, dot(e,ct.xy)/.80);
  float inEye=1.-smoothstep(.9,1.25,length(vEye));
  float wf=mix(.036,.036,inEye)*mix(1.,.42,s*s);
  vec3 off=wide*w*wf;
  float blow=sin(uTime*1.4+p.x*1.7+p.z*1.2)*.035;
  vec3 up=vec3((w*.5+.5)*blow, (w*.5+.5)*.30*(.7+.6*aA.z), 0.);
  up*=mix(.34,.84,step(.36,h1(floor(aT.x/3.)+3.)));
  p+=mix(off,up,m);
  vUv=vec2(s,w); vTan=t; vR=vec4(aA.zw,aA.x,aA.y); vM=m; vRow=aT.x; vP=p;
  if(uShadow>.5){ p.xy+=vec2(.34,-.30); p.z-=.6; }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); vRim=mist(gl_Position);
}`;

const barbFrag = /* glsl */ `
precision highp float;
uniform vec3 uBg; uniform float uShadow, uMorph;
varying vec2 vUv; varying vec3 vTan; varying vec4 vR; varying vec2 vEye; varying float vM; varying float vRow; varying vec3 vP; varying float vRim;
float h(float n){ return fract(sin(n*91.345)*47453.5453); }
void main(){
  float s=vUv.x, w=vUv.y, aw=abs(w);
  // fine barbules either side of the strand, rice leaves once it lands on the terrace
  float n1=s*46.-aw*1.7, id=floor(n1), f=abs(fract(n1)-.5)*2.;
  float len=mix(.35,1.,h(id+vR.x*91.+step(0.,w)*7.));
  float feather=max(1.-smoothstep(.13,.30,aw), (1.-smoothstep(len-.18,len,aw))*(1.-smoothstep(.62,.95,f)));
  // close up, every barbule splits into hairs; from the page's distance they blend away
  float hn=n1*5.+vR.y*3., near=(1.-smoothstep(.22,.60,fwidth(hn)))*(1.-smoothstep(.2,.6,vM)), hid=floor(hn);
  float hair=abs(fract(hn)-.5)*2., shaft=1.-smoothstep(.05,.12,aw);
  float hlen=mix(.55,1.,h(hid*1.3+vR.x*47.+step(0.,w)*5.));
  float fur=max(1.-smoothstep(.09,.15,aw),(1.-smoothstep(hlen-.12,hlen,aw))*(1.-smoothstep(.42,.80,hair+aw*.25)));
  feather=mix(feather,fur,near);
  float g=w*.5+.5;
  float n2=s*30.+sin(g*2.2+vR.y*20.)*.55*g, id2=floor(n2), f2=abs(fract(n2)-.5)*2.;
  float hl=mix(.45,1.,h(id2*1.7+vR.y*55.));
  float rice=(1.-smoothstep(hl-.1,hl,g))*(1.-smoothstep(mix(1.1,.12,g/hl),mix(1.25,.36,g/hl),f2));
  float a=mix(feather,rice,smoothstep(.45,.8,vM));
  a*=1.-smoothstep(.97,1.,s)*(1.-vM);
  a=min(1.,a*1.3); if(a<.1) discard;
  if(uShadow>.5){ a*=.9; gl_FragColor=vec4(mix(uBg,uBg*vec3(.885,.90,.88),(1.-smoothstep(.02,.35,uMorph)))*a,a); return; }

  // anisotropic sheen along the strand
  vec3 T=normalize(vTan), L=normalize(vec3(-.45,.75,.65)), V=vec3(0.,0.,1.), H=normalize(L+V);
  float th=dot(T,H), spec=pow(max(1.-th*th,0.),28.), tl=sqrt(max(1.-pow(dot(T,L),2.),0.));
  float shift=dot(T,V)*.9+vP.z*.25+(vR.x-.5)*.35;

  float d=length(vEye*vec2(1.,vEye.y>0.?1.05:.92));
  float heart=length((vEye-vec2(0.,.10))*vec2(1.18,1.25))-(.06*(1.-smoothstep(0.,.35,abs(vEye.x)))*step(0.,vEye.y-.1));
  // structural colour: olive-bronze face on, teal to copper as the strand turns
  vec3 green=mix(vec3(.07,.19,.10),vec3(.19,.34,.12),vR.x);
  green=mix(green,vec3(.40,.33,.13),smoothstep(-.1,.7,shift+s*.5-.25)*.75);
  green=mix(green,vec3(.03,.27,.27),smoothstep(.05,.55,-shift)*.7);
  green=mix(green,vec3(.34,.19,.09),smoothstep(.72,1.,s)*.45*vR.y);
  vec3 col=green;
  float j=(h(id+vR.x*31.)-.5)*.075;
  col=mix(col,vec3(.42,.40,.14),(1.-smoothstep(1.06,1.26,d+j))*.85);
  col=mix(col,vec3(.16,.30,.14),(1.-smoothstep(.98,1.06,d+j)));
  col=mix(col,vec3(.66,.49,.17),(1.-smoothstep(.88,.96,d+j)));
  col=mix(col,mix(vec3(.44,.23,.09),vec3(.60,.36,.13),vR.y),(1.-smoothstep(.70,.88,d+j)));
  col=mix(col,vec3(.05,.36,.40),(1.-smoothstep(.54,.64,heart+j)));
  col=mix(col,vec3(.06,.46,.56),(1.-smoothstep(.40,.56,heart+j))*.8);
  col=mix(col,vec3(.085,.095,.33),(1.-smoothstep(.30,.41,heart+j)));
  col=mix(col,vec3(.04,.04,.16),(1.-smoothstep(.06,.32,heart+j)));
  float grain=mix(h(id*3.1+vR.y*9.),mix(.30,.85,h(hid*2.3+vR.y*9.)),near);
  col*=(.42+.72*tl)*mix(.66,1.18,grain)*mix(.74,1.12,vR.x);
  col*=mix(.45,1.,smoothstep(0.,.30,s+step(d,1.)*.5));   // shade where strands crowd the shaft
  col*=mix(1.,.72,smoothstep(.1,.35,aw));                 // each strand is round
  col*=mix(1.,mix(1.18,.62,hair)*mix(.80,1.12,smoothstep(.0,.5,aw)),near);   // round hairs
  col+=shaft*near*(col*.75+vec3(.030,.034,.018));                             // the barb they grow from
  col+=spec*mix(vec3(.34,.33,.17),vec3(.14,.30,.40),step(heart,.6))*(.35+.5*grain);

  // terraces
  float depth=clamp(vRow/34.,0.,1.);
  vec3 rc=mix(vec3(.03,.11,.045),mix(vec3(.30,.50,.11),vec3(.66,.72,.24),h(id2+vR.x*17.)*.75),smoothstep(.12,.85,g));
  float ripe=smoothstep(.35,.8,sin(vRow*.9+vP.x*.35)*.5+.5);
  rc=mix(rc,rc*vec3(1.25,1.02,.62),ripe*.55);
  rc*=.74+.42*smoothstep(-.5,.9,sin(vP.x*1.05+vRow*.11+.6));
  rc=mix(rc,uBg*vec3(.86,.93,.90),pow(depth,1.4)*.72);
  rc=mix(uBg,rc,vRim);
  col=mix(col,rc,smoothstep(.35,.85,vM));
  gl_FragColor=vec4(col*a,a);
}`;

const groundVert = /* glsl */ `
varying float vK; varying float vX; varying float vMist;
${common}
void main(){
  vK=position.x; vX=position.y; vec3 p=terrace(vK,vX);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); vMist=mist(gl_Position);
}`;
const groundFrag = /* glsl */ `
precision highp float; uniform vec3 uBg; uniform float uMorph, uTime; varying float vK; varying float vX; varying float vMist;
float h(float n){ return fract(sin(n*91.345)*47453.5453); }
void main(){
  if(uMorph<.5) discard;
  float f=fract(vK/3.), bank=smoothstep(.68,.74,f);
  float tuft=h(floor(vX*70.)+floor(f*26.)*17.);
  vec3 water=mix(vec3(.25,.36,.27),vec3(.80,.88,.86),.35+.45*smoothstep(-.6,1.,sin(vX*1.3+vK*.2))+.06*sin(vX*38.+sin(vK*9.)*2.+uTime*1.1));
  vec3 grass=mix(vec3(.10,.20,.06),vec3(.27,.40,.12),tuft*.6+.5*smoothstep(.74,1.,f));
  vec3 c=mix(water,grass,bank);
  c=mix(c,vec3(.50,.58,.24),smoothstep(.93,.99,f)*.7);
  c=mix(c,uBg*vec3(.86,.93,.90),pow(clamp(vK/34.,0.,1.),1.4)*.72);
  gl_FragColor=vec4(mix(uBg,c,vMist*smoothstep(.55,1.,uMorph)),1.);
}`;

const stemVert = /* glsl */ `
uniform float uShadow; varying float vS; varying float vU; varying float vZ;
${common}
void main(){
  float u=position.x, w=position.y;
  vec3 a=rot(rachis(u*.93)), a2=rot(rachis(u*.93+.01));
  vec3 b=terrace(-1.5,(u-.5)*7.2), b2=terrace(-1.5,(u-.49)*7.2);
  float m=smoothstep(0.,1.,uMorph);
  vec3 p=mix(a,b,m), q=mix(a2,b2,m); vec3 t=normalize(q-p);
  vec3 n=normalize(cross(t,vec3(0.,0.,1.)));
  float wd=mix(.052,.006,pow(u,.8))*min(1.,uIntro*3.);
  p+=n*w*wd*(1.-m); p.z+=.03*(1.-w*w);
  vS=w; vU=u; vZ=m;
  if(uShadow>.5){ p.xy+=vec2(.34,-.30); p.z-=.6; }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
const stemFrag = /* glsl */ `
precision highp float; uniform vec3 uBg; uniform float uShadow; varying float vS; varying float vU; varying float vZ;
void main(){
  if(vZ>.9) discard;
  if(uShadow>.5){ gl_FragColor=vec4(uBg*vec3(.885,.90,.88)*(1.-vZ)+uBg*vZ,1.); return; }
  float l=1.-vS*vS; vec3 c=mix(vec3(.78,.70,.52),vec3(.36,.28,.13),smoothstep(.1,.8,vU));
  c*=.55+.5*l; c+=pow(max(0.,1.-abs(vS+.35)*1.6),6.)*.22;
  gl_FragColor=vec4(c,1.);
}`;

export default function Plume() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    let dead = false, cleanup = () => {};
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // let the page paint and respond first; the feather grows right after
    const idle = new Promise((go) => (introOn() ? go() : window.requestIdleCallback ? requestIdleCallback(go, { timeout: 700 }) : setTimeout(go, 120)));
    idle.then(() => (dead ? null : import("./three"))).then((T) => {
      if (dead || !T) return;
      let renderer;
      try {
        renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch { el.dataset.fallback = "1"; dispatchEvent(new Event("plume:fail")); return; }
      const small = innerWidth < 800;
      const bg = new T.Color().setStyle(getComputedStyle(el).getPropertyValue("--mist").trim() || "#edf1ea", T.LinearSRGBColorSpace);
      renderer.outputColorSpace = T.LinearSRGBColorSpace;
      const mist = bg.clone(), dark = new T.Color().setStyle(getComputedStyle(el).getPropertyValue("--deep").trim() || "#12351f", T.LinearSRGBColorSpace);
      renderer.setClearColor(bg, 1);
      el.appendChild(renderer.domElement);
      const scene = new T.Scene();
      const cam = new T.PerspectiveCamera(27, 1, 0.1, 60);
      const group = new T.Group(); scene.add(group);

      const SEG = 22, N = small ? 1900 : 3400, ROWS = 36;
      const strip = (seg) => {
        const g = new T.InstancedBufferGeometry(), v = [], ix = [];
        for (let i = 0; i <= seg; i++) v.push(i / seg, -1, 0, i / seg, 1, 0);
        for (let i = 0; i < seg; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); return g;
      };
      const geo = strip(SEG), A = new Float32Array(N * 4), B = new Float32Array(N * 2);
      let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const per = Math.ceil(N / ROWS);
      for (let i = 0; i < N; i++) {
        const dense = i % 20 < 14;
        const r = (i + rnd()) / N;
        const side = i % 2 ? 1 : -1;
        let u = dense ? 0.66 + 0.34 * r : 0.09 + 0.59 * r, w = rnd();
        if (u < 0.74) { // barbs zip together in small vanes, with air between them
          const loose = 1 - Math.max(0, (u - 0.5) / 0.24) * (u > 0.5 ? 1 : 0), c = Math.floor(u * 62), hc = Math.abs(Math.sin(c * 12.9898 + side * 4.1) * 43758.5453) % 1;
          u += ((c + 0.5 + (rnd() - 0.5) * 0.5) / 62 - u) * loose; w = hc * 0.82 * loose + w * (1 - 0.82 * loose);
        }
        A[i * 4] = u; A[i * 4 + 1] = side; A[i * 4 + 2] = rnd(); A[i * 4 + 3] = w;
        // scatter so neighbours on the feather travel to different terraces
        const j = (i * 7919) % N, row = j % ROWS, k = Math.floor(j / ROWS);
        B[i * 2] = row; B[i * 2 + 1] = -3.1 + (k / per) * 6.2 + rnd() * 0.06;
      }
      geo.setAttribute("aA", new T.InstancedBufferAttribute(A, 4));
      geo.setAttribute("aT", new T.InstancedBufferAttribute(B, 2));
      geo.instanceCount = N;
      const uni = {
        uTime: { value: 0 }, uIntro: { value: reduce ? 1 : 0 }, uMorph: { value: 0 }, uForce: { value: 0 },
        uTilt: { value: 0.6 }, uPtr: { value: new T.Vector2(9, 9) }, uBg: { value: bg },
      };
      const mat = (vs, fs, shadow) => new T.ShaderMaterial({
        vertexShader: vs, fragmentShader: fs, side: T.DoubleSide, alphaToCoverage: true, depthWrite: !shadow, depthTest: !shadow,
        uniforms: { ...uni, uShadow: { value: shadow ? 1 : 0 } },
      });
      const stemGeo = new T.BufferGeometry().copy(strip(60)); delete stemGeo.instanceCount;
      const sg = new T.BufferGeometry(); sg.setAttribute("position", stemGeo.getAttribute("position")); sg.setIndex(stemGeo.getIndex());
      [[sg, stemVert, stemFrag], [geo, barbVert, barbFrag]].forEach(([g, v, f]) => [1, 0].forEach((sh) => {
        const m = new T.Mesh(g, mat(v, f, sh)); m.frustumCulled = false; m.renderOrder = sh ? 0 : 1; group.add(m);
      }));

      const KN = small ? 170 : 260, XN = 64, gv = [], gi = [];
      for (let a = 0; a <= KN; a++) for (let b = 0; b <= XN; b++) gv.push(-3 + (a / KN) * 40, -4 + (b / XN) * 8, 0);
      for (let a = 0; a < KN; a++) for (let b = 0; b < XN; b++) { const o = a * (XN + 1) + b, n = o + XN + 1; gi.push(o, o + 1, n, o + 1, n + 1, n); }
      const ground = new T.BufferGeometry(); ground.setAttribute("position", new T.Float32BufferAttribute(gv, 3)); ground.setIndex(gi);
      const land = new T.Mesh(ground, new T.ShaderMaterial({ vertexShader: groundVert, fragmentShader: groundFrag, side: T.DoubleSide, uniforms: uni }));
      land.frustumCulled = false; land.renderOrder = 0.5; group.add(land);

      let W = 1, H = 1;
      let stageHost = null;
      const at = new T.Vector3();
      const lens = (a) => {
        cam.clearViewOffset(); cam.aspect = a; cam.updateProjectionMatrix();
        // keep the feather at the logo's angle, steeper when the frame is narrow
        uni.uTilt.value = Math.min(0.78, Math.max(0.28, Math.atan(a) * 0.78));
      };
      // Full-screen shot: the page's own framing, slid and scaled so point u of the shaft sits at (ax, ay).
      // At k = 1 it is pixel for pixel what the hero draws in its own box.
      const frame = (S, a, h, r) => {
        const u = S.u, y = -3.35 + u * 5.45, x = 0.42 * Math.sin((u - 0.08) * 2.3) - 0.28, c = Math.cos(uni.uTilt.value), n = Math.sin(uni.uTilt.value);
        group.updateMatrixWorld(); cam.updateMatrixWorld();
        at.set(c * x + n * y, -n * x + c * y, 0.22 * Math.sin(u * 3.1)).applyMatrix4(group.matrixWorld).project(cam);
        const w = h * a, k = S.k, ox = ((at.x + 1) / 2) * w - S.ax, oy = ((1 - at.y) / 2) * h - S.ay;
        cam.setViewOffset(w, h, ox + (-r.left - ox) * k, oy + (-r.top - oy) * k, W, H);
      };
      const size = () => {
        const box = stageHost || el;
        W = box.clientWidth || 1; H = box.clientHeight || 1;
        renderer.setPixelRatio(Math.min(devicePixelRatio, stageHost ? 1.5 : small ? 1.75 : 2));
        renderer.setSize(W, H); lens(W / H);
      };
      size();
      const ro = new ResizeObserver(() => { size(); if (el.dataset.ready) draw(); }); ro.observe(el);

      const ptr = { x: 0, y: 0, tx: 0, ty: 0, f: 0, tf: 0, lx: 0, ly: 0 };
      const move = (e) => {
        if (plume.stage) return;
        const r = el.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
        ptr.tx = nx; ptr.ty = ny;
        const inside = Math.abs(nx) < 1.15 && Math.abs(ny) < 1.15;
        ptr.tf = inside ? Math.min(1.2, ptr.tf + Math.hypot(nx - ptr.lx, ny - ptr.ly) * 2.6) : 0;
        ptr.lx = nx; ptr.ly = ny;
      };
      if (!reduce) addEventListener("pointermove", move, { passive: true });

      let raf = 0, on = true, t0 = performance.now(), mm = 0;
      const draw = () => {
        mm = plume.morph;
        const S = plume.stage; let r, h;
        if (S) {
          r = el.getBoundingClientRect(); h = S.h ** (1 - S.k) * r.height ** S.k;
          lens(0.85 + (r.width / r.height - 0.85) * S.k);
          bg.copy(dark).lerp(mist, plume.dawn); renderer.setClearColor(bg, 1);
        }
        uni.uMorph.value = mm; uni.uIntro.value = reduce ? 1 : plume.intro;
        const dF = Math.max(14.2, 9.6 / (cam.aspect * 0.86));
        const dT = Math.max(14.5, 2.75 / cam.aspect / Math.tan((27 * Math.PI) / 360));
        const e = mm * mm * (3 - 2 * mm), dist = dF + (dT - dF) * e;
        const pitch = e * 0.46;
        cam.position.set(0, Math.sin(pitch) * dist + e * 0.1, Math.cos(pitch) * dist);
        cam.lookAt(0, e * 0.25, 0);
        group.rotation.y = ptr.x * (0.26 - e * 0.12) + (reduce ? 0 : Math.sin(uni.uTime.value * 0.35) * 0.05);
        group.rotation.x = -ptr.y * 0.1 * (1 - e * 0.6);
        if (S) { group.rotation.y += plume.spin; frame(S, cam.aspect, h, r); }
        renderer.render(scene, cam);
      };
      const loop = (t) => {
        raf = 0; if (!on || dead) return;
        uni.uTime.value = (t - t0) / 1000;
        ptr.x += (ptr.tx - ptr.x) * 0.05; ptr.y += (ptr.ty - ptr.y) * 0.05;
        ptr.f += (ptr.tf - ptr.f) * 0.12; ptr.tf *= 0.94; uni.uForce.value = ptr.f;
        const hh = Math.tan((27 * Math.PI) / 360) * cam.position.length();
        uni.uPtr.value.set(ptr.tx * hh * cam.aspect, ptr.ty * hh);
        draw(); raf = requestAnimationFrame(loop);
      };
      const wake = () => { if (on && !raf && !reduce && !document.hidden) raf = requestAnimationFrame(loop); };
      const io = new IntersectionObserver(([x]) => { if (!el.dataset.ready) return; on = x.isIntersecting; wake(); }, { rootMargin: "80px" }); io.observe(el);
      document.addEventListener("visibilitychange", wake);
      plume.enter = (box, S) => { stageHost = box; plume.stage = S; box.prepend(renderer.domElement); size(); draw(); };
      plume.land = () => {
        stageHost = null; plume.stage = null; el.dataset.landed = "1"; bg.copy(mist); renderer.setClearColor(bg, 1);
        el.appendChild(renderer.domElement); size(); draw();
      };
      // shaders compile off the main thread where the browser can
      on = false;
      renderer.compileAsync(scene, cam).catch(() => {}).then(() => {
        if (dead) return;
        const r = el.getBoundingClientRect();
        on = r.bottom > -80 && r.top < innerHeight + 80;
        if (reduce) draw(); else wake();
        el.dataset.ready = "1"; dispatchEvent(new Event("plume:ready"));
      });

      cleanup = () => {
        plume.stage = plume.enter = plume.land = null;
        cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
        removeEventListener("pointermove", move); document.removeEventListener("visibilitychange", wake);
        geo.dispose(); sg.dispose(); ground.dispose(); group.children.forEach((m) => m.material.dispose());
        renderer.dispose(); renderer.domElement.remove();
      };
    }).catch(() => { el.dataset.fallback = "1"; dispatchEvent(new Event("plume:fail")); });
    return () => { dead = true; cleanup(); };
  }, []);

  return (
    <div ref={host} className="plume" role="img" aria-label="A peacock feather, the Jannata emblem, whose strands settle into the rice terraces of the valley" />
  );
}
