import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getPost, getAllPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPosts("en").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost("en", slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function EnPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost("en", slug);
  if (!post) notFound();

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-2xl px-6 pb-24" style={{ paddingTop: "120px" }}>
        <div className="mb-12">
          <Link
            href="/writing/en"
            className="text-xs uppercase tracking-[0.15em] hover:opacity-70 transition-opacity"
            style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
          >
            ← English
          </Link>
        </div>

        <article>
          <header className="mb-12">
            <time
              className="block text-xs tracking-wide mb-6"
              style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
            >
              {post.date}
            </time>
            <h1
              className="text-5xl font-bold leading-tight mb-6 md:text-6xl"
              style={{ fontFamily: "var(--font-playfair)", color: "#f0ede8" }}
            >
              {post.title}
            </h1>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "#9a948e", fontFamily: "var(--font-inter)" }}
            >
              {post.excerpt}
            </p>
          </header>

          <div
            className="h-px mb-12"
            style={{ background: "rgba(240,237,232,0.09)" }}
          />

          <div
            className="prose prose-lg max-w-none"
            style={{ fontFamily: "var(--font-inter)" }}
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </article>
      </main>
      <Footer />
    </>
  );
}
