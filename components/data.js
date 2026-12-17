export const BOOKING = "https://book-directonline.com/properties/JannataResortSpaDIRECT";
const WA = "https://wa.me/6281139078078";
export const wa = (t) => `${WA}?text=${encodeURIComponent(t)}`;

export const NAV = [["Stay", "stay"], ["Offers", "offers"], ["Dine", "dine"], ["Spa & Yoga", "spa"], ["Weddings", "weddings"], ["Around Ubud", "around"]];

export const ROOMS = [
  { id: "superior", name: "Superior Room", size: "60 m²", facts: "Terrace or balcony, 2 adults", text: "A bright room over the valley, with a choice of one double or two single beds.", imgs: ["superior-1", "superior-2", "superior-3"], quote: "It is beautifully located in the jungle with the most amazing view from the rooms.", by: "Ditte S, Denmark" },
  { id: "deluxe", name: "Deluxe Suite", size: "65 m²", facts: "Bathtub, valley view, 2 adults", text: "Hardwood, earthy colours and local craft, with a balcony that looks straight into the jungle.", imgs: ["deluxe-1", "deluxe-2", "deluxe-3"], quote: "Absolutely beautiful hotel! There is a sense of serenity the second you walk in.", by: "tapman, United Kingdom" },
  { id: "villa1", name: "One-Bedroom Pool Villa", size: "110 m²", facts: "Private infinity pool, 2 adults", text: "Your own pool on the edge of the valley and a marble bathtub. One of the six has a hammock over the jungle.", imgs: ["villa1-2", "villa1-1", "villa1-3"], quote: "The villa was beautiful, private, and surrounded by lush tropical greenery.", by: "Konstantina E" },
  { id: "villa2", name: "Two-Bedroom Pool Villa", size: "200 m²", facts: "Two-level infinity pool, 4 adults", text: "Two en-suite bedrooms and a living pavilion. The one villa of its kind, for families and friends.", imgs: ["villa2-1", "villa2-2", "villa2-3"], quote: "It felt very private with the only noises coming from the birds.", by: "Sweetjam75" },
];

export const OFFERS = [
  { name: "Take Me to Ubud", img: "offer-ubud", alt: "A couple with a floating breakfast in their private infinity pool", pos: "50% 72%", who: "For couples who love to explore together", list: ["A guided Ubud tour: Tegenungan Waterfall and the rice terraces", "A 60-minute Balinese massage for two", "25% off at Champaka Spa, 10% off food at Amateras"] },
  { name: "Honeymoon Package", img: "offer-honeymoon", alt: "A candlelit dinner for two beside a private villa pool", pos: "30% 50%", who: "For newlyweds and couples celebrating love", list: ["A 90-minute massage and flower bath for two", "A romantic dinner at the Infinity Pond", "Flowers on your private pool, for villa bookings"] },
  { name: "The Art of Reconnection", img: "offer-reconnect", alt: "Purification at the holy spring of Tirta Empul", pos: "72% 50%", who: "For a restorative stay", list: ["Purification at the holy spring of Tirta Empul", "A 60-minute private yoga session for two", "A 90-minute massage and flower bath for two"] },
  { name: "Bliss of Campuhan", img: "offer-campuhan", alt: "The Campuhan Ridge Walk from above", pos: "55% 60%", who: "For nature and culture lovers", list: ["A guided Campuhan Ridge Walk", "A visit to Pura Gunung Lebah", "A 15-minute welcome massage for two"] },
];

export const DAY = [
  { img: "floating", name: "Floating breakfast", text: "Served on a tray in your own villa pool." },
  { img: "tea", name: "Afternoon tea", text: "Balinese-inspired sweets with the sound of the valley." },
];
export const NIGHT = [
  { img: "candles", name: "A hundred candles", text: "A five-course set menu in the Yoga Shala." },
  { img: "cinema", name: "Jungle cinema", text: "A big screen and a four-course dinner in your villa." },
  { img: "dance", name: "Balinese dance evening", text: "Every Thursday from 7:30 pm. Live music every Tuesday from 8 pm." },
];

export const RITUALS = [
  ["Waterlily sun soothing facial", "30 min", "240,000"], ["Pevonia botanical facial", "60 min", "650,000"], ["Luma Elastin anti-ageing facial", "60 min", "750,000"],
  ["Sanctuary of the Senses", "120 min", "825,000"], ["Desert Heat body ritual", "120 min", "875,000"], ["Heavenly Senses", "150 min", "1,250,000"],
];

export const STYLES = [
  { name: "Magnifique Love", img: "w-magnifique", text: "A full circle of colourful flowers, for a love with no end." },
  { name: "Eternal White", img: "w-eternal", text: "All white, simple and timeless against the green of the jungle." },
  { name: "Hastina Pura", img: "w-hastina", text: "Inspired by Rama and Shinta, the island's best-known love story." },
  { name: "Balinese Jewel", img: "w-jewel", text: "Traditional Balinese décor, for a wedding that feels like the island." },
  { name: "Dream Proposal", img: "w-dream", text: "Set up for the question itself, above the valley." },
];

export const PLACES = [
  { name: "Tegallalang", img: "a-terrace", text: "Rice terraces shaped by generations of farmers and watered by a shared irrigation system." },
  { name: "Ubud Palace", img: "a-palace", text: "Home of the royal family since the 19th century, with dance and music every evening." },
  { name: "Tampaksiring", img: "a-tirta", text: "Shrines carved into the cliff, and the holy spring of Tirta Empul where locals bathe." },
  { name: "Monkey Forest", img: "a-monkey", text: "A sacred forest of long-tailed macaques, with a small temple under very old trees." },
  { name: "Ayung River", img: "a-raft", text: "Class I and II rapids through deep valleys, past waterfalls and cliffs." },
  { name: "Ubud Market", img: "a-market", text: "Sarongs, crafts, jewellery and food. Bargaining is expected, and half the fun." },
  { name: "Uluwatu Temple", img: "a-uluwatu", text: "A temple on a cliff 70 metres above the Indian Ocean. Go for the sunset." },
];
export const DATES = [
  ["13 Jan 2027", "Galungan", "Penjor line every village road"], ["23 Jan 2027", "Kuningan", "Offerings of yellow rice"],
  ["7 Mar 2027", "Ogoh-ogoh night", "Giant demons on parade"], ["8 Mar 2027", "Nyepi", "The Day of Silence"], ["29 May 2027", "Saraswati", "The day of knowledge"],
];

export const PERKS = [
  ["Free cancellation", "Up to 7 nights before arrival"], ["Early check-in", "Subject to availability on the day"], ["Priority upgrade", "Subject to availability upon arrival"],
  ["Welcome massage", "15 minutes at Champaka Spa"], ["Airport pickup", "Free for stays of 3 nights or more"],
];
