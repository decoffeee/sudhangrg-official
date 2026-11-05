import type { SpotKind } from "./types";
import { ph } from "./photos";

/** Words on the page that are not a dataset: metadata, hero, intro and each section's head. */

export const meta = {
  title: "Visit Gorkha — Birthplace of Nepal, home of Manaslu",
  description:
    "A traveller's guide to Gorkha, Nepal: Gorkha Durbar, Manakamana, Barpak, the Manaslu Circuit and Tsum Valley, hidden viewpoints, routes, videos, festivals and how to get there.",
  /** Centre of the district, for structured data. */
  geo: { lat: 28.0, lon: 84.63 },
  ogAlt: "The Manaslu range above the Budhi Gandaki valley, Gorkha",
};

export const nav = [
  { label: "Map", href: "#atlas" },
  { label: "Spots", href: "#spots" },
  { label: "Hidden", href: "#hidden" },
  { label: "Experiences", href: "#experiences" },
  { label: "Routes", href: "#routes" },
  { label: "Videos", href: "#videos" },
  { label: "People", href: "#people" },
  { label: "Plan", href: "#plan" },
  { label: "← Portfolio", href: "/" },
];

export const header = {
  accent: "Visit Gorkha",
  center: "Gorkha",
  foot: ["Gorkha District · Gandaki", "Birthplace of Nepal"] as [string, string],
};

export const hero = {
  small: "VISIT",
  big: "GORKHA",
  stem: "The promise of",
  promises: ["a nation's birthplace", "the 8th-highest mountain on Earth", "a hidden valley of happiness", "a temple above the clouds", "villages that rebuilt themselves"],
  where: ["Gorkha District", "Gandaki Province · Nepal", "28.0° N · 84.6° E"],
  scroll: "Scroll to explore",
  image: "/images/visit/hero.webp",
  position: "50% 40%",
  credit: "Photo: Samdesherpa, CC BY-SA 4.0",
};

export const intro = {
  heading: ["From river valleys under 300 metres", "to 8,163 metres of ice."],
  copy: [
    "Gorkha is where Nepal began. In 1743 a young king, Prithvi Narayan Shah, rode out of the hilltop palace above Gorkha Bazaar to unite dozens of small kingdoms into one country, and the soldiers who followed him gave the world the name Gurkha.",
    "The district climbs from the warm Trishuli valley through Gurung and Magar hill villages to the glaciers of Manaslu and the Buddhist valleys of Tsum and Nubri on the Tibetan border. Few places on Earth pack so many worlds into one day's walk.",
  ],
  photo: ph("durbar"),
  photoCaption: "Gorkha Durbar on its ridge above the bazaar, 1,400 m",
  stats: [
    { value: 8163, unit: "m", label: "Manaslu, the eighth-highest mountain on Earth" },
    { value: 1723, unit: "", label: "Prithvi Narayan Shah, founder of modern Nepal, is born in Gorkha Durbar" },
    { value: 3610, unit: "km²", label: "of district, from the Trishuli to the Tibetan border" },
    { value: 5106, unit: "m", label: "Larkya La, the high pass of the Manaslu Circuit" },
    { value: 2.8, unit: "km", label: "Manakamana cable car, Nepal's first, from the Trishuli to the temple" },
    { value: 11, unit: "", label: "local units: two municipalities and nine rural municipalities" },
  ],
};

/** Names of the kinds of place, for chips, cards and marker labels. */
export const kinds = {
  heritage: "Heritage",
  temple: "Temples",
  mountain: "Mountains",
  village: "Villages",
  valley: "Valleys",
  viewpoint: "Viewpoints",
  lake: "Lakes",
  pass: "Passes",
  river: "Rivers",
} satisfies Record<SpotKind, string>;

export const sections = {
  atlas: {
    eyebrow: ["THE", "ATLAS"],
    heading: ["Every place on this page,", "on one map"],
    hint: "Pins are the well-known places, dots the hidden ones. Choose a kind, hover a name, tap to read.",
    labels: {
      all: "All",
      hidden: "Hidden gems",
      routes: "Routes",
      gem: "Hidden gem",
      from: "Getting there",
      season: "Best time",
      close: "Close",
      place: ["place", "places"] as [string, string],
    },
  },
  spots: {
    eyebrow: ["THE", "ICONS"],
    heading: ["The places everyone", "comes to Gorkha for"],
    rail: "Popular places in Gorkha",
  },
  hidden: {
    eyebrow: ["BEYOND", "THE POSTCARD"],
    heading: ["Where Gorkhalis go", "when they want the view to themselves"],
  },
  experiences: {
    eyebrow: ["SIX WAYS", "TO GORKHA"],
    heading: ["Pick the Gorkha", "that is yours"],
  },
  routes: {
    eyebrow: ["ROUTES", "& TREKS"],
    heading: ["From a two-hour heritage walk", "to a fortnight around Manaslu"],
    facts: { days: "Duration", distance: "Distance", maxAlt: "High point", grade: "Grade", season: "Season", permits: "Permits" },
  },
  videos: {
    eyebrow: ["WATCH", "GORKHA"],
    heading: ["Before you pack,", "see it move"],
    note: "Videos open on YouTube's privacy-friendly player. Nothing loads until you press play.",
  },
  people: {
    eyebrow: ["PEOPLE", "& SEASONS"],
    heading: ["Who you will meet,", "and when to come"],
    calendarTitle: "The Gorkha year",
  },
  getThere: {
    eyebrow: ["GETTING", "THERE"],
    heading: ["Where are you", "starting from?"],
  },
  plan: {
    eyebrow: ["PLAN", "YOUR VISIT"],
    heading: ["Come for the palace.", "Stay for the mountains."],
    cards: [
      { title: ["WHEN", "TO COME"], text: "October to early December for clear skies and Dashain in the palace; March to May for rhododendrons and warm trekking days. The lower district is pleasant all winter." },
      { title: ["WHAT YOU", "NEED"], text: "Nothing special for Gorkha Bazaar, Manakamana or Barpak. Manaslu and Tsum are restricted areas: a licensed guide, two trekkers minimum, and permits issued through a registered agency in Kathmandu (restricted-area permit plus the Manaslu and Annapurna conservation fees)." },
      { title: ["TRAVEL", "WELL"], text: "Stay in homestays, hire local guides and porters, carry your waste out of the valleys, ask before photographing people and shrines, and walk clockwise around mani walls." },
    ],
    cta: { label: "Write to the Gorkha office", href: "/#contact" },
    creditsTitle: "Photo credits",
    creditsNote: "Photographs are by the photographers below and used under their Creative Commons licences; follow the links for the originals.",
  },
};
