import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Martyrs from "@/components/Martyrs";
import About from "@/components/About";
import Works from "@/components/Works";
import News from "@/components/News";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PageMotion from "@/components/motion/PageMotion";
import Loader from "@/components/motion/Loader";
import { getContent, homePath, type Lang } from "@/data/i18n";

/** The home page in either language; app/(en)/page.tsx and app/(ne)/ne/page.tsx render it. */
const jsonLd = (lang: Lang) => {
  const { site } = getContent(lang);
  const url = `${site.url}${homePath[lang] === "/" ? "" : homePath[lang]}`;
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: "Sudhan Gurung",
      givenName: "Sudhan",
      familyName: "Gurung",
      jobTitle: "Home Minister of Nepal",
      description: site.description,
      url: site.url,
      image: `${site.url}/images/person-front.webp`,
      nationality: { "@type": "Country", name: "Nepal" },
      worksFor: {
        "@type": "GovernmentOrganization",
        name: "Ministry of Home Affairs, Government of Nepal",
        address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
      },
      hasOccupation: [
        { "@type": "Occupation", name: "Home Minister" },
        { "@type": "Occupation", name: "Member of Parliament", description: "Gorkha" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name} — ${getContent(lang).ui.accent}`,
      inLanguage: ["en", "ne"],
      about: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${url}/#page`,
      url,
      inLanguage: lang,
      name: site.title,
      description: site.description,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
    },
  ],
  };
};

export default function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />
      <Loader lang={lang} />
      <Header lang={lang} switcher />
      <main id="main">
        <Hero lang={lang} />
        <Martyrs lang={lang} />
        <About lang={lang} />
        <Works lang={lang} />
        <News lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <PageMotion />
    </>
  );
}
