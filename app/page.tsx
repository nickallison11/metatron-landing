"use client";

import { ChatGPTLogo, ClaudeLogo, GeminiLogo, GrokLogo } from "@/components/AppLogos";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const PLATFORM = "https://kevin.metatron.id";
const TELEGRAM_KEVIN = "https://t.me/Kevinmetatron_bot";
const WHATSAPP_KEVIN = "https://wa.me/15559439544";
const METATRON_DAO = "https://metatrondao.io";

function EcosystemBrandLogo({
  kind,
  size = "md",
}: {
  kind: "linkedin" | "telegram" | "x" | "discord" | "whatsapp";
  size?: "md" | "sm";
}) {
  const iconClass =
    size === "sm" ? "h-5 w-5 shrink-0" : "h-10 w-10 shrink-0";
  const xWrapClass =
    size === "sm"
      ? "flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white"
      : "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white";
  const xSvgDim = size === "sm" ? 13 : 26;
  switch (kind) {
    case "linkedin":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden
        >
          <path
            fill="#0A66C2"
            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
          />
        </svg>
      );
    case "telegram":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden
        >
          <path
            fill="#229ED9"
            d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
          />
        </svg>
      );
    case "x":
      return (
        <span className={xWrapClass}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={xSvgDim}
            height={xSvgDim}
            aria-hidden
          >
            <path
              fill="#000000"
              d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
            />
          </svg>
        </span>
      );
    case "discord":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden
        >
          <path
            fill="#5865F2"
            d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
          />
        </svg>
      );
    case "whatsapp":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden
        >
          <path
            fill="#25D366"
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.883 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
          />
        </svg>
      );
    default:
      return null;
  }
}

