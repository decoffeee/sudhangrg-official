import { useId } from "react";
import { gorkhaPath } from "@/data/gorkha-path";
import { peaks, rivers } from "@/data/visit";
import { linePoints, toMap } from "@/lib/geo";
import s from "./Terrain.module.css";

type Props = {
  /** On a light or a dark map. */
  tone?: "light" | "dark";
  /** Name the rivers along their course and the peaks beside their glyphs. */
  labels?: boolean;
  /** Points (such as pins) a peak keeps its name away from: within AVOID map units of one, the glyph stays but the label goes. */
  avoid?: { lat: number; lon: number }[];
};

const AVOID = 60;

/**
 * Rivers (clipped to the district) and peaks, in map units, for use inside
 * a DistrictSvg. Rivers run as paths so their names can follow the water.
 */
export default function Terrain({ tone = "light", labels = true, avoid = [] }: Props) {
  const uid = useId();
  const taken = avoid.map((a) => toMap(a.lat, a.lon));
  const free = (x: number, y: number) => !taken.some((t) => Math.hypot(t.x - x, t.y - y) < AVOID);
  const clip = `clip${uid}`;
  return (
    <g className={`${s.terrain} ${tone === "dark" ? s.dark : ""}`} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d={gorkhaPath} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {rivers.map((r) => {
          const id = `river${uid}${r.id}`;
          return (
            <g key={r.id}>
              <path id={id} d={`M${linePoints(r.points.map(([lat, lon]) => ({ lat, lon }))).replace(/ /g, " L")}`} className={s.river} />
              {labels && (
                <text className={s.riverName} dy="-6">
                  <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
                    {r.name}
                  </textPath>
                </text>
              )}
            </g>
          );
        })}
      </g>
      {peaks.map((p) => {
        const { x, y } = toMap(p.lat, p.lon);
        return (
          <g key={p.id} className={s.peak} transform={`translate(${x} ${y})`}>
            <path d="M-11 7 L0 -10 L11 7 Z" className={s.peakBody} />
            <path d="M-4 -3.5 L0 -10 L4 -3.5 L2 -1.5 L0 -3.5 L-2 -1.5 Z" className={s.peakSnow} />
            {labels && free(x, y) && (
              <text x="14" y="2" className={s.peakName}>
                {p.name}
                <tspan className={s.peakAlt} x="14" dy="13">
                  {p.elevation.toLocaleString("en-US")} m
                </tspan>
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}
