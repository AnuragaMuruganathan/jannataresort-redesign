"use client";
import { useEffect, useRef, useState } from "react";
import Ph from "./Ph";
import { STYLES, wa } from "./data";
import { gsap, useGSAP, MOTION } from "./gsap";

const N = STYLES.length;
const mod = (n) => ((n % N) + N) % N;
/* shortest signed distance round the circle */
const near = (d) => mod(d + N / 2) - N / 2;

/* Five ceremony styles on a curved wall around the pond: drag it, or choose a name. */
export default function Weddings() {
  const root = useRef(null), wall = useRef(null), s = useRef({ pos: 2, fan: 1 }), drag = useRef(null);
  const [cur, setCur] = useState(2);

  const paint = () => {
    const w = wall.current;
    if (!w) return;
    const cw = w.firstElementChild.offsetWidth;
    [...w.children].forEach((c, i) => {
      const d = near(i - s.current.pos), o = d * s.current.fan, a = Math.abs(o);
      const x = Math.sign(o) * (a < 1 ? a * 0.72 : 0.72 + (a - 1) * 0.42) * cw;
      c.style.transform = `translate(-50%,-50%) translate3d(${x}px,0,${-a * 190}px) rotateY(${-Math.sign(o) * Math.min(a, 1.25) * 38}deg)`;
      c.style.zIndex = 10 - Math.round(a * 2);
      c.style.opacity = Math.max(0, Math.min(1, (N / 2 - Math.abs(d)) * 3)); // changes sides unseen
      c.style.setProperty("--dim", Math.min(a * 0.22, 0.5));
    });
  };

  const { contextSafe } = useGSAP(() => {
    paint();
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.fromTo(s.current, { fan: 0 }, { fan: 1, duration: 1.7, ease: "expo.out", onUpdate: paint, scrollTrigger: { trigger: wall.current, start: "top 70%", once: true } });
      gsap.from(".wed-txt > *", { y: 34, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.09, scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
    });
  }, { scope: root });

  useEffect(() => {
    const ro = new ResizeObserver(paint);
    ro.observe(wall.current);
    return () => ro.disconnect();
  }, []);

  const go = contextSafe((i) => {
    setCur(mod(i));
    gsap.to(s.current, { pos: s.current.pos + near(i - s.current.pos), duration: matchMedia(MOTION).matches ? 0.95 : 0, ease: "power3.out", onUpdate: paint, onComplete: paint });
  });

  const down = (e) => { gsap.killTweensOf(s.current, "pos"); drag.current = { x: e.clientX, p: s.current.pos, moved: 0 }; };
  const move = (e) => {
    const d = drag.current;
    if (!d || !e.buttons) return;
    const dx = e.clientX - d.x;
    d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved < 6) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    s.current.pos = d.p - dx / (wall.current.firstElementChild.offsetWidth * 0.72);
    paint();
  };
  const up = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved >= 6) { go(Math.round(s.current.pos - Math.sign(e.clientX - d.x) * 0.2)); return; }
    const t = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-i]");
    go(t ? +t.dataset.i : cur);
  };

  return (
    <section id="weddings" ref={root} className="sec wed" aria-labelledby="h-wed">
      <div className="wed-txt">
        <h2 id="h-wed">Say it over the valley</h2>
        <p>Intimate ceremonies on a pool terrace above the river, dinner at Amateras, and your guests a short walk away in our 25 rooms and villas. The team has been planning weddings here for five years.</p>
        <div className="styles" role="group" aria-label="Decoration styles">
          {STYLES.map((t, i) => <button key={t.name} aria-pressed={cur === i} onClick={() => go(i)}>{t.name}</button>)}
        </div>
        <p className="style-say" aria-live="polite"><span key={cur}>{STYLES[cur].text}</span></p>
        <div className="row"><a className="btn btn-fill" href={wa(`Hello Jannata, we are planning a wedding and like the ${STYLES[cur].name} style.`)} target="_blank" rel="noopener noreferrer">Plan a wedding</a></div>
      </div>
      <div className="wall" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { drag.current = null; go(cur); }}>
        <div ref={wall} className="wall-in">
          {STYLES.map((t, i) => <div key={t.name} data-i={i} className="ph slab"><Ph n={t.img} alt={`${t.name} decoration`} sizes="(max-width:999px) 78vw, 36vw" /></div>)}
        </div>
      </div>
    </section>
  );
}
