import s from "./SectionHead.module.css";

type Props = {
  id?: string;
  /** Two short lines left of the heading; without it the heading sits at the gutter. */
  eyebrow?: string[];
  heading: string[];
  /** On a dark section. */
  dark?: boolean;
  /** Optional line under the heading. */
  note?: string;
  /** A larger heading, for a section that opens with words alone. */
  big?: boolean;
  className?: string;
};

/** Eyebrow + two-line heading on the home page's grid (eyebrow at 64u, heading at 464u). */
export default function SectionHead({ id, eyebrow, heading, dark, note, big, className }: Props) {
  return (
    <div className={`${s.head} ${eyebrow ? "" : s.solo} ${dark ? s.dark : ""} ${big ? s.big : ""} ${className ?? ""}`}>
      {eyebrow && (
        <p className={s.eyebrow} data-reveal="lines">
          {eyebrow.map((l, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {l}
            </span>
          ))}
        </p>
      )}
      <div>
        <h2 id={id} className={s.heading} data-reveal="words">
          {heading.map((l, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {l}
            </span>
          ))}
        </h2>
        {note && (
          <p className={s.note} data-reveal="fade" data-reveal-delay="0.2">
            {note}
          </p>
        )}
      </div>
    </div>
  );
}
