import Image from "next/image";
import SectionHead from "./SectionHead";
import { intro } from "@/data/visit";
import s from "./Intro.module.css";

/** Why Gorkha: the headline, a photograph of the palace, two paragraphs and a strip of counting numbers. */
export default function Intro() {
  return (
    <section id="why" className={s.intro} aria-labelledby="why-heading">
      <SectionHead id="why-heading" heading={intro.heading} big />
      <div className={s.split}>
        <figure className={s.figure} data-parallax-root>
          <div className={s.media}>
            <div className={s.mediaInner} data-parallax="5" data-parallax-scale="1.12">
              <Image src={intro.photo.src} alt={intro.photo.alt} fill sizes="(max-width: 1023px) 100vw, 45vw" className={s.img} />
            </div>
          </div>
          <figcaption className={s.caption} data-reveal="fade">
            {intro.photoCaption}
          </figcaption>
        </figure>
        <div className={s.text}>
          {intro.copy.map((text, i) => (
            <p key={i} className={i === 0 ? s.lead : undefined} data-reveal="lines" data-reveal-delay={i * 0.15}>
              {text}
            </p>
          ))}
          <ul className={s.stats} data-tiles>
            {intro.stats.map((st) => (
              <li key={st.label} className={s.stat} data-tile>
                <p className={s.value}>
                  <span data-count={st.value}>{st.value.toLocaleString("en-US")}</span>
                  {st.unit && <small>{st.unit}</small>}
                </p>
                <p className={s.label}>{st.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
