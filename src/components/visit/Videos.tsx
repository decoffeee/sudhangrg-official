"use client";

import { useState } from "react";
import { Play } from "@phosphor-icons/react/dist/ssr";
import SectionHead from "./SectionHead";
import { sections, videos } from "@/data/visit";
import s from "./Videos.module.css";

/**
 * Popular videos. A thumbnail from YouTube's image CDN until pressed; then
 * the privacy-enhanced embed autoplays. The first video is the feature.
 */
export default function Videos() {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <section id="videos" className={s.videos} aria-labelledby="videos-heading">
      <SectionHead id="videos-heading" eyebrow={sections.videos.eyebrow} heading={sections.videos.heading} note={sections.videos.note} />
      <ul className={s.grid} data-tiles>
        {videos.map((v, i) => (
          <li key={v.id} className={`${s.item} ${i === 0 ? s.feature : ""}`} data-tile>
            <div className={s.frame}>
              {playing === v.id ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`}
                  title={v.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className={s.iframe}
                />
              ) : (
                <button type="button" className={s.poster} onClick={() => setPlaying(v.id)} aria-label={`Play: ${v.title}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/${i === 0 ? "maxresdefault" : "hqdefault"}.jpg`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={s.thumb}
                  />
                  <span className={s.shade} aria-hidden="true" />
                  <span className={s.play} aria-hidden="true">
                    <Play weight="fill" />
                  </span>
                </button>
              )}
            </div>
            <p className={s.topic}>{v.topic}</p>
            <h3 className={s.title}>{v.title}</h3>
            <p className={s.channel}>{v.channel}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
