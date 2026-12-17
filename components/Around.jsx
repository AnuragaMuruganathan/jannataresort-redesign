"use client";
import { useRef } from "react";
import Ph from "./Ph";
import { DATES, PLACES } from "./data";
import { gsap, useGSAP, MOTION, DESK } from "./gsap";

export default function Around() {
  const root = useRef(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root), mm = gsap.matchMedia();
    // wide screens: the drive out of the village runs sideways. Elsewhere it is a normal swipe row.
    mm.add(`${MOTION} and ${DESK}`, () => {
      const el = root.current, rail = q(".rail")[0], track = q(".track")[0];
      el.classList.add("is-rail");
      rail.scrollLeft = 0;
      const gutter = () => parseFloat(getComputedStyle(el).paddingLeft);
      const dist = () => Math.max(0, track.scrollWidth - (innerWidth - 2 * gutter()));
      const run = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { id: "around", trigger: el, start: () => `top ${document.querySelector(".hdr").offsetHeight}`, end: () => `+=${dist()}`, pin: true, scrub: 0.5, invalidateOnRefresh: true } });
      q(".place .ph img").forEach((im) => gsap.fromTo(im, { xPercent: -5 }, { xPercent: 5, ease: "none", scrollTrigger: { trigger: im.closest(".place"), containerAnimation: run, start: "left right", end: "right left", scrub: true } }));
      return () => el.classList.remove("is-rail");
    });
  }, { scope: root });

  return (
    <section id="around" ref={root} className="sec around" aria-labelledby="h-around">
      <div className="rail" tabIndex={0} role="region" aria-label="Places around Ubud">
        <div className="track">
          <div className="around-txt">
            <h2 id="h-around">Close to everything, away from it all</h2>
            <p>Central Ubud is 10 minutes down the hill, with a free shuttle on the resort&apos;s schedule. Denpasar airport is about 1.5 hours by car, depending on traffic.</p>
            <p>Seven places are worth the drive. Ask the team which ones to combine in a day, and when to go to miss the crowds.</p>
          </div>
          {PLACES.map((p) => (
            <article key={p.name} className="place"><div className="ph"><Ph n={p.img} alt={p.name} sizes="(max-width:999px) 78vw, 30vw" /></div><h3>{p.name}</h3><p>{p.text}</p></article>
          ))}
          <div className="dates">
            <div className="ph"><Ph n="a-penjor" alt="Penjor arching over a village road at Galungan" sizes="(max-width:999px) 78vw, 22vw" /></div>
            <div><h3>The Balinese year</h3><ul>{DATES.map(([d, n, t]) => <li key={n}><time>{d}</time><strong>{n}</strong><span>{t}</span></li>)}</ul></div>
          </div>
        </div>
      </div>
    </section>
  );
}
