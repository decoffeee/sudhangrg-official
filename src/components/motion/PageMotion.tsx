"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { loaderState } from "./loader-state";
import { EASE, brushes, parallax, reveals, tracks } from "./common";
import { useMotion } from "./useMotion";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ---------------------------------------------------------------- hero */
function hero() {
  const root = document.querySelector<HTMLElement>("[data-hero]");
  if (!root) return;
  const name = root.querySelector<HTMLElement>("[data-hero-name]");

  // Starts as the loader dissolves. The cut-out is already in place (the
  // loader showed it in exactly this spot), so it does not move; everything
  // else builds around it, with the back photo fading up from black.
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (name) {
    const split = SplitText.create(name, { type: "words,chars", mask: "words" });
    tl.from(split.chars, { yPercent: 115, duration: 1.3, stagger: 0.055, ease: EASE }, 0.2);
  }

  // The back layer rests at 1.1× so its scroll lag never exposes an edge. It
  // only fades: the scene contains the same people as the cut-out, so any
  // scale or drift would read as the figure moving.
  gsap.set("[data-hero-back]", { scale: 1.1 });
  tl.fromTo("[data-hero-back]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 2, ease: "power2.inOut" }, 0.5)
    .from("[data-hero-brush]", { autoAlpha: 0, duration: 0.8 }, 0.7)
    .from("[data-hero-shade]", { autoAlpha: 0, duration: 1.4 }, 0.8)
    .from("[data-hero-sub]", { x: 24, autoAlpha: 0, duration: 0.9 }, 1.1)
    .from("[data-hero-title] > * > *", { yPercent: 120, duration: 1, stagger: 0.09, ease: EASE }, 1)
    .from("[data-hero-intro]", { y: -14, autoAlpha: 0, duration: 0.8, stagger: 0.05 }, 0.8);

  // Everything above has its "from" state applied; now the wrappers may show.
  gsap.set("[data-intro]", { visibility: "visible" });

  // Depth on scroll-out: the further back a layer sits, the more it lags.
  // The front cutout scrolls with the page so it stays planted on the hero's
  // bottom edge.
  gsap
    .timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } })
    .to("[data-hero-back]", { yPercent: 14, ease: "none" }, 0)
    .to("[data-hero-brush]", { yPercent: 6, ease: "none" }, 0)
    .to(name, { yPercent: 30, ease: "none" }, 0)
    .to("[data-hero-title]", { yPercent: -40, autoAlpha: 0, ease: "none" }, 0);
}

/* ----------------------------------------------------------------- map */
// The 2D map behind the works rail; the 3D Gorkha stage animates itself
// (GorkhaMap.tsx).
function map() {
  const el = document.querySelector<HTMLElement>("[data-map]");
  if (el) {
    const root = el.parentElement ?? el;
    gsap.fromTo(
      el,
      { yPercent: -4 },
      { yPercent: 4, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
    );
  }

  gsap.from("[data-project-item]", {
    x: -14,
    autoAlpha: 0,
    stagger: 0.06,
    duration: 0.6,
    ease: "power3.out",
    scrollTrigger: { trigger: "[data-manifesto]", start: "top 60%", once: true },
  });
}

/** Resolves once the hero's images are decoded (or after a short grace period). */
function heroImagesReady() {
  const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("[data-hero] img"));
  const decoded = Promise.all(imgs.map((img) => img.decode().catch(() => undefined)));
  return Promise.race([decoded, new Promise((r) => setTimeout(r, 2000))]);
}

/** The home page's motion. The entrance waits for the intro curtain and for the hero's photos, so a decode never lands mid-tween. */
export default function PageMotion() {
  useMotion({
    scroll: () => {
      reveals();
      parallax();
      brushes("scroll");
      tracks();
      map();
    },
    entrance: () => {
      hero();
      brushes("load");
    },
    ready: () => Promise.all([heroImagesReady(), loaderState.ready()]),
    // The clock starts once the loader is out of the way (it may wait on a click).
    arm: (start) => loaderState.onDone(start),
  });
  return null;
}
