const STORE_CDN = "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps";

export const headerArt = (appid: number) => `${STORE_CDN}/${appid}/header.jpg`;
export const capsuleArt = (appid: number) => `${STORE_CDN}/${appid}/capsule_231x87.jpg`;
export const storeUrl = (appid: number) => `https://store.steampowered.com/app/${appid}/`;
export const playUrl = (appid: number) => `steam://run/${appid}`;
