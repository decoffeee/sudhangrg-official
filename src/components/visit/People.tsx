import SectionHead from "./SectionHead";
import { communities, festivals, months, seasons, sections } from "@/data/visit";
import s from "./People.module.css";

/** Communities, festivals and the month grid of when to come. */
export default function People() {
  const sec = sections.people;
  return (
    <section id="people" className={s.people} aria-labelledby="people-heading">
      <SectionHead id="people-heading" eyebrow={sec.eyebrow} heading={sec.heading} dark />

      <ul className={s.communities} data-tiles>
        {communities.map((c) => (
          <li key={c.name} className={s.community} data-tile>
            <h3>{c.name}</h3>
            <p className={s.where}>{c.where}</p>
            <p className={s.note}>{c.note}</p>
          </li>
        ))}
      </ul>

      <div className={s.calendar}>
        <h3 className={s.calTitle} data-reveal="lines">
          {sec.calendarTitle}
        </h3>
        <div className={s.table} role="table" aria-label="Best months in Gorkha">
          <div className={s.row} role="row">
            <span className={s.rowLabel} role="columnheader" />
            {months.map((m) => (
              <span key={m} className={s.month} role="columnheader">
                {m}
              </span>
            ))}
          </div>
          {seasons.map((r) => (
            <div key={r.label} className={s.row} role="row">
              <span className={s.rowLabel} role="rowheader">
                {r.label}
              </span>
              {months.map((_, i) => (
                <span key={i} className={s.cell} role="cell" data-on={r.months.includes(i + 1) ? r.tone : undefined} aria-label={r.months.includes(i + 1) ? "yes" : "no"} />
              ))}
            </div>
          ))}
        </div>

        <ul className={s.festivals}>
          {festivals.map((f) => (
            <li key={f.name} className={s.festival} data-reveal="fade">
              <span className={s.festMonths}>{f.months.map((m) => months[m - 1]).join(" · ")}</span>
              <span className={s.festName}>{f.name}</span>
              <span className={s.festWhere}>{f.where}</span>
              <span className={s.festNote}>{f.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
