import { useState } from "react";
import { ChevronDown, MessageCircleQuestion, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { faqs } from "../data";
import { Section, SectionHeading } from "./Section";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq" className="bg-[var(--color-panel)] border-b border-[var(--color-line)]">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16 items-start">
        <div className="lg:sticky lg:top-24">
          <SectionHeading
            kicker="Before we start"
            title="Questions &"
            accent="clear answers"
            desc="Everything you need to know about timelines, pricing, code ownership, and working together, explained without tech jargon."
            className="mb-6"
          />

          <div className="rounded-[24px] border border-[var(--color-line)] bg-[var(--color-paper)] p-5 sm:p-6 shadow-xs">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-ink)] text-[var(--color-paper)]">
                <MessageCircleQuestion size={18} />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-[var(--color-ink)]">
                  Have a specific project in mind?
                </p>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--color-muted)]">
                  Tell me what you want to build and I&apos;ll reply within 24 hours with a clear plan.
                </p>
                <a
                  href="#contact"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("portfolio:hire-intent", {
                        detail: { subject: "Project Inquiry: Quick Question" },
                      })
                    )
                  }
                  className="group mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--color-ink)]"
                >
                  <span>Ask me directly</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-[24px] border transition-colors ${
                  isOpen
                    ? "border-[var(--color-ink)]/40 bg-[var(--color-paper)] shadow-sm"
                    : "border-[var(--color-line)] bg-[var(--color-paper)]/70 hover:border-[var(--color-ink)]/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base sm:text-lg font-medium text-[var(--color-ink)]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]" : "bg-[var(--color-panel)] text-[var(--color-ink)]"
                    }`}
                  >
                    <ChevronDown size={15} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.2, 0.65, 0.3, 0.9] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[var(--color-line)]/60 px-5 pb-5 pt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:px-6">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
