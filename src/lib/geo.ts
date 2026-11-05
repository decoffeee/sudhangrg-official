/**
 * Lat/long → map units of public/svg/nepal-map.svg (viewBox 1728×2529), the
 * same units the Gorkha outline (src/data/gorkha-path.ts) and the 3D map use.
 * A linear fit of the district's extreme points; good to ~2 km inside Gorkha.
 */
export const NEPAL_MAP = { w: 1728, h: 2529 };

export const toMap = (lat: number, lon: number) => ({
  x: 261 + (lon - 84.44) * 1017,
  y: 1442 + (28.76 - lat) * 976,
});

/** The district with a little air around it, in map units. */
export const GORKHA_BOX = { x: 200, y: 1390, w: 900, h: 1040 };

const pct = (n: number) => `${(n * 100).toFixed(2)}%`;

/** A point as CSS `left`/`top` percentages of a box drawn at GORKHA_BOX. */
export const toBoxPct = (lat: number, lon: number) => {
  const p = toMap(lat, lon);
  return { left: pct((p.x - GORKHA_BOX.x) / GORKHA_BOX.w), top: pct((p.y - GORKHA_BOX.y) / GORKHA_BOX.h) };
};

/** SVG `points` for a line through the given places, in map units. */
export const linePoints = (through: { lat: number; lon: number }[]) =>
  through
    .map((t) => {
      const p = toMap(t.lat, t.lon);
      return `${p.x},${p.y}`;
    })
    .join(" ");
