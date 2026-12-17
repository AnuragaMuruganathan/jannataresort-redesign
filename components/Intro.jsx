"use client";
import { useEffect, useRef } from "react";
import { gsap } from "./gsap";
import { plume, introOn } from "./plumeState";

/* Opening scene. The hero's own feather is borrowed for the whole screen: it grows from the quill in close-up,
   the eye opens, the camera pulls back until it stands over the resort's lettering, then each part flies to
   its place on the page. The last frame is identical to the page underneath, so nothing cuts. */
export default function Intro() {
  const root = useRef(null), mark = useRef(null);

  useEffect(() => {
    if (!introOn()) return;
    const html = document.documentElement, slot = document.querySelector(".plume"), logo = document.querySelector(".logo img");
    let tl, done = false, out;
    const tall = innerWidth < innerHeight; // no room beside the feather for the lettering to travel

    const finish = () => {
      if (done) return;
      done = true;
      tl?.kill();
      if (plume.stage) plume.land();
      Object.assign(plume, { intro: 1, dawn: 1, spin: 0 });
      off();
      html.removeAttribute("data-intro");
      dispatchEvent(new Event("intro:done"));
      out = gsap.timeline()
        .fromTo(".hdr", { backgroundColor: "#edf1ea" }, { backgroundColor: "#ffffff", duration: 0.9, ease: "power2.out", clearProps: "backgroundColor" }, 0)
        .fromTo(logo, { clipPath: tall ? "inset(100% 0% 0% 0%)" : "inset(66% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.out", clearProps: "clipPath" }, 0)
        .from(".nav a", { y: -16, autoAlpha: 0, duration: 0.7, ease: "expo.out", stagger: 0.05, clearProps: "all" }, 0.1)
        .from([".hdr-book", ".burger"], { autoAlpha: 0, duration: 0.6, clearProps: "all" }, 0.35);
    };

    const start = () => {
      if (done || tl) return;
      clearTimeout(limit);
      const W = innerWidth, H = innerHeight, m = Math.min(W, H);
      const s = { u: 0.03, h: m * 2.5, ax: W * 0.4, ay: H * 0.72, k: 0 };
      // lettering, cut from the original logo file and never shown above its real size
      const mw = Math.min(232, W * 0.56), mh = (mw * 240) / 232, fh = Math.min(H * 0.74, (W * 0.9) / 0.85), cy = H * 0.46;
      const my = cy + fh * 0.36 + 14 - mh * 0.665;
      gsap.set(mark.current, { width: mw, x: (W - mw) / 2, y: my, transformOrigin: "0 0", "--p": 0 });
      Object.assign(plume, { intro: 0, dawn: 0, spin: -1.05 });
      plume.enter(root.current, s);

      tl = gsap.timeline({ onComplete: finish })
        .from(root.current.querySelector("canvas"), { autoAlpha: 0, duration: 0.6, ease: "power1.out", clearProps: "all" }, 0)
        // grow, camera riding up the shaft
        .to(plume, { intro: 1, duration: 2.1, ease: "power1.inOut" }, 0)
        .to(s, { u: 0.965, ax: W / 2, ay: H / 2, duration: 2.15, ease: "power2.inOut" }, 0.1)
        .to(s, { h: m * 3.1, duration: 2.1, ease: "sine.inOut" }, 0)
        .to(plume, { spin: 0.34, duration: 2.6, ease: "sine.inOut" }, 0)
        // pull back as the light comes up
        .to(s, { h: fh, u: 0.5, ay: cy, duration: 1.35, ease: "power3.inOut" }, 2.3)
        .to(plume, { dawn: 1, duration: 1.15, ease: "power1.inOut" }, 2.45)
        .to(plume, { spin: 0, duration: 1.2, ease: "power2.inOut" }, 2.6)
        .to(mark.current, { "--p": 1.02, duration: 0.8, ease: "power2.inOut" }, 3.2)
        // everything goes to its place
        .addLabel("home", 4.25)
        .to(s, { k: 1, duration: 1.15, ease: "power3.inOut" }, "home")
        .to(plume, { spin: -0.5, duration: 0.55, ease: "sine.inOut" }, "home")
        .to(plume, { spin: 0, duration: 0.6, ease: "sine.out" }, "home+=0.55");
      if (tall) tl.to(mark.current, { "--p": 0, duration: 0.45, ease: "power2.in" }, "home-=0.1");
      else {
        // round the quill, then up the empty side of the page
        const to = logo.getBoundingClientRect();
        tl.to(mark.current, { x: to.left, scale: to.width / mw, duration: 0.8, ease: "power2.inOut" }, "home-=0.1")
          .to(mark.current, { y: to.top, duration: 0.85, ease: "power2.inOut" }, "home+=0.3");
      }
    };

    // any click, key or scroll goes straight to the page
    const skip = (e) => {
      if (e.cancelable && (e.type === "wheel" || e.type === "touchmove")) e.preventDefault();
      if (e.type === "keydown" && [" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) e.preventDefault();
      e.stopPropagation();
      if (!tl) return finish();
      if (tl.skipping) return;
      tl.skipping = true; tl.pause();
      gsap.to(tl, { time: tl.duration(), duration: 0.75, ease: "power2.inOut", onComplete: finish });
    };
    const el = root.current, types = ["pointerdown", "wheel", "touchmove"];
    types.forEach((t) => el.addEventListener(t, skip, { passive: false }));
    addEventListener("keydown", skip);
    addEventListener("plume:ready", start, { once: true });
    addEventListener("plume:fail", finish, { once: true });
    const limit = setTimeout(finish, 6000); // never hold the page back on a slow device
    const off = () => {
      clearTimeout(limit);
      types.forEach((t) => el.removeEventListener(t, skip));
      removeEventListener("keydown", skip); removeEventListener("plume:ready", start); removeEventListener("plume:fail", finish);
    };
    if (window.introSkip) setTimeout(() => !done && finish()); // asked to skip before this was ready
    else if (slot.dataset.fallback) finish(); else if (slot.dataset.ready) start();
    return () => { done = true; off(); tl?.kill(); out?.revert(); };
  }, []);

  return (
    <div ref={root} className="intro" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={mark} className="intro-mark barb" src="/brand/jannata-logo.png" width="232" height="240" alt="" />
    </div>
  );
}
