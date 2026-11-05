"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DistrictSvg from "./DistrictSvg";
import SectionHead from "./SectionHead";
import AtlasPanel, { type Filter } from "./AtlasPanel";
import Terrain from "./Terrain";
import { kinds, places, placeById, routes, sections, type SpotKind } from "@/data/visit";
import { linePoints, toBoxPct, toMap } from "@/lib/geo";
import { reducedMotion } from "../motion/common";
import s from "./Atlas.module.css";

gsap.registerPlugin(ScrollTrigger);

const kindsUsed = (Object.keys(kinds) as SpotKind[]).filter((k) => places.some((x) => x.kind === k));

/**
 * Pins whose always-on label would sit on an earlier pin's: within this many
 * map units (about 1/10 of the map's width) of one. They show their name on
 * hover only.
 */
const CROWD = 90;
const crowded = new Set<string>();
{
  const pins = places.filter((x) => !x.hidden).map((x) => ({ id: x.id, ...toMap(x.lat, x.lon) }));
  pins.forEach((p, i) => {
    if (pins.slice(0, i).some((q) => !crowded.has(q.id) && Math.hypot(p.x - q.x, p.y - q.y) < CROWD)) crowded.add(p.id);
  });
}

const passes = (filter: Filter) => places.filter((x) => filter === "all" || (filter === "hidden" ? x.hidden : x.kind === filter));

/** Opens a place from `#atlas-<id>` in the URL, from any `[data-spot-link]` on the page (scrolling here), and closes it on Escape. */
function useSpotLinks(open: (id: string) => void, close: () => void) {
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#atlas-(.+)$/);
      if (m && placeById(m[1])) open(m[1]);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("[data-spot-link]");
      if (!a) return;
      e.preventDefault();
      open(a.dataset.spotLink!);
      const lenis = window.__lenis;
      if (lenis) lenis.scrollTo("#atlas", { offset: 0, duration: 1.4 });
      else document.querySelector("#atlas")?.scrollIntoView({ behavior: "smooth" });
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    fromHash();
    window.addEventListener("hashchange", fromHash);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);
}

/** Entrance: the outline draws itself, pins drop in and dots pop; the map drifts a little with the scroll. */
function useEntrance(stage: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = stage.current;
    if (!el || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 70%", once: true } })
        .fromTo("[data-outline]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" }, 0)
        // The buttons animate, not the <li>s: their opacity belongs to the CSS (filter, hover).
        .fromTo("[data-marker][data-pin] > button", { y: -26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.07, ease: "bounce.out", clearProps: "all" }, 1)
        .fromTo(
          "[data-marker]:not([data-pin]) > button",
          { scale: 0, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.5, stagger: { each: 0.04, from: "random" }, ease: "back.out(2.5)", clearProps: "all" },
          1.4,
        );
      gsap.fromTo("[data-map-art]", { yPercent: -3 }, { yPercent: 3, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, [stage]);
}

/** A map pin, tip at the bottom centre. */
const Pin = () => (
  <svg className={s.pin} viewBox="0 0 24 32" aria-hidden="true">
    <path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.2 12 32 12 32s12-11.8 12-20.1C24 5.3 18.6 0 12 0z" />
    <circle cx="12" cy="12" r="4.5" />
  </svg>
);

/**
 * The atlas: the district alone, with its rivers and peaks, and every place
 * on it: pins for the well-known ones and dots for the hidden ones. Filters narrow them; hovering a name in
 * the list lights its marker and vice versa; a marker, a list entry or a
 * link elsewhere on the page opens the place's card beside the map. Routes
 * can be laid over as lines.
 */
export default function Atlas() {
  const stage = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [routesOn, setRoutesOn] = useState(false);
  const shown = passes(filter);
  const spot = active ? (placeById(active) ?? null) : null;
  const { atlas } = sections;

  const open = useCallback((id: string) => {
    setFilter("all");
    setActive(id);
  }, []);
  const close = useCallback(() => setActive(null), []);
  useSpotLinks(open, close);
  useEntrance(stage);

  return (
    <section id="atlas" className={s.atlas} aria-labelledby="atlas-heading">
      <SectionHead id="atlas-heading" eyebrow={atlas.eyebrow} heading={atlas.heading} note={atlas.hint} />

      <div ref={stage} className={s.stage}>
        <div className={s.mapCol}>
          <div className={s.map} data-map-art>
            <DistrictSvg className={s.svg} outlineClass={s.outline} fillClass={s.fill}>
              <Terrain avoid={places.filter((x) => !x.hidden)} />
              {routesOn &&
                routes.map((r) => (
                  <polyline
                    key={r.id}
                    data-route-line
                    points={linePoints(r.stops)}
                    fill="none"
                    stroke={r.color}
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeDasharray="9 8"
                    opacity="0.75"
                  />
                ))}
            </DistrictSvg>

            <ul className={s.markers} data-hovering={hover ? "" : undefined}>
              {places.map((x) => {
                const on = shown.includes(x);
                const isActive = active === x.id;
                return (
                  <li
                    key={x.id}
                    className={s.markerWrap}
                    style={toBoxPct(x.lat, x.lon)}
                    data-marker
                    data-pin={x.hidden ? undefined : ""}
                    data-crowded={crowded.has(x.id) ? "" : undefined}
                    data-on={on ? "" : undefined}
                    data-hover={hover === x.id ? "" : undefined}
                    data-active={isActive ? "" : undefined}
                  >
                    <button
                      type="button"
                      className={s.marker}
                      data-kind={x.kind}
                      aria-pressed={isActive}
                      aria-label={`${x.name}, ${kinds[x.kind]}`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => setActive(isActive ? null : x.id)}
                      onPointerEnter={() => setHover(x.id)}
                      onPointerLeave={() => setHover(null)}
                      onFocus={() => setHover(x.id)}
                      onBlur={() => setHover(null)}
                    >
                      {x.hidden ? <span className={s.dot} /> : <Pin />}
                      <span className={s.label}>{x.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {routesOn && (
            <div className={s.routeKey} aria-hidden="true">
              {routes.map((r) => (
                <span key={r.id}>
                  <i style={{ background: r.color }} />
                  {r.name}
                </span>
              ))}
            </div>
          )}
        </div>

        <AtlasPanel
          kindsUsed={kindsUsed}
          filter={filter}
          onFilter={setFilter}
          routesOn={routesOn}
          onToggleRoutes={() => setRoutesOn((v) => !v)}
          shown={shown}
          spot={spot}
          hover={hover}
          onHover={setHover}
          onPick={setActive}
        />
      </div>
    </section>
  );
}
