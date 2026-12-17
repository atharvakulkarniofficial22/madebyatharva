import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  start: string;
  emphasis: string;
  children?: ReactNode;
  id?: string;
}

/** Numbered label + serif heading with an orange italic phrase. */
export default function SectionHeading({ index, label, start, emphasis, children, id }: SectionHeadingProps) {
  return (
    <div className="max-w-4xl">
      <Reveal>
        <div className="label mb-6 flex items-center gap-3 text-ash">
          <span className="text-signal">{index}</span>
          <span className="h-px w-8 bg-line2" aria-hidden="true" />
          <span>{label}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 id={id} className="h-section">
          {start} <em>{emphasis}</em>
        </h2>
      </Reveal>
      {children ? (
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ash md:text-[19px]">{children}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
