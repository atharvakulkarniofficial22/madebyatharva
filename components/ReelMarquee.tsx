"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/lib/types";
import MediaTile from "./MediaTile";

/**
 * Reels scroll right to left in an endless loop and pause on hover.
 * A gentle "optical compensation" look: reels near the edges shrink, tilt and sink slightly,
 * as if seen through a wide-angle lens, while the centre stays flat and full size.
 */
export default function ReelMarquee({ reels, onOpen }: { reels: Project[]; onOpen: (p: Project) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let visible = false;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-lens]"));
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(el);

    const tick = () => {
      if (visible) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const half = r.width / 2;
        for (const n of items) {
          const b = n.getBoundingClientRect();
          const d = (b.left + b.width / 2 - cx) / half; // -1 (left edge) .. 1 (right edge)
          const a = Math.min(1.15, Math.abs(d));
          const scale = 1 - 0.1 * a * a;
          const rot = Math.max(-1.15, Math.min(1.15, d)) * 9;
          const y = a * a * 16;
          n.style.transform = `perspective(1100px) translate3d(0,${y.toFixed(1)}px,0) rotateY(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const duration = Math.max(40, reels.length * 9);

  return (
    <div
      ref={ref}
      className="marquee relative overflow-hidden py-6"
      style={{
        ["--marquee-duration" as string]: `${duration}s`,
        maskImage: "linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)",
      }}
    >
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex flex-none" aria-hidden={copy === 1 || undefined}>
            {reels.map((r) => (
              <div
                key={`${copy}-${r.id}`}
                data-lens
                className="mr-4 w-[210px] flex-none will-change-transform sm:mr-5 sm:w-[260px] lg:w-[320px] xl:w-[360px]"
              >
                <MediaTile project={r} onOpen={onOpen} hidden={copy === 1} className="aspect-[9/16] w-full" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
