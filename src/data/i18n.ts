import * as en from "./content";
import * as ne from "./content.ne";

export type Lang = "en" | "ne";

/** Home page path per language; the switcher links between these. */
export const homePath: Record<Lang, string> = { en: "/", ne: "/ne" };

/** How each language names itself in the switcher. */
export const langNames: Record<Lang, { short: string; long: string }> = {
  en: { short: "EN", long: "English" },
  ne: { short: "ने", long: "नेपाली" },
};

const pick = (m: typeof en | typeof ne) => ({
  site: m.site,
  nav: m.nav,
  hero: m.hero,
  martyrs: m.martyrs,
  about: m.about,
  works: { ...m.works, cards: m.works.cards as en.Card[] },
  manifesto: { ...m.manifesto, projects: m.manifesto.projects as en.ManifestoProject[] },
  projectKinds: m.projectKinds,
  projectStatuses: m.projectStatuses,
  news: { ...m.news, cards: m.news.cards as en.Card[] },
  contact: m.contact,
  footer: m.footer,
  ui: m.ui,
});

export type Content = ReturnType<typeof pick>;

const content: Record<Lang, Content> = { en: pick(en), ne: pick(ne) };

/** All home page copy in one language. */
export function getContent(lang: Lang = "en"): Content {
  return content[lang];
}
