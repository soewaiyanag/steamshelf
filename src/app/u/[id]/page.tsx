import type { Metadata } from "next";
import { Suspense } from "react";
import { AlbumView } from "@/components/album/AlbumView";
import { Frame } from "@/components/album/Frame";
import { AlbumLoading, AlbumMessage } from "@/components/album/States";
import { lookupAllowed, profileFromSegment } from "@/lib/album";

export const metadata: Metadata = {
  title: "A Steam library album · Steamshelf",
};

export default function ProfilePage({ params }: PageProps<"/u/[id]">) {
  return (
    <Frame lookup={lookupAllowed()}>
      <Suspense fallback={<AlbumLoading />}>
        <Profile params={params} />
      </Suspense>
    </Frame>
  );
}

async function Profile({ params }: { params: PageProps<"/u/[id]">["params"] }) {
  const { id } = await params;
  const profile = profileFromSegment(id);
  if (!profile) {
    return (
      <AlbumMessage code="not-found" message="Opening other people's albums is turned off on this site." lookup={false} />
    );
  }
  return <AlbumView input={profile} exportId={profile} />;
}
