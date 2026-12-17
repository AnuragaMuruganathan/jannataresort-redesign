"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const DESK = "(min-width:1000px) and (min-height:600px)";

/* The site's one transition: a photo opens strand by strand, angled out from a centre shaft like a feather. */
export const barbIn = (el, vars = {}) => {
  el.classList.add("barb");
  return gsap.fromTo(el, { "--p": 0 }, {
    "--p": 1.02, duration: 1.15, ease: "power3.inOut", ...vars,
    onComplete: () => { el.classList.remove("barb"); el.style.removeProperty("--p"); },
  });
};

export { gsap, ScrollTrigger, SplitText, useGSAP };
