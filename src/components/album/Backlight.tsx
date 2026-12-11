import { classicArt } from "@/lib/steam-images";
import type { GameArtSet } from "@/lib/types";

/** The art behind a section: one game's hero, blurred into the dark. */
export function Backlight({ art, appid }: { art?: GameArtSet; appid: number }) {
  const classic = classicArt(appid);
  const src = art?.hero ?? classic.hero;
  return (
    <div className="backlight" aria-hidden="true">
      {src && <img src={src} alt="" loading="lazy" decoding="async" className="backlight-img" />}
    </div>
  );
}
