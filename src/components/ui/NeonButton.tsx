import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type NeonButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function NeonButton({ href, children, variant = "primary", className }: NeonButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-md px-5 text-sm font-semibold uppercase tracking-[0.18em] transition duration-300",
        variant === "primary"
          ? "border border-cyan-300/60 bg-cyan-300/10 text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.26)] hover:bg-cyan-300/18"
          : "border border-fuchsia-300/40 bg-white/[0.035] text-fuchsia-100 hover:border-fuchsia-300/70 hover:bg-fuchsia-300/10",
        className,
      )}
    >
      <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-[120%]" />
      <span className="relative">{children}</span>
      <ArrowRight className="relative size-4 transition group-hover:translate-x-1" />
    </Link>
  );
}
