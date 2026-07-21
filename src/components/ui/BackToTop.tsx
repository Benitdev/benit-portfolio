"use client";

import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { springSnappy } from "@/lib/motion";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 640);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {visible ? (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.94 }}
          whileHover={reduce ? undefined : { y: -4, scale: 1.06 }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
          transition={reduce ? { duration: 0 } : springSnappy}
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          className="fixed bottom-6 right-6 z-40 grid size-11 place-items-center rounded-full border border-white/12 bg-black/50 text-zinc-300 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-colors hover:border-accent/40 hover:text-accent"
        >
          <ArrowUp className="size-5" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
