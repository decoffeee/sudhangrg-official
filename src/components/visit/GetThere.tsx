"use client";

import { useState } from "react";
import { AirplaneTilt, Bus, CableCar, Car, Jeep, PersonSimpleWalk } from "@phosphor-icons/react/dist/ssr";
import SectionHead from "./SectionHead";
import { journeys, sections, type Leg } from "@/data/visit";
import s from "./GetThere.module.css";

const icons: Record<Leg["mode"], React.ComponentType<{ size?: number; weight?: "bold" }>> = {
  bus: Bus,
  jeep: Jeep,
  cable: CableCar,
  walk: PersonSimpleWalk,
  flight: AirplaneTilt,
  car: Car,
};

/** Where are you starting from? A journey per origin, as a leg-by-leg strip. */
export default function GetThere() {
  const [id, setId] = useState(journeys[0]?.id);
  const j = journeys.find((x) => x.id === id) ?? journeys[0];
  if (!j) return null;
  return (
    <section id="getting-there" className={s.get} aria-labelledby="get-heading">
      <SectionHead id="get-heading" eyebrow={sections.getThere.eyebrow} heading={sections.getThere.heading} />
      <div className={s.origins} role="tablist" aria-label="Starting point">
        {journeys.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === j.id} className={s.origin} onClick={() => setId(x.id)}>
            <span className={s.originFrom}>{x.from}</span>
            <span className={s.originTo}>→ {x.to}</span>
          </button>
        ))}
      </div>
      <ol key={j.id} className={s.legs} role="tabpanel">
        {j.legs.map((leg, i) => {
          const Icon = icons[leg.mode];
          return (
            <li key={i} className={s.leg}>
              <span className={s.icon} aria-hidden="true">
                <Icon size={26} weight="bold" />
              </span>
              <span className={s.legTime}>{leg.time}</span>
              <span className={s.legLabel}>{leg.label}</span>
              {leg.note && <span className={s.legNote}>{leg.note}</span>}
            </li>
          );
        })}
      </ol>
      {j.tip && <p className={s.tip}>{j.tip}</p>}
    </section>
  );
}
