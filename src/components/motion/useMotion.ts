import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reducedMotion, warmImages } from "./common";

gsap.registerPlugin(ScrollTrigger);

type Options = {
  /** Scroll-driven motion; mounted once the fonts are in, so measurements hold. */
  scroll: () => void;
  /** The page's entrance; mounted once `ready` resolves. */
  entrance: () => void;
  /** Resolves when the entrance may begin. Default: at once. */
  ready?: () => Promise<unknown>;
  /**
   * Starts the safety clock, which shows the content unanimated if the
   * entrance never runs. Default: at mount. Returns a cleanup.
   */
  arm?: (start: () => void) => () => void;
  safetyMs?: number;
  /** Delay after the entrance before below-the-fold images are warmed. */
  warmAfterMs?: number;
};

const now = (start: () => void) => {
  start();
  return () => {};
};

/**
 * Mounts a page's GSAP motion in one context and takes it down on unmount.
 * Under reduced motion it only drops the `js` class, so everything the CSS
 * hides for an entrance shows at rest.
 */
export function useMotion({ scroll, entrance, ready = () => Promise.resolve(), arm = now, safetyMs = 7000, warmAfterMs = 2600 }: Options) {
  useEffect(() => {
    const html = document.documentElement;
    if (reducedMotion()) {
      html.classList.remove("js");
      return;
    }

    let ctx: gsap.Context | undefined;
    let dead = false;
    let entered = false;
    let safety = 0;
    let warm = 0;
    const disarm = arm(() => {
      safety = window.setTimeout(() => {
        if (!entered) html.classList.remove("js");
      }, safetyMs);
    });

    const fontsReady = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
    fontsReady.then(() => {
      if (dead || ctx) return;
      ctx = gsap.context(scroll);
      ScrollTrigger.refresh();
      ready().then(() => {
        if (dead || !ctx) return;
        entered = true;
        ctx.add(entrance);
        // After the entrance, which owns the main thread until then.
        warm = window.setTimeout(() => warmImages(() => !dead), warmAfterMs);
      });
    });

    return () => {
      dead = true;
      disarm();
      clearTimeout(safety);
      clearTimeout(warm);
      ctx?.revert();
    };
    // Mount once: the callbacks read the DOM, not props.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
