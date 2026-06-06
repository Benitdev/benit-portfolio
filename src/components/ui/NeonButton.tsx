import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
        "group relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-sm font-medium transition duration-300 active:scale-[0.98]",
        variant === "primary"
          ? "bg-accent text-[#1a1206] shadow-[0_8px_32px_-8px_rgba(227,168,87,0.55)] hover:brightness-110"
          : "border border-white/15 bg-white/[0.02] text-zinc-200 hover:border-white/25 hover:bg-white/[0.05] hover:text-white",
        className,
      )}
    >
      {variant === "primary" ? (
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 opacity-0 transition group-hover:opacity-100" />
      ) : null}
      <span className="relative">{children}</span>
      <ArrowUpRight className="relative size-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
