"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import DistrictSvg from "./DistrictSvg";
import SectionHead from "./SectionHead";
import ElevationProfile from "./ElevationProfile";
import Terrain from "./Terrain";
import { routes, sections, type Route } from "@/data/visit";
import { linePoints, toMap } from "@/lib/geo";
import { reducedMotion } from "../motion/common";
import s from "./Routes.module.css";

const { facts: F } = sections.routes;

/** The chosen route's line on the district, with the others faint behind it and its first, last and highest stages named. */
function RouteMap({ route }: { route: Route }) {
  const named = (i: number) => i === 0 || i === route.stops.length - 1 || route.stops[i].alt === route.maxAlt;
  return (
    <DistrictSvg className={s.map} fillClass={s.mapFill}>
      <Terrain tone="dark" labels={false} />
      {routes
        .filter((r) => r.id !== route.id)
        .map((r) => (
          <polyline key={r.id} points={linePoints(r.stops)} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="3" strokeLinejoin="round" />
        ))}
      <polyline
        key={route.id}
        data-map-line
        pathLength={1}
        points={linePoints(route.stops)}
        fill="none"
        stroke={route.color}
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
        className={s.mapLine}
      />
      {route.stops.map((st, i) => {
        const p = toMap(st.lat, st.lon);
        return (
          <g key={st.name + i}>
            <circle cx={p.x} cy={p.y} r={named(i) ? 9 : 5} fill={named(i) ? "#fff" : route.color} stroke={route.color} strokeWidth="3" />
            {named(i) && (
              <text x={p.x + 16} y={p.y + 6} className={s.mapLabel}>
                {st.name}
              </text>
            )}
          </g>
        );
      })}
    </DistrictSvg>
  );
}

/**
 * Routes & treks: a tab per route; the chosen one shows its facts, its
 * elevation profile and map line drawing themselves, and its stages.
 */
export default function Routes() {
  const [id, setId] = useState(routes[0]?.id);
  const panel = useRef<HTMLDivElement>(null);
  const route = routes.find((r) => r.id === id) ?? routes[0];

  // Each change of route replays the panel's entrance.
  useEffect(() => {
    const el = panel.current;
    if (!el || !route || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-profile-line], [data-map-line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" });
      gsap.from("[data-profile-stop]", { autoAlpha: 0, duration: 0.4, stagger: 1.2 / Math.max(1, route.stops.length), delay: 0.2 });
      gsap.from("[data-stage]", { x: -12, autoAlpha: 0, duration: 0.5, stagger: 0.04, ease: "power3.out" });
      gsap.from("[data-route-facts] > *", { y: 14, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: "power3.out" });
    }, el);
    return () => ctx.revert();
  }, [route]);

  if (!route) return null;

  const facts: [string, string | undefined][] = [
    [F.days, route.days],
    [F.distance, route.distance],
    [F.maxAlt, `${route.maxAlt.toLocaleString("en-US")} m`],
    [F.grade, route.grade],
    [F.season, route.season],
  ];

  return (
    <section id="routes" className={s.routes} aria-labelledby="routes-heading">
      <SectionHead id="routes-heading" eyebrow={sections.routes.eyebrow} heading={sections.routes.heading} dark />

      <div className={s.tabs} role="tablist" aria-label="Routes">
        {routes.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            id={`route-tab-${r.id}`}
            aria-selected={r.id === route.id}
            aria-controls="route-panel"
            className={s.tab}
            style={{ "--c": r.color } as React.CSSProperties}
            onClick={() => setId(r.id)}
          >
            <span className={s.tabName}>{r.name}</span>
            <span className={s.tabMeta}>
              {r.days} · {r.maxAlt.toLocaleString("en-US")} m
            </span>
          </button>
        ))}
      </div>

      <div ref={panel} id="route-panel" role="tabpanel" aria-labelledby={`route-tab-${route.id}`} className={s.panel}>
        <div className={s.left}>
          <div className={s.intro}>
            <h3 className={s.name}>{route.name}</h3>
            <p className={s.tagline}>{route.tagline}</p>
            <p className={s.summary}>{route.summary}</p>
          </div>
          <dl className={s.facts} data-route-facts>
            {facts.map(
              ([dt, dd]) =>
                dd && (
                  <div key={dt}>
                    <dt>{dt}</dt>
                    <dd>{dd}</dd>
                  </div>
                ),
            )}
            <div className={s.wide}>
              <dt>{F.permits}</dt>
              <dd>{route.permits.join(" · ")}</dd>
            </div>
          </dl>
          <ElevationProfile route={route} />
          <ol className={s.stages}>
            {route.stops.map((st, i) => (
              <li key={st.name + i} className={s.stage} data-stage>
                <span className={s.stageDay}>{st.day !== undefined ? `Day ${st.day}` : ""}</span>
                <span className={s.stageName}>{st.name}</span>
                <span className={s.stageAlt}>{st.alt.toLocaleString("en-US")} m</span>
                {st.note && <span className={s.stageNote}>{st.note}</span>}
              </li>
            ))}
          </ol>
        </div>

        <div className={s.mapWrap}>
          <RouteMap route={route} />
        </div>
      </div>
    </section>
  );
}
