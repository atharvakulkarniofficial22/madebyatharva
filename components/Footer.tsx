import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import SocialLinks from "./SocialLinks";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pb-10 pt-24">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        style={{ background: "radial-gradient(60% 100% at 50% 100%, rgba(77,124,255,0.16), rgba(8,13,25,0) 70%)" }}
        aria-hidden="true"
      />
      <div className="wrap relative">
        <p className="font-display font-semibold tracking-tight text-[clamp(24px,4.2vw,60px)] leading-[1.1]">
          Let&apos;s create <em className="text-signal">something worth watching.</em>
        </p>

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-start leading-none">
              <span className="font-serif text-4xl italic text-bone">{siteConfig.name.split(" ")[0]}</span>
              <sup className="ml-0.5 text-sm text-ash">®</sup>
            </div>
            <div className="label mt-2 text-ash">VIDEO EDITOR / MOTION GRAPHICS DESIGNER</div>
            <div className="label mt-6 flex items-center gap-3 text-ash">
              <span className="rec-dot h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              {siteConfig.availability}
            </div>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} data-cursor="nav" className="label text-ash transition-colors duration-300 hover:text-signal">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <SocialLinks keys={["instagram", "linkedin", "discord", "youtube", "x", "reddit", "facebook"]} />
          </div>

          <div className="md:col-span-2 md:text-right">
            <a
              href="#home"
              data-cursor="button"
              className="label inline-flex items-center gap-2 rounded-full border border-line2 px-5 py-3 text-ash transition-colors duration-300 hover:border-signal hover:text-signal"
            >
              BACK TO TOP <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="label mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[10px] text-ash">
          <span>© {new Date().getFullYear()} {siteConfig.name.toUpperCase()}</span>
          <span>00:00:00:00 · END OF SEQUENCE</span>
        </div>
      </div>
    </footer>
  );
}
