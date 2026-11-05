import { gorkhaPath } from "@/data/gorkha-path";
import { GORKHA_BOX } from "@/lib/geo";

type Props = {
  className?: string;
  /** Faint neighbouring districts behind the outline (off: the district alone). */
  context?: boolean;
  children?: React.ReactNode;
  /** Stroke the outline so it can draw itself in (data-outline). */
  outlineClass?: string;
  fillClass?: string;
};

/**
 * The district outline in map units, cropped to Gorkha. Children are drawn
 * in the same units, so `toMap(lat, lon)` positions them.
 */
export default function DistrictSvg({ className, context = false, children, outlineClass, fillClass }: Props) {
  const { x, y, w, h } = GORKHA_BOX;
  return (
    <svg className={className} viewBox={`${x} ${y} ${w} ${h}`} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      {context && <image href="/svg/nepal-map.svg" x="0" y="0" width="1728" height="2529" opacity="0.22" />}
      <path d={gorkhaPath} className={fillClass} fill="rgba(230, 68, 70, 0.14)" />
      <path d={gorkhaPath} className={outlineClass} fill="none" stroke="var(--red)" strokeWidth="2.5" strokeLinejoin="round" data-outline pathLength={1} />
      {children}
    </svg>
  );
}
