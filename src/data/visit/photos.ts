import type { Photo } from "./types";

/**
 * Wikimedia Commons photographs in public/images/visit (licences in
 * credits.ts). Keyed by the place or panel they usually stand for; a key
 * may be reused where no photo of the exact place exists.
 */
export const photos = {
  hero: { src: "/images/visit/hero.webp", alt: "The Manaslu range under a clear sky, seen from the Budhi Gandaki valley" },
  durbar: { src: "/images/visit/gorkha-durbar.webp", alt: "Gorkha Durbar, the brick and timber palace on its ridge above Gorkha Bazaar" },
  manakamana: { src: "/images/visit/manakamana.webp", alt: "The pagoda roofs of Manakamana Temple with pilgrims in the courtyard" },
  cablecar: { src: "/images/visit/manakamana-cable-car.webp", alt: "Red and white gondolas of the Manakamana cable car above the forested hillside" },
  manaslu: { src: "/images/visit/manaslu.webp", alt: "The twin summits of Manaslu rising above a glacier" },
  barpak: { src: "/images/visit/barpak.webp", alt: "Stone houses with slate roofs packed along the ridge at Barpak" },
  tsum: { src: "/images/visit/tsum-valley.webp", alt: "Barley fields and stone villages on the floor of the Tsum Valley under snow peaks" },
  larkya: { src: "/images/visit/larkya-la.webp", alt: "Prayer flags and a signboard at Larkya La, 5,106 metres, in snow" },
  samagaun: { src: "/images/visit/samagaun.webp", alt: "Flat-roofed stone houses of Samagaun with Manaslu behind" },
  gorakhnath: { src: "/images/visit/akhanda-dhuni.webp", alt: "The Akhanda Dhuni, the eternal flame shrine in the courtyard of Gorkha Durbar" },
  upallokot: { src: "/images/visit/himalaya-from-gorkha.webp", alt: "Manaslu, Buddha Himal and Himalchuli above the hills of southern Gorkha" },
  budhigandaki: { src: "/images/visit/arughat.webp", alt: "The Budhi Gandaki river seen from Arughat bazaar" },
  sirandanda: { src: "/images/visit/sunrise-manaslu.webp", alt: "First light on the Manaslu range above a sea of hills" },
  dharche: { src: "/images/visit/mountains-from-barpak.webp", alt: "Snow peaks seen across ridges from Barpak" },
  laprak: { src: "/images/visit/laprak.webp", alt: "Rows of rebuilt houses on the hillside at Laprak" },
  birendra: { src: "/images/visit/birendra-tal.webp", alt: "The turquoise water of Birendra Tal below the Manaslu glacier" },
  pungyen: { src: "/images/visit/pungyen-trail.webp", alt: "The trail to Pungyen Gompa under the east face of Manaslu" },
  mugompa: { src: "/images/visit/chorten-chule.webp", alt: "A chorten and mani stones at Chule in upper Tsum" },
  rachen: { src: "/images/visit/mani-walls-tsum.webp", alt: "Long mani walls on the trail through Chhekampar, Tsum Valley" },
  ligligkot: { src: "/images/visit/ligligkot.webp", alt: "Ligligkot hill from the air, with terraces falling away on every side" },
  kaltal: { src: "/images/visit/yaks-nubri.webp", alt: "Yaks on a forested trail in Nubri" },
  tatopani: { src: "/images/visit/budhi-gandaki-gorge.webp", alt: "The Budhi Gandaki gorge between Yaru Bagar and Jagat" },
  tallodurbar: { src: "/images/visit/gorkha-museum.webp", alt: "The brick facade and carved windows of the Gorkha Museum, the Tallo Durbar" },
  rupina: { src: "/images/visit/himalchuli.webp", alt: "The south face of Himalchuli above the hills" },
  exPilgrim: { src: "/images/visit/manakamana-east.webp", alt: "Manakamana Temple from the east, with pilgrims gathered" },
  exHeritage: { src: "/images/visit/gorkha-old-durbar.webp", alt: "The restored Gorkha Durbar after the earthquake" },
  exVillage: { src: "/images/visit/lho.webp", alt: "The village and gompa of Lho on its spur above the valley" },
  exCulture: { src: "/images/visit/ghatu-dance.webp", alt: "Gurung women in red and gold performing the Ghatu dance" },
  exWater: { src: "/images/visit/larkya-glacier-lake.webp", alt: "A glacier lake and the Himalayan panorama near Larke Pass" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** A photo by key; the key is checked at compile time. */
export const ph = (key: PhotoKey): Photo => photos[key];
