import Image from "next/image";
import Brush from "./Brush";
import { getContent, type Lang } from "@/data/i18n";
import s from "./Hero.module.css";

export default function Hero({ lang = "en" }: { lang?: Lang }) {
  const { hero, ui } = getContent(lang);
  return (
    <section id="home" className={s.hero} data-hero aria-label={ui.intro}>
      <div className={`${s.layer} ${s.back}`}>
        <div className={s.inner} data-hero-back data-intro>
          <Image src="/images/hero-back.webp" alt="" fill priority sizes="100vw" className={s.backImg} />
          {/* Inside the moving layer so photo and overlay are one raster and can never disagree for a frame. */}
          <div className={s.dim} aria-hidden="true" />
        </div>
      </div>

      <Brush variant="a" className={s.brush} rotate={50.49} opacity={0.3} from="start" trigger="load" data-hero-brush />

      <div className={s.shadeTop} aria-hidden="true" />

      <h1 className={s.name}>
        <span className={s.sudhan} lang="en" data-hero-name data-intro>
          {hero.mark.big}
        </span>
        <span className={s.gurung} data-hero-sub data-intro>
          {hero.mark.small}
        </span>
      </h1>

      <div className={`${s.layer} ${s.front}`}>
        <div className={s.inner} data-hero-front data-intro>
          <Image src={hero.front} alt={hero.imageAlt} fill priority sizes="110vw" className={s.frontImg} />
        </div>
      </div>

      <div className={s.shadeBottom} aria-hidden="true" data-hero-shade data-intro />

      <p className={s.role} data-hero-title data-intro>
        <span className={s.roleHome}>
          <span>{hero.roles[0]}</span>
        </span>
        <span className={s.roleMinister}>
          <span>{hero.roles[1]}</span>
        </span>
        <span className={s.roleNepal}>
          <span>{hero.roles[2]}</span>
        </span>
        <span className={s.roleSmall}>
          <span>
            {hero.roleNote[0]}
            <br />
            {hero.roleNote[1]}
            <br />
            {hero.roleNote[2]}
          </span>
        </span>
      </p>
    </section>
  );
}
