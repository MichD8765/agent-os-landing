"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const DOWNLOAD_URL = "/api/download?file=Agent-OS-Starter-Pack.pdf";

export default function HomePage() {
  const [open, setOpen] = useState(false);
  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-stone-900 font-sans antialiased selection:bg-emerald-200">
      {/* Nav */}
      <nav className="sticky top-0 z-30 border-b border-stone-200/70 bg-[#FAF8F4]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-stone-900 text-xs font-bold text-white">
              OS
            </span>
            Agent OS
          </a>
          <button
            type="button"
            onClick={openModal}
            className="rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Get the free PDF
          </button>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 md:grid-cols-[1.15fr_1fr] md:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Free PDF · Instant download
            </span>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Feeling mentally <span className="text-emerald-700">overloaded?</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
              Most people don’t struggle with work. They struggle with too many
              things living in their head. The <strong className="font-semibold text-stone-900">Agent OS Starter Pack</strong>{" "}
              shows you how to get them out, and build a simple AI system that thinks with you.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Reduce mental clutter",
                "Structure your thinking",
                "Stop repeating the same decisions",
                "Build an AI system that thinks with you",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-stone-700">
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <PrimaryButton onClick={openModal}>Get My Free Starter Pack</PrimaryButton>
              <p className="text-sm text-stone-500">No spam · Unsubscribe anytime</p>
            </div>
          </div>

          <PdfMockup />
        </section>

        {/* Who it's for */}
        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <SectionHeading eyebrow="Sound familiar?" title="This is for you if…" />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: "🧠", text: "You feel mentally overloaded most days" },
                { icon: "🔀", text: "You’re constantly switching between tasks" },
                { icon: "💭", text: "You think a lot, but don’t have a system" },
                { icon: "🌿", text: "You want clarity without complexity" },
              ].map((c) => (
                <div
                  key={c.text}
                  className="rounded-2xl border border-stone-200 bg-[#FAF8F4] p-6 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="text-2xl" aria-hidden>
                    {c.icon}
                  </div>
                  <p className="mt-4 font-medium leading-snug text-stone-800">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's inside */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading eyebrow="Inside the pack" title="What you’ll get" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              {
                title: "The 5-Agent Framework",
                desc: "A simple model for splitting your thinking into roles, so nothing has to live in your head.",
              },
              {
                title: "From prompts → systems",
                desc: "The one shift that turns random AI chats into something that actually compounds.",
              },
              {
                title: "AI without the overwhelm",
                desc: "A calmer, clearer way to use AI tools: fewer tabs, fewer decisions, more focus.",
              },
              {
                title: "Your starting blueprint",
                desc: "A practical first step to build your own personal thinking system this week.",
              },
            ].map((f, i) => (
              <div key={f.title} className="flex gap-5 rounded-2xl border border-stone-200 bg-white p-7">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-700 text-sm font-semibold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-stone-600">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-5 pb-24">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-stone-900 px-8 py-16 text-center text-white md:py-20">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
              Get the clutter out of your head, starting today.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-stone-300">
              Free PDF. Takes 10 minutes to read. One calm system to build on.
            </p>
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={openModal}
                className="rounded-full bg-white px-7 py-3.5 text-base font-semibold text-stone-900 transition hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900"
              >
                Get My Free Starter Pack →
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 py-8 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} · The 60-Day AI Agent Quest
      </footer>

      {open && <EmailModal onClose={closeModal} />}
    </div>
  );
}

/* ---------- Modal ---------- */

function EmailModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Close on Escape, lock page scroll while open, focus the input
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  function startDownload() {
    // Uses a temporary link so the page itself doesn't navigate away
    const a = document.createElement("a");
    a.href = DOWNLOAD_URL;
    a.download = "Agent-OS-Starter-Pack.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "agent-os-starter-pack" }),
      });

      let data: { error?: string } = {};
      try {
        data = await res.json();
      } catch {
        /* response wasn't JSON */
      }

      if (!res.ok) {
        throw new Error(
          data.error ||
            (res.status === 404
              ? "Signup isn’t connected yet (/api/lead not found)."
              : `Something went wrong (error ${res.status}). Please try again.`)
        );
      }

      setStatus("success");
      setMsg("You’re in! Your download is starting…");
      startDownload();
      setTimeout(() => router.push("/thanks"), 1800);
    } catch (err: unknown) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Please try again.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        {status === "success" ? (
          <div className="py-4 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-2xl">✓</div>
            <h2 id="modal-title" className="mt-5 text-2xl font-semibold tracking-tight text-stone-900">
              You’re in!
            </h2>
            <p className="mt-2 text-stone-600">{msg}</p>
            <a
              href={DOWNLOAD_URL}
              download
              className="mt-5 inline-block text-sm font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-900"
            >
              Download didn’t start? Click here
            </a>
          </div>
        ) : (
          <>
            <h2 id="modal-title" className="pr-8 text-2xl font-semibold tracking-tight text-stone-900">
              Get the Agent OS Starter Pack
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-stone-600">
              Enter your email and the PDF downloads instantly.
            </p>

            <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3">
              <label htmlFor="email" className="text-sm font-medium text-stone-700">
                Email address
              </label>
              <input
                ref={inputRef}
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-900 placeholder:text-stone-400 transition focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-100"
              />

              <PrimaryButton type="submit" disabled={status === "loading"} className="mt-2 w-full">
                {status === "loading" ? (
                  <>
                    <Spinner /> Sending…
                  </>
                ) : (
                  "Get My Free Starter Pack"
                )}
              </PrimaryButton>

              {status === "error" && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-800">
                  {msg}
                </p>
              )}

              <p className="text-center text-xs text-stone-500">No spam. One calm system. Unsubscribe anytime.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- Small components ---------- */

function PrimaryButton({
  children,
  className = "",
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-800 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
    </div>
  );
}

function PdfMockup() {
  return (
    <div className="relative mx-auto w-full max-w-sm" aria-hidden>
      <div className="absolute -inset-6 -z-0 rounded-[2rem] bg-gradient-to-br from-emerald-200/60 via-amber-100/60 to-transparent blur-2xl" />
      <div className="absolute left-6 top-6 h-full w-full rotate-3 rounded-2xl border border-stone-200 bg-white/70" />
      <div className="relative rotate-[-2deg] rounded-2xl border border-stone-200 bg-white p-7 shadow-xl transition hover:rotate-0">
        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-stone-400">
          <span>Free guide</span>
          <span>PDF</span>
        </div>
        <h3 className="mt-8 text-3xl font-semibold leading-tight tracking-tight">
          Agent OS
          <br />
          <span className="text-emerald-700">Starter Pack</span>
        </h3>
        <p className="mt-3 text-sm text-stone-500">Build an AI system that thinks with you.</p>
        <div className="mt-8 space-y-2.5">
          {["Capture", "Organize", "Decide", "Execute", "Reflect"].map((name, i) => (
            <div key={name} className="flex items-center gap-3 rounded-lg bg-stone-50 px-3 py-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-emerald-700 text-[11px] font-semibold text-white">
                {i + 1}
              </span>
              <span className="text-sm font-medium text-stone-700">{name} Agent</span>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-stone-100 pt-4 text-xs text-stone-400">The 60-Day AI Agent Quest</div>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="4" />
      <path d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
