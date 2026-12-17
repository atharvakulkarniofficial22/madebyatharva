"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { useReducedMotionPref, useTimecode } from "@/lib/hooks";

/** Cinematic monitor-style frame used by the hero and the showreel section. */
export default function ShowreelFrame({ onOpen, large = false }: { onOpen: () => void; large?: boolean }) {
  const reduced = useReducedMotionPref();
  const tc = useTimecode(!reduced);
  const { poster } = siteConfig.showreel;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Play showreel"
      data-cursor="play"
      className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-line2 bg-graphite text-left transition-all duration-500 hover:border-signal/70 hover:shadow-[0_0_80px_-20px_rgba(77,124,255,0.55)]"
    >
      {poster ? (
        <Image src={poster} alt="" fill sizes={large ? "(min-width:1280px) 1200px, 100vw" : "(min-width:1024px) 50vw, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" priority={!large} />
      ) : (
        <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" aria-hidden="true">
          <rect width="640" height="360" fill="#0d1424" />
          <g fill="none" stroke="#293854" strokeWidth="1">
            <ellipse cx="320" cy="180" rx="290" ry="150" />
            <ellipse cx="320" cy="180" rx="190" ry="150" />
            <ellipse cx="320" cy="180" rx="90" ry="150" />
            <path d="M30 180H610M320 30V330" />
          </g>
          <rect x="60" y="270" width="150" height="22" rx="5" fill="#293854" />
          <rect x="216" y="270" width="110" height="22" rx="5" fill="#a9c0ff" opacity="0.8" />
          <rect x="332" y="270" width="190" height="22" rx="5" fill="#293854" />
          <rect x="90" y="298" width="120" height="16" rx="4" fill="#34476b" />
          <rect x="260" y="298" width="200" height="16" rx="4" fill="#34476b" />
        </svg>
      )}

      {/* Crop marks and safe area */}
      <span className="pointer-events-none absolute inset-3 border border-dashed border-bone/10" aria-hidden="true" />
      <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-signal" aria-hidden="true" />
      <span className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r-2 border-t-2 border-signal" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-signal" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-signal" aria-hidden="true" />

      <span className="label absolute left-6 top-6 flex items-center gap-2 text-bone">
        <span className="rec-dot h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
        REC
      </span>
      <span className="label absolute right-6 top-6 text-ash">{siteConfig.showreel.duration ? `REEL ${siteConfig.showreel.duration}` : "SHOWREEL"}</span>

      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-action text-onaction transition-transform duration-500 group-hover:scale-110 sm:h-24 sm:w-24">
          <Play size={30} fill="currentColor" aria-hidden="true" className="ml-1" />
        </span>
      </span>

      <span className="label absolute bottom-6 left-6 text-bone">TC {tc}</span>
      <span className="label absolute bottom-6 right-6 text-ash">
        {siteConfig.showreel.src ? "PLAYBACK" : "PLACEHOLDER"}
      </span>
    </button>
  );
}
