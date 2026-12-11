import { Suspense } from "react";
import { connection } from "next/server";
import { loadAlbum, loadArt, lookupAllowed } from "@/lib/album";
import { fmtHours, fmtMonth, fmtPct, fmtPlaytime, fmtInt, plural } from "@/lib/format";
import type { ShelfGame } from "@/lib/shelf";
import { byPlaytime, summarize, tierOf } from "@/lib/stats";
import { classicArt } from "@/lib/steam-images";
import { Backlight } from "./Backlight";
import { ExportBar } from "./ExportBar";
import { Habits } from "./Habits";
import { LibraryIndex } from "./LibraryIndex";
import { PackOpener } from "./PackOpener";
import { ShelfProvider } from "./Shelf";
import { Ambient, OpenPackButton, ShelfRow, Spotlight } from "./Spotlight";
import { AlbumMessage } from "./States";
import { Taste, TasteFallback } from "./Taste";
import { Topbar } from "./Topbar";
import { Trophies, TrophiesFallback } from "./Trophies";
import { Wall } from "./Wall";

const ROW_LENGTH = 14;

/** The whole shelf for one profile. `exportId` is the URL segment for /api/export. */
export async function AlbumView({ input, exportId }: { input: string; exportId: string }) {
  const result = await loadAlbum(input);
  if (!result.ok) {
    // Never bake a failure into a static page; check again on the next request.
    await connection();
    return <AlbumMessage code={result.code} message={result.message} lookup={lookupAllowed()} />;
  }

  const { profile, games } = result.data;
  const s = summarize(games);
  const sorted = [...games].sort(byPlaytime);
  const art = await loadArt(sorted.map((g) => g.appid));

  let rank = 0;
  const shelf: ShelfGame[] = sorted.map((g) => ({
    appid: g.appid,
    name: g.name,
    minutes: g.minutes,
    minutes2w: g.minutes2w,
    lastPlayed: g.lastPlayed,
    tier: tierOf(g.minutes),
    rank: g.minutes > 0 ? ++rank : null,
    art: art[g.appid] ?? classicArt(g.appid),
  }));

  const played = shelf.filter((g) => g.minutes > 0);
  const sealed = shelf.filter((g) => g.minutes === 0).sort((a, b) => b.appid - a.appid);
  const tried = shelf.filter((g) => g.tier === "tried");
  const recent = s.recent.map((g) => g.appid);
  const lately = recent.length
    ? recent
    : [...played].sort((a, b) => (b.lastPlayed ?? 0) - (a.lastPlayed ?? 0)).map((g) => g.appid);

  return (
    <ShelfProvider games={shelf} initial={shelf[0]?.appid ?? 0}>
      <Topbar
        owner={{
          name: profile.name,
          avatar: profile.avatar,
          hours: `${fmtHours(s.totalMinutes)} played`,
          profileUrl: profile.profileUrl,
        }}
      />

      <div className="stage">
        <Ambient />
        <Spotlight owner={profile.name} />
        <div className="rows">
          <ShelfRow
            id="most-played"
            title="Most played"
            overlap
            appids={played.slice(0, ROW_LENGTH).map((g) => g.appid)}
            note={`The top five hold ${fmtPct(s.top5Share * 100)} of all playtime; ${plural(s.gamesFor80, "game")} make up 80% of it.`}
          />
          <ShelfRow
            id="lately"
            title="Lately"
            appids={lately.slice(0, ROW_LENGTH)}
            note={
              recent.length
                ? `${fmtPlaytime(s.recentMinutes)} across ${plural(recent.length, "game")} in the last two weeks.`
                : "Nothing in the last two weeks. These were played most recently."
            }
          />
          <ShelfRow
            id="sealed"
            title="Still sealed"
            appids={sealed.map((g) => g.appid)}
            note={`${plural(sealed.length, "game")} never started, newest on Steam first.`}
            action={sealed.length > 0 ? <OpenPackButton count={sealed.length} /> : undefined}
          />
        </div>
      </div>

      <section className="section wall-section" id="shelf" aria-labelledby="shelf-title">
        <div className="shell">
          <header className="page-head">
            <h2 id="shelf-title" className="display section-title">
              The whole shelf
            </h2>
            <p className="lede">
              {fmtInt(s.owned)} games, most played first: {fmtInt(s.started)} opened, {fmtInt(s.tierCounts.none)} still
              sealed. On Steam since {fmtMonth(profile.createdAt)}. Pick any cover to put it in the spotlight.
            </p>
          </header>
          <Wall appids={shelf.map((g) => g.appid)} counts={s.tierCounts} />
        </div>
      </section>

      <section className="section" id="taste" aria-labelledby="taste-title">
        {played[1] && <Backlight art={played[1].art} appid={played[1].appid} />}
        <div className="shell">
          <Suspense fallback={<TasteFallback />}>
            <Taste games={games} art={art} />
          </Suspense>
          <Habits s={s} />
        </div>
      </section>

      <section className="section trophies-section" id="trophies" aria-labelledby="trophies-title">
        <div className="shell">
          <Suspense fallback={<TrophiesFallback />}>
            <Trophies steamid={profile.steamid} games={games} art={art} />
          </Suspense>
        </div>
      </section>

      <section className="section pack-section" id="pack" aria-labelledby="pack-title">
        <div className="shell">
          <header className="page-head">
            <h2 id="pack-title" className="display section-title">
              Booster pack
            </h2>
            <p className="lede">
              {plural(s.tierCounts.none, "game")} never started. Tear open a pack and let it pick tonight&apos;s game.
            </p>
          </header>
          <PackOpener notStartedIds={sealed.map((g) => g.appid)} triedIds={tried.map((g) => g.appid)} />
        </div>
      </section>

      <section className="section" id="index" aria-labelledby="index-title">
        <div className="shell">
          <header className="page-head index-head">
            <div>
              <h2 id="index-title" className="display section-title">
                Index
              </h2>
              <p className="lede">Every game on the shelf. Search it, sort it, or take the data with you.</p>
            </div>
            <ExportBar id={exportId} />
          </header>
          <div className="panel index-panel">
            <LibraryIndex />
          </div>
        </div>
      </section>
    </ShelfProvider>
  );
}
