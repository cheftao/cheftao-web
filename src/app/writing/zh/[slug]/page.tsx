import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getPost, getAllPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPosts("zh").map((p) => ({ slug: encodeURIComponent(p.slug) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost("zh", decodeURIComponent(slug));
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function ZhPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost("zh", decodeURIComponent(slug));
  if (!post) notFound();

  return (
    <>
      <Nav />
      <main
        className="mx-auto max-w-2xl px-8 pb-32"
        style={{ paddingTop: "140px" }}
      >
        <Link
          href="/writing"
          className="underline-hover inline-block mb-16 text-xs uppercase tracking-[0.2em] transition-opacity duration-200 hover:opacity-100"
          style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
        >
          ← Writing
        </Link>

        <article>
          <header className="mb-16">
            <time
              className="block text-xs uppercase tracking-[0.22em] mb-8"
              style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
            >
              {post.date.replace(/-/g, ".")}
            </time>
            <h1
              className="font-bold leading-tight mb-8"
              style={{
                fontFamily: "var(--font-noto-zh), var(--font-playfair)",
                color: "#ece9e3",
                fontSize: "clamp(2.4rem, 5vw, 4rem)",
                lineHeight: 1.2,
              }}
            >
              {post.title}
            </h1>
            <p
              className="text-lg leading-relaxed"
              style={{
                color: "#7c7870",
                fontFamily: "var(--font-noto-zh), var(--font-inter)",
              }}
            >
              {post.excerpt}
            </p>
          </header>

          <div
            className="mb-16 h-px"
            style={{ background: "rgba(236,233,227,0.07)" }}
          />

          <div
            className="prose prose-lg max-w-none"
            style={{
              fontFamily: "var(--font-noto-zh), var(--font-inter)",
              lineHeight: "2.1",
            }}
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </article>
      </main>
      <Footer />
    </>
  );
}
