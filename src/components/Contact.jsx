import { useState, useEffect, useRef } from "react";
import { Mail, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../data";
import { Section, SectionHeading } from "./Section";
import { WhatsappIcon } from "./BrandIcons";
import { TiltCard } from "./TiltCard";

const whatsappNumber = profile.phone ? profile.phone.replace(/[^\d]/g, "") : "";
const whatsappUrl = `https://wa.me/${whatsappNumber}`;
const mailtoUrl = `mailto:${profile.email}`;

const INQUIRY_TYPES = [
  { label: "Full-time Role", subject: "Full-time Software / Backend Engineering Role" },
  { label: "Contract / Freelance", subject: "Contract Engineering & Backend Project" },
  { label: "GraphRAG & AI Systems", subject: "Applied AI & GraphRAG Architecture Inquiry" },
  { label: "Speaking / Collaboration", subject: "Speaking / Technical Collaboration" },
];

function ContactRow({ icon: Icon, label, value, copyValue, action }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard fallback */
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3.5 shadow-xs transition-colors hover:border-[var(--color-ink)]/40">
      <div className="flex items-center gap-3">
        <Icon className="h-4.5 w-4.5 shrink-0 text-[var(--color-muted)]" />
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            {label}
          </p>
          <p className="text-sm font-medium text-[var(--color-ink)]">{value}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {action && (
          <motion.a
            href={action.href}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1 rounded-full bg-[var(--color-ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-paper)] shadow-xs"
          >
            {action.label}
            <ArrowUpRight size={12} />
          </motion.a>
        )}
        {copyValue && (
          <motion.button
            type="button"
            onClick={handleCopy}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Copy ${label}`}
            className="flex items-center gap-1.5 rounded-full border border-[var(--color-line)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
          >
            {copied ? <Check size={12} className="text-[var(--color-ink)]" /> : <Copy size={12} />}
            {copied ? "Copied" : "Copy"}
          </motion.button>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [subject, setSubject] = useState("");
  const nameInputRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const handleHireIntent = (event) => {
      const nextSubject = event?.detail?.subject || INQUIRY_TYPES[0].subject;
      setSubject(nextSubject);
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    };

    window.addEventListener("portfolio:hire-intent", handleHireIntent);
    return () => window.removeEventListener("portfolio:hire-intent", handleHireIntent);
  }, []);

  const buildFormattedBody = () => {
    const form = formRef.current;
    if (!form) return "";
    const name = form.name.value || "Prospective Client";
    const email = form.email.value || "";
    const message = form.message.value || "";
    return `${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const subjectValue = subject || form.subject.value;
    const body = buildFormattedBody();
    const link = `${mailtoUrl}?subject=${encodeURIComponent(subjectValue)}&body=${encodeURIComponent(body)}`;
    window.location.href = link;
    setSent(true);
  };

  const handleCopyInquiry = async () => {
    const form = formRef.current;
    if (!form) return;
    const subjectValue = subject || form.subject.value || "Software Development Inquiry";
    const fullText = `To: ${profile.email}\nSubject: ${subjectValue}\n\n${buildFormattedBody()}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      /* clipboard fallback */
    }
  };

  return (
    <Section id="contact">
      <SectionHeading kicker="Let's connect" title="In sync?" accent="Let's talk" />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] items-start">
        {/* Contact Quick Info Panel */}
        <TiltCard maxTilt={5}>
          <div className="h-full rounded-[32px] border border-[var(--color-line)] bg-[var(--color-panel)] p-7 sm:p-9 shadow-sm">
            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
              <div className="w-36 shrink-0 overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-ink)] shadow-sm sm:w-40">
                <img
                  src={profile.portrait || "/assets/professional-portrait.jpg"}
                  alt={`${profile.name} — ${profile.role}`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-center">
                <span className="inline-flex w-fit items-center self-center rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)] sm:self-start">
                  Available for Hire
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[var(--color-ink)]">
                  {profile.name}
                </h3>
                <p className="text-xs font-medium text-[var(--color-muted)]">{profile.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  Looking for a software developer to build an MVP, backend API, payment integration, or AI
                  assistant? Share your scope—I reply within 24 hours with next steps.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <ContactRow
                icon={Mail}
                label="Direct email"
                value={profile.email}
                copyValue={profile.email}
                action={{ label: "Email me", href: mailtoUrl }}
              />
              <ContactRow
                icon={WhatsappIcon}
                label="Phone & WhatsApp"
                value={profile.phone}
                copyValue={profile.phone}
                action={{ label: "WhatsApp", href: whatsappUrl }}
              />
              <ContactRow
                icon={MapPin}
                label="Current location"
                value={`${profile.location} (${profile.locationNote})`}
              />
            </div>
          </div>
        </TiltCard>

        {/* Form Panel */}
        <TiltCard maxTilt={4}>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-[32px] border border-[var(--color-line)] bg-[var(--color-panel)] p-7 sm:p-9 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-line)]/70 pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink)]">
                Start a project or role inquiry
              </span>
              <span className="text-xs text-[var(--color-muted)]">
                Replies in &lt;24h &middot; Free 20-min discovery call
              </span>
            </div>
            <div>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Work with me
              </span>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((item) => {
                  const selected = subject === item.subject;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setSubject(item.subject)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                          : "border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
                Your name
              </label>
              <input
                ref={nameInputRef}
                id="name"
                name="name"
                required
                placeholder="e.g. Sarah Jenkins"
                className="w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-ink)] shadow-xs"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
                Your email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="e.g. sarah@company.com"
                className="w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-ink)] shadow-xs"
              />
            </div>

            <div>
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Engineering role / project collaboration"
                className="w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-ink)] shadow-xs"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Hi Mercy, I enjoyed your work on DigiCow AI..."
                className="w-full resize-none rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-ink)] shadow-xs"
              />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 rounded-full bg-[var(--color-ink)] px-6 py-3.5 text-sm font-medium text-[var(--color-paper)] shadow-sm"
              >
                {sent ? "Opening mail client..." : "Send message"}
              </motion.button>

              <button
                type="button"
                onClick={handleCopyInquiry}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
              >
                {copiedSummary ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedSummary ? "Copied!" : "Copy text"}</span>
              </button>
            </div>

            {sent && (
              <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                Opening your email app addressed to {profile.email}. No desktop mail client? Click{" "}
                <strong>Copy text</strong> above or message me directly on{" "}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[var(--color-ink)] underline underline-offset-2"
                >
                  WhatsApp
                </a>
                .
              </p>
            )}
          </form>
        </TiltCard>
      </div>
    </Section>
  );
}