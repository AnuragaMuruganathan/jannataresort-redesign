"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV } from "./data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const nav = useRef(null), pill = useRef(null), btn = useRef(null);

  useEffect(() => {
    const ids = [...NAV.map((n) => n[1]), "top", "book"], seen = new Map();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target.id, e.isIntersecting));
      setActive(ids.find((i) => seen.get(i)) || "");
    }, { rootMargin: "-50% 0px -49% 0px" });
    ids.forEach((i) => { const n = document.getElementById(i); if (n) io.observe(n); });
    return () => io.disconnect();
  }, []);

  // one pill slides between the links
  useLayoutEffect(() => {
    const place = () => {
      const a = nav.current?.querySelector("[aria-current]"), p = pill.current;
      if (!p) return;
      if (!a) { p.style.opacity = 0; return; }
      p.style.opacity = 1; p.style.width = `${a.offsetWidth}px`; p.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    place(); document.fonts?.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    addEventListener("keydown", k);
    dispatchEvent(new CustomEvent("menu", { detail: true }));
    return () => { removeEventListener("keydown", k); dispatchEvent(new CustomEvent("menu", { detail: false })); };
  }, [open]);

  return (
    <header className="hdr">
      <a href="#top" className="logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/jannata-logo.png" width="232" height="240" alt="Jannata Resort & Spa, back to top" />
      </a>
      <nav ref={nav} className="nav" aria-label="Main">
        <span ref={pill} className="pill" aria-hidden="true" />
        {NAV.map(([t, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{t}</a>)}
      </nav>
      <a href="#book" className="btn btn-fill hdr-book">Book now</a>
      <button ref={btn} className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}><i /><i /></button>
      <div id="menu" className={`menu ${open ? "is-open" : ""}`} inert={!open}>
        {[...NAV, ["Book now", "book"]].map(([t, id], i) => <a key={id} href={`#${id}`} style={{ "--i": i }} onClick={() => setOpen(false)}>{t}</a>)}
      </div>
    </header>
  );
}
