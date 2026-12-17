"use client";
import { useRef } from "react";
import Ph from "./Ph";
import FlowerBath from "./FlowerBath";
import meta from "./images.json";
import { RITUALS, wa } from "./data";
import { gsap, useGSAP, MOTION, barbIn } from "./gsap";

export default function Spa() {
  const root = useRef(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root), mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const st = { trigger: root.current, start: "top 62%", once: true };
      gsap.from(q(".rit li"), { autoAlpha: 0, y: 22, duration: 0.8, ease: "expo.out", stagger: 0.07, scrollTrigger: st });
      q(".spa-massage, .spa-shala .ph").forEach((e, i) => barbIn(e, { delay: i * 0.14, scrollTrigger: { trigger: e, start: "top 85%", once: true } }));
      gsap.fromTo(q(".bath"), { clipPath: "circle(20% at 50% 52%)" }, { clipPath: "circle(85% at 50% 52%)", duration: 1.6, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: st });
    });
  }, { scope: root });

  return (
    <section id="spa" ref={root} className="sec spa" aria-labelledby="h-spa">
      <div className="spa-a">
        <h2 id="h-spa">Slow mornings, softer evenings</h2>
        <FlowerBath src="/img/bath.webp" w={meta.bath[0]} h={meta.bath[1]} alt="A flower bath at Champaka Spa, seen from above" />
        <p className="cap">Three private treatment rooms face the valley at Champaka Spa. Stir the flower bath with your pointer or finger.</p>
      </div>
      <div className="spa-b">
        <div className="ph spa-massage"><Ph n="massage" alt="A Balinese massage at Champaka Spa" sizes="(max-width:999px) 92vw, 30vw" pos="50% 40%" /></div>
        <h3>Facials and body rituals by Pevonia</h3>
        <ul className="rit">{RITUALS.map(([n, t, p]) => <li key={n}><span>{n}</span><span>{t}</span><span>IDR&nbsp;{p}</span></li>)}</ul>
        <p className="cap">Per person, plus tax and service.</p>
      </div>
      <div className="spa-shala">
        <div className="ph"><Ph n="shala" alt="The Yoga Shala with its thatched roof, in the jungle canopy" sizes="(max-width:999px) 92vw, 28vw" /></div>
        <div className="ph"><Ph n="yoga" alt="A yoga class in the open-sided shala" sizes="(max-width:999px) 92vw, 28vw" /></div>
        <h3>Practice above the trees</h3>
        <p>Free one-hour classes for hotel guests every Tuesday and Friday morning, under a thatched roof with jungle on every side.</p>
        <a className="btn btn-line" href={wa("Hello Jannata, I would like to book a spa treatment or a yoga class.")} target="_blank" rel="noopener noreferrer">Book a treatment</a>
      </div>
    </section>
  );
}
