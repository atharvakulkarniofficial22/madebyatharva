"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import Button from "./Button";
import HeroBackdrop from "./HeroBackdrop";
import HeroVideo from "./HeroVideo";

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Splits "*accent words* normal words" into word tokens, flagging the accent ones. */
function tokenize(line: string): { word: string; accent: boolean }[] {
  const out: { word: string; accent: boolean }[] = [];
  let accent = false;
  for (const part of line.split(/(\*)/)) {
    if (part === "*") {
      accent = !accent;
      continue;
    }
    part
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => out.push({ word, accent }));
  }
  return out;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 90]);
  const { hero } = siteConfig;
  const d = reduce ? 0 : 1;
  let n = 0;

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pb-14 pt-28 md:pt-32">
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <HeroBackdrop />
      </motion.div>

      <div className="wrap relative z-10 grid flex-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h1 className="h-hero">
            {hero.headline.map((line, li) => (
              <span key={li} className="block">
                {tokenize(line).map((t, wi) => {
                  const i = n++;
                  return (
                    <span key={`${li}-${wi}`} className="-mx-[0.1em] inline-block overflow-hidden px-[0.1em] pb-[0.14em] align-bottom">
                      <motion.span
                        className="inline-block"
                        initial={{ y: reduce ? 0 : "110%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.9, delay: (1 + i * 0.06) * d, ease }}
                      >
                        {t.accent ? <em>{t.word}</em> : t.word}
                      </motion.span>
                      {" "}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-[500px] text-base leading-relaxed text-ash md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 * d }}
          >
            {hero.description}
          </motion.p>

          <motion.div
            className="mt-9"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.85 * d }}
          >
            <Button href="#contact">{hero.cta}</Button>
          </motion.div>

        </div>

        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, scale: reduce ? 1 : 0.94, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.3 * d, ease }}
        >
          <HeroVideo />
        </motion.div>
      </div>

    </section>
  );
}
