/** Rivers and peaks drawn on the district maps. Points are lat/long, upstream first; positions are approximate. */

export type River = { id: string; name: string; points: [number, number][] };
export type Peak = { id: string; name: string; elevation: number; lat: number; lon: number };

export const rivers: River[] = [
  {
    id: "budhi-gandaki",
    name: "Budhi Gandaki",
    points: [
      [28.72, 84.66],
      [28.651, 84.634],
      [28.584, 84.634],
      [28.574, 84.702],
      [28.52, 84.75],
      [28.45, 84.8],
      [28.4, 84.9],
      [28.351, 84.896],
      [28.229, 84.874],
      [28.15, 84.85],
      [28.046, 84.812],
      [27.95, 84.79],
      [27.86, 84.78],
      [27.82, 84.78],
    ],
  },
  {
    id: "shiar",
    name: "Shiar Khola",
    points: [
      [28.63, 85.13],
      [28.56, 85.08],
      [28.5, 85.0],
      [28.44, 84.97],
      [28.4, 84.92],
    ],
  },
  {
    id: "daraudi",
    name: "Daraudi",
    points: [
      [28.26, 84.72],
      [28.19, 84.7],
      [28.12, 84.67],
      [28.04, 84.65],
      [27.97, 84.6],
      [27.9, 84.53],
    ],
  },
  {
    id: "chepe",
    name: "Chepe",
    points: [
      [28.3, 84.57],
      [28.2, 84.53],
      [28.1, 84.5],
      [28.02, 84.47],
    ],
  },
  {
    id: "trishuli",
    name: "Trishuli",
    points: [
      [27.86, 84.56],
      [27.872, 84.623],
      [27.85, 84.7],
      [27.82, 84.78],
    ],
  },
];

export const peaks: Peak[] = [
  { id: "manaslu", name: "Manaslu", elevation: 8163, lat: 28.5497, lon: 84.5597 },
  { id: "ngadi-chuli", name: "Ngadi Chuli", elevation: 7871, lat: 28.503, lon: 84.567 },
  { id: "himalchuli", name: "Himalchuli", elevation: 7893, lat: 28.435, lon: 84.64 },
  { id: "buddha-himal", name: "Buddha Himal", elevation: 6692, lat: 28.37, lon: 84.78 },
  { id: "shringi", name: "Shringi Himal", elevation: 7187, lat: 28.57, lon: 84.86 },
  { id: "ganesh", name: "Ganesh Himal", elevation: 7422, lat: 28.39, lon: 85.13 },
];
