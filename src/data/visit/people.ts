import type { Community, Festival, Season } from "./types";

export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Rows of the month grid; months are 1–12. */
export const seasons: Season[] = [
  { label: "High treks (Manaslu, Tsum)", months: [3, 4, 5, 10, 11, 12], tone: "trek" },
  { label: "Palace, temples, villages", months: [10, 11, 12, 1, 2, 3], tone: "low" },
  { label: "Rhododendron bloom", months: [3, 4], tone: "rhodo" },
  { label: "Monsoon: leeches, landslides, clouds", months: [6, 7, 8, 9], tone: "rain" },
];

export const communities: Community[] = [
  { name: "Gurung", where: "Barpak, Laprak, Sirandanda, the middle hills", note: "Tamu-speaking hill farmers and herders famous as Gurkha soldiers; Ghatu and Sorathi dances, rodhi evenings and Tamu Lhosar at the end of December." },
  { name: "Ghale", where: "Barpak and the old kingdom of Liglig", note: "Kings of the hills before the Shahs; Barpak is their largest village and the home of Victoria Cross holder Gaje Ghale." },
  { name: "Magar", where: "The southern and western hills", note: "Priests of Manakamana descend from the Magar Lakhan Thapa; another Lakhan Thapa, from Bungkot, is counted as Nepal's first martyr." },
  { name: "Newar", where: "Gorkha Bazaar, Arughat, Khoplang", note: "Traders and craftsmen who built the bazaars, the Tallo Durbar and much of the palace's woodwork." },
  { name: "Brahmin & Chhetri", where: "Gorkha Bazaar and the lower valleys", note: "Priests of Kalika and Gorakhnath and farmers of the river terraces; the Shah dynasty itself was a Chhetri line." },
  { name: "Tamang", where: "The eastern hills towards Dhading", note: "Buddhist villages of the Ganesh Himal foothills, with their own Lhosar in February and a tradition of Damphu drumming." },
  { name: "Tsumba", where: "Tsum Valley", note: "Tibetan Buddhists of the hidden valley who speak their own Tsumke and have kept the Shyagya vow against killing animals since 1920; the valley celebrated its centenary in 2023." },
  { name: "Nubri", where: "Samagaun, Lho, Samdo, Prok", note: "Tibetan-speaking yak herders and traders of upper Budhi Gandaki, whose monasteries at Lho and Samagaun watch over Manaslu." },
];

export const festivals: Festival[] = [
  { name: "Dashain at Gorkha Durbar", months: [9, 10], where: "Kalika temple, Gorkha Durbar", note: "The palace's own rituals; the Phulpati that opens Dashain in Kathmandu is carried from Gorkha." },
  { name: "Tihar", months: [10, 11], where: "Everywhere", note: "Lamps in every bazaar and village; Deusi-Bhailo singing at the door." },
  { name: "Tamu Lhosar", months: [12, 1], where: "Gurung villages: Barpak, Laprak, Sirandanda", note: "The Gurung New Year around 30 December, with Ghatu dances and feasts." },
  { name: "Sonam & Gyalpo Lhosar", months: [1, 2, 3], where: "Tamang hills; Nubri and Tsum", note: "The Tamang and Tibetan New Years, with masked dances at the monasteries." },
  { name: "Chaite Dashain & Nepali New Year", months: [3, 4], where: "Gorkha Durbar, Manakamana", note: "Spring Dashain at the palace; Manakamana at its busiest for the New Year in mid-April." },
  { name: "Rot Mahotsav & Saga Dawa", months: [4, 5], where: "Gorakhnath cave; monasteries of Tsum and Nubri", note: "Eleven days of offerings at the cave from Baisakh Purnima; the same full moon opens Saga Dawa, the holiest month in the Buddhist valleys." },
  { name: "Dumje", months: [6, 7], where: "Ribung Gompa at Lho; Mu and Rachen in Tsum", note: "Masked cham dances at the monasteries in the quiet of the monsoon." },
  { name: "Liglig Daud", months: [10], where: "Ligligkot", note: "The footrace that once chose a king, run again from the Chepe river to the fort." },
  { name: "Teej & Janai Purnima", months: [8, 9], where: "Temples across the district", note: "Women's fasting festival; sacred-thread day at Gorakhnath and the river confluences." },
];
