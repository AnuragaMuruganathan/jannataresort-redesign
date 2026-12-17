"use client";
import { useRef } from "react";
import Ph from "./Ph";
import { DAY, NIGHT, wa } from "./data";
import { gsap, useGSAP, MOTION } from "./gsap";

const Items = ({ list }) => (
  <ul className="dishes">
    {list.map((d) => <li key={d.name}><div className="ph"><Ph n={d.img} alt="" sizes="160px" /></div><div><h3>{d.name}</h3><p>{d.text}</p></div></li>)}
  </ul>
);

/* One terrace, two photographs taken from the same spot: scrolling takes it from breakfast to candlelight. */
export default function Dine() {
  const root = useRef(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root), mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "dine", trigger: root.current, start: () => `top ${document.querySelector(".hdr").offsetHeight}`, end: "+=120%", pin: true, scrub: 0.6, invalidateOnRefresh: true } })
        .fromTo(q(".scene img"), { scale: 1.06 }, { scale: 1, duration: 1 }, 0)
        .to(root.current, { backgroundColor: "#1a2050", color: "#f3efe4", duration: 0.4 }, 0.2)
        .fromTo(q(".night"), { "--p": 0 }, { "--p": 1.02, duration: 0.62, ease: "power1.inOut" }, 0.14)
        .to(q(".dine-a"), { autoAlpha: 0, y: -40, duration: 0.22, ease: "power2.in" }, 0.12)
        .fromTo(q(".dine-b > *"), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.07, ease: "power3.out" }, 0.46)
        .to({}, { duration: 0.06 });
    });
  }, { scope: root });

  return (
    <section id="dine" ref={root} className="sec dine" aria-labelledby="h-dine">
      <div className="scene">
        <div className="ph"><Ph n="dine-day" alt="The Amateras terrace in the morning, looking over the jungle valley" sizes="(max-width:999px) 92vw, 56vw" /></div>
        <div className="ph night barb"><Ph n="dine-night" alt="The same Amateras terrace at night, with a table for two ringed by candles" pos="50% 60%" sizes="(max-width:999px) 92vw, 56vw" /></div>
      </div>
      <div className="says">
        <div className="say dine-a">
          <h2 id="h-dine">Breakfast is ordered, not queued for</h2>
          <p>Choose from the à la carte menu each morning at Amateras, on the terrace above the infinity pool. Later in the day: Balinese and Western dishes, mostly from farms in the valley.</p>
          <Items list={DAY} />
        </div>
        <div className="say dine-b">
          <h2>Dinner with the valley in view</h2>
          <p>The same terrace after dark. Send the team your date and they will confirm the price and set it up.</p>
          <Items list={NIGHT} />
          <div className="row"><a className="btn btn-sun" href={wa("Hello Jannata, I would like to reserve a table at Amateras.")} target="_blank" rel="noopener noreferrer">Reserve on WhatsApp</a></div>
        </div>
      </div>
    </section>
  );
}
