// Shared, mutable animation state: GSAP writes it, the WebGL loop reads it.
// stage: set while the intro borrows the feather and shows it full screen.
// enter(host, stage) and land() are filled in by Plume once it can draw.
export const plume = { intro: 0, morph: 0, stage: null, spin: 0, dawn: 1, enter: null, land: null };
export const introOn = () => document.documentElement.hasAttribute("data-intro");
