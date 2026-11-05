"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { nav } from "@/data/content";
import s from "./Header.module.css";

gsap.registerPlugin(ScrollTrigger);

type Item = { label: string; href: string };

type Props = {
  /** Nav items; in-page (`#…`) ones get section tracking. */
  items?: Item[];
  /** Where the brand links to. */
  home?: string;
  /** The red part of the brand. */
  accent?: string;
  /** The faint word in the centre of the bar. */
  center?: string;
  /** Two lines under the mobile menu. */
  foot?: [string, string];
  /** Plays the home page's entrance (elements start hidden). */
  intro?: boolean;
};

export default function Header({
  items = nav,
  home = "#home",
  accent = "Official Portfolio",
  center = "Portfolio",
  foot = ["Home Minister · Nepal", "Member of Parliament · Gorkha"],
  intro = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(items[0]?.href ?? "");
  const introAttrs = intro ? { "data-hero-intro": "", "data-intro": "" } : {};

  // Compact dark bar once past the hero; hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate(self) {
        const y = self.scroll();
        el.classList.toggle(s.scrolled, y > 80);
        el.classList.toggle(s.hidden, y > 480 && self.direction === 1 && !open);
      },
    });
    const sections = items
      .filter((item) => item.href.startsWith("#") && document.querySelector(item.href))
      .map((item) =>
        ScrollTrigger.create({
          trigger: item.href,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => self.isActive && setActive(item.href),
        }),
      );
    return () => {
      st.kill();
      sections.forEach((t) => t.kill());
    };
  }, [open, items]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  const links = items.map((item) => (
    <li key={item.href}>
      <a href={item.href} aria-current={active === item.href ? "true" : undefined} onClick={() => setOpen(false)}>
        {item.label}
      </a>
    </li>
  ));

  return (
    <header ref={ref} className={`${s.header} ${open ? s.open : ""}`}>
      <div className={s.inner}>
        <a href={home} className={s.brand} {...introAttrs} aria-label={`Sudhan Gurung — ${accent}`}>
          <span>Sudhan Gurung</span>
          <span className={s.slash} aria-hidden="true">
            /
          </span>
          <span className={s.accent}>{accent}</span>
        </a>
        <span className={s.center} aria-hidden="true" {...introAttrs}>
          {center}
        </span>
        <nav className={s.nav} aria-label="Primary">
          <ul>
            {items.map((item) => (
              <li key={item.href} {...introAttrs}>
                <a href={item.href} aria-current={active === item.href ? "true" : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className={s.burger}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          {...introAttrs}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <div id="mobile-menu" className={`${s.menu} ${open ? s.menuOpen : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          <ul>{links}</ul>
        </nav>
        <p className={s.menuFoot}>
          {foot[0]}
          <br />
          {foot[1]}
        </p>
      </div>
    </header>
  );
}
