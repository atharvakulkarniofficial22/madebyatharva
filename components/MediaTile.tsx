"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, Volume2, VolumeX } from "lucide-react";
import type { Project } from "@/lib/types";
import ThumbPlaceholder, { type ThumbKind } from "./ThumbPlaceholder";

export function kindFor(p: Project): ThumbKind {
  if (p.tab === "short") return "short";
  if (p.category === "documentary-explainers") return "documentary";
  if (p.category === "map-geopolitical") return "map";
  if (p.category === "animation-sound") return "animation";
  return "explainer";
}

export function seedFor(id: string): number {
  return [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
}

/**
 * A video frame that loops continuously and starts muted.
 * Speaker button toggles sound; expand button (or clicking the video) opens it large.
 * Playback only pauses while the tile is off screen, to keep the page smooth.
 */
export default function MediaTile({
  project,
  onOpen,
  className = "",
  hidden = false,
  showLabel = true,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  className?: string;
  hidden?: boolean;
  showLabel?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const src = project.previewVideo || project.video;

  useEffect(() => {
    const v = videoRef.current;
    if (v) v.muted = muted;
  }, [muted]);

  useEffect(() => {
    const el = ref.current;
    const v = videoRef.current;
    if (!el || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-xl border border-line bg-graphite transition-colors duration-300 hover:border-action ${className}`}
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        {src ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={src}
            poster={project.thumbnail || undefined}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          />
        ) : project.thumbnail ? (
          <Image src={project.thumbnail} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        ) : (
          <ThumbPlaceholder kind={kindFor(project)} seed={seedFor(project.id)} />
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" aria-hidden="true" />

      {/* Click anywhere on the video to watch it large */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        tabIndex={hidden ? -1 : 0}
        aria-label={`Watch large: ${project.title}`}
        data-cursor="view"
        className="absolute inset-0 z-10"
      />

      {!src && showLabel && (
        <span className="label pointer-events-none absolute left-3 top-3 z-20 text-[10px] text-bone/80">PLACEHOLDER</span>
      )}

      <div className="absolute bottom-3 right-3 z-20 flex gap-2">
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          tabIndex={hidden ? -1 : 0}
          aria-pressed={!muted}
          aria-label={muted ? "Unmute" : "Mute"}
          data-cursor="button"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line2 bg-ink/70 text-bone backdrop-blur transition-colors hover:border-action hover:bg-action"
        >
          {muted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={() => onOpen(project)}
          tabIndex={hidden ? -1 : 0}
          aria-label="Expand to full view"
          data-cursor="button"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line2 bg-ink/70 text-bone backdrop-blur transition-colors hover:border-action hover:bg-action"
        >
          <Maximize2 size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
