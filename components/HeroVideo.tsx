"use client";

import { useState } from "react";
import { siteConfig } from "@/data/site-config";
import type { Project } from "@/lib/types";
import MediaTile from "./MediaTile";
import VideoLightbox from "./VideoLightbox";

const showreel: Project = {
  id: "hero-showreel",
  title: "Showreel",
  tab: "long",
  category: "youtube-explainers",
  description: "",
  duration: siteConfig.showreel.duration,
  overview: "",
  approach: "",
  techniques: [],
  placeholder: !siteConfig.showreel.src,
  video: siteConfig.showreel.src || undefined,
  thumbnail: siteConfig.showreel.poster || undefined,
};

/** Hero showreel: autoplays muted on a loop. Speaker unmutes, expand (or click) opens it large. */
export default function HeroVideo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="relative">
        <MediaTile project={showreel} onOpen={() => setOpen(true)} className="aspect-video w-full border-line2" showLabel={false} />
        {/* Monitor-style overlay */}
        <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
          <span className="label absolute left-5 top-4 flex items-center gap-2 text-bone">
            <span className="rec-dot h-2 w-2 rounded-full bg-signal" />
            REC
          </span>
          <span className="label absolute right-5 top-4 text-bone/80">SHOWREEL</span>
          <span className="absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-signal" />
          <span className="absolute right-2 top-2 h-4 w-4 border-r-2 border-t-2 border-signal" />
          <span className="absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-signal" />
          <span className="absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-signal" />
        </div>
      </div>
      <VideoLightbox open={open} onClose={() => setOpen(false)} src={siteConfig.showreel.src} poster={siteConfig.showreel.poster} title="Showreel" />
    </>
  );
}
