"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { getLenis } from "@/lib/smooth-scroll";

export default function Lightbox({
  src,
  onClose,
}: {
  src: string | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!src) return;
    const activeElement = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const wasLocked = document.body.style.position === "fixed";
    const scrollY = window.scrollY;
    const previous = {
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
      rootOverflow: document.documentElement.style.overflow,
    };
    if (!wasLocked) {
      getLenis()?.stop();
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    return () => {
      document.removeEventListener("keydown", onKey);
      if (!wasLocked) {
        document.body.style.position = previous.position;
        document.body.style.top = previous.top;
        document.body.style.width = previous.width;
        document.body.style.overflow = previous.overflow;
        document.documentElement.style.overflow = previous.rootOverflow;
        window.scrollTo(0, scrollY);
        getLenis()?.start();
      }
      activeElement?.focus({ preventScroll: true });
    };
  }, [src]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {src && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged image"
          data-lenis-prevent
          className="fixed inset-0 z-[300] flex items-center justify-center overflow-hidden overscroll-contain bg-black/95 p-4 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={onClose}
        >
          <motion.img
            src={src}
            alt="Enlarged view"
            className="max-h-[88vh] max-w-[92vw] object-contain"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close"
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center border border-white/10 text-lg text-silver transition-colors duration-300 hover:border-acid hover:text-acid"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
