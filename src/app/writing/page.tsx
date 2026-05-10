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
      <main className="mx-auto w-full max-w-4xl px-6 pb-24" style={{ paddingTop: "120px" }}>
        <header className="mb-16">
          <h1
            className="text-5xl font-bold mb-4 md:text-6xl"
            style={{ fontFamily: "var(--font-playfair)", color: "#f0ede8" }}
          >
            Writing
          </h1>
          <p className="text-base" style={{ color: "#7a7672", fontFamily: "var(--font-inter)" }}>
            Notes in English and Chinese.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <LangHeader label="English" lang="EN" href="/writing/en" />
            <PostList posts={enPosts} lang="en" />
          </div>
          <div>
            <LangHeader label="中文" lang="中" href="/writing/zh" />
            <PostList posts={zhPosts} lang="zh" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function LangHeader({ label, lang, href }: { label: string; lang: string; href: string }) {
  return (
    <div className="flex items-center gap-3 mb-8 pb-4 border-b" style={{ borderColor: "rgba(240,237,232,0.09)" }}>
      <span
        className="text-[10px] font-bold uppercase tracking-[0.15em] px-2 py-1 rounded"
        style={{ color: "#c8a96e", background: "rgba(200,169,110,0.12)", fontFamily: "var(--font-inter)" }}
      >
        {lang}
      </span>
      <Link
        href={href}
        className="font-bold tracking-wide hover:opacity-70 transition-opacity"
        style={{ fontFamily: "var(--font-inter)", color: "#f0ede8" }}
      >
        {label}
      </Link>
    </div>
  );
}

function PostList({ posts, lang }: { posts: ReturnType<typeof getAllPosts>; lang: "en" | "zh" }) {
  if (posts.length === 0) {
    return <p className="text-sm" style={{ color: "#4e4a46" }}>No posts yet.</p>;
  }
  return (
    <ul className="space-y-8">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/writing/${lang}/${encodeURIComponent(post.slug)}`}
            className="group block"
          >
            <time
              className="text-xs block mb-2 tracking-wide"
              style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
            >
              {post.date}
            </time>
            <h2
              className="text-xl font-bold mb-2 leading-snug group-hover:opacity-70 transition-opacity duration-200"
              style={{
                fontFamily: lang === "zh" ? "var(--font-noto-zh), var(--font-playfair)" : "var(--font-playfair)",
                color: "#f0ede8",
              }}
            >
              {post.title}
            </h2>
            <p
              className="text-sm leading-relaxed line-clamp-2"
              style={{ color: "#7a7672", fontFamily: "var(--font-inter)" }}
            >
              {post.excerpt}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
