import { cn } from "@/lib/utils";

type BenitLogoProps = {
  className?: string;
  /** mark = monogram only; lockup = mark + wordmark text */
  variant?: "mark" | "lockup";
  title?: string;
};

/** A single-stroke b with an amber terminal: quiet at nav size, distinct as a favicon. */
function MarkGlyph({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={cn("block", className)}
      aria-hidden
    >
      <path
        d="M19 9V39.5C19 50.3 26.8 56 36.6 56C47.4 56 55 48.1 55 37.8C55 27.5 47.7 20 37.6 20C29.4 20 23.7 24.1 19 30.2"
        stroke="#f5f0e8"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36.8 20C47.5 20 55 27.5 55 37.8C55 48.1 47.4 56 36.6 56"
        stroke="#e3a857"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="49.5" y="34.5" width="7" height="7" rx="1.5" fill="#f0c283" />
    </svg>
  );
}

export function BenitLogo({
  className,
  variant = "lockup",
  title = "benit",
}: BenitLogoProps) {
  if (variant === "mark") {
    return (
      <span className={cn("inline-flex shrink-0", className)} role="img" aria-label={title}>
        <MarkGlyph className="size-full" />
      </span>
    );
  }

  return (
    <span
      className={cn("inline-flex shrink-0 items-center gap-2.5", className)}
      role="img"
      aria-label={title}
    >
      <MarkGlyph className="size-9 sm:size-10" />
      <span className="select-none text-[1.28rem] font-semibold leading-none tracking-[-0.035em] text-[#f5f0e8] sm:text-[1.42rem]">
        beni<span className="text-accent">t</span>
      </span>
    </span>
  );
}
