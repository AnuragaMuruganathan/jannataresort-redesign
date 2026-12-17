import meta from "./images.json";

/* Original resort photograph, pre-optimised to local WebP with a small variant for phones. */
export default function Ph({ n, alt = "", sizes = "(max-width:999px) 92vw, 40vw", pos, eager }) {
  const [w, h] = meta[n];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/img/${n}.webp`} srcSet={`/img/${n}-s.webp ${Math.min(w, 640)}w, /img/${n}.webp ${w}w`} sizes={sizes} width={w} height={h} alt={alt}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" style={pos ? { objectPosition: pos } : undefined} draggable={false} />
  );
}
