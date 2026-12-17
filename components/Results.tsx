import { results } from "@/data/results";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Results() {
  return (
    <section id="results" className="section-pad" aria-labelledby="results-title">
      <div className="wrap">
        <SectionHeading id="results-title" index="06" label="RESULTS & EXPERIENCE" start="Work that" emphasis="makes an impact." />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {results.map((r, i) => (
            <li key={r.label} className="bg-ink">
              <Reveal delay={i * 0.07} className="h-full">
                <div className="group relative flex h-full min-h-[240px] flex-col justify-between p-7 transition-colors duration-500 hover:bg-graphite/60">
                  <span className="pointer-events-none absolute inset-0 opacity-0 shadow-[inset_0_0_0_1px_rgba(77,124,255,0.5)] transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                  <span className="label text-ash">{r.label}</span>
                  {typeof r.value === "number" ? (
                    <div className="font-display font-semibold tracking-tight text-5xl text-signal md:text-6xl">
                      <CountUp value={r.value} prefix={r.prefix} suffix={r.suffix} />
                    </div>
                  ) : (
                    <p className="font-display font-semibold tracking-tight text-2xl leading-[1.15] md:text-[28px]">
                      <em className="text-signal">{r.statement}</em>
                    </p>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
