import Header from "@/components/Header";
import Intro from "@/components/Intro";
import Hero from "@/components/Hero";
import Stay from "@/components/Stay";
import Offers from "@/components/Offers";
import Dine from "@/components/Dine";
import Spa from "@/components/Spa";
import Weddings from "@/components/Weddings";
import Around from "@/components/Around";
import Book from "@/components/Book";
import Smooth from "@/components/Smooth";
import { NAV } from "@/components/data";

const ld = { "@context": "https://schema.org", "@type": "Resort", name: "Jannata Resort & Spa", telephone: "+62 361 479 2778", url: "https://www.jannataresort.com/", numberOfRooms: 25, checkinTime: "14:00", checkoutTime: "12:00", address: { "@type": "PostalAddress", streetAddress: "Sebali, Keliki", addressLocality: "Ubud", addressRegion: "Bali", addressCountry: "ID" } };

/* eslint-disable @next/next/no-img-element */
export default function Page() {
  return (
    <>
      <a className="skip" href="#stay">Skip to the rooms</a>
      <Header />
      <Intro />
      <main>
        <Hero />
        <Stay />
        <Offers />
        <Dine />
        <Spa />
        <Weddings />
        <Around />
        <Book />
      </main>
      <footer className="ftr">
        <img src="/brand/jannata-logo-white.png" width="232" height="240" alt="Jannata Resort & Spa" loading="lazy" />
        <address>Sebali, Keliki, Ubud, Bali, Indonesia<br />Check-in from 14:00, check-out until 12:00</address>
        <nav aria-label="Footer">{NAV.map(([t, id]) => <a key={id} href={`#${id}`}>{t}</a>)}</nav>
        <div className="ftr-r">
          <a href="https://www.instagram.com/jannataresortubud/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.jannataresort.com/privacy" target="_blank" rel="noopener noreferrer">Privacy</a>
          <span>© 2026 Jannata Resort &amp; Spa</span>
        </div>
        <div className="awards">
          <img src="/brand/world-luxury-hotel-awards-2025.webp" width="200" height="187" alt="World Luxury Hotel Awards 2025 winner" loading="lazy" />
          <img src="/brand/tripadvisor-travelers-choice-2025.png" width="200" height="208" alt="Tripadvisor Travelers' Choice Awards 2025" loading="lazy" />
        </div>
      </footer>
      <Smooth />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
