import { storeArtFor } from "@/lib/album";

/**
 * GET /api/art/<appid>/header|capsule
 * Redirects to the store's real art URL. Used only after the predictable CDN URL fails.
 */
export async function GET(_request: Request, ctx: RouteContext<"/api/art/[appid]/[kind]">) {
  const { appid, kind } = await ctx.params;
  const id = Number(appid);
  if (!Number.isInteger(id) || id <= 0 || (kind !== "header" && kind !== "capsule")) {
    return new Response("Not found", { status: 404 });
  }
  const art = await storeArtFor(id);
  const target = art?.[kind];
  if (!target) return new Response("No art", { status: 404, headers: { "cache-control": "public, max-age=3600" } });
  return new Response(null, {
    status: 302,
    headers: { location: target, "cache-control": "public, max-age=604800" },
  });
}
