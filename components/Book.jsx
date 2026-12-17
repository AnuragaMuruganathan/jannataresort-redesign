"use client";
import { useEffect, useRef, useState } from "react";
import Ph from "./Ph";
import { BOOKING, PERKS, wa } from "./data";
import { gsap, useGSAP, MOTION, barbIn } from "./gsap";

const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const plus = (s, n) => { const d = new Date(`${s}T12:00`); d.setDate(d.getDate() + n); return iso(d); };

function Step({ label, name, v, set, min, max }) {
  const low = label.toLowerCase();
  return (
    <div className="field step"><span id={`l-${name}`}>{label}</span>
      <div role="group" aria-labelledby={`l-${name}`}>
        <button type="button" aria-label={`Fewer ${low}`} disabled={v <= min} onClick={() => set(v - 1)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" /></svg></button>
        <output aria-live="polite">{v}</output>
        <button type="button" aria-label={`More ${low}`} disabled={v >= max} onClick={() => set(v + 1)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10" /></svg></button>
      </div>
    </div>
  );
}

export default function Book() {
  const root = useRef(null);
  const [today, setToday] = useState("");
  const [arrive, setArrive] = useState("");
  const [leave, setLeave] = useState("");
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [stay, setStay] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    setToday(iso(new Date()));
    const r = (e) => setStay(e.detail);
    addEventListener("room", r);
    return () => removeEventListener("room", r);
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const st = { trigger: root.current, start: "top 60%", once: true };
      gsap.fromTo(".perks path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut", stagger: 0.13, scrollTrigger: st });
      gsap.from(".perks li div", { x: 18, autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.13, scrollTrigger: st });
      barbIn(root.current.querySelector(".book-ph"), { scrollTrigger: { trigger: ".book-ph", start: "top 85%", once: true } });
    });
  }, { scope: root });

  const submit = (e) => {
    e.preventDefault();
    const bad = !arrive ? ["arrival", "Choose your arrival date."] : !leave ? ["departure", "Choose your departure date."] : leave <= arrive ? ["departure", "Departure must be after arrival."] : null;
    if (bad) { setErr(bad[1]); root.current.querySelector(`[name=${bad[0]}]`).focus(); return; }
    setErr("");
    const q = new URLSearchParams({ locale: "en", "items[0][adults]": adults, "items[0][children]": kids, "items[0][infants]": 0, checkInDate: arrive, checkOutDate: leave });
    window.open(`${BOOKING}?${q}`, "_blank", "noopener");
  };
  const msg = `Hello Jannata, I have a question about a stay${stay ? ` (${stay})` : ""}${arrive ? ` from ${arrive}` : ""}${leave ? ` to ${leave}` : ""} for ${adults} adult${adults > 1 ? "s" : ""}${kids ? ` and ${kids} child${kids > 1 ? "ren" : ""}` : ""}.`;

  return (
    <section id="book" ref={root} className="sec book" aria-labelledby="h-book">
      <div className="book-a">
        <h2 id="h-book">The same room, <br />a better stay</h2>
        <p>Book on this website and your stay comes with five extras that booking sites don&apos;t include.</p>
        <ul className="perks">{PERKS.map(([n, t]) => <li key={n}><svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M4 13.5 9.5 19 20 6" /></svg><div><strong>{n}</strong><span>{t}</span></div></li>)}</ul>
      </div>
      <form className="book-f" onSubmit={submit} noValidate>
        <h3>{stay ? `Dates for ${stay}` : "Find your dates"}</h3>
        <div className="two">
          <label className="field"><span>Arrival</span><input type="date" name="arrival" autoComplete="off" min={today || undefined} value={arrive} onChange={(e) => { const v = e.target.value; setArrive(v); setErr(""); if (v && (!leave || leave <= v)) setLeave(plus(v, 2)); }} aria-invalid={!!err && !arrive} aria-describedby="b-err" /></label>
          <label className="field"><span>Departure</span><input type="date" name="departure" autoComplete="off" min={arrive ? plus(arrive, 1) : today || undefined} value={leave} onChange={(e) => { setLeave(e.target.value); setErr(""); }} aria-invalid={!!err && !!arrive} aria-describedby="b-err" /></label>
          <Step label="Adults" name="adults" v={adults} set={setAdults} min={1} max={8} />
          <Step label="Children" name="children" v={kids} set={setKids} min={0} max={6} />
        </div>
        <p id="b-err" className="err" role="alert">{err}</p>
        <button className="btn btn-fill" type="submit">Check availability</button>
        <p className="cap">Opens the resort&apos;s secure booking page in a new tab.</p>
        <dl className="know"><div><dt>Check-in</dt><dd>From 14:00</dd></div><div><dt>Check-out</dt><dd>Until 12:00</dd></div><div><dt>Breakfast</dt><dd>À la carte, included</dd></div></dl>
      </form>
      <div className="book-c">
        <div className="ph book-ph"><Ph n="valley-wide" alt="Villas on the hillside with volcanoes behind" sizes="(max-width:999px) 92vw, 30vw" pos="42% 50%" /></div>
        <h3>Questions before you book?</h3>
        <p>Which villa for a honeymoon, how to get here, whether the river is loud at night: message the team in Sebali directly.</p>
        <div className="row"><a className="btn btn-line" href={wa(msg)} target="_blank" rel="noopener noreferrer">WhatsApp the team</a><a className="tel" href="tel:+623614792778">+62 361 479 2778</a></div>
      </div>
    </section>
  );
}
