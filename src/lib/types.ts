export type PlatformMinutes = {
  windows: number;
  mac: number;
  linux: number;
  deck: number;
};

export type Game = {
  appid: number;
  name: string;
  /** Lifetime playtime in minutes. */
  minutes: number;
  /** Playtime in the last two weeks, in minutes. */
  minutes2w: number;
  /** Unix seconds, or null when Steam has no record. */
  lastPlayed: number | null;
  /** Hash for the small community icon, when Steam provides one. */
  icon: string | null;
  platform: PlatformMinutes;
  /** Steam says the game exposes community stats (achievements). */
  hasStats: boolean;
};

export type Profile = {
  steamid: string;
  name: string;
  avatar: string | null;
  profileUrl: string | null;
  createdAt: number | null;
};

export type Tier = "none" | "tried" | "played" | "hooked" | "obsessed";

/** appid -> Steam store genre names */
export type GenreMap = Record<number, string[]>;

export type Achievement = {
  appid: number;
  gameName: string;
  apiName: string;
  name: string;
  description: string;
  icon: string | null;
  unlockedAt: number;
  /** Share of all players who unlocked it, 0-100. */
  globalPct: number | null;
};

export type AchievementSet = {
  appid: number;
  name: string;
  total: number;
  unlocked: number;
  lastUnlock: number | null;
};

export type TrophyData = {
  sets: AchievementSet[];
  unlocked: Achievement[];
  /** How many games were checked for achievements. */
  scanned: number;
};

export type AlbumData = {
  profile: Profile;
  games: Game[];
};

/** Library art for one app, as full URLs. */
export type GameArtSet = {
  /** 2:3 box art, 600x900. */
  cover: string | null;
  /** Wide library banner, 1920x620. */
  hero: string | null;
  header: string | null;
  capsule: string | null;
  logo: string | null;
};
