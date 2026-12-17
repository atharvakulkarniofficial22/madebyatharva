"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "@/data/faq";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad" aria-labelledby="faq-title">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="faq-title" index="07" label="FAQ" start="A few things" emphasis="you might wonder." />
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-line">
            {faqs.map((f, i) => {
              const open = openIndex === i;
              return (
                <li key={f.q} className="border-b border-line">
                  <Reveal delay={Math.min(i, 5) * 0.04} y={16}>
                    <h3>
                      <button
                        type="button"
                        id={`faq-btn-${i}`}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${i}`}
                        onClick={() => setOpenIndex(open ? null : i)}
                        data-cursor="button"
                        data-cursor-label={open ? "−" : "+"}
                        className={`flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 ${
                          open ? "text-signal" : "text-bone hover:text-signal"
                        }`}
                      >
                        <span className="font-display font-semibold tracking-tight text-lg leading-snug md:text-2xl">{f.q}</span>
                        <span className="relative h-5 w-5 flex-none" aria-hidden="true">
                          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                          <span
                            className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-300 ${
                              open ? "scale-y-0" : "scale-y-100"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`faq-panel-${i}`}
                          role="region"
                          aria-labelledby={`faq-btn-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-7 leading-relaxed text-ash">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
