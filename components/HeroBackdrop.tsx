"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { siteConfig } from "@/data/site-config";
import { useReducedMotionPref } from "@/lib/hooks";

const particles = [
  { left: "8%", bottom: "18%", delay: "0s", dx: "24px" },
  { left: "22%", bottom: "40%", delay: "3s", dx: "-18px" },
  { left: "41%", bottom: "12%", delay: "6s", dx: "30px" },
  { left: "58%", bottom: "55%", delay: "1.5s", dx: "-26px" },
  { left: "73%", bottom: "22%", delay: "4.5s", dx: "20px" },
  { left: "88%", bottom: "46%", delay: "8s", dx: "-14px" },
];

/**
 * Hero background. If siteConfig.hero.backgroundVideo is set it plays a muted loop at very low opacity.
 * Otherwise: slow drifting blue aurora, a faint light sweep and a soft dotted grid.
 */
export default function HeroBackdrop() {
  const reduced = useReducedMotionPref();
  const vid = siteConfig.hero.backgroundVideo;
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (ref.current && reduced) ref.current.pause();
  }, [reduced]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {vid ? (
        <video ref={ref} className="absolute inset-0 h-full w-full object-cover opacity-[0.16]" src={vid} muted loop playsInline autoPlay preload="metadata" />
      ) : (
        <>
          <div className="aurora aurora-a left-[48%] top-[-12%] h-[60vmax] w-[60vmax] max-w-[900px] bg-[radial-gradient(circle,rgba(77,124,255,0.34),rgba(77,124,255,0)_68%)]" />
          <div className="aurora aurora-b left-[-18%] top-[40%] h-[50vmax] w-[50vmax] max-w-[760px] bg-[radial-gradient(circle,rgba(169,192,255,0.16),rgba(169,192,255,0)_70%)]" />
          <div className="sweep" />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage: "radial-gradient(rgba(169,192,255,0.22) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
              maskImage: "radial-gradient(70% 60% at 65% 35%, #000, transparent 75%)",
              WebkitMaskImage: "radial-gradient(70% 60% at 65% 35%, #000, transparent 75%)",
            }}
          />
        </>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,13,25,0.2),rgba(8,13,25,0)_40%,rgba(8,13,25,0.95)_100%)]" />
      {!reduced &&
        particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{ left: p.left, bottom: p.bottom, animationDelay: p.delay, ["--dx" as string]: p.dx } as CSSProperties}
          />
        ))}
    </div>
  );
}
