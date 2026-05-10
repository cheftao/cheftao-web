import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Apps" };

const apps = [
  {
    id: "celinegameland",
    name: "Celine's Game Land",
    emoji: "🎮",
    color: "#6c3483",
    tag: "Family · Web · Game",
    year: "2026",
    desc: "A browser game hub I built with my daughter Celine. Features Food Bowl Rush (a multiplayer racing game for the whole family) and Number Bond Star (a solo math game with four difficulty levels). Includes a shared leaderboard that tracks scores across all players.",
    tech: ["HTML", "CSS", "JavaScript", "Python"],
    status: "Live & growing",
    href: "https://github.com/CelineXilingJiang/celinegameland",
  },
];

const comingSoon = [
  {
    name: "Photo Journal",
    emoji: "📷",
    color: "#1a3a5c",
    desc: "A private photo diary app. Work in progress.",
  },
  {
    name: "Reading Log",
    emoji: "📚",
    color: "#1a3a1a",
    desc: "Track what I read and write notes I can actually find again.",
  },
];

export default function AppsPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-4xl px-6 pb-24" style={{ paddingTop: "120px" }}>
        <header className="mb-16">
          <h1
            className="text-5xl font-bold mb-4 md:text-6xl"
            style={{ fontFamily: "var(--font-playfair)", color: "#f0ede8" }}
          >
            Apps
          </h1>
          <p className="text-base" style={{ color: "#7a7672", fontFamily: "var(--font-inter)" }}>
            Things I've built, mostly for people close to me.
          </p>
        </header>

        {/* Live apps */}
        <section className="mb-20">
          <div
            className="text-xs font-bold uppercase tracking-[0.2em] mb-8 pb-4 border-b"
            style={{ color: "#c8a96e", fontFamily: "var(--font-inter)", borderColor: "rgba(240,237,232,0.09)" }}
          >
            Live
          </div>
          <div className="space-y-px" style={{ background: "rgba(240,237,232,0.07)" }}>
            {apps.map((app) => (
              <div key={app.id} className="p-10" style={{ background: "#141310" }}>
                <div className="flex flex-col md:flex-row gap-8">
                  <div
                    className="shrink-0 w-20 h-20 rounded-3xl flex items-center justify-center text-4xl"
                    style={{ background: app.color + "33" }}
                  >
                    {app.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-3 mb-3">
                      <h2
                        className="text-2xl font-bold"
                        style={{ fontFamily: "var(--font-playfair)", color: "#f0ede8" }}
                      >
                        {app.name}
                      </h2>
                      <span
                        className="text-[10px] font-bold uppercase tracking-[0.12em]"
                        style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
                      >
                        {app.year} · {app.tag}
                      </span>
                    </div>

                    <p
                      className="text-base leading-relaxed mb-6"
                      style={{ color: "#9a948e", fontFamily: "var(--font-inter)" }}
                    >
                      {app.desc}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex flex-wrap gap-2">
                        {app.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-1 rounded"
                            style={{
                              color: "#7a7672",
                              background: "rgba(240,237,232,0.06)",
                              fontFamily: "var(--font-inter)",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 ml-auto">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4ade80" }} />
                        <span
                          className="text-xs"
                          style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
                        >
                          {app.status}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={app.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm border px-5 py-2.5 rounded transition-all duration-200 hover:border-gold hover:text-gold"
                        style={{
                          borderColor: "rgba(240,237,232,0.15)",
                          color: "#9a948e",
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        View on GitHub
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Coming soon */}
        <section>
          <div
            className="text-xs font-bold uppercase tracking-[0.2em] mb-8 pb-4 border-b"
            style={{ color: "#4e4a46", fontFamily: "var(--font-inter)", borderColor: "rgba(240,237,232,0.09)" }}
          >
            In Progress
          </div>
          <div className="grid md:grid-cols-2 gap-px" style={{ background: "rgba(240,237,232,0.07)" }}>
            {comingSoon.map((app) => (
              <div key={app.name} className="p-8 flex gap-5" style={{ background: "#141310" }}>
                <div
                  className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                  style={{ background: app.color + "33" }}
                >
                  {app.emoji}
                </div>
                <div>
                  <h3
                    className="font-bold mb-2"
                    style={{ fontFamily: "var(--font-playfair)", color: "#7a7672" }}
                  >
                    {app.name}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
                  >
                    {app.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
