import Image from "next/image";
import { kinds, sections, type Spot, type SpotKind } from "@/data/visit";
import s from "./Atlas.module.css";

export type Filter = SpotKind | "all" | "hidden";

type Props = {
  /** Kinds that occur on the map, in display order. */
  kindsUsed: SpotKind[];
  filter: Filter;
  onFilter: (f: Filter) => void;
  routesOn: boolean;
  onToggleRoutes: () => void;
  /** Places passing the filter. */
  shown: Spot[];
  /** The open place, if any. */
  spot: Spot | null;
  /** The place under the pointer, on the map or in the list. */
  hover: string | null;
  onHover: (id: string | null) => void;
  onPick: (id: string | null) => void;
};

const L = sections.atlas.labels;

/** The atlas's side panel: filter chips, then the open place's card or the list of places passing the filter. */
export default function AtlasPanel({ kindsUsed, filter, onFilter, routesOn, onToggleRoutes, shown, spot, hover, onHover, onPick }: Props) {
  const chip = (f: Filter, label: string) => (
    <button key={f} type="button" className={s.chip} aria-pressed={filter === f} onClick={() => onFilter(f)}>
      {label}
    </button>
  );
  return (
    <div className={s.panel}>
      <div className={s.filters} role="group" aria-label="Filter places">
        {chip("all", L.all)}
        {kindsUsed.map((k) => chip(k, kinds[k]))}
        {chip("hidden", L.hidden)}
        <button type="button" className={`${s.chip} ${s.chipRoute}`} aria-pressed={routesOn} onClick={onToggleRoutes}>
          {L.routes}
        </button>
      </div>

      <div className={s.card} data-open={spot ? "" : undefined} aria-live="polite">
        {spot ? (
          <article key={spot.id} className={s.cardInner}>
            <div className={s.photo}>{spot.photo && <Image src={spot.photo.src} alt={spot.photo.alt} fill sizes="(max-width: 1023px) 100vw, 30vw" />}</div>
            <div className={s.body}>
              <p className={s.kind}>
                {kinds[spot.kind]}
                {spot.hidden && <span className={s.gem}>{L.gem}</span>}
                {spot.elevation && <span className={s.alt}>{spot.elevation.toLocaleString("en-US")} m</span>}
              </p>
              <h3 className={s.name}>{spot.name}</h3>
              <p className={s.tagline}>{spot.tagline}</p>
              <p className={s.desc}>{spot.description}</p>
              <dl className={s.facts}>
                <div>
                  <dt>{L.from}</dt>
                  <dd>{spot.from}</dd>
                </div>
                <div>
                  <dt>{L.season}</dt>
                  <dd>{spot.season}</dd>
                </div>
              </dl>
              <button type="button" className={s.close} onClick={() => onPick(null)}>
                {L.close}
              </button>
            </div>
          </article>
        ) : (
          <div className={s.empty}>
            <p className={s.emptyTitle}>
              {shown.length} {shown.length === 1 ? L.place[0] : L.place[1]}
            </p>
            <ul className={s.list}>
              {shown.map((x) => (
                <li key={x.id} data-hover={hover === x.id ? "" : undefined}>
                  <button
                    type="button"
                    onClick={() => onPick(x.id)}
                    onPointerEnter={() => onHover(x.id)}
                    onPointerLeave={() => onHover(null)}
                    onFocus={() => onHover(x.id)}
                    onBlur={() => onHover(null)}
                  >
                    <span className={s.listDot} data-kind={x.kind} />
                    <span>{x.name}</span>
                    <span className={s.listKind}>{kinds[x.kind]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
