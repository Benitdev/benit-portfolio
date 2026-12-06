"use client";

import { motion, useReducedMotion } from "motion/react";
import { Quote } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scaleInView } from "@/lib/motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const { dict } = useLanguage();
  const t = dict.testimonials;
  const reduce = useReducedMotion();

  const visibleItems = t.items.filter(
    (item) =>
      item.quote.trim().length > 0 &&
      !item.quote.trim().startsWith("[") &&
      !item.author.trim().startsWith("["),
  );

  // Section stays hidden until at least one real endorsement is provided.
  if (!visibleItems.length) return null;

  return (
    <section id="endorsements" className="section-shell">
      <div className="section-inner">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} copy={t.subhead} />

        <div className="grid gap-4 md:grid-cols-2">
          {visibleItems.map((item, index) => (
            <motion.div key={`${item.author}-${index}`} {...scaleInView(reduce, { index })}>
              <GlassCard className="flex h-full flex-col p-6 sm:p-7" interactive={false}>
                <Quote className="size-6 text-accent/70" aria-hidden />
                <blockquote className="mt-4 flex-1 text-pretty text-[15px] leading-7 text-zinc-300">
                  {item.quote}
                </blockquote>
                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <p className="text-sm font-semibold text-zinc-100">{item.author}</p>
                  <p className="mt-0.5 text-[13px] text-zinc-400">{item.role}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
