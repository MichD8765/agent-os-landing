import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Starter Pack is ready | Agent OS",
  robots: { index: false }, // keep the thank-you page out of Google
};

const DOWNLOAD_URL = "/downloads/Agent-OS-Starter-Pack.pdf";
const BUILDER_PACK_URL = "https://melody8784.gumroad.com/l/hsvwc";

export default function ThanksPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-stone-900 font-sans antialiased selection:bg-emerald-200">
      {/* Nav */}
      <nav className="border-b border-stone-200/70">
        <div className="mx-auto flex max-w-6xl items-center px-5 py-3.5">
          <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-stone-900 text-xs font-bold text-white">
              OS
            </span>
            Agent OS
          </a>
        </div>
      </nav>

      <main className="mx-auto max-w-2xl px-5 py-16 md:py-24">
        {/* Confirmation */}
        <section className="text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100">
            <svg className="h-8 w-8 text-emerald-700" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
            Your Starter Pack is ready
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-stone-600">
            Your download should have started automatically. Check your downloads folder.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href={DOWNLOAD_URL}
              download
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-[15px] font-semibold text-stone-900 transition hover:border-stone-400 hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M10 3v10m0 0l-4-4m4 4l4-4M4 16h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download didn’t start? Get the PDF
            </a>
          </div>
        </section>

        {/* Upsell */}
        <section className="mt-16 rounded-3xl border border-stone-200 bg-white p-8 shadow-sm md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
            If you want to go deeper
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
            The Starter Pack gives you the mental model. The Builder Pack helps you build it.
          </h2>
          <p className="mt-4 leading-relaxed text-stone-600">
            If you want to actually <strong className="font-semibold text-stone-900">build your system</strong>,
            this is the next step:
          </p>

          <ul className="mt-6 space-y-3">
            {[
              "Turn ideas into structured agents",
              "Build your memory + thinking system",
              "Use AI without feeling scattered",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-stone-700">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>

          <a
            href={BUILDER_PACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Explore the Builder Pack →
          </a>

          <p className="mt-4 text-sm text-stone-500">
            No pressure. You can start with the Starter Pack and come back later.
          </p>
        </section>

        <p className="mt-10 text-center">
          <a href="/" className="text-sm font-medium text-stone-500 underline-offset-4 hover:text-stone-900 hover:underline">
            ← Back to home
          </a>
        </p>
      </main>

      <footer className="border-t border-stone-200 py-8 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} · The 60-Day AI Agent Quest
      </footer>
    </div>
  );
}
