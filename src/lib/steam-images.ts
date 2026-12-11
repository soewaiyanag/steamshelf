import type { GameArtSet } from "./types";

const STORE_CDN = "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps";

export const headerArt = (appid: number) => `${STORE_CDN}/${appid}/header.jpg`;
export const capsuleArt = (appid: number) => `${STORE_CDN}/${appid}/capsule_231x87.jpg`;
export const storeUrl = (appid: number) => `https://store.steampowered.com/app/${appid}/`;
export const playUrl = (appid: number) => `steam://run/${appid}`;

/** Classic CDN paths: right for older apps, a fallback when the store's item service didn't answer. */
export function classicArt(appid: number): GameArtSet {
  return {
    cover: `${STORE_CDN}/${appid}/library_600x900.jpg`,
    hero: `${STORE_CDN}/${appid}/library_hero.jpg`,
    header: headerArt(appid),
    capsule: capsuleArt(appid),
    logo: `${STORE_CDN}/${appid}/logo.png`,
  };
}
