"use client";

import { useEffect, useRef } from "react";

const DEFAULT_LABELS: Record<string, string> = {
  button: "↗",
  view: "VIEW",
  play: "PLAY",
  drag: "DRAG",
  nav: "",
};

/**
 * Custom cursor + mouse-follow lighting.
 * - No React state on pointer move: everything is written straight to the DOM in a rAF loop.
 * - Disabled on touch / coarse pointers. Respects prefers-reduced-motion (no easing lag).
 * - Elements opt in with data-cursor="button|view|play|drag|nav" and optional data-cursor-label.
 */
export default function CursorLayer() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (!fine) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const html = document.documentElement;
    const r = root.current;
    const d = dot.current;
    const g = ring.current;
    const l = label.current;
    const gl = glow.current;
    if (!r || !d || !g || !l || !gl) return;

    html.classList.add("cursor-on");

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let rx = tx;
    let ry = ty;
    let gx = tx;
    let gy = ty;
    let raf = 0;
    let running = false;
    let shown = false;

    const draw = () => {
      d.style.transform = `translate3d(${tx}px,${ty}px,0)`;
      g.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      gl.style.transform = `translate3d(${gx}px,${gy}px,0)`;
    };

    const loop = () => {
      const ringEase = reduce ? 1 : 0.2;
      const glowEase = reduce ? 1 : 0.07;
      rx += (tx - rx) * ringEase;
      ry += (ty - ry) * ringEase;
      gx += (tx - gx) * glowEase;
      gy += (ty - gy) * glowEase;
      draw();
      const settled =
        Math.abs(tx - rx) < 0.1 && Math.abs(ty - ry) < 0.1 && Math.abs(tx - gx) < 0.1 && Math.abs(ty - gy) < 0.1;
      if (settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    const setState = (state: string, text = "") => {
      if (r.dataset.state !== state) r.dataset.state = state;
      if (l.textContent !== text) l.textContent = text;
    };

    const show = () => {
      if (shown) return;
      shown = true;
      r.classList.add("is-visible");
      gl.classList.add("is-on");
    };
    const hide = () => {
      shown = false;
      r.classList.remove("is-visible");
      gl.classList.remove("is-on");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        rx = tx;
        ry = ty;
        gx = tx;
        gy = ty;
        show();
      }
      start();
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || !(t instanceof Element)) return;
      if (t.closest("input,textarea,select")) {
        setState("text");
        return;
      }
      const el = t.closest<HTMLElement>("[data-cursor]");
      if (el) {
        const kind = el.dataset.cursor || "button";
        const text = el.dataset.cursorLabel ?? DEFAULT_LABELS[kind] ?? "";
        setState(kind, text);
        return;
      }
      if (t.closest("a,button,summary,[role='button']")) {
        setState("nav");
        return;
      }
      setState("default");
    };

    const onDown = () => {
      r.dataset.pressed = "true";
    };
    const onUp = () => {
      r.dataset.pressed = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    html.addEventListener("pointerleave", hide);
    html.addEventListener("pointerenter", show);

    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("cursor-on");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      html.removeEventListener("pointerleave", hide);
      html.removeEventListener("pointerenter", show);
    };
  }, []);

  return (
    <>
      <div ref={glow} className="glow" aria-hidden="true" />
      <div ref={root} className="cursor-root" data-state="default" aria-hidden="true">
        <div ref={ring} className="cursor-pos">
          <div className="cr">
            <span ref={label} />
          </div>
        </div>
        <div ref={dot} className="cursor-pos">
          <div className="cd" />
        </div>
      </div>
    </>
  );
}
