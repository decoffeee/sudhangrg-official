/** Shapes of the Visit Gorkha content. */

export type SpotKind = "heritage" | "temple" | "mountain" | "village" | "valley" | "viewpoint" | "lake" | "pass" | "river";

export type Photo = { src: string; alt: string };

export type Spot = {
  id: string;
  name: string;
  kind: SpotKind;
  /** Short hook under the name. */
  tagline: string;
  description: string;
  lat: number;
  lon: number;
  /** Metres above sea level. */
  elevation?: number;
  /** Getting there in one line. */
  from: string;
  season: string;
  /** Off the usual circuit. */
  hidden?: boolean;
  photo?: Photo;
};

export type Stop = { name: string; alt: number; day?: number; note?: string; lat: number; lon: number };

export type Route = {
  id: string;
  name: string;
  tagline: string;
  days: string;
  distance?: string;
  maxAlt: number;
  grade: "Easy" | "Moderate" | "Demanding" | "Strenuous";
  permits: string[];
  season: string;
  summary: string;
  stops: Stop[];
  /** Line colour on the maps. */
  color: string;
};

export type Experience = {
  id: string;
  title: [string, string];
  blurb: string;
  /** Panel background. */
  bg: string;
  photo: Photo;
  /** Ids of the places this experience leads to. */
  spots: string[];
};

export type Video = { id: string; title: string; channel: string; topic: string };

export type Community = { name: string; where: string; note: string };
export type Festival = { name: string; months: number[]; where: string; note: string };
/** A row of the month grid; `tone` picks the cell colour. */
export type Season = { label: string; months: number[]; tone: "trek" | "low" | "rhodo" | "rain" };

export type Leg = { mode: "bus" | "jeep" | "cable" | "walk" | "flight" | "car"; label: string; time: string; note?: string };
export type Journey = { id: string; from: string; to: string; legs: Leg[]; tip?: string };

export type Credit = { title: string; author: string; license: string; url: string };
