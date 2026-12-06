"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { socials } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { fadeUpInView } from "@/lib/motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FormState = "idle" | "sending" | "success" | "error";

const inputClass =
  "h-12 rounded-[6px] border border-white/[0.13] bg-white/[0.025] px-4 text-base text-zinc-100 transition placeholder:text-zinc-400 focus:border-accent/70 focus:bg-white/[0.045] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function Contact() {
  const { dict } = useLanguage();
  const t = dict.contact;
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<FormState>("idle");
  const [notice, setNotice] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    setNotice(t.submitNotice);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          company: formData.get("company"),
        }),
      });

      let data: { message?: string } = {};
      try {
        data = (await response.json()) as { message?: string };
      } catch {
        // Non-JSON upstream error body; fall back to localized copy below.
      }

      if (!response.ok) {
        throw new Error(data.message ?? t.submitError);
      }

      setStatus("success");
      setNotice(data.message ?? t.submitSuccess);
      form.reset();
    } catch (error) {
      setStatus("error");
      setNotice(error instanceof Error ? error.message : t.submitError);
    }
  }

  return (
    <section id="contact" className="section-shell">
      <div className="section-inner">
        <SectionHeading title={t.title} copy={t.subhead} />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <GlassCard className="p-6 sm:p-7" interactive={false}>
            <form
              className="grid gap-5"
              onSubmit={handleSubmit}
              onInput={() => {
                if (status === "success" || status === "error") {
                  setStatus("idle");
                  setNotice("");
                }
              }}
              aria-busy={status === "sending"}
            >
              <input
                className="hidden"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-[13px] font-medium text-zinc-300">
                    {t.nameLabel}
                  </span>
                  <input
                    className={inputClass}
                    name="name"
                    placeholder={t.namePlaceholder}
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-[13px] font-medium text-zinc-300">
                    {t.emailLabel}
                  </span>
                  <input
                    className={inputClass}
                    name="email"
                    placeholder={t.emailPlaceholder}
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-[13px] font-medium text-zinc-300">
                  {t.messageLabel}
                </span>
                <textarea
                  className="min-h-36 resize-y rounded-[6px] border border-white/[0.13] bg-white/[0.025] px-4 py-3 text-base leading-7 text-zinc-100 transition placeholder:text-zinc-400 focus:border-accent/70 focus:bg-white/[0.045] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  name="message"
                  placeholder={t.messagePlaceholder}
                  required
                  minLength={10}
                  maxLength={4000}
                />
              </label>

              {notice ? (
                <div
                  className={`flex items-start gap-2.5 rounded-[6px] border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                      : status === "error"
                        ? "border-red-400/30 bg-red-400/10 text-red-200"
                        : "border-white/10 bg-white/[0.04] text-zinc-300"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {status === "success" ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> : null}
                  {status === "error" ? <AlertCircle className="mt-0.5 size-4 shrink-0" /> : null}
                  {status === "sending" ? <Loader2 className="mt-0.5 size-4 shrink-0 animate-spin" /> : null}
                  <span>{notice}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status === "sending"}
                aria-disabled={status === "sending"}
                className="group mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-accent px-6 text-[15px] font-semibold text-[#1a1206] transition hover:brightness-[1.08] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? t.submitSending : t.submitIdle}
                {status === "sending" ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Send className="size-4 transition group-hover:translate-x-0.5" />
                )}
              </button>
            </form>
          </GlassCard>

          <div className="grid gap-3 content-start">
            {socials.map((social, index) => {
              const isExternal = social.href.startsWith("http");
              return (
              <motion.a
                key={social.href}
                href={social.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                {...fadeUpInView(reduce, { index, distance: 16, duration: 0.5 })}
                className="group flex min-h-20 items-center gap-4 rounded-[8px] border border-white/[0.1] bg-white/[0.02] p-5 transition hover:-translate-y-0.5 hover:border-accent/30 hover:bg-white/[0.04]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-[6px] border border-white/[0.1] bg-white/[0.02] text-zinc-300 transition group-hover:border-accent/25 group-hover:text-accent">
                  <social.icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] text-zinc-400">{dict.socialLabels[index]}</span>
                  <span className="block truncate text-[15px] font-medium text-zinc-200">{social.value}</span>
                </span>
              </motion.a>
              );
            })}

            <GlassCard className="mt-2 p-5" interactive={false}>
              <p className="text-base font-semibold text-zinc-100">{t.valueTitle}</p>
              <p className="mt-3 text-[15px] leading-7 text-zinc-300">{t.valueBody}</p>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
