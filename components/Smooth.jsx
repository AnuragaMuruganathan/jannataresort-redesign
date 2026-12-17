"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import Snap from "lenis/snap";
import { gsap, ScrollTrigger, MOTION, DESK } from "./gsap";

const header = () => document.querySelector(".hdr").offsetHeight;
/* Pinned sections live inside a spacer, so measure that. */
const topOf = (el) => Math.round((el.closest(".pin-spacer") || el).getBoundingClientRect().top + scrollY - header());

export default function Smooth() {
  useEffect(() => {
    history.scrollRestoration = "manual";
    let lenis, snap, off = [], live = true;
    const tick = (t) => lenis.raf(t * 1000);
    // rest positions: every section top, plus the far end of each pinned scene
    const points = () => {
      if (!snap) return;
      off.forEach((f) => f());
      const set = new Set([0, ScrollTrigger.maxScroll(window)]);
      document.querySelectorAll("main .sec").forEach((s) => set.add(topOf(s)));
      ["hero", "dine", "around"].forEach((id) => { const st = ScrollTrigger.getById(id); if (st) set.add(Math.round(st.end)); });
      off = [...set].map((v) => snap.add(v));
    };
    if (matchMedia(MOTION).matches) {
      lenis = new Lenis({ lerp: 0.11 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      if (matchMedia(DESK).matches) snap = new Snap(lenis, { type: "proximity", distanceThreshold: "32%", debounce: 260, duration: 0.9, easing: (t) => 1 - Math.pow(1 - t, 4) });
      ScrollTrigger.addEventListener("refresh", points);
    }
    const go = (id, instant) => {
      const el = document.getElementById(id);
      if (!el) return false;
      const y = id === "top" ? 0 : Math.min(topOf(el), ScrollTrigger.maxScroll(window));
      if (lenis) {
        lenis.start();
        lenis.scrollTo(y, instant ? { immediate: true, force: true } : { duration: Math.min(2.2, 0.9 + Math.abs(y - scrollY) / 6000), easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2), force: true });
      } else scrollTo(0, y);
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
      return true;
    };
    const click = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute("href").slice(1);
      if (go(id)) { e.preventDefault(); history.pushState(null, "", id === "top" ? location.pathname : `#${id}`); }
    };
    const pop = () => go(location.hash.slice(1) || "top");
    const menu = (e) => { if (lenis) { if (e.detail) lenis.stop(); else lenis.start(); } };
    document.addEventListener("click", click);
    addEventListener("popstate", pop);
    addEventListener("menu", menu);
    document.fonts.ready.then(() => {
      if (!live) return;
      ScrollTrigger.refresh(); points();
      const id = location.hash.slice(1);
      if (id) go(id, true);
    });
    return () => {
      live = false;
      document.removeEventListener("click", click); removeEventListener("popstate", pop); removeEventListener("menu", menu);
      ScrollTrigger.removeEventListener("refresh", points);
      gsap.ticker.remove(tick); snap?.destroy(); lenis?.destroy();
    };
  }, []);
  return null;
}
