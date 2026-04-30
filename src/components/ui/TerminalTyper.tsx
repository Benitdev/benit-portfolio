"use client";

import { useEffect, useMemo, useState } from "react";
import { terminalLines } from "@/data/portfolio";

export function TerminalTyper() {
  const lines = useMemo(() => terminalLines, []);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const line = lines[lineIndex];
    const done = charIndex >= line.length;
    const timeout = window.setTimeout(
      () => {
        if (done) {
          setCharIndex(0);
          setLineIndex((current) => (current + 1) % lines.length);
          return;
        }
        setCharIndex((current) => current + 1);
      },
      done ? 1350 : 38,
    );

    return () => window.clearTimeout(timeout);
  }, [charIndex, lineIndex, lines]);

  return (
    <div className="inline-flex max-w-full items-center gap-3 rounded-md border border-cyan-300/20 bg-black/50 px-4 py-3 font-mono text-sm text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.12)] backdrop-blur-xl">
      <span className="text-fuchsia-300">~/portfolio</span>
      <span className="text-cyan-300">$</span>
      <span className="truncate">{lines[lineIndex].slice(0, charIndex)}</span>
      <span className="h-5 w-2 animate-pulse bg-cyan-200" />
    </div>
  );
}
