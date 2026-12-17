"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEscape, useLockBody } from "@/lib/hooks";

interface VideoLightboxProps {
  open: boolean;
  onClose: () => void;
  src?: string;
  poster?: string;
  title: string;
  /** 9:16 frame for reels */
  vertical?: boolean;
}

/** Fullscreen video viewer. Opens only after a click, so it plays right away with sound and native controls. */
export default function VideoLightbox({ open, onClose, src, poster, title, vertical = false }: VideoLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<Element | null>(null);
  const handleClose = useCallback(() => onClose(), [onClose]);

  useLockBody(open);
  useEscape(open, handleClose);

  useEffect(() => {
    if (open) {
      openerRef.current = document.activeElement;
      const id = window.setTimeout(() => closeRef.current?.focus(), 50);
      return () => window.clearTimeout(id);
    }
    if (openerRef.current instanceof HTMLElement) openerRef.current.focus();
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleClose}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={handleClose}
            aria-label="Close video"
            data-cursor="button"
            data-cursor-label="CLOSE"
            className="label absolute right-4 top-4 flex items-center gap-2 rounded-full border border-line2 px-4 py-3 text-bone transition-colors hover:border-signal hover:text-signal sm:right-8 sm:top-8"
          >
            CLOSE <X size={14} aria-hidden="true" />
          </button>
          <motion.div
            className={`relative overflow-hidden rounded-xl border border-line2 bg-graphite ${vertical ? "aspect-[9/16] h-[calc(100svh-7rem)] max-h-[920px]" : "aspect-video w-full max-w-6xl"}`}
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {src ? (
              <video className="h-full w-full bg-black object-contain" controls autoPlay loop playsInline preload="metadata" poster={poster || undefined}>
                <source src={src} />
                Your browser does not support video playback.
              </video>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                <span className="label text-signal">NO VIDEO ADDED YET</span>
                <p className="max-w-md text-ash">
                  Add your video file to <code className="text-bone">/public/videos</code> and set its path in{" "}
                  <code className="text-bone">data/site-config.ts</code> or <code className="text-bone">data/projects.ts</code>.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
