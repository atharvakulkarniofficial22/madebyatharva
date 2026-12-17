import { siteConfig } from "@/data/site-config";

const labels = {
  instagram: "Instagram",
  linkedin: "LinkedIn",
  discord: "Discord",
  youtube: "YouTube",
  x: "X",
  reddit: "Reddit",
  facebook: "Facebook",
} as const;

export type SocialKey = keyof typeof labels;

/** Clickable when a URL is set in site-config. Otherwise shown dimmed and not clickable (no fake links). */
export default function SocialLinks({ keys, row = false }: { keys: SocialKey[]; row?: boolean }) {
  return (
    <ul className={row ? "flex flex-wrap gap-x-8 gap-y-3" : "space-y-3"} aria-label="Social profiles">
      {keys.map((k) => {
        const href = (siteConfig.social as Record<string, string>)[k];
        return (
          <li key={k}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="nav"
                className="label text-ash transition-colors duration-300 hover:text-signal"
              >
                {labels[k]} ↗
              </a>
            ) : (
              <span className="label cursor-not-allowed text-ash/45" title="Link coming soon" aria-disabled="true">
                {labels[k]}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
