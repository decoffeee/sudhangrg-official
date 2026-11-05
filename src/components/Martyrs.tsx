import Image from "next/image";
import { getContent, type Lang } from "@/data/i18n";
import s from "./Martyrs.module.css";

export default function Martyrs({ lang = "en" }: { lang?: Lang }) {
  const { martyrs } = getContent(lang);
  return (
    <section className={s.martyrs} aria-labelledby="martyrs-heading" data-parallax-root>
      {/* The faces sit far behind the words: light, and lagging the page. */}
      <div className={s.back} aria-hidden="true">
        <div className={s.backInner} data-parallax="9" data-parallax-scale="1.04">
          <Image src="/images/genz.webp" alt="" fill sizes="(max-width: 1023px) 92vw, 50vw" className={s.backImg} />
        </div>
      </div>
      <h2 id="martyrs-heading" className={s.title} data-reveal="words">
        {martyrs.lines[0]}
        <br />
        {martyrs.lines[1]}
      </h2>
      <p className={s.date} data-reveal="fade" data-reveal-delay="0.5">
        {martyrs.date}
      </p>
    </section>
  );
}
