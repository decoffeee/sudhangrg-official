import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import SectionHead from "./SectionHead";
import { credits, sections } from "@/data/visit";
import s from "./Plan.module.css";

/** Plan your visit: three cards, the office contact, and photo credits. */
export default function Plan() {
  const sec = sections.plan;
  return (
    <section id="plan" className={s.plan} aria-labelledby="plan-heading">
      <SectionHead id="plan-heading" eyebrow={sec.eyebrow} heading={sec.heading} dark />
      <ul className={s.cards} data-tiles>
        {sec.cards.map((c, i) => (
          <li key={c.title.join()} className={`${s.card} ${s[`c${i}`]}`} data-tile>
            <h3>
              {c.title[0]}
              <br />
              {c.title[1]}
            </h3>
            <p>{c.text}</p>
          </li>
        ))}
      </ul>
      <a href={sec.cta.href} className={s.cta} data-reveal="fade">
        <span>{sec.cta.label}</span>
        <ArrowRight weight="bold" />
      </a>

      <div className={s.credits}>
        <h3>{sec.creditsTitle}</h3>
        <p>{sec.creditsNote}</p>
        <ul>
          {credits.map((c) => (
            <li key={c.url}>
              <a href={c.url} rel="noopener" target="_blank">
                {c.title}
              </a>{" "}
              — {c.author}, {c.license}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
