import type { Metadata, Viewport } from "next";
import { Anton_SC, Archivo, Archivo_Black, Noto_Sans_Devanagari } from "next/font/google";
import "lenis/dist/lenis.css";
import "@/app/globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { getContent, homePath, type Lang } from "@/data/i18n";

/*
 * The <html> shell shared by the two root layouts: app/(en) and app/(ne).
 * Each language is its own root layout so the server renders the right
 * `lang` attribute (which also switches the Devanagari font stacks and
 * tracking in globals.css).
 */

const anton = Anton_SC({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const archivoBlack = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-archivo-black", display: "swap" });
const archivo = Archivo({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-archivo", display: "swap" });
// Variable weight, so headings, body and the display name all draw from one file.
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", display: "swap" });

export function rootMetadata(lang: Lang): Metadata {
  const { site } = getContent(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: site.title, template: `%s | ${site.name}` },
    description: site.description,
    keywords: site.keywords,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    alternates: {
      canonical: homePath[lang],
      languages: { en: homePath.en, ne: homePath.ne, "x-default": homePath.en },
    },
    openGraph: {
      type: "profile",
      locale: site.locale,
      alternateLocale: lang === "en" ? "ne_NP" : "en_US",
      url: `${site.url}${homePath[lang] === "/" ? "" : homePath[lang]}`,
      siteName: `${site.name} — ${getContent(lang).ui.accent}`,
      title: site.title,
      description: site.description,
      firstName: "Sudhan",
      lastName: "Gurung",
    },
    twitter: { card: "summary_large_image", title: site.title, description: site.description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    category: "government",
  };
}

export const viewport: Viewport = {
  themeColor: "#0b1227",
  width: "device-width",
  initialScale: 1,
};

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  // suppressHydrationWarning: the inline script in <head> adds the `js` class before React hydrates.
  return (
    <html
      lang={lang}
      className={`${anton.variable} ${archivoBlack.variable} ${archivo.variable} ${deva.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Stack+Sans+Headline:wght@600;700&family=Stack+Sans+Text:wght@600&display=swap"
          rel="stylesheet"
        />
        {/* Flags that JS is running so motion-hidden elements only hide when they
            will be animated in. The home pages always open at the top: scroll
            restoration must be switched off before the browser applies it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');if(/^\\/(ne\\/?)?$/.test(location.pathname))history.scrollRestoration='manual'",
          }}
        />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
