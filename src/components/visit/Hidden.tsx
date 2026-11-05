import Image from "next/image";
import SectionHead from "./SectionHead";
import { gems, kinds, sections } from "@/data/visit";
import s from "./Hidden.module.css";

/** Hidden gems as a mosaic; each tile opens its story on hover or focus. */
export default function Hidden() {
  return (
    <section id="hidden" className={s.hidden} aria-labelledby="hidden-heading">
      <SectionHead id="hidden-heading" eyebrow={sections.hidden.eyebrow} heading={sections.hidden.heading} />
      <ul className={s.grid} data-tiles>
        {gems.map((g, i) => (
          <li key={g.id} className={`${s.tile} ${s[`t${i % 6}`]}`} data-tile>
            <a href={`#atlas-${g.id}`} className={s.link} data-spot-link={g.id}>
              {g.photo ? (
                <Image src={g.photo.src} alt={g.photo.alt} fill sizes="(max-width: 1023px) 100vw, 33vw" className={s.img} />
              ) : (
                <span className={s.blank} aria-hidden="true" />
              )}
              <span className={s.shade} aria-hidden="true" />
              <span className={s.body}>
                <span className={s.kind}>
                  {kinds[g.kind]}
                  {g.elevation && ` · ${g.elevation.toLocaleString("en-US")} m`}
                </span>
                <span className={s.name}>{g.name}</span>
                <span className={s.tagline}>{g.tagline}</span>
                <span className={s.more}>
                  <span className={s.desc}>{g.description}</span>
                  <span className={s.from}>{g.from}</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
