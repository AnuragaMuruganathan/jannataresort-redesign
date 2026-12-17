"use client";
import { useRef, useState } from "react";
import Ph from "./Ph";
import { OFFERS } from "./data";
import { gsap, useGSAP, MOTION } from "./gsap";

export default function Offers() {
  const root = useRef(null);
  const [on, setOn] = useState(0);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.fromTo(".offer", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.out", stagger: 0.11, clearProps: "clipPath", scrollTrigger: { trigger: ".offers-row", start: "top 78%", once: true } });
    });
  }, { scope: root });

  return (
    <section id="offers" ref={root} className="sec offers" aria-labelledby="h-offers">
      <div className="head">
        <h2 id="h-offers">Four ways to stay a little longer</h2>
        <p className="lead">The massages, dinners and days out already arranged. Each is built around two nights for two, with an upgrade to the next room category when available.</p>
      </div>
      <div className="offers-row" style={{ gridTemplateColumns: OFFERS.map((_, i) => (i === on ? "2.5fr" : "1fr")).join(" ") }}>
        {OFFERS.map((o, i) => (
          <article key={o.name} className={`offer ${i === on ? "is-on" : ""}`} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
            <div className="ph"><Ph n={o.img} alt={o.alt} pos={o.pos} sizes="(max-width:999px) 92vw, 44vw" /></div>
            <h3><button aria-expanded={i === on} aria-controls={`offer-${i}`} onClick={() => setOn(i)}>{o.name}</button></h3>
            <div className="offer-more" id={`offer-${i}`} inert={i !== on}><div className="offer-in">
              <div><p className="who">{o.who}</p><a className="btn btn-fill" href="#book" onClick={() => dispatchEvent(new CustomEvent("room", { detail: o.name }))}>Book this stay</a></div>
              <ul>{o.list.map((l) => <li key={l}>{l}</li>)}</ul>
            </div></div>
          </article>
        ))}
      </div>
    </section>
  );
}
