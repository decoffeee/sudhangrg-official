import Image from "next/image";
import { kinds, type Spot } from "@/data/visit";
import s from "./SpotCard.module.css";

type Props = { spot: Spot; offset?: boolean; index: number };

/** A place on the rail: photo, kind, elevation and how far it is. */
export default function SpotCard({ spot, offset, index }: Props) {
  return (
    <li className={`${s.card} ${offset ? s.offset : ""}`} data-card>
      <article>
        <p className={s.top}>
          <span className={s.num}>{String(index + 1).padStart(2, "0")}</span>
          <span className={s.kind}>{kinds[spot.kind]}</span>
          {spot.elevation && <span className={s.alt}>{spot.elevation.toLocaleString("en-US")} m</span>}
        </p>
        <a href={`#atlas-${spot.id}`} className={s.media} data-spot-link={spot.id} aria-label={`${spot.name} on the map`}>
          {spot.photo && <Image src={spot.photo.src} alt={spot.photo.alt} fill sizes="(max-width: 1023px) 72vw, 23vw" />}
          <span className={s.shade} aria-hidden="true" />
          <span className={s.name}>{spot.name}</span>
        </a>
        <p className={s.tagline}>{spot.tagline}</p>
        <p className={s.desc}>{spot.description}</p>
        <p className={s.meta}>
          <span>{spot.from}</span>
          <span>{spot.season}</span>
        </p>
      </article>
    </li>
  );
}
