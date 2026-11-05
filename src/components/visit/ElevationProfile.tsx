import type { Route } from "@/data/visit";
import s from "./Routes.module.css";

const W = 1000;
const H = 320;
const PAD = { l: 56, r: 24, t: 36, b: 44 };
/** At most this many stage names along the line (first, last and the top always show). */
const LABELS = 7;

/** Elevation profile of a route: stages left to right, altitude up, the area under the line in the route's colour. The line draws itself (data-profile-line). */
export default function ElevationProfile({ route }: { route: Route }) {
  const { stops, color } = route;
  const alts = stops.map((st) => st.alt);
  const min = Math.min(...alts);
  const max = Math.max(...alts);
  const lo = Math.max(0, Math.floor((min - 200) / 500) * 500);
  const hi = Math.ceil((max + 300) / 500) * 500;
  const last = stops.length - 1;
  const x = (i: number) => PAD.l + (i / Math.max(1, last)) * (W - PAD.l - PAD.r);
  const y = (a: number) => PAD.t + (1 - (a - lo) / (hi - lo)) * (H - PAD.t - PAD.b);
  const pts = stops.map((st, i) => `${x(i)},${y(st.alt)}`);
  const ticks = Array.from({ length: 5 }, (_, i) => lo + ((hi - lo) / 4) * i);
  const top = alts.indexOf(max);
  const every = Math.ceil(stops.length / LABELS);
  const labelled = (i: number) => i === 0 || i === last || i === top || stops.length <= LABELS || i % every === 0;

  return (
    <svg className={s.profile} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Elevation profile of the ${route.name}, from ${min} to ${max} metres`}>
      {ticks.map((a) => (
        <g key={a}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(a)} y2={y(a)} className={s.grid} />
          <text x={PAD.l - 10} y={y(a) + 4} className={s.tick} textAnchor="end">
            {Math.round(a).toLocaleString("en-US")}
          </text>
        </g>
      ))}
      <path d={`M${pts[0]} L${pts.join(" L")} L${x(last)},${y(lo)} L${x(0)},${y(lo)} Z`} className={s.area} style={{ fill: color }} />
      <polyline points={pts.join(" ")} className={s.line} style={{ stroke: color }} data-profile-line pathLength={1} />
      {stops.map((st, i) => (
        <g key={st.name + i} className={s.stop} data-profile-stop>
          <circle cx={x(i)} cy={y(st.alt)} r="5" style={{ fill: color }} />
          {labelled(i) && (
            <text x={x(i)} y={y(st.alt) - 12} className={s.stopLabel} textAnchor={i === 0 ? "start" : i === last ? "end" : "middle"}>
              {st.name}
            </text>
          )}
          <text x={x(i)} y={H - PAD.b + 22} className={s.day} textAnchor="middle">
            {st.day !== undefined ? `D${st.day}` : ""}
          </text>
        </g>
      ))}
    </svg>
  );
}
