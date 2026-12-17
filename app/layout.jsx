import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--serif", display: "swap" });
const sans = Jost({ subsets: ["latin"], variable: "--sans", display: "swap" });

export const metadata = {
  // social previews resolve against wherever the site is actually served
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://www.jannataresort.com"),
  title: "Jannata Resort & Spa · Boutique resort near Ubud, Bali",
  description: "Twenty-five rooms and villas on a lush hillside above the river in Sebali, ten minutes from central Ubud. Private infinity pools, Amateras Restaurant, Champaka Spa and a jungle yoga shala.",
  openGraph: { title: "Jannata Resort & Spa", description: "A quiet valley, a warm welcome. Boutique resort near Ubud, Bali.", images: ["/img/valley-wide.webp"] },
};
export const viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

// Decided before first paint: play the opening scene only on a normal visit to the top of the page.
// A scroll or key press before React is ready is held back and remembered as a skip.
const intro = `try{if(location.pathname==="/"){history.scrollRestoration="manual";if(!location.hash&&matchMedia("(prefers-reduced-motion: no-preference)").matches){var d=document.documentElement,t=["wheel","touchmove","keydown"],f=function(e){if(!d.hasAttribute("data-intro"))return;if(e.type!=="keydown"||/^( |Page|Arrow|Home|End)/.test(e.key)){if(e.cancelable)e.preventDefault()}window.introSkip=1},x=function(){t.forEach(function(n){removeEventListener(n,f,true)})};d.setAttribute("data-intro","");t.forEach(function(n){addEventListener(n,f,{capture:true,passive:false})});addEventListener("intro:done",x);setTimeout(function(){x();d.removeAttribute("data-intro")},12000)}}}catch(e){}`;

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: intro }} /></head>
      <body>{children}</body>
    </html>
  );
}
