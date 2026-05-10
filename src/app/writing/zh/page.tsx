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
      <main
        className="mx-auto max-w-2xl px-8 pb-32"
        style={{ paddingTop: "140px" }}
      >
        <Link
          href="/writing"
          className="underline-hover inline-block mb-16 text-xs uppercase tracking-[0.2em]"
          style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
        >
          ← Writing
        </Link>
        <h1
          className="text-5xl font-bold mb-16"
          style={{ fontFamily: "var(--font-noto-zh), var(--font-playfair)", color: "#ece9e3" }}
        >
          中文
        </h1>
        <ul>
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Link
                href={`/writing/zh/${encodeURIComponent(post.slug)}`}
                className="group flex items-baseline gap-6 py-7 border-b transition-colors duration-150"
                style={{ borderColor: "rgba(236,233,227,0.06)" }}
              >
                <span
                  className="text-xs tabular-nums shrink-0"
                  style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <h2
                    className="text-2xl font-bold leading-snug mb-2 group-hover:opacity-60 transition-opacity duration-200"
                    style={{ fontFamily: "var(--font-noto-zh), var(--font-playfair)", color: "#ece9e3" }}
                  >
                    {post.title}
                  </h2>
                  <p
                    className="text-sm leading-relaxed line-clamp-2"
                    style={{ color: "#7c7870", fontFamily: "var(--font-noto-zh), var(--font-inter)" }}
                  >
                    {post.excerpt}
                  </p>
                </div>
                <time
                  className="text-xs tabular-nums shrink-0"
                  style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
                >
                  {post.date.replace(/-/g, ".")}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
