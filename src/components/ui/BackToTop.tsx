"use client";

import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 640);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.9 }}
          transition={{ duration: 0.22 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-md border border-cyan-300/40 bg-black/55 text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.18)] backdrop-blur-xl transition hover:border-fuchsia-300/60 hover:text-fuchsia-100 hover:shadow-[0_0_34px_rgba(217,70,239,0.2)] sm:bottom-7 sm:right-7"
        >
          <span className="absolute inset-0 rounded-md bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.18),transparent_38%),radial-gradient(circle_at_80%_80%,rgba(217,70,239,0.16),transparent_40%)]" />
          <ArrowUp className="relative size-5" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
