"use client";

import { useState } from "react";
import { longSections } from "@/data/categories";
import { projects } from "@/data/projects";
import type { Project } from "@/lib/types";
import ProjectCard from "./ProjectCard";
import VideoLightbox from "./VideoLightbox";
import ReelMarquee from "./ReelMarquee";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null);
  const reels = projects.filter((p) => p.tab === "short");

  return (
    <section id="work" className="pb-6 pt-12 md:pb-10 md:pt-16" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHeading id="work-title" index="02" label="SELECTED WORK" start="Two ways of" emphasis="telling a story.">
          Long form that pulls you in. Short form that grabs you fast.
        </SectionHeading>

        {/* LONG FORM */}
        <Reveal className="mt-12 md:mt-16">
          <div className="flex items-center gap-4">
            <span className="label text-signal">LONG FORM</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-10 space-y-16 md:space-y-24">
          {longSections.map((sec) => {
            const items = projects.filter((p) => p.tab === "long" && p.category === sec.id);
            return (
              <div key={sec.id}>
                <Reveal>
                  <div className="mb-8 max-w-2xl md:mb-10">
                    <div className="label mb-3 flex items-center gap-3 text-ash">
                      <span className="text-signal">{sec.index}</span>
                      <span className="h-px w-6 bg-line2" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-[40px]">
                      {sec.start} <em>{sec.emphasis}</em>
                    </h3>
                    <p className="mt-3 text-[12.5px] leading-relaxed text-ash sm:text-[13px] md:whitespace-nowrap md:text-sm">{sec.description}</p>
                  </div>
                </Reveal>
                <div className="grid gap-8 md:grid-cols-2 md:gap-6 lg:gap-8">
                  {items.map((p, i) => (
                    <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* SHORT FORM */}
        <Reveal className="mt-24 md:mt-32">
          <div className="flex items-center gap-4">
            <span className="label text-signal">SHORT FORM</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
          <h3 className="mt-8 max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-[40px]">
            Reels built to <em>hold attention.</em>
          </h3>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ash md:text-[17px]">
            Hooks, pacing, captions, motion and sound, edited for retention on Instagram Reels and YouTube Shorts.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 md:mt-14">
        <ReelMarquee reels={reels} onOpen={setSelected} />
      </div>

      <VideoLightbox
        open={!!selected}
        onClose={() => setSelected(null)}
        src={selected?.video || selected?.previewVideo}
        poster={selected?.thumbnail}
        title={selected?.title ?? "Video"}
        vertical={selected?.tab === "short"}
      />
    </section>
  );
}
