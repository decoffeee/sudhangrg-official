import Image from "next/image";
import SectionHead from "./SectionHead";
import SpotCard from "./SpotCard";
import Track from "../Track";
import { sections, spots } from "@/data/visit";
import s from "./Spots.module.css";

/** The icons: a dark rail of the best-known places, with the northern map drifting behind. */
export default function Spots() {
  return (
    <section id="spots" className={s.spots} aria-labelledby="spots-heading">
      <div className={s.map} data-parallax="4" aria-hidden="true">
        <Image src="/svg/nepal-map.svg" alt="" width={1728} height={2529} unoptimized className={s.mapImg} />
      </div>
      <SectionHead id="spots-heading" eyebrow={sections.spots.eyebrow} heading={sections.spots.heading} dark className={s.head} />
      <Track className={s.track} label={sections.spots.rail} snap>
        {spots.map((spot, i) => (
          <SpotCard key={spot.id} spot={spot} index={i} offset={i % 2 === 1} />
        ))}
      </Track>
    </section>
  );
}
