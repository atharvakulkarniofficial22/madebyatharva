const items = [
  "Video Editing",
  "Motion Graphics",
  "Visual Storytelling",
  "Sound Design",
  "Explainer Videos",
  "Ads",
  "Talking Heads",
  "Documentary Edits",
  "Map Animations",
  "2D Animation",
  "Short-Form Reels",
  "Long-Form YouTube",
  "Kinetic Typography",
];

/** Endless right-to-left strip of specialties, sits between the hero and Selected Work. */
export default function TickerStrip() {
  return (
    <div
      className="marquee relative overflow-hidden border-y border-line py-5"
      style={{
        ["--marquee-duration" as string]: "42s",
        maskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
      }}
      aria-label="Specialties"
    >
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex flex-none items-center" aria-hidden={copy === 1 || undefined}>
            {items.map((t) => (
              <li
                key={`${copy}-${t}`}
                className="mr-3 flex flex-none items-center gap-2.5 rounded-full border border-line2 px-5 py-2.5 text-[13px] text-bone/90 sm:mr-4 sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
