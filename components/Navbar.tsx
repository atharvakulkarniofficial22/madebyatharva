"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { useEscape, useLockBody } from "@/lib/hooks";
import Magnetic from "./Magnetic";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useLockBody(menuOpen);
  useEscape(menuOpen, () => setMenuOpen(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => {
      if (window.scrollY < 200) setActive("");
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled ? "border-line bg-ink/70 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="wrap flex h-[68px] items-center justify-between" aria-label="Primary">
        <a href="#home" data-cursor="nav" className="flex flex-col leading-none" aria-label={`${siteConfig.name}, back to top`}>
          <span className="text-[15px] font-bold tracking-[0.12em]">{siteConfig.brand}</span>
          <span className="label mt-1 hidden text-[10px] text-ash sm:block" style={{ letterSpacing: "0.03em", fontSize: "11px" }}>{siteConfig.shortRole}</span>
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                data-cursor="nav"
                aria-current={active === l.id ? "true" : undefined}
                className={`label relative py-2 transition-colors duration-300 hover:text-signal ${
                  active === l.id ? "text-bone" : "text-ash"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-signal transition-all duration-500 ${
                    active === l.id ? "w-full" : "w-0"
                  }`}
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Magnetic>
            <a
              href="#contact"
              data-cursor="button"
              className="btn-sheen label inline-flex items-center rounded-full border border-signal px-5 py-3 text-signal transition-colors duration-300 hover:bg-signal hover:text-ink"
            >
              LET&apos;S TALK ↗
            </a>
          </Magnetic>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line2 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-[68px] z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-10 md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <ul className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.4 }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between border-b border-line py-5 font-display font-semibold tracking-tight text-3xl"
                  >
                    {l.label}
                    <span className="label text-signal">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="btn-sheen btn-sheen-idle label flex w-full items-center justify-center rounded-full bg-action px-6 py-5 text-onaction"
              >
                LET&apos;S TALK ↗
              </a>
              <p className="label mt-6 text-center text-ash">{siteConfig.availability}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
