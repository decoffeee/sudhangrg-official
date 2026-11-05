"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { EASE, brushes, parallax, reveals, tracks } from "../motion/common";
import { useMotion } from "../motion/useMotion";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ---------------------------------------------------------------- hero */
/** The photo settles from a slow zoom while the lockup rises into it. */
function hero() {
  const root = document.querySelector<HTMLElement>("[data-vhero]");
  if (!root) return;
  const name = root.querySelector<HTMLElement>("[data-vhero-name]");

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.fromTo("[data-vhero-back]", { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: 4.5, ease: "power2.out" }, 0);
  if (name) {
    const split = SplitText.create(name, { type: "words,chars", mask: "words" });
    tl.from(split.chars, { yPercent: 115, duration: 1.2, stagger: 0.05, ease: EASE }, 0.6);
  }
  tl.from("[data-vhero-sub]", { y: 12, autoAlpha: 0, duration: 0.8 }, 0.9)
    .from("[data-vhero-title] > * > *", { yPercent: 120, duration: 1, stagger: 0.09, ease: EASE }, 1.2)
    .from("[data-vhero-aside] > *", { y: -10, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 1.4)
    .from("[data-hero-intro]", { y: -14, autoAlpha: 0, duration: 0.8, stagger: 0.05 }, 0.7);
  gsap.set("[data-intro]", { visibility: "visible" });

  // Scroll-out depth: the photo lags, the lockup leaves first.
  gsap
    .timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } })
    .to("[data-vhero-back]", { yPercent: 18, ease: "none" }, 0)
    .to("[data-vhero-lockup]", { yPercent: -50, autoAlpha: 0, ease: "none" }, 0);
}

/* ------------------------------------------------------------- promise */
/** The second line of the promise cycles: one slides out upward as the next rises in. */
function promise() {
  const lines = gsap.utils.toArray<HTMLElement>("[data-promise]");
  if (lines.length < 2) return;
  const HOLD = 2.6;
  const tl = gsap.timeline({ repeat: -1, delay: 2.4 });
  lines.forEach((line, i) => {
    const next = lines[(i + 1) % lines.length];
    tl.add(() => {
      line.setAttribute("aria-hidden", "false");
      next.setAttribute("aria-hidden", "false");
    }, `+=${HOLD}`)
      .to(line, { yPercent: -110, duration: 0.8, ease: "power3.in" })
      .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: EASE }, "<0.35")
      .add(() => {
        line.setAttribute("aria-hidden", "true");
        gsap.set(line, { yPercent: 110 });
      });
  });
}

/* -------------------------------------------------------------- stats */
function counters() {
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const target = parseFloat(el.dataset.count ?? "0");
    const decimals = (el.dataset.count ?? "").split(".")[1]?.length ?? 0;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      onUpdate() {
        el.textContent = obj.v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      },
    });
  });
}

/* --------------------------------------------------------------- grid */
/** Tiles of a grid rise in a stagger as the grid enters. */
function tiles() {
  document.querySelectorAll<HTMLElement>("[data-tiles]").forEach((grid) => {
    gsap.from(grid.querySelectorAll("[data-tile]"), {
      y: 60,
      autoAlpha: 0,
      duration: 1.1,
      stagger: { each: 0.08, from: "start" },
      ease: "power3.out",
      scrollTrigger: { trigger: grid, start: "top 80%", once: true },
    });
  });
}

/** The Visit Gorkha page's motion: the shared scroll set plus the hero, the promise line, counters and tile grids. */
export default function VisitMotion() {
  useMotion({
    scroll: () => {
      reveals();
      parallax();
      brushes("scroll");
      tracks();
      counters();
      tiles();
    },
    entrance: () => {
      hero();
      brushes("load");
      promise();
    },
    warmAfterMs: 2400,
  });
  return null;
}
