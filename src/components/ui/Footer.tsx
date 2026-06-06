import Link from "next/link";
import { socials } from "@/data/portfolio";
import { footerCopy } from "@/data/copy";
import { NeonButton } from "@/components/ui/NeonButton";

export function Footer() {
  return (
    <footer className="relative px-5 pb-12 pt-16 sm:px-8 lg:px-10">
      <div className="section-inner">
        <div className="glass-panel overflow-hidden rounded-2xl p-8 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <p className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50">{footerCopy.headline}</p>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{footerCopy.subhead}</p>
            </div>
            <NeonButton href="#contact">{footerCopy.cta}</NeonButton>
          </div>

          <div className="hairline my-8" />

          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-zinc-200">Phan Van Thien</p>
              <p className="mt-1 text-xs text-zinc-500">{footerCopy.role}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
                >
                  <social.icon className="size-4" />
                  {social.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-zinc-600 sm:text-left">
          © {new Date().getFullYear()} Phan Van Thien. {footerCopy.credit}
        </p>
      </div>
    </footer>
  );
}
