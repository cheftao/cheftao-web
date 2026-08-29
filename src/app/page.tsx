import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const enPosts = getAllPosts("en");
  const zhPosts = getAllPosts("zh");

  return (
    <>
      <Nav />

      {/* ── HERO ─────────────────────────────────────── */}
      <section
        className="relative flex min-h-dvh flex-col"
        style={{ paddingTop: "72px" }}
      >
        {/* Radial glow behind name */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 30% 55%, rgba(200,169,110,0.055) 0%, transparent 70%)",
          }}
        />

        {/* Main hero content — asymmetric two-col */}
        <div className="relative z-10 flex flex-1 items-end px-8 pb-0 md:px-14">
          <div className="w-full grid grid-cols-1 gap-0 md:grid-cols-[1fr_auto] items-end pb-16 md:pb-24">

            {/* Left: giant name */}
            <div>
              <h1
                className="leading-none tracking-tighter select-none"
                style={{
                  fontFamily: "var(--font-playfair)",
                  color: "#ece9e3",
                  fontSize: "clamp(7rem, 22vw, 20rem)",
                  fontWeight: 700,
                }}
              >
                Tao
              </h1>
              <p
                className="mt-4 text-xs uppercase tracking-[0.3em]"
                style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
              >
                Shanghai · {new Date().getFullYear()}
              </p>
            </div>

            {/* Right: bio + nav hint */}
            <div
              className="mb-3 max-w-xs text-right hidden md:block"
              style={{ paddingBottom: "0.35rem" }}
            >
              <p
                className="text-base leading-relaxed"
                style={{ color: "#7c7870", fontFamily: "var(--font-inter)" }}
              >
                Writing, photography,
                <br />and making things
                <br />with people I love.
              </p>
            </div>
          </div>
        </div>

        {/* Marquee strip */}
        <div
          className="relative overflow-hidden border-t border-b py-3 select-none"
          style={{ borderColor: "rgba(236,233,227,0.07)" }}
        >
          <div className="marquee-inner">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="flex items-center gap-6 px-6 text-xs uppercase tracking-[0.3em] whitespace-nowrap"
                style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
              >
                Writing
                <span style={{ color: "#c8a96e", fontSize: "0.5rem" }}>◆</span>
                Photography
                <span style={{ color: "#c8a96e", fontSize: "0.5rem" }}>◆</span>
                Making Things
                <span style={{ color: "#c8a96e", fontSize: "0.5rem" }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── WRITING ──────────────────────────────────── */}
      <section className="px-8 py-24 md:px-14">
        <SectionLabel label="Writing" href="/writing" />

        <div className="mt-12 grid md:grid-cols-2 gap-px" style={{ background: "rgba(236,233,227,0.05)" }}>
          {/* English column */}
          <div style={{ background: "#0c0b09" }}>
            <div
              className="px-8 pt-8 pb-4 text-xs uppercase tracking-[0.2em]"
              style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
            >
              English
            </div>
            <ul>
              {enPosts.map((post, i) => (
                <PostRow
                  key={post.slug}
                  n={i + 1}
                  href={`/writing/en/${post.slug}`}
                  title={post.title}
                  date={post.date}
                />
              ))}
            </ul>
          </div>

          {/* Chinese column */}
          <div style={{ background: "#0c0b09" }}>
            <div
              className="px-8 pt-8 pb-4 text-xs uppercase tracking-[0.2em]"
              style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
            >
              中文
            </div>
            <ul>
              {zhPosts.map((post, i) => (
                <PostRow
                  key={post.slug}
                  n={i + 1}
                  href={`/writing/zh/${encodeURIComponent(post.slug)}`}
                  title={post.title}
                  date={post.date}
                  zh
                />
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <ViewAll href="/writing" />
        </div>
      </section>

      <Rule />

      {/* ── PHOTOGRAPHY ──────────────────────────────── */}
      <section className="py-24">
        <div className="px-8 md:px-14 mb-12">
          <SectionLabel label="Photography" href="/photography" />
        </div>

        {/* Horizontal scroll photo strip */}
        <div className="overflow-x-auto scrollbar-none" style={{ cursor: "ew-resize" }}>
          <div className="flex gap-1 px-8 md:px-14" style={{ width: "max-content" }}>
            {photoStrip.map((p, i) => (
              <Link
                key={i}
                href="/photography"
                className="group relative flex-shrink-0 overflow-hidden"
                style={{ width: p.wide ? "22rem" : "14rem", height: "18rem" }}
              >
                <div
                  className="absolute inset-0 transition-all duration-700 group-hover:saturate-100 saturate-0"
                  style={{ background: p.bg }}
                />
                <div
                  className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 60%)" }}
                >
                  <span
                    className="text-xs tracking-wide"
                    style={{ color: "rgba(236,233,227,0.65)", fontFamily: "var(--font-inter)" }}
                  >
                    {p.caption}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 px-8 md:px-14 flex justify-end">
          <ViewAll href="/photography" />
        </div>
      </section>

      <Rule />

      {/* ── PROJECTS ─────────────────────────────────────── */}
      <section className="px-8 py-24 md:px-14">
        <SectionLabel label="Projects" href="/projects" />

        <div className="mt-12">
          <Link
            href="/projects"
            className="group flex items-start gap-8 py-8 border-b transition-colors duration-200"
            style={{ borderColor: "rgba(236,233,227,0.07)" }}
          >
            <div
              className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
              style={{ background: "rgba(108,52,131,0.25)" }}
            >
              🎮
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <h3
                  className="text-xl font-bold group-hover:opacity-70 transition-opacity duration-200"
                  style={{ fontFamily: "var(--font-playfair)", color: "#ece9e3" }}
                >
                  Celine&apos;s Game Land
                </h3>
                <span
                  className="text-xs shrink-0"
                  style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
                >
                  2026
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#7c7870", fontFamily: "var(--font-inter)" }}
              >
                A browser game hub built with my daughter — racing, math, and a family leaderboard.
              </p>
            </div>
          </Link>
        </div>

        <div className="mt-6 flex justify-end">
          <ViewAll href="/projects" />
        </div>
      </section>

      <Footer />
    </>
  );
}

/* ── Sub-components ─────────────────────────────────── */

function SectionLabel({ label, href }: { label: string; href: string }) {
  return (
    <div className="flex items-center gap-4">
      <Link
        href={href}
        className="text-xs uppercase tracking-[0.25em] transition-opacity duration-200 hover:opacity-60"
        style={{ color: "#c8a96e", fontFamily: "var(--font-inter)" }}
      >
        {label}
      </Link>
      <div className="flex-1 h-px" style={{ background: "rgba(236,233,227,0.06)" }} />
    </div>
  );
}

function Rule() {
  return <div className="h-px mx-8 md:mx-14" style={{ background: "rgba(236,233,227,0.06)" }} />;
}

function ViewAll({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="underline-hover text-xs uppercase tracking-[0.2em] transition-opacity duration-200 hover:opacity-100"
      style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
    >
      View all
    </Link>
  );
}

function PostRow({
  n, href, title, date, zh,
}: {
  n: number; href: string; title: string; date: string; zh?: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-baseline gap-5 px-8 py-5 border-t transition-colors duration-150 hover:bg-surface2"
        style={{ borderColor: "rgba(236,233,227,0.05)" }}
      >
        <span
          className="shrink-0 text-xs tabular-nums"
          style={{ color: "#3e3c38", fontFamily: "var(--font-inter)", minWidth: "1.2rem" }}
        >
          {String(n).padStart(2, "0")}
        </span>
        <span
          className="flex-1 text-base font-bold leading-snug group-hover:opacity-60 transition-opacity duration-200"
          style={{
            fontFamily: zh ? "var(--font-noto-zh), var(--font-playfair)" : "var(--font-playfair)",
            color: "#ece9e3",
          }}
        >
          {title}
        </span>
        <time
          className="shrink-0 text-xs tabular-nums"
          style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
        >
          {date.replace(/-/g, ".")}
        </time>
      </Link>
    </li>
  );
}

const photoStrip = [
  { bg: "linear-gradient(160deg,#080b14 0%,#0f1628 50%,#080a12 100%)", caption: "Yunnan · 2025",    wide: true  },
  { bg: "linear-gradient(150deg,#120b08 0%,#221508 50%,#120a05 100%)", caption: "Shanghai · 2025",  wide: false },
  { bg: "linear-gradient(145deg,#080f0b 0%,#0d1e10 50%,#060e0a 100%)", caption: "Tokyo · 2024",     wide: false },
  { bg: "linear-gradient(155deg,#100814 0%,#1c0e22 50%,#0d0610 100%)", caption: "Beijing · 2025",   wide: true  },
  { bg: "linear-gradient(140deg,#080c12 0%,#0f1820 50%,#06090e 100%)", caption: "Chengdu · 2024",   wide: false },
  { bg: "linear-gradient(150deg,#120e06 0%,#201808 50%,#100c05 100%)", caption: "Lijiang · 2025",   wide: false },
  { bg: "linear-gradient(145deg,#060e0a 0%,#0c1c10 50%,#05100a 100%)", caption: "Hong Kong · 2024", wide: true  },
];
