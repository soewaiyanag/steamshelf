import { Suspense } from "react";
import { connection } from "next/server";
import { loadAlbum, lookupAllowed } from "@/lib/album";
import { fmtHours, fmtInt, fmtMonth, plural } from "@/lib/format";
import { byPlaytime, summarize, tierOf } from "@/lib/stats";
import { Checklist, type ChecklistCell } from "./Checklist";
import { ExportBar } from "./ExportBar";
import { Lately } from "./Lately";
import { LibraryIndex } from "./LibraryIndex";
import { MostPlayed } from "./MostPlayed";
import { PackOpener } from "./PackOpener";
import { AlbumMessage } from "./States";
import { Taste, TasteFallback } from "./Taste";
import { Trophies, TrophiesFallback } from "./Trophies";

/** The whole album for one profile. `exportId` is the URL segment for /api/export. */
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
  const cells: ChecklistCell[] = sorted.map((g) => ({
    appid: g.appid,
    name: g.name,
    minutes: g.minutes,
    lastPlayed: g.lastPlayed,
    tier: tierOf(g.minutes),
  }));
  const top = sorted[0];
  const numbered = sorted.map(({ appid, name, minutes }, i) => ({ appid, name, minutes, n: i + 1 }));
  const notStarted = numbered.filter((g) => g.minutes === 0);
  const tried = numbered.filter((g) => tierOf(g.minutes) === "tried");

  const intro = (
    <div className="owner">
      <span className="owner-row">
        <span className="sticker owner-sticker">
          {profile.avatar ? (
            <img src={profile.avatar} alt="" width={184} height={184} className="owner-avatar" />
          ) : (
            <span className="owner-avatar owner-initial" aria-hidden="true">
              {profile.name.slice(0, 1).toUpperCase()}
            </span>
          )}
        </span>
        <span>
          <h1 className="display owner-name">{profile.name}</h1>
          <span className="owner-meta">
            Collecting since {fmtMonth(profile.createdAt)}
            <br />
            {fmtHours(s.totalMinutes)} played
          </span>
        </span>
      </span>
      <p className="completion">
        <span className="completion-figure display">
          {fmtInt(s.started)}
          <span className="completion-of"> of {fmtInt(s.owned)}</span>
        </span>
        <span className="completion-label">games started</span>
      </p>
      <p className="owner-summary">
        {top && top.minutes > 0 ? `Most hours went to ${top.name}. ` : ""}
        {s.tierCounts.none
          ? `${plural(s.tierCounts.none, "game")} still ${s.tierCounts.none === 1 ? "sits" : "sit"} in the wrapper.`
          : "Every game has been opened."}
      </p>
    </div>
  );

  return (
    <>
      <section className="album-page cover-page" id="checklist" aria-label="Checklist">
        <div className="shell">
          <Checklist cells={cells} counts={s.tierCounts} intro={intro} />
        </div>
      </section>

      <MostPlayed games={sorted} totalMinutes={s.totalMinutes} top5Share={s.top5Share} gamesFor80={s.gamesFor80} />

      <section className="album-page" id="taste" aria-labelledby="taste-title">
        <div className="shell">
          <Suspense fallback={<TasteFallback />}>
            <Taste games={games} />
          </Suspense>
        </div>
      </section>

      <Lately s={s} />

      <section className="album-page" id="trophies" aria-labelledby="trophies-title">
        <div className="shell">
          <Suspense fallback={<TrophiesFallback />}>
            <Trophies steamid={profile.steamid} games={games} />
          </Suspense>
        </div>
      </section>

      <section className="album-page packs-page" id="packs" aria-labelledby="packs-title">
        <div className="shell">
          <header className="page-head">
            <h2 id="packs-title" className="display">Open a pack</h2>
            <p className="lede">
              {plural(s.tierCounts.none, "game")} never started. Tear open a pack and let it pick tonight&apos;s game.
            </p>
          </header>
          <PackOpener notStarted={notStarted} tried={tried} />
        </div>
      </section>

      <section className="album-page" id="index" aria-labelledby="index-title">
        <div className="shell">
          <header className="page-head index-head">
            <div>
              <h2 id="index-title" className="display">Index</h2>
              <p className="lede">Every game in the album. Search it, sort it, or take the data with you.</p>
            </div>
            <ExportBar id={exportId} />
          </header>
          <LibraryIndex cells={cells} />
        </div>
      </section>
    </>
  );
}
