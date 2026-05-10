import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Writing" };

export default function WritingPage() {
  const enPosts = getAllPosts("en");
  const zhPosts = getAllPosts("zh");

  return (
    <>
      <Nav />
      <main style={{ paddingTop: "72px" }}>
        {/* Page header */}
        <div className="px-8 pt-20 pb-16 md:px-14">
          <h1
            className="text-6xl font-bold leading-none md:text-8xl"
            style={{ fontFamily: "var(--font-playfair)", color: "#ece9e3" }}
          >
            Writing
          </h1>
          <p
            className="mt-5 text-sm"
            style={{ color: "#7c7870", fontFamily: "var(--font-inter)" }}
          >
            Notes in English and Chinese — on slowness, craft, and small things.
          </p>
        </div>

        {/* Two-column table */}
        <div
          className="grid md:grid-cols-2 gap-px mx-8 md:mx-14 mb-24"
          style={{ background: "rgba(236,233,227,0.05)" }}
        >
          <Column label="English" lang="EN">
            {enPosts.map((post, i) => (
              <TableRow
                key={post.slug}
                n={i + 1}
                href={`/writing/en/${post.slug}`}
                title={post.title}
                date={post.date}
                excerpt={post.excerpt}
              />
            ))}
          </Column>

          <Column label="中文" lang="中">
            {zhPosts.map((post, i) => (
              <TableRow
                key={post.slug}
                n={i + 1}
                href={`/writing/zh/${encodeURIComponent(post.slug)}`}
                title={post.title}
                date={post.date}
                excerpt={post.excerpt}
                zh
              />
            ))}
          </Column>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Column({ label, lang, children }: { label: string; lang: string; children: React.ReactNode }) {
  return (
    <div style={{ background: "#0c0b09" }}>
      <div
        className="flex items-center gap-3 px-8 py-6 border-b"
        style={{ borderColor: "rgba(236,233,227,0.06)" }}
      >
        <span
          className="text-[9px] font-bold uppercase tracking-[0.18em] px-1.5 py-0.5 rounded"
          style={{ color: "#c8a96e", background: "rgba(200,169,110,0.1)", fontFamily: "var(--font-inter)" }}
        >
          {lang}
        </span>
        <span
          className="text-sm font-bold tracking-wide"
          style={{ fontFamily: "var(--font-inter)", color: "#7c7870" }}
        >
          {label}
        </span>
      </div>
      <ul>{children}</ul>
    </div>
  );
}

function TableRow({
  n, href, title, date, excerpt, zh,
}: {
  n: number; href: string; title: string; date: string; excerpt: string; zh?: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group block px-8 py-7 border-b transition-colors duration-150"
        style={{ borderColor: "rgba(236,233,227,0.05)" }}
      >
        <div className="flex items-baseline justify-between gap-4 mb-2">
          <div className="flex items-baseline gap-4">
            <span
              className="text-xs tabular-nums"
              style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
            >
              {String(n).padStart(2, "0")}
            </span>
            <h2
              className="text-lg font-bold leading-snug group-hover:opacity-60 transition-opacity duration-200"
              style={{
                fontFamily: zh ? "var(--font-noto-zh), var(--font-playfair)" : "var(--font-playfair)",
                color: "#ece9e3",
              }}
            >
              {title}
            </h2>
          </div>
          <time
            className="text-xs tabular-nums shrink-0"
            style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
          >
            {date.replace(/-/g, ".")}
          </time>
        </div>
        <p
          className="text-sm leading-relaxed line-clamp-2 ml-8"
          style={{ color: "#7c7870", fontFamily: zh ? "var(--font-noto-zh), var(--font-inter)" : "var(--font-inter)" }}
        >
          {excerpt}
        </p>
      </Link>
    </li>
  );
}
