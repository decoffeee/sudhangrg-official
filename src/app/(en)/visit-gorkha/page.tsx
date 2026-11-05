import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitHero from "@/components/visit/VisitHero";
import Intro from "@/components/visit/Intro";
import Atlas from "@/components/visit/Atlas";
import Spots from "@/components/visit/Spots";
import Hidden from "@/components/visit/Hidden";
import Experiences from "@/components/visit/Experiences";
import Routes from "@/components/visit/Routes";
import Videos from "@/components/visit/Videos";
import People from "@/components/visit/People";
import GetThere from "@/components/visit/GetThere";
import Plan from "@/components/visit/Plan";
import VisitMotion from "@/components/visit/VisitMotion";
import { site } from "@/data/content";
import { header, hero, meta, nav, places } from "@/data/visit";

const url = `${site.url}/visit-gorkha`;

export const metadata: Metadata = {
  title: { absolute: meta.title },
  description: meta.description,
  alternates: { canonical: "/visit-gorkha" },
  keywords: ["Visit Gorkha", "Gorkha tourism", "Manaslu Circuit", "Tsum Valley", "Manakamana", "Gorkha Durbar", "Barpak", "Nepal travel"],
  openGraph: {
    type: "website",
    url,
    title: meta.title,
    description: meta.description,
    images: [{ url: hero.image, width: 1600, height: 1000, alt: meta.ogAlt }],
  },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  "@id": `${url}#destination`,
  name: "Gorkha District",
  description: meta.description,
  url,
  touristType: ["Trekkers", "Pilgrims", "Heritage travellers", "Culture travellers"],
  geo: { "@type": "GeoCoordinates", latitude: meta.geo.lat, longitude: meta.geo.lon },
  containedInPlace: { "@type": "AdministrativeArea", name: "Gandaki Province, Nepal" },
  includesAttraction: places.map((x) => ({
    "@type": "TouristAttraction",
    name: x.name,
    description: x.description,
    geo: { "@type": "GeoCoordinates", latitude: x.lat, longitude: x.lon, elevation: x.elevation },
  })),
  isPartOf: { "@id": `${site.url}/#website` },
};

export default function VisitGorkhaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header items={nav} home="/" accent={header.accent} center={header.center} foot={header.foot} />
      <main id="main">
        <VisitHero />
        <Intro />
        <Atlas />
        <Spots />
        <Hidden />
        <Experiences />
        <Routes />
        <Videos />
        <People />
        <GetThere />
        <Plan />
      </main>
      <Footer base="/" top="#top" />
      <VisitMotion />
    </>
  );
}
