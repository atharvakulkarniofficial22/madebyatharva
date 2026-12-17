import Image from "next/image";
import { siteConfig } from "@/data/site-config";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const capabilities = [
  "Long-form YouTube",
  "Documentary storytelling",
  "Map-based animation",
  "Short-form content",
  "Motion graphics",
  "Sound design",
];

export default function About() {
  const { profileImage } = siteConfig;
  return (
    <section id="about" className="section-pad" aria-labelledby="about-title">
      <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <SectionHeading id="about-title" index="04" label="ABOUT" start="More than just" emphasis="cutting clips." />

          <div className="mt-12 max-w-2xl space-y-6 text-[17px] leading-[1.7] text-bone/85 md:text-[19px]">
            <Reveal>
              <p>
                I&apos;m Atharva, an independent video editor and motion graphics designer focused on turning ideas into engaging
                visual stories.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p>
                From documentary-style storytelling and map-based animations to long-form YouTube videos, short-form content,
                and motion-driven visuals, I enjoy finding the right way to communicate a story through visuals.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p>
                I believe good editing isn&apos;t just about transitions or effects. It&apos;s about understanding the story,
                controlling attention, and making every frame count.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-12">
            <ul className="flex flex-wrap gap-2" aria-label="Capabilities">
              {capabilities.map((c) => (
                <li key={c} className="rounded-full border border-line2 px-4 py-2 text-[13px] text-bone/90">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5" y={40}>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-line2 bg-graphite">
              {profileImage ? (
                <Image src={profileImage} alt={`Portrait of ${siteConfig.name}`} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
                  <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" stroke="#34476b" strokeWidth="1.5" aria-hidden="true">
                    <circle cx="60" cy="46" r="20" />
                    <path d="M18 108c4-26 22-38 42-38s38 12 42 38" />
                  </svg>
                  <span className="label text-signal">PHOTO PLACEHOLDER</span>
                  <p className="max-w-[220px] text-[13px] text-ash">
                    Add your photo to <code className="text-bone">/public/images</code> and set <code className="text-bone">profileImage</code> in
                    site-config.
                  </p>
                </div>
              )}
              <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-signal" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-signal" aria-hidden="true" />
            </div>
            <ul className="label mt-5 space-y-2 text-ash">
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                {siteConfig.location}
              </li>
              <li className="flex items-center gap-3">
                <span className="rec-dot h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                {siteConfig.availability}
              </li>
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                {siteConfig.positioning}
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
