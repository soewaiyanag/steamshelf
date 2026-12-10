import type { NextRequest } from "next/server";
import { loadAlbum, loadGenres, loadTrophies, ownerProfile, profileFromSegment } from "@/lib/album";
import { CONTENT_TYPES, EXPORT_FORMATS, buildExport, serialize, type ExportFormat } from "@/lib/export";

/**
 * GET /api/export/me?format=json|md|csv[&download=1]
 * GET /api/export/<steamid|custom-url>?format=...
 *
 * Library, playtime, genres and achievements for every played game.
 * The first call on a large library can take a while; results are cached.
 */
export async function GET(request: NextRequest, ctx: RouteContext<"/api/export/[id]">) {
  const { id } = await ctx.params;
  const params = request.nextUrl.searchParams;
  const format = (params.get("format") ?? "json") as ExportFormat;
  if (!EXPORT_FORMATS.includes(format)) {
    return Response.json({ error: `format must be one of ${EXPORT_FORMATS.join(", ")}` }, { status: 400 });
  }

  if (id === "me" && !ownerProfile()) {
    return Response.json({ error: "STEAM_ID is not set on this site." }, { status: 404 });
  }
  const profile = profileFromSegment(id);
  if (!profile) {
    return Response.json({ error: "Profile lookup is turned off on this site." }, { status: 403 });
  }

  const album = await loadAlbum(profile);
  if (!album.ok) {
    const status = album.code === "not-found" ? 404 : album.code === "private" ? 403 : 502;
    return Response.json({ error: album.message, code: album.code }, { status });
  }

  const { games, profile: p } = album.data;
  const [{ genres }, trophies] = await Promise.all([
    loadGenres(games),
    loadTrophies(p.steamid, games, Infinity),
  ]);

  const body = serialize(buildExport(album.data, genres, trophies), format);
  const headers = new Headers({ "content-type": CONTENT_TYPES[format] });
  if (params.get("download")) {
    const safe = p.name.replace(/[^\w-]+/g, "-").replace(/^-|-$/g, "") || p.steamid;
    headers.set("content-disposition", `attachment; filename="steam-library-${safe}.${format}"`);
  }
  return new Response(body, { headers });
}
