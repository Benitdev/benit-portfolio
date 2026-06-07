"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { springSnappy } from "@/lib/motion";

type NeonButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function NeonButton({ href, children, variant = "primary", className }: NeonButtonProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="inline-block"
      whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={springSnappy}
    >
      <Link
        href={href}
        className={cn(
          "group relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-sm font-medium transition-colors duration-300",
          variant === "primary"
            ? "bg-accent text-[#1a1206] shadow-[0_8px_32px_-8px_rgba(227,168,87,0.55)] hover:shadow-[0_12px_40px_-8px_rgba(227,168,87,0.65)]"
            : "border border-white/15 bg-white/[0.02] text-zinc-200 hover:border-white/25 hover:bg-white/[0.05] hover:text-white",
          className,
        )}
      >
        {variant === "primary" ? (
          <span className="animate-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        ) : null}
        <span className="relative">{children}</span>
        <ArrowUpRight className="relative size-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </motion.div>
  );
}
