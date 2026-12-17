import { toolGroups } from "@/data/tools";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Tools() {
  return (
    <section id="tools" className="section-pad" aria-labelledby="tools-title">
      <div className="wrap">
        <SectionHeading id="tools-title" index="05" label="CAPABILITIES" start="Tools behind" emphasis="the visuals." />

        <div className="mt-16 border-t border-line">
          {toolGroups.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.06}>
              <div className="group grid gap-4 border-b border-line py-8 transition-colors duration-500 hover:bg-graphite/40 md:grid-cols-12 md:items-baseline md:gap-8">
                <div className="label flex items-center gap-3 text-ash md:col-span-3">
                  <span className="text-signal">{String(i + 1).padStart(2, "0")}</span>
                  {g.group}
                </div>
                <ul className="flex flex-wrap gap-x-10 gap-y-2 md:col-span-9">
                  {g.tools.map((t) => (
                    <li key={t} className="font-display font-semibold tracking-tight text-2xl transition-colors duration-300 group-hover:text-bone md:text-4xl">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