export default function Home() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [planRole, setPlanRole] = useState<"founder" | "investor">("founder");
  const roleLabel = planRole === "founder" ? "Founder" : "Investor";
  const [waitlistName, setWaitlistName] = useState("");
  const [waitlistStartup, setWaitlistStartup] = useState("");
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistStatus, setWaitlistStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleWaitlistSubmit(e: React.FormEvent) {
    e.preventDefault();
    setWaitlistStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: waitlistName,
          startup_name: waitlistStartup,
          email: waitlistEmail,
          tier: `${roleLabel} Basic / Pro`,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setWaitlistStatus("success");
      setWaitlistName("");
      setWaitlistStartup("");
      setWaitlistEmail("");
    } catch {
      setWaitlistStatus("error");
    }
  }

  return (
    <>
      <header className="nav-metatron fixed top-0 left-0 right-0 z-50">
        <nav className="flex w-full items-center justify-between border-b border-[var(--border)] px-4 py-5 sm:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Image
              src="/metatron-logo.png"
              alt="metatron"
              width={37}
              height={42}
              className="h-[42px] w-auto"
              unoptimized
            />
          </Link>

          <div className="hidden items-center gap-4 text-sm text-[var(--text-muted)] sm:gap-6 md:flex">
            <a
              href="#kevin"
              className="transition hover:text-[var(--text)]"
            >
              Kevin
            </a>
            <a
              href="#pricing"
              className="transition hover:text-[var(--text)]"
            >
              Pricing
            </a>
            <a
              href="#token"
              className="hidden transition hover:text-[var(--text)]"
            >
              Token
            </a>
            <a
              href="#ecosystem"
              className="transition hover:text-[var(--text)]"
            >
              Ecosystem
            </a>
            <a
              href={PLATFORM}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)]"
            >
              Launch app
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="rounded-full border border-[var(--border)] p-2 text-[var(--text-muted)]"
            >
              {menuOpen ? (
                <svg
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="flex flex-col gap-4 border-t border-[var(--border)] bg-[var(--bg)] px-6 py-4 text-sm text-[var(--text-muted)] md:hidden">
            <a
              href="#kevin"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[var(--text)]"
            >
              Kevin
            </a>
            <a
              href="#pricing"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[var(--text)]"
            >
              Pricing
            </a>
            <a
              href="#token"
              onClick={() => setMenuOpen(false)}
              className="hidden transition hover:text-[var(--text)]"
            >
              Token
            </a>
            <a
              href="#ecosystem"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[var(--text)]"
            >
              Ecosystem
            </a>
            <a
              href={PLATFORM}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-fit rounded-full bg-[var(--accent)] px-4 py-2 font-medium text-white transition hover:bg-[var(--accent-hover)]"
            >
              Launch app
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pb-24 pt-28 text-center sm:px-6">
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-90"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(108,92,231,0.18), transparent 55%)",
            }}
          />
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2 text-sm text-[var(--text-muted)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            Credibility, both ways.
          </div>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-[var(--text)] sm:text-5xl md:text-6xl">
            Great founders exist <em>everywhere</em>. Now capital can find them.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)] sm:text-xl">
            Founders show who they are and what they&apos;ve built. Investors
            find credible founders matched to their thesis.
          </p>
          <div className="mt-10 flex justify-center">
            <a
              href="#roles"
              className="inline-flex min-w-[200px] justify-center rounded-full bg-[var(--accent)] px-8 py-3 font-medium text-white transition hover:bg-[var(--accent-hover)]"
            >
              Get started here
            </a>
          </div>
        </section>

        {/* Who it's for */}
        <section
          id="roles"
          className="mx-auto max-w-4xl scroll-mt-24 px-4 pb-10 sm:px-6"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                role: "Founders",
                title:
                  "Build credibility. Get in front of investors who should know you.",
                points: [
                  "A public profile and deck investors can trust",
                  "An Angel Score that shows where you stand",
                  "See which investors view your deck",
                ],
                cta: "Sign up as a founder",
                href: `${PLATFORM}/auth/signup?role=founder`,
                primary: true,
              },
              {
                role: "Investors",
                title:
                  "Credible founders, matched to your thesis. No cold pitches.",
                points: [
                  "Browse founder profiles and decks",
                  "Find startups that fit what you invest in",
                  "See every founder's score before you take a meeting",
                ],
                cta: "Sign up as an investor",
                href: `${PLATFORM}/auth/signup?role=investor`,
                primary: false,
              },
            ].map((card) => (
              <div
                key={card.role}
                className="flex flex-col gap-5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-7"
              >
                <p
                  className="text-xs uppercase tracking-widest text-[var(--accent-teal)]"
                  style={{ fontFamily: "var(--font-mono), monospace" }}
                >
                  {card.role}
                </p>
                <h3 className="text-xl font-semibold leading-snug text-[var(--text)]">
                  {card.title}
                </h3>
                <ul className="flex-1 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {card.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span className="shrink-0 text-[var(--accent)]" aria-hidden>
                        ✓
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-2.5 text-center text-xs text-[var(--text-muted)]">
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      card.primary
                        ? "inline-flex justify-center rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)]"
                        : "inline-flex justify-center rounded-full border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
                    }
                  >
                    {card.cta}
                  </a>
                  Free to start
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                    <path d="M20 3v4" />
                    <path d="M22 5h-4" />
                    <path d="M4 17v2" />
                    <path d="M5 18H3" />
                  </svg>
                ),
                title: "AI-Powered Matching",
                body: "Kevin, our AI agent, learns what founders need and matches them with the right investors — no cold emails, no gatekeepers.",
              },
              {
                icon: (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                ),
                title: "Global from day one",
                body: "Founders and investors anywhere. Strongest where capital is hardest to reach: Africa, Latin America and Asia.",
              },
              {
                icon: (
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                ),
                title: "On-Chain Identity",
                body: "When you join metatron, you get a portable, verifiable metatron ID. Your pitch data, track record, and connections are stored on IPFS — owned by you, not us. Take it anywhere.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--accent-teal)]">
                  {card.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--text)]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Kevin */}
        <section
          id="kevin"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6"
        >
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div
              className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-5 font-mono text-sm leading-relaxed shadow-lg"
              style={{ fontFamily: "var(--font-mono), monospace" }}
            >
              <div className="mb-4 flex gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <p className="text-[var(--text)]">
                <span className="text-[var(--accent-teal)]">you →</span>{" "}
                I&apos;m building a fintech in Lagos and looking for pre-seed
                investors who understand African markets.
              </p>
              <p className="mt-4 text-[var(--text)]">
                <span className="text-[var(--accent)]">kevin →</span> I&apos;ve
                found 3 investors with active Africa fintech mandates. Two have
                invested in Lagos-based startups before. I&apos;ll set up warm
                intros — would you like to review their profiles first?
              </p>
              <p className="mt-4 text-[var(--text)]">
                <span className="text-[var(--accent-teal)]">you →</span> Yes,
                show me.
              </p>
              <p className="mt-4 text-[var(--text)]">
                <span className="text-[var(--accent)]">kevin →</span> Sending
                profiles now. I&apos;ll also notify them you&apos;re interested
                so they can review your startup submission.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">
                Meet Kevin
              </h2>
              <p className="mt-4 text-[var(--text-muted)] leading-relaxed">
                Kevin is metatron&apos;s AI agent. He lives on the web, WhatsApp
                and Telegram, and inside Claude, ChatGPT, Gemini and Grok. He learns about you, and makes introductions between
                founders, connectors and investors that actually make sense.
              </p>
              <p className="mt-4 text-[var(--text-muted)] leading-relaxed">
                No pitch decks lost in inboxes. No awkward networking events.
                Just intelligent, contextual matchmaking powered by your real
                data.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={PLATFORM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- small inline brand mark in link */}
                  <img
                    src="/metatron-logo.png"
                    alt="metatron"
                    className="h-6 w-auto"
                  />
                  Kevin
                </a>
                <a
                  href={WHATSAPP_KEVIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]/40"
                >
                  <EcosystemBrandLogo kind="whatsapp" size="sm" />
                  WhatsApp
                </a>
                <a
                  href={TELEGRAM_KEVIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]/40"
                >
                  <EcosystemBrandLogo kind="telegram" size="sm" />
                  Telegram
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Your metatron ID */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-10 md:p-16">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--text-muted)]">
                  Your data. Your identity.
                </div>
                <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">
                  You own your metatron ID
                </h2>
                <p className="mt-4 leading-relaxed text-[var(--text-muted)]">
                  When you create your metatron profile, your pitch data,
                  documents, and track record are stored on IPFS — a
                  decentralised network. We don&apos;t own your data. No one
                  does but you.
                </p>
                <p className="mt-4 leading-relaxed text-[var(--text-muted)]">
                  Your metatron ID is portable and verifiable. If you ever leave
                  the platform, your data leaves with you. No lock-in, no black
                  box, no surprises.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Decentralised storage",
                    body: "Your pitch and profile data is pinned to IPFS — not stored in a database we control.",
                  },
                  {
                    title: "You hold the keys",
                    body: "Your data is tied to your identity, not our platform. It belongs to you.",
                  },
                  {
                    title: "Verifiable on-chain",
                    body: "Your track record is anchored on Solana — transparent, tamper-proof, and independently verifiable.",
                  },
                  {
                    title: "No vendor lock-in",
                    body: "Export or migrate your data at any time. We built this for founders, not for ourselves.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg)] p-5"
                  >
                    <h4 className="text-sm font-semibold text-[var(--text)]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-3 text-[var(--text-muted)]">
              Start free. Upgrade when you&apos;re ready.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-card)] p-1">
              {(["founder", "investor"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setPlanRole(r)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                    planRole === r
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {r === "founder" ? "Founders" : "Investors"}
                </button>
              ))}
            </div>
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-card)] p-1">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  billing === "monthly"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling("annual")}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  billing === "annual"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                Annual
              </button>
            </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {/* Free */}
            <div className="flex flex-col rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-6">
              <h3 className="text-lg font-semibold text-[var(--text)]">Free</h3>
              <p className="mt-4 font-serif text-5xl text-[var(--text)]">$0</p>
              {planRole === "founder" ? (
                <ul className="mt-6 flex-1 space-y-2 text-sm text-[var(--text-muted)]">
                  <li>· Kevin on WhatsApp, Telegram or your own AI</li>
                  <li>· Kevin on fast AI models · daily limit</li>
                  <li>· Founder profile + pitch deck</li>
                  <li>· Angel Score</li>
                  <li>· 1 investor match/week</li>
                </ul>
              ) : (
                <ul className="mt-6 flex-1 space-y-2 text-sm text-[var(--text-muted)]">
                  <li>· Kevin on WhatsApp, Telegram or your own AI</li>
                  <li>· Kevin on fast AI models · daily limit</li>
                  <li>· Browse founder profiles + decks</li>
                  <li>· 1 founder match/week</li>
                </ul>
              )}
              <a
                href={`${PLATFORM}/auth/signup?role=${planRole}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex justify-center rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)]"
              >
                Get started free
              </a>
            </div>

            {/* Founder Basic */}
            <div className="relative flex flex-col rounded-[var(--radius)] border-2 border-[var(--accent)] bg-[var(--bg-card)] p-6 shadow-[0_0_40px_rgba(108,92,231,0.15)] blur-sm pointer-events-none select-none">
              <span className="absolute right-4 top-4 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-0.5 text-xs text-[var(--text-muted)]">
                Coming soon
              </span>
              <h3 className="text-lg font-semibold text-[var(--text)]">
                Basic
              </h3>
              {billing === "monthly" ? (
                <p className="mt-4 font-serif text-5xl text-[var(--text)]">
                  $19.99
                  <span className="text-base font-normal text-[var(--text-muted)]">
                    {" "}
                    /mo
                  </span>
                </p>
              ) : (
                <p className="mt-4 font-serif text-5xl text-[var(--text)]">
                  $199.99
                  <span className="text-base font-normal text-[var(--text-muted)]">
                    {" "}
                    /yr
                  </span>
                </p>
              )}
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {billing === "monthly"
                  ? "or $199.99/yr (save ~2 months)"
                  : "save ~2 months vs monthly"}
              </p>
              {planRole === "founder" ? (
                <ul className="mt-6 flex-1 space-y-2 text-sm text-[var(--text-muted)]">
                  <li>· Everything in Free</li>
                  <li>· Kevin on stronger AI models</li>
                  <li>· Voice replies from Kevin</li>
                  <li>· 3 investor matches/week</li>
                  <li>· Strong-match alerts</li>
                  <li>· 20 search results with details</li>
                  <li>· Kevin fills in your profile from your deck, website or LinkedIn</li>
                  <li>· Full Angel Score breakdown</li>
                </ul>
              ) : (
                <ul className="mt-6 flex-1 space-y-2 text-sm text-[var(--text-muted)]">
                  <li>· Everything in Free</li>
                  <li>· Kevin on stronger AI models</li>
                  <li>· Voice replies from Kevin</li>
                  <li>· 3 founder matches/week</li>
                  <li>· Strong-match alerts</li>
                  <li>· 20 search results with details</li>
                  <li>· Kevin fills in your profile from your website or LinkedIn</li>
                </ul>
              )}
              <button
                type="button"
                disabled
                className="mt-8 inline-flex w-full cursor-not-allowed items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-muted)]"
              >
                Coming soon
              </button>
            </div>

            {/* Founder Pro */}
            <div className="relative flex flex-col rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-6 blur-sm pointer-events-none select-none">
              <span className="absolute right-4 top-4 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-0.5 text-xs text-[var(--text-muted)]">
                Coming soon
              </span>
              <h3 className="text-lg font-semibold text-[var(--text)]">
                Pro
              </h3>
              {billing === "monthly" ? (
                <p className="mt-4 font-serif text-5xl text-[var(--text)]">
                  $39.99
                  <span className="text-base font-normal text-[var(--text-muted)]">
                    {" "}
                    /mo
                  </span>
                </p>
              ) : (
                <p className="mt-4 font-serif text-5xl text-[var(--text)]">
                  $399.99
                  <span className="text-base font-normal text-[var(--text-muted)]">
                    {" "}
                    /yr
                  </span>
                </p>
              )}
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {billing === "monthly" ? "or $399.99/yr" : "per year"}
              </p>
              {planRole === "founder" ? (
                <ul className="mt-6 flex-1 space-y-2 text-sm text-[var(--text-muted)]">
                  <li>· Everything in Basic</li>
                  <li>· Kevin on our most capable AI models</li>
                  <li>· 10 investor matches/week</li>
                  <li>· 50 search results</li>
                </ul>
              ) : (
                <ul className="mt-6 flex-1 space-y-2 text-sm text-[var(--text-muted)]">
                  <li>· Everything in Basic</li>
                  <li>· Kevin on our most capable AI models</li>
                  <li>· 10 founder matches/week</li>
                  <li>· 50 search results</li>
                </ul>
              )}
              <button
                type="button"
                disabled
                className="mt-8 inline-flex w-full cursor-not-allowed items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-muted)]"
              >
                Coming soon
              </button>
            </div>
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-center text-xs text-[var(--text-muted)]">
            Features and pricing for Basic and Pro plans may change at time of
            launch.
          </p>

          {/* Waitlist */}
          <div className="mx-auto mt-16 max-w-lg rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-8 text-center">
            <h3 className="text-xl font-semibold text-[var(--text)]">
              Be first to access Basic & Pro
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Basic and Pro are coming soon. Join the waitlist and
              we&apos;ll notify you when they launch.
            </p>
            {waitlistStatus === "success" ? (
              <p className="mt-6 text-[var(--accent-teal)]">
                You&apos;re on the list! We&apos;ll be in touch.
              </p>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={waitlistName}
                  onChange={(e) => setWaitlistName(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder={
                    planRole === "founder" ? "Startup name" : "Fund or firm name"
                  }
                  value={waitlistStartup}
                  onChange={(e) => setWaitlistStartup(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={waitlistStatus === "loading"}
                  className="w-full rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)] disabled:opacity-60"
                >
                  {waitlistStatus === "loading"
                    ? "Joining…"
                    : "Join waitlist →"}
                </button>
                {waitlistStatus === "error" && (
                  <p className="text-sm text-red-400">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>
        </section>

        {/* MTN Token */}
        <section
          id="token"
          className="mx-auto hidden max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6"
        >
          <div className="mx-auto max-w-[600px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] px-6 py-10 text-center sm:px-8">
            <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">
              MTN Token
            </h2>
            <p className="mt-3 text-[var(--text-muted)] leading-relaxed">
              The utility token powering access, incentives, and governance
              across the metatron network. Minted on Solana.
            </p>
            <span className="mt-6 inline-block rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1 text-xs text-[var(--text-muted)]">
              Coming soon
            </span>
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)]">
              MTN token functionality including staking, governance, and access
              tiers is currently in development.
            </p>
            <a
              href={METATRON_DAO}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1 font-medium text-[var(--accent)] transition hover:text-[var(--accent-hover)]"
            >
              Learn more at metatrondao.io →
            </a>
          </div>
        </section>

        {/* Ecosystem */}
        <section
          id="ecosystem"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">
              Ecosystem
            </h2>
            <p className="mt-3 text-[var(--text-muted)]">
              Where Kevin lives.
            </p>
          </div>
          <div className="mt-12 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <a
                href={PLATFORM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-5 transition hover:border-[var(--accent)]/40"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- explicit <img> for the logo asset per design */}
                <img
                  src="/metatron-logo.png"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 object-contain"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-[var(--text)]">Kevin</div>
                  <div className="mt-0.5 break-words text-sm text-[var(--text-muted)]">
                    kevin.metatron.id
                  </div>
                </div>
              </a>
              <a
                href={WHATSAPP_KEVIN}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-5 transition hover:border-[var(--accent)]/40"
              >
                <EcosystemBrandLogo kind="whatsapp" />
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-[var(--text)]">WhatsApp</div>
                  <div className="mt-0.5 break-words text-sm text-[var(--text-muted)]">
                    wa.me/15559439544
                  </div>
                </div>
              </a>
              <a
                href={TELEGRAM_KEVIN}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-5 transition hover:border-[var(--accent)]/40"
              >
                <EcosystemBrandLogo kind="telegram" />
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-[var(--text)]">Telegram</div>
                  <div className="mt-0.5 break-words text-sm text-[var(--text-muted)]">
                    t.me/Kevinmetatron_bot
                  </div>
                </div>
              </a>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={PLATFORM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-5 text-[var(--text)] transition hover:border-[var(--accent)]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)]">
                  <ClaudeLogo className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-[var(--text)]">Claude</div>
                  <div className="mt-0.5 break-words text-sm text-[var(--text-muted)]">Connector</div>
                </div>
              </a>
              <a
                href={PLATFORM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-5 text-[var(--text)] transition hover:border-[var(--accent)]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)]">
                  <ChatGPTLogo className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-[var(--text)]">ChatGPT</div>
                  <div className="mt-0.5 break-words text-sm text-[var(--text-muted)]">Business plans</div>
                </div>
              </a>
              <a
                href={PLATFORM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-5 text-[var(--text)] transition hover:border-[var(--accent)]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)]">
                  <GeminiLogo className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-[var(--text)]">Gemini</div>
                  <div className="mt-0.5 break-words text-sm text-[var(--text-muted)]">Web app</div>
                </div>
              </a>
              <a
                href={PLATFORM}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg-card)] p-5 text-[var(--text)] transition hover:border-[var(--accent)]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)]">
                  <GrokLogo className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-[var(--text)]">Grok</div>
                  <div className="mt-0.5 break-words text-sm text-[var(--text-muted)]">Connector</div>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-4 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- small footer logo, matches the platform footer */}
          <img src="/metatron-logo.png" alt="metatron" className="h-[28px] w-auto opacity-70" />
          <p className="text-[12px] text-[var(--text-muted)]">© 2026 metatron Labs</p>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12px] text-[var(--text-muted)]">
          <a href="/terms" className="hover:text-[var(--text)]">
            Terms
          </a>
          <span className="text-[var(--border)]">·</span>
          <a href="/privacy" className="hover:text-[var(--text)]">
            Privacy
          </a>
          <span className="text-[var(--border)]">·</span>
          <a href="/impressum" className="hover:text-[var(--text)]">
            Impressum
          </a>
          <span className="text-[var(--border)]">·</span>
          <a href="mailto:hello@metatron.id" className="hover:text-[var(--text)]">
            hello@metatron.id
          </a>
        </div>
      </footer>
    </>
  );
}
