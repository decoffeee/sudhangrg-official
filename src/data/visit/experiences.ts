import type { Experience } from "./types";
import { ph } from "./photos";

/** The six stacked panels; `spots` are the places each one links to on the atlas. */
export const experiences: Experience[] = [
  {
    id: "trek",
    title: ["WALK AROUND", "A GIANT"],
    blurb:
      "Two of Nepal's great restricted-area treks start in Gorkha. The Manaslu Circuit climbs from 870 m to 5,106 m in a fortnight; Tsum Valley turns off it into a world of monasteries and barley. Both run on tea-houses, local guides and porters.",
    bg: "#1b3a63",
    photo: ph("larkya"),
    spots: ["manaslu", "larkya-la", "samagaun", "tsum-valley"],
  },
  {
    id: "pilgrim",
    title: ["CLIMB TO", "THE GODDESS"],
    blurb:
      "Manakamana's queues stretch for hours at Dashain; Gorakhnath's cave and the Kalika temple in the palace are older still, and Tsum's monasteries older than Nepal. In Gorkha, faith and views come together on ridge tops.",
    bg: "#c93032",
    photo: ph("exPilgrim"),
    spots: ["manakamana", "gorakhnath-cave", "mu-gompa", "rachen-gompa"],
  },
  {
    id: "heritage",
    title: ["STAND WHERE", "NEPAL BEGAN"],
    blurb:
      "The Shah kings ruled from the Durbar for two centuries before they ruled Kathmandu. Walk the palace, the lower palace museum and the forts of Liglig and Upallokot, and the history of the country falls into place.",
    bg: "#3b2a1f",
    photo: ph("exHeritage"),
    spots: ["gorkha-durbar", "tallo-durbar", "ligligkot", "upallokot"],
  },
  {
    id: "village",
    title: ["SLEEP IN", "A VILLAGE"],
    blurb:
      "Barpak, Laprak and Sirandanda rebuilt after 2015 with homestays in mind. Expect slate roofs, dal bhat cooked on wood fires, a glass of millet raksi, and a Gurung grandmother who insists you eat more.",
    bg: "#2f5d3a",
    photo: ph("exVillage"),
    spots: ["barpak", "laprak", "sirandanda", "dharche-danda"],
  },
  {
    id: "culture",
    title: ["DANCE AT", "A FESTIVAL"],
    blurb:
      "Dashain's goat sacrifice at the palace, Lhosar in Nubri and Tsum, Ghatu and Sorathi dances in Gurung villages, horse races in Chhekampar: Gorkha's calendar is full, and visitors are rarely left standing at the edge.",
    bg: "#6c3fa0",
    photo: ph("exCulture"),
    spots: ["gorkha-durbar", "tsum-valley", "barpak", "samagaun"],
  },
  {
    id: "water",
    title: ["FOLLOW", "THE RIVERS"],
    blurb:
      "The Budhi Gandaki, Daraudi, Chepe and Marsyangdi carve the district into ridges. Hot springs, glacial lakes, gorge trails and the cable car over the Trishuli are all ways to follow the water.",
    bg: "#1aa3b6",
    photo: ph("exWater"),
    spots: ["arughat", "tatopani", "birendra-tal", "kal-tal"],
  },
];
