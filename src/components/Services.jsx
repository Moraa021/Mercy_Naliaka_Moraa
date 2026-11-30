import { Server, CreditCard, Sparkles, Smartphone, CheckCircle2, ArrowRight, Briefcase } from "lucide-react";
import { motion } from "motion/react";
import { services, deliverySteps } from "../data";
import { Section, SectionHeading } from "./Section";
import { TiltCard } from "./TiltCard";

const SERVICE_ICONS = {
  server: Server,
  creditCard: CreditCard,
  sparkles: Sparkles,
  smartphone: Smartphone,
};

function dispatchProjectIntent(subject) {
  window.dispatchEvent(new CustomEvent("portfolio:hire-intent", { detail: { subject } }));
}

export default function Services() {
  return (
    <Section id="services" className="bg-[var(--color-paper)] border-b border-[var(--color-line)]">
      <p className="mb-5 max-w-2xl rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-3 text-xs sm:text-sm text-[var(--color-muted)]">
        Hiring for a business or organization rather than an engineering team? Here is how I turn business workflows into reliable software.
      </p>

      <SectionHeading
        kicker="Client services"
        title="What I can build"
        accent="for your business"
        desc="Whether you are launching a new app, accepting M-Pesa (Daraja & Paystack) and card payments automatically, or building a smart assistant trained on your own guides, I handle the build from start to launch in plain language."
      />

      {/* 4 Client-Focused Service Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {services.map((service) => {
          const Icon = SERVICE_ICONS[service.icon] || Server;
          return (
            <TiltCard key={service.title} maxTilt={4} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-[28px] border border-[var(--color-line)] bg-[var(--color-panel)] p-6 sm:p-8 shadow-sm transition-all duration-300 hover:border-[var(--color-ink)]/50 hover:shadow-md">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-ink)] text-[var(--color-paper)] shadow-xs">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-1 font-sans text-[11px] font-medium text-[var(--color-muted)]">
                      {service.idealFor}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {service.outcome}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[var(--color-line)]/70 pt-4">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--color-ink)]/90">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[var(--color-ink)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--color-line)]/60 flex items-center justify-between">
                  <a
                    href="#contact"
                    onClick={() => dispatchProjectIntent(`Project Inquiry: ${service.title}`)}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--color-ink)] transition-colors hover:opacity-80"
                  >
                    <span>Scope this build</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </TiltCard>
          );
        })}
      </div>

      {/* 3-Step Client Delivery Process */}
      <div className="mt-10 rounded-[32px] border border-[var(--color-line)] bg-[var(--color-ink)] p-7 sm:p-10 text-[var(--color-paper)] shadow-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-300">
              How we work together
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              Clear scope, weekly demos, full code ownership.
            </h3>
          </div>
          <motion.a
            href="#contact"
            onClick={() => dispatchProjectIntent("Project Inquiry: Software Development Build")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[var(--color-paper)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-sm"
          >
            <Briefcase size={15} strokeWidth={2} />
            <span>Hire me for your build</span>
          </motion.a>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {deliverySteps.map((s) => (
            <div key={s.step} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <span className="font-mono text-xs font-semibold text-amber-300">STEP {s.step}</span>
              <h4 className="mt-2 font-display text-lg font-medium text-[var(--color-paper)]">
                {s.title}
              </h4>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-300">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
