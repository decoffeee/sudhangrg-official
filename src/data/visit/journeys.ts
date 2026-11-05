import type { Journey } from "./types";

/** Getting there, one journey per starting point. Times are typical; road notes are from autumn 2026. */
export const journeys: Journey[] = [
  {
    id: "ktm",
    from: "Kathmandu",
    to: "Gorkha Bazaar",
    legs: [
      { mode: "bus", label: "Prithvi Highway to Abu Khaireni", time: "3–4 h", note: "Buses from Gongabu (New Bus Park) from early morning; 140 km in all" },
      { mode: "bus", label: "Up the Daraudi valley to Gorkha Bazaar", time: "1 h", note: "24 km of hill road; buses, jeeps and taxis from the junction" },
      { mode: "walk", label: "Stone steps to the Durbar", time: "40 min", note: "Or a short drive to the upper car park" },
    ],
    tip: "Leave Kathmandu early: the Prithvi Highway slows to a crawl after mid-morning, and landslides have closed it at Krishnabhir more than once in 2026, so ask about the Benighat–Darbung detour. A private car does the trip in 4–5 hours.",
  },
  {
    id: "pkr",
    from: "Pokhara",
    to: "Gorkha Bazaar",
    legs: [
      { mode: "bus", label: "East along the Prithvi Highway to Abu Khaireni", time: "2 h", note: "About 105 km in all to Gorkha Bazaar" },
      { mode: "bus", label: "Up to Gorkha Bazaar", time: "1 h" },
      { mode: "jeep", label: "On to Barpak", time: "3 h", note: "Shared jeeps leave Gorkha Bazaar in the morning" },
    ],
    tip: "Pokhara is the better base for a Manakamana day trip: Kurintar is about 3 hours away, and Gorkha Bazaar 3 hours."
  },
  {
    id: "manaslu",
    from: "Kathmandu",
    to: "Manaslu trailhead",
    legs: [
      { mode: "bus", label: "To Arughat via Dhading Besi", time: "6–7 h", note: "Local buses; the road is rough after Dhading Besi" },
      { mode: "jeep", label: "Arughat to Soti Khola and Machha Khola", time: "2–3 h", note: "Jeeps only; the track follows the Budhi Gandaki" },
      { mode: "walk", label: "Begin the trail at Machha Khola", time: "Day 1" },
    ],
    tip: "The October 2026 Budhi Gandaki floods damaged bridges at Arughat and Soti Khola; check the road and temporary crossings with your agency before you set out. Private jeeps from Kathmandu to Machha Khola take 8–9 hours.",
  },
  {
    id: "intl",
    from: "Abroad",
    to: "Gorkha",
    legs: [
      { mode: "flight", label: "Fly to Kathmandu (KTM) or Pokhara (PKR)", time: "Intl", note: "Both airports handle international flights; most trekking permits are issued in Kathmandu" },
      { mode: "car", label: "Road to Gorkha, Manakamana or the trailhead", time: "3–9 h", note: "See the journeys from Kathmandu and Pokhara" },
      { mode: "cable", label: "Kurintar to Manakamana", time: "10 min", note: "Nepal's first cable car, 2.8 km" },
    ],
    tip: "Bharatpur airport in Chitwan is about 2 hours from Gorkha and 1.5 from Kurintar if you want to fly closer. Palungtar, Gorkha's own airstrip, is out of service."
  },
];
