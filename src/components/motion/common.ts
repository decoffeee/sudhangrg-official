import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { idle } from "./idle";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const EASE = "power4.out";

/** The reader has asked for less motion; pages then show everything at rest. */
export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Scroll-driven motion shared by every page: text reveals, parallax layers,
 * brush strokes and card rails. Each function reads the hooks (`data-*`
 * attributes) off the DOM, so a page mounts them once inside a gsap.context.
 */

/* ------------------------------------------------------- text reveals */
export function reveals() {
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    const kind = el.dataset.reveal ?? "lines";
    const delay = parseFloat(el.dataset.revealDelay ?? "0");
    const trigger = { trigger: el, start: "top 88%", once: true } as const;

    if (kind === "fade") {
      gsap.from(el, { autoAlpha: 0, y: 28, duration: 1.1, delay, ease: "power3.out", scrollTrigger: trigger });
      return;
    }

    const mode = kind === "chars" ? "chars" : kind === "words" ? "words" : "lines";
    const type = mode === "lines" ? "lines" : mode === "words" ? "lines,words" : "lines,words,chars";

    SplitText.create(el, {
      type,
      mask: "lines",
      autoSplit: true,
      linesClass: "split-line",
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        const targets = mode === "chars" ? self.chars : mode === "words" ? self.words : self.lines;
        // Re-splits after a resize should not replay the entrance.
        if (el.dataset.revealed) return gsap.set(targets, { yPercent: 0 });
        return gsap.from(targets, {
          yPercent: 110,
          duration: mode === "chars" ? 1 : 1.25,
          ease: EASE,
          delay,
          stagger: mode === "lines" ? 0.1 : mode === "words" ? 0.045 : 0.022,
          scrollTrigger: trigger,
          onComplete: () => {
            el.dataset.revealed = "1";
          },
        });
      },
    });
  });
}

/* ------------------------------------------------------------ parallax */
/**
 * `data-parallax="N"`: moves the element by ±N% of its height across the
 * scroll of its `[data-parallax-root]`. Positive lags behind the page (far
 * away), negative runs ahead of it (close to the viewer).
 * `data-parallax-scale` enlarges the layer so the travel never shows an edge
 * (applied here, not in CSS, because GSAP folds the `scale` property into
 * its own transform).
 */
export function parallax() {
  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const amount = parseFloat(el.dataset.parallax ?? "8");
    const scale = parseFloat(el.dataset.parallaxScale ?? "1");
    const root = el.closest<HTMLElement>("[data-parallax-root]") ?? el.parentElement ?? el;
    gsap.fromTo(
      el,
      { yPercent: -amount, scale },
      {
        yPercent: amount,
        scale,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}

/* ------------------------------------------------------------- brushes */
/**
 * Paints a stroke in by sliding its soft-edged reveal box along the stroke
 * while the artwork inside slides back by the same distance (see Brush.tsx).
 * Both are percent translates of the elements' own widths, so the sweep is
 * compositor-only and independent of the viewport scale.
 */
export function brushes(trigger: "load" | "scroll") {
  document.querySelectorAll<HTMLElement>(`[data-brush][data-brush-trigger="${trigger}"]`).forEach((brush) => {
    const onLoad = trigger === "load";
    const root = brush.closest<HTMLElement>("[data-brush-root]") ?? brush;
    const reveal = brush.querySelector<HTMLElement>("[data-brush-reveal]");
    const art = brush.querySelector<HTMLElement>("[data-brush-art]");
    if (!reveal || !art) return;

    // On load the stroke paints itself in; further down it is tied to the
    // scroll, so the paint edge advances (and retreats) with the reader
    // instead of finishing in one go before they arrive.
    gsap
      .timeline(
        onLoad
          ? {
              delay: 0.4,
              defaults: { duration: 1.8, ease: "power2.inOut" },
              onComplete: () => brush.classList.add("painted"),
            }
          : {
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: root,
                start: "top 55%",
                end: "bottom bottom",
                scrub: 0.6,
                // Drop the mask only while fully painted; scrolling back up needs it again.
                onUpdate: (self) => brush.classList.toggle("painted", self.progress >= 1),
              },
            },
      )
      .fromTo(reveal, { xPercent: parseFloat(reveal.dataset.brushReveal ?? "0") }, { xPercent: 0 }, 0)
      .fromTo(art, { xPercent: parseFloat(art.dataset.brushArt ?? "0") }, { xPercent: 0 }, 0);
    // The start position is applied above (fromTo renders immediately), so the
    // stroke can be shown without flashing its painted state.
    brush.classList.add("armed");

    if (!onLoad) {
      gsap.fromTo(
        root,
        { yPercent: -2.5 },
        { yPercent: 2.5, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }
  });
}

/* --------------------------------------------------------- card tracks */
export function tracks() {
  document.querySelectorAll<HTMLElement>("[data-track]").forEach((track) => {
    const cards = track.querySelectorAll("[data-card]");
    gsap.from(cards, {
      y: 90,
      autoAlpha: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: track, start: "top 82%", once: true },
    });

    const inner = track.querySelector("[data-track-inner]");
    if (inner) {
      gsap.to(inner, {
        x: () => -Math.min(180, window.innerWidth * 0.09),
        ease: "none",
        scrollTrigger: { trigger: track, start: "top bottom", end: "bottom top", scrub: true },
      });
    }
  });
}

/* -------------------------------------------------------------- images */
/**
 * Fetches and decodes the below-the-fold photos one at a time, in idle
 * periods, once the hero has entered. Left lazy, each would start loading
 * only as it neared the viewport and land (and decode) mid-scroll.
 */
export async function warmImages(alive: () => boolean) {
  for (const img of document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')) {
    await idle();
    if (!alive()) return;
    img.loading = "eager";
    await img.decode().catch(() => {});
  }
}

