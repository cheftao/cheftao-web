import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: "72px" }}>
        {/* Header */}
        <div className="px-8 pt-20 pb-16 md:px-14">
          <h1
            className="text-6xl font-bold leading-none md:text-8xl"
            style={{ fontFamily: "var(--font-playfair)", color: "#ece9e3" }}
          >
            Projects
          </h1>
          <p
            className="mt-5 text-sm"
            style={{ color: "#7c7870", fontFamily: "var(--font-inter)" }}
          >
            Things I&apos;ve built — mostly for people close to me.
          </p>
        </div>

        {/* App list */}
        <div className="px-8 md:px-14 mb-24 space-y-px">

          {/* Celine's Game Land */}
          <div
            className="grid md:grid-cols-[auto_1fr_auto] gap-8 items-start py-12 border-t"
            style={{ borderColor: "rgba(236,233,227,0.07)" }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shrink-0"
              style={{ background: "rgba(108,52,131,0.22)" }}
            >
              🎮
            </div>

            <div>
              <div className="flex flex-wrap items-baseline gap-4 mb-4">
                <h2
                  className="text-2xl font-bold"
                  style={{ fontFamily: "var(--font-playfair)", color: "#ece9e3" }}
                >
                  Celine&apos;s Game Land
                </h2>
                <span
                  className="text-xs uppercase tracking-[0.15em]"
                  style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
                >
                  2026
                </span>
              </div>

              <p
                className="text-base leading-relaxed mb-6 max-w-xl"
                style={{ color: "#7c7870", fontFamily: "var(--font-inter)" }}
              >
                A browser game hub I built with my daughter Celine. Two games —
                Food Bowl Rush (a multiplayer racing game for the whole family)
                and Number Bond Star (a solo math game with four difficulty levels).
                Includes a shared leaderboard tracking scores across all players.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {["HTML", "CSS", "JavaScript", "Python"].map((t) => (
                  <span
                    key={t}
                    className="text-[10px] uppercase tracking-[0.12em] px-2 py-1 rounded"
                    style={{
                      color: "#7c7870",
                      background: "rgba(236,233,227,0.05)",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <Link
                href="https://github.com/CelineXilingJiang/celinegameland"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-hover inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] transition-opacity duration-200 hover:opacity-100"
                style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
              >
                GitHub
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 8L8 2M8 2H3.5M8 2V6.5" />
                </svg>
              </Link>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 mt-1">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4ade80", opacity: 0.8 }} />
              <span
                className="text-xs uppercase tracking-[0.12em]"
                style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
              >
                Live
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px" style={{ background: "rgba(236,233,227,0.06)" }} />

          {/* In progress */}
          <div
            className="pt-12 pb-4"
          >
            <p
              className="text-xs uppercase tracking-[0.2em] mb-8"
              style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
            >
              In progress
            </p>
            <div className="grid md:grid-cols-2 gap-px" style={{ background: "rgba(236,233,227,0.04)" }}>
              {[
                { emoji: "📷", name: "Photo Journal", color: "#1a3a5c", desc: "A private photo diary. Work in progress." },
                { emoji: "📚", name: "Reading Log",   color: "#1a3a1a", desc: "Track what I read and notes I can find again." },
              ].map((app) => (
                <div
                  key={app.name}
                  className="flex gap-5 p-8"
                  style={{ background: "#0c0b09" }}
                >
                  <div
                    className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                    style={{ background: app.color + "30" }}
                  >
                    {app.emoji}
                  </div>
                  <div>
                    <h3
                      className="font-bold mb-1.5"
                      style={{ fontFamily: "var(--font-playfair)", color: "#3e3c38" }}
                    >
                      {app.name}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
                    >
                      {app.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
