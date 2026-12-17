"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { formatTimecode } from "@/lib/hooks";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const stages = [
  { n: "01", title: "UNDERSTAND", text: "Understanding the story, audience, objectives, and creative direction." },
  { n: "02", title: "CRAFT", text: "Building the narrative through pacing, sequencing, and storytelling." },
  { n: "03", title: "ENHANCE", text: "Adding motion graphics, sound design, color grading, and visual details." },
  { n: "04", title: "DELIVER", text: "Polishing the final output and delivering platform-ready content." },
];

function Stage({ i, progress, reduce }: { i: number; progress: MotionValue<number>; reduce: boolean }) {
  const start = i / stages.length;
  const opacity = useTransform(progress, [start - 0.08, start + 0.04], [reduce ? 1 : 0.3, 1]);
  const s = stages[i];
  return (
    <motion.li style={{ opacity }} className="relative">
      <div className="label mb-4 flex items-center gap-3 text-ash">
        <span className="text-signal">{s.n}</span>
        <span>CUT {s.n}</span>
      </div>
      <h3 className="font-display font-semibold tracking-tight text-3xl md:text-4xl">{s.title}</h3>
      <p className="mt-4 max-w-[280px] leading-relaxed text-ash">{s.text}</p>
    </motion.li>
  );
}

export default function CreativeProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const tc = useTransform(scrollYProgress, (p) => formatTimecode(p * 24));

  return (
    <section id="process" className="section-pad" aria-labelledby="process-title">
      <div className="wrap">
        <SectionHeading id="process-title" index="03" label="MY CREATIVE PROCESS" start="From raw footage" emphasis="to final frame." />

        <div ref={ref} className="mt-16 md:mt-24">
          {/* Desktop horizontal timeline */}
          <div className="relative hidden md:block">
            <div className="relative h-14">
              <div className="absolute inset-x-0 top-8 h-px bg-line2" />
              <motion.div className="absolute left-0 top-8 h-px bg-signal" style={{ width: fill }} />
              <div className="absolute inset-x-0 top-5 flex justify-between" aria-hidden="true">
                {Array.from({ length: 49 }).map((_, k) => (
                  <span key={k} className={`w-px ${k % 12 === 0 ? "h-6 bg-line2" : k % 4 === 0 ? "h-3 bg-line2" : "h-1.5 bg-line"}`} />
                ))}
              </div>
              <motion.div className="absolute top-0 h-14 w-px bg-signal" style={{ left }} aria-hidden="true">
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-signal px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] text-ink">
                  <motion.span>{tc}</motion.span>
                </span>
              </motion.div>
            </div>

            <ol className="mt-10 grid grid-cols-4 gap-8">
              {stages.map((_, i) => (
                <Stage key={i} i={i} progress={scrollYProgress} reduce={reduce} />
              ))}
            </ol>
          </div>

          {/* Mobile vertical process */}
          <ol className="relative md:hidden">
            <div className="absolute bottom-0 left-[7px] top-2 w-px bg-line2" aria-hidden="true" />
            {stages.map((s, i) => (
              <li key={s.n} className="relative pb-12 pl-10 last:pb-0">
                <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-signal bg-ink" aria-hidden="true" />
                <Reveal delay={i * 0.05}>
                  <div className="label mb-2 text-signal">
                    {s.n} · CUT {s.n}
                  </div>
                  <h3 className="font-display font-semibold tracking-tight text-3xl">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ash">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
