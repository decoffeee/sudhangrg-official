"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHead from "./SectionHead";
import { experiences, placeName, sections } from "@/data/visit";
import { reducedMotion } from "../motion/common";
import s from "./Experiences.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Six ways to Gorkha as full-screen panels that stack: each sticks to the
 * top while the next slides over it, and takes its own colour with it. The
 * photo inside a panel settles from a slight zoom as the panel arrives, and
 * the covered panel dims and recedes so the stack reads as depth.
 */
export default function Experiences() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", el);
      panels.forEach((panel, i) => {
        const img = panel.querySelector("[data-panel-img]");
        const text = panel.querySelectorAll("[data-panel-text] > *");
        // Arrival: photo settles, lines rise.
        gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: true } });
        gsap.from(text, {
          y: 40,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: panel, start: "top 60%", once: true },
        });
        // Being covered: recede under the next one.
        const next = panels[i + 1];
        if (next) {
          gsap.to(panel.querySelector("[data-panel-inner]"), {
            scale: 0.94,
            autoAlpha: 0.35,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
          });
        }
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experiences" className={s.experiences} aria-labelledby="experiences-heading">
      <SectionHead id="experiences-heading" eyebrow={sections.experiences.eyebrow} heading={sections.experiences.heading} dark className={s.head} />
      <div ref={root} className={s.stack}>
        {experiences.map((x, i) => (
          <article key={x.id} className={s.panel} style={{ "--bg": x.bg } as React.CSSProperties} data-panel>
            <div className={s.inner} data-panel-inner>
              <div className={s.text} data-panel-text>
                <p className={s.index}>
                  {String(i + 1).padStart(2, "0")} / {String(experiences.length).padStart(2, "0")}
                </p>
                <h3 className={s.title}>
                  {x.title[0]}
                  <br />
                  {x.title[1]}
                </h3>
                <p className={s.blurb}>{x.blurb}</p>
                <ul className={s.links}>
                  {x.spots.map((id) => (
                    <li key={id}>
                      <a href={`#atlas-${id}`} data-spot-link={id}>
                        {placeName(id)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={s.media}>
                <div className={s.mediaInner} data-panel-img>
                  <Image src={x.photo.src} alt={x.photo.alt} fill sizes="(max-width: 1023px) 100vw, 55vw" />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
