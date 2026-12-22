"use client";

import React, { useState } from "react";
import { CinematicVideoTile, type MediaVideoItem } from "@/components/ui/CinematicVideoTile";
import { VideoLightboxModal } from "@/components/ui/VideoLightboxModal";
import { useDeduciaAI } from "@/components/ai/DeduciaAIContext";
import { cn } from "@/lib/utils";

export function SubpageVideoWall({
  videos,
  columns = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  aspectOverride = "aspect-video",
}: {
  videos: MediaVideoItem[];
  columns?: string;
  aspectOverride?: string;
}) {
  const { openAIChat } = useDeduciaAI();
  const [active, setActive] = useState<MediaVideoItem | null>(null);

  return (
    <>
      <div className={cn("grid gap-4", columns)}>
        {videos.map((v, i) => (
          <CinematicVideoTile
            key={v.id}
            item={v}
            aspectOverride={aspectOverride}
            priority={i === 0}
            onExpand={setActive}
            onAskAI={(p) => openAIChat(p)}
          />
        ))}
      </div>
      <VideoLightboxModal item={active} onClose={() => setActive(null)} />
    </>
  );
}
