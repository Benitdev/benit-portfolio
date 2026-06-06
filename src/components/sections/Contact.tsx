"use client";

import { FormEvent, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { motion } from "motion/react";
import { socials } from "@/data/portfolio";
import { contactCopy } from "@/data/copy";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FormState = "idle" | "sending" | "success" | "error";

const inputClass =
  "h-12 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-accent/60 focus:bg-white/[0.04]";

export function Contact() {
  const [status, setStatus] = useState<FormState>("idle");
  const [notice, setNotice] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    setNotice(contactCopy.submitNotice);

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

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? contactCopy.submitError);
      }

      setStatus("success");
      setNotice(data.message ?? contactCopy.submitSuccess);
      form.reset();
    } catch (error) {
      setStatus("error");
      setNotice(error instanceof Error ? error.message : contactCopy.submitError);
    }
  }

  return (
    <section id="contact" className="section-shell">
      <div className="section-inner">
        <SectionHeading title={contactCopy.title} copy={contactCopy.subhead} />

        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <GlassCard className="p-7" interactive={false}>
            <form className="grid gap-4" onSubmit={handleSubmit}>
              <input className="hidden" name="company" tabIndex={-1} autoComplete="off" />

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                    {contactCopy.nameLabel}
                  </span>
                  <input
                    className={inputClass}
                    name="name"
                    placeholder={contactCopy.namePlaceholder}
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                    {contactCopy.emailLabel}
                  </span>
                  <input
                    className={inputClass}
                    name="email"
                    placeholder={contactCopy.emailPlaceholder}
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                  {contactCopy.messageLabel}
                </span>
                <textarea
                  className="min-h-36 resize-none rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-accent/60 focus:bg-white/[0.04]"
                  name="message"
                  placeholder={contactCopy.messagePlaceholder}
                  required
                  minLength={10}
                  maxLength={4000}
                />
              </label>

              {notice ? (
                <div
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                      : status === "error"
                        ? "border-red-400/30 bg-red-400/10 text-red-200"
                        : "border-white/10 bg-white/[0.04] text-zinc-300"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {notice}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status === "sending"}
                className="group mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-[#1a1206] transition hover:brightness-[1.08] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? contactCopy.submitSending : contactCopy.submitIdle}
                {status === "sending" ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Send className="size-4 transition group-hover:translate-x-0.5" />
                )}
              </button>
            </form>
          </GlassCard>

          <div className="grid gap-3 content-start">
            {socials.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-white/[0.16] hover:bg-white/[0.04]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-zinc-300 transition group-hover:text-accent">
                  <social.icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-500">{social.label}</span>
                  <span className="block truncate text-sm font-medium text-zinc-200">{social.value}</span>
                </span>
              </motion.a>
            ))}

            <GlassCard className="mt-2 p-5" interactive={false}>
              <p className="text-base font-semibold text-zinc-100">{contactCopy.valueTitle}</p>
              <p className="mt-3 text-[13px] leading-6 text-zinc-400">{contactCopy.valueBody}</p>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
