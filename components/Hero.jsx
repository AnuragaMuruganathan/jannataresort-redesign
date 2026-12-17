"use client";
import { useRef } from "react";
import Plume from "./Plume";
import Ph from "./Ph";
import { plume, introOn } from "./plumeState";
import { gsap, SplitText, useGSAP, MOTION, barbIn } from "./gsap";

export default function Hero() {
  const root = useRef(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root), mm = gsap.matchMedia();
    plume.intro = 0; plume.morph = 0;
    mm.add(MOTION, () => {
      // entrance: the feather opens while the first photograph opens in the same gesture
      const open = () => gsap.to(plume, { intro: 1, duration: 2.6, ease: "power2.out", overwrite: "auto" });
      const split = SplitText.create(q("h1"), { type: "lines", mask: "lines", linesClass: "ln" });
      const enter = gsap.timeline({ paused: true })
        .add(barbIn(q(".pane-a")[0], { duration: 1.5 }), 0.1)
        .from(split.lines, { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.12, onComplete: () => split.revert() }, 0.05)
        .from(q(".say-a > :not(h1)"), { y: 26, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.09, clearProps: "all" }, 0.25);
      const play = () => enter.play();
      // after the opening scene the feather is already grown and in place
      if (introOn()) addEventListener("intro:done", play, { once: true });
      else { play(); if (q(".plume")[0].dataset.ready) open(); else addEventListener("plume:ready", open, { once: true }); }

      // scroll: the strands leave the feather and settle into the terraces
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { id: "hero", trigger: root.current, start: () => `top ${document.querySelector(".hdr").offsetHeight}`, end: "+=130%", pin: true, scrub: 0.6, invalidateOnRefresh: true },
      })
        .to(q(".say-a"), { autoAlpha: 0, y: -46, duration: 0.28, ease: "power2.in" }, 0.02)
        .to(plume, { morph: 1, duration: 0.82 }, 0.06)
        .set(q(".pane-b"), { visibility: "visible" }, 0.27)
        .fromTo(q(".pane-b"), { "--p": 0 }, { "--p": 1.02, duration: 0.5, ease: "power1.inOut" }, 0.28)
        .fromTo(q(".say-b > *"), { autoAlpha: 0, y: 54 }, { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.07, ease: "power3.out" }, 0.42)
        .to({}, { duration: 0.06 });
      return () => { removeEventListener("plume:ready", open); removeEventListener("intro:done", play); };
    });
  }, { scope: root });

  return (
    <section id="top" ref={root} className="sec hero" aria-labelledby="h-hero">
      <div className="says">
        <div className="say say-a">
          <h1 id="h-hero">A quiet valley,<br />a warm welcome.</h1>
          <p>Twenty-five rooms and villas on a lush hillside above the river, shaped by Balinese craftsmanship. Private infinity pools, leisurely à la carte breakfasts, and hospitality that makes you feel at home.</p>
          <div className="row"><a className="btn btn-fill" href="#book">Check dates</a><a className="btn btn-line" href="#stay">See the rooms</a></div>
          <p className="note">Rated 4.7 out of 5 by guests on Tripadvisor</p>
        </div>
        <div className="say say-b">
          <h2>Above the river, below the clouds</h2>
          <p>Jannata follows the natural contours of Sebali, a quiet village north of Ubud, among rice terraces and flowing rivers. The pace feels slower from the moment you arrive.</p>
          <p><strong>Seven villas</strong> have a private infinity pool, and <strong>central Ubud is 10 minutes</strong> down the hill by car.</p>
          <div className="row"><a className="btn btn-line" href="#around">Explore the area</a></div>
        </div>
      </div>
      <Plume />
      <div className="pane">
        <div className="ph pane-a"><Ph n="aerial" eager alt="Jannata Resort & Spa from above: villas on the jungle hillside" sizes="(max-width:999px) 60vw, 30vw" /></div>
        <div className="ph pane-b barb"><Ph n="pool-mist" alt="The infinity pool looking into the misty valley" sizes="(max-width:999px) 60vw, 30vw" /></div>
      </div>
    </section>
  );
}
