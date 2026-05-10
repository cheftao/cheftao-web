import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const recentEn = getAllPosts("en").slice(0, 2);
  const recentZh = getAllPosts("zh").slice(0, 2);

  return (
    <>
      <Nav />

      {/* Hero */}
      <section
        className="relative flex min-h-dvh flex-col items-center justify-center px-6 text-center"
        style={{ paddingTop: "72px" }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(200,169,110,0.06) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-2xl">
          <h1
            className="mb-6 text-8xl font-bold leading-none tracking-tight md:text-[10rem]"
            style={{ fontFamily: "var(--font-playfair)", color: "#f0ede8" }}
          >
            Tao
          </h1>
          <p
            className="mb-2 text-lg tracking-[0.25em] uppercase"
            style={{ color: "#9a948e", fontFamily: "var(--font-inter)" }}
          >
            Writing · Photography · Making Things
          </p>
          <p
            className="mt-6 text-base leading-relaxed"
            style={{ color: "#6a6460", fontFamily: "var(--font-inter)" }}
          >
            Personal notes on slowness, craft, and building small things
            <br className="hidden sm:block" /> with people I love.
          </p>
        </div>

        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          style={{ color: "#3a3632" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      <div className="mx-auto w-px h-24" style={{ background: "rgba(240,237,232,0.08)" }} />

      <main className="mx-auto w-full max-w-5xl px-6 pb-24 space-y-28">

        {/* Writing */}
        <section>
          <SectionHeader href="/writing" label="Writing" />
          <div className="mt-10 grid gap-px md:grid-cols-2" style={{ background: "rgba(240,237,232,0.07)" }}>
            {recentEn.map((post) => (
              <WritingCard
                key={post.slug}
                href={`/writing/en/${post.slug}`}
                title={post.title}
                date={post.date}
                excerpt={post.excerpt}
                lang="EN"
              />
            ))}
            {recentZh.map((post) => (
              <WritingCard
                key={post.slug}
                href={`/writing/zh/${encodeURIComponent(post.slug)}`}
                title={post.title}
                date={post.date}
                excerpt={post.excerpt}
                lang="中"
              />
            ))}
          </div>
          <div className="mt-8 text-right">
            <ViewAll href="/writing" />
          </div>
        </section>

        {/* Photography */}
        <section>
          <SectionHeader href="/photography" label="Photography" />
          <div className="mt-10 grid grid-cols-3 gap-1 md:grid-cols-4">
            {photoPlaceholders.map((p, i) => (
              <Link
                key={i}
                href="/photography"
                className="aspect-square block transition-opacity duration-300 hover:opacity-70"
                style={{ background: p.bg }}
              />
            ))}
          </div>
          <div className="mt-8 text-right">
            <ViewAll href="/photography" />
          </div>
        </section>

        {/* Apps */}
        <section>
          <SectionHeader href="/apps" label="Apps" />
          <div className="mt-10">
            <AppCard
              href="/apps"
              name="Celine's Game Land"
              desc="A browser game hub built with my daughter — racing, math, and a leaderboard that tracks family scores."
              tag="Family · Web"
              color="#6c3483"
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function SectionHeader({ href, label }: { href: string; label: string }) {
  return (
    <div className="flex items-center gap-5">
      <Link
        href={href}
        className="text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-200 hover:opacity-70"
        style={{ color: "#c8a96e", fontFamily: "var(--font-inter)" }}
      >
        {label}
      </Link>
      <div className="flex-1 h-px" style={{ background: "rgba(240,237,232,0.08)" }} />
    </div>
  );
}

function ViewAll({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 hover:opacity-70"
      style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
    >
      View all →
    </Link>
  );
}

function WritingCard({
  href, title, date, excerpt, lang,
}: {
  href: string; title: string; date: string; excerpt: string; lang: string;
}) {
  return (
    <Link
      href={href}
      className="group block p-8 transition-colors duration-200 hover:bg-surface2"
      style={{ background: "#141310" }}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <span
          className="text-[10px] font-bold uppercase tracking-[0.15em] px-2 py-1 rounded"
          style={{ color: "#c8a96e", background: "rgba(200,169,110,0.12)", fontFamily: "var(--font-inter)" }}
        >
          {lang}
        </span>
        <time
          className="text-xs shrink-0"
          style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
        >
          {date}
        </time>
      </div>
      <h3
        className="mb-3 text-lg font-bold leading-snug group-hover:opacity-80 transition-opacity duration-200"
        style={{ fontFamily: "var(--font-playfair)", color: "#f0ede8" }}
      >
        {title}
      </h3>
      <p
        className="text-sm leading-relaxed line-clamp-3"
        style={{ color: "#7a7672", fontFamily: "var(--font-inter)" }}
      >
        {excerpt}
      </p>
    </Link>
  );
}

function AppCard({
  href, name, desc, tag, color,
}: {
  href: string; name: string; desc: string; tag: string; color: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col md:flex-row gap-8 p-8 border transition-colors duration-200 hover:border-opacity-30"
      style={{ borderColor: "rgba(240,237,232,0.09)", background: "#141310" }}
    >
      <div
        className="shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
        style={{ background: color + "33" }}
      >
        🎮
      </div>
      <div>
        <div className="flex items-baseline gap-3 mb-2">
          <h3
            className="text-xl font-bold"
            style={{ fontFamily: "var(--font-playfair)", color: "#f0ede8" }}
          >
            {name}
          </h3>
          <span
            className="text-[10px] font-bold uppercase tracking-[0.12em]"
            style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
          >
            {tag}
          </span>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "#7a7672", fontFamily: "var(--font-inter)" }}>
          {desc}
        </p>
      </div>
    </Link>
  );
}

const photoPlaceholders = [
  { bg: "linear-gradient(145deg,#1a1025,#0d1a2e)" },
  { bg: "linear-gradient(145deg,#0d1a2e,#1a2510)" },
  { bg: "linear-gradient(145deg,#2e1a0d,#1a1025)" },
  { bg: "linear-gradient(145deg,#0d2e1a,#252010)" },
  { bg: "linear-gradient(145deg,#1a0d2e,#2e1a0d)" },
  { bg: "linear-gradient(145deg,#20251a,#0d1a2e)" },
  { bg: "linear-gradient(145deg,#2e200d,#1a2510)" },
  { bg: "linear-gradient(145deg,#0d2520,#1a0d2e)" },
];
