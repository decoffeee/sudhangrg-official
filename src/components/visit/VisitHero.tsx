import Image from "next/image";
import { hero } from "@/data/visit";
import s from "./VisitHero.module.css";

/**
 * Opening screen of Visit Gorkha. The photograph is the subject: full-bleed
 * and bright, with only a soft foot of shade for the words. The lockup sits
 * low-left like a caption (no brush stroke here: the photo is the art), with a two-part promise whose second line cycles
 * (VisitMotion.promise), and the district's coordinates top-right.
 */
export default function VisitHero() {
  return (
    <section id="top" className={s.hero} data-vhero aria-label="Introduction">
      <div className={s.back} data-vhero-back data-intro>
        <Image src={hero.image} alt="" fill priority sizes="100vw" className={s.img} style={{ objectPosition: hero.position }} />
      </div>
      <div className={s.shadeTop} aria-hidden="true" />
      <div className={s.shade} aria-hidden="true" />

      <p className={s.aside} data-vhero-aside data-intro>
        {hero.where.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>

      <div className={s.lockup} data-vhero-lockup>
        <h1 className={s.name}>
          <span className={s.small} data-vhero-sub data-intro>
            {hero.small}
          </span>
          <span className={s.big} data-vhero-name data-intro>
            {hero.big}
          </span>
        </h1>
        <div className={s.promise} data-vhero-title data-intro>
          <p className={s.stem}>
            <span>{hero.stem}</span>
          </p>
          <p className={s.cycle} aria-live="off">
            {hero.promises.map((line, i) => (
              <span key={line} className={s.line} data-promise={i} aria-hidden={i !== 0}>
                {line}
              </span>
            ))}
          </p>
        </div>
      </div>

      <a href="#atlas" className={s.scroll} data-vhero-title data-intro aria-label="Scroll to the map">
        <span className={s.scrollLine} aria-hidden="true" />
        <span>{hero.scroll}</span>
      </a>

      <p className={s.credit} data-intro>
        {hero.credit}
      </p>
    </section>
  );
}
