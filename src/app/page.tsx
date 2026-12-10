import { Suspense } from "react";
import { AlbumView } from "@/components/album/AlbumView";
import { Frame } from "@/components/album/Frame";
import { AlbumLoading, SetupMessage } from "@/components/album/States";
import { hasApiKey, lookupAllowed, ownerProfile } from "@/lib/album";

export default function Home() {
  const owner = ownerProfile();
  const ready = hasApiKey() && owner;
  return (
    <Frame nav={Boolean(ready)} lookup={lookupAllowed() && hasApiKey()}>
      {ready ? (
        <Suspense fallback={<AlbumLoading />}>
          <AlbumView input={owner} exportId="me" />
        </Suspense>
      ) : (
        <SetupMessage missingKey={!hasApiKey()} />
      )}
    </Frame>
  );
}
