import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Writing — 中文" };

export default function ZhWritingPage() {
  const posts = getAllPosts("zh");

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-2xl px-6 pb-24" style={{ paddingTop: "120px" }}>
        <div className="mb-4">
          <Link
            href="/writing"
            className="text-xs uppercase tracking-[0.15em] hover:opacity-70 transition-opacity"
            style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
          >
            ← Writing
          </Link>
        </div>
        <header className="mb-16">
          <h1
            className="text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-noto-zh), var(--font-playfair)", color: "#f0ede8" }}
          >
            中文
          </h1>
        </header>

        <ul className="space-y-14">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/writing/zh/${encodeURIComponent(post.slug)}`}
                className="group block"
              >
                <time
                  className="text-xs block mb-3 tracking-wide"
                  style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
                >
                  {post.date}
                </time>
                <h2
                  className="text-3xl font-bold mb-3 leading-tight group-hover:opacity-70 transition-opacity duration-200"
                  style={{ fontFamily: "var(--font-noto-zh), var(--font-playfair)", color: "#f0ede8" }}
                >
                  {post.title}
                </h2>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "#7a7672", fontFamily: "var(--font-noto-zh), var(--font-inter)" }}
                >
                  {post.excerpt}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
