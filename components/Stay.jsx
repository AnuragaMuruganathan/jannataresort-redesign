"use client";
import { useRef, useState } from "react";
import Ph from "./Ph";
import { ROOMS } from "./data";
import { gsap, useGSAP, barbIn, MOTION } from "./gsap";

export default function Stay() {
  const root = useRef(null), z = useRef(1), busy = useRef(null);
  const [cur, setCur] = useState(1);
  const { contextSafe } = useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const q = gsap.utils.selector(root), st = { trigger: root.current, start: "top 60%", once: true };
      gsap.from(q(".room"), { x: -40, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, scrollTrigger: st });
      gsap.fromTo(q(".stage .on img"), { scale: 1.14 }, { scale: 1, duration: 1.7, ease: "expo.out", stagger: 0.08, scrollTrigger: st });
    });
  }, { scope: root });

  const pick = contextSafe((i) => {
    if (i === cur) return;
    setCur(i);
    if (!matchMedia(MOTION).matches) return;
    const el = root.current;
    busy.current?.kill();
    el.querySelectorAll(".barb").forEach((e) => { e.classList.remove("barb"); e.style.removeProperty("--p"); });
    z.current += 1;
    const tl = gsap.timeline();
    busy.current = tl;
    el.querySelectorAll(`[data-room="${i}"]`).forEach((l, k) => {
      l.style.zIndex = z.current;
      tl.add(barbIn(l, { duration: 1.05 - k * 0.1 }), k * 0.12);
      tl.fromTo(l.querySelector("img"), { scale: 1.12 }, { scale: 1, duration: 1.5, ease: "expo.out" }, k * 0.12);
    });
  });

  return (
    <section id="stay" ref={root} className="sec stay" aria-labelledby="h-stay">
      <div className="stay-txt">
        <h2 id="h-stay">Four ways to wake up here</h2>
        <p className="lead">Every room looks into the jungle valley, and breakfast is included when you book here.</p>
        <div className="rooms">
          {ROOMS.map((r, i) => (
            <div key={r.id} className={`room ${cur === i ? "is-on" : ""}`}>
              <h3><button aria-expanded={cur === i} aria-controls={`r-${r.id}`} onClick={() => pick(i)}><span>{r.name}</span><em>{r.size}</em></button></h3>
              <div className="fold" id={`r-${r.id}`} inert={cur !== i}><div>
                <p>{r.text}</p><p className="facts">{r.facts}</p>
                <a className="btn btn-sun" href="#book" onClick={() => dispatchEvent(new CustomEvent("room", { detail: r.name }))}>Check dates</a>
              </div></div>
            </div>
          ))}
        </div>
      </div>
      <div className="stage">
        {[0, 1, 2].map((k) => (
          <div key={k} className={`ph cell c${k}`}>
            {ROOMS.map((r, i) => (
              <div key={r.id} data-room={i} className={`layer ${cur === i ? "on" : ""}`}>
                <Ph n={r.imgs[k]} alt={cur === i ? `${r.name}${k ? ", detail" : ""}` : ""} sizes={k ? "(max-width:999px) 46vw, 20vw" : "(max-width:999px) 92vw, 45vw"} />
              </div>
            ))}
          </div>
        ))}
        <figure className="voice" key={cur}><blockquote>“{ROOMS[cur].quote}”</blockquote><figcaption>{ROOMS[cur].by}, on Tripadvisor</figcaption></figure>
      </div>
    </section>
  );
}
