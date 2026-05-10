import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Photography" };

const photos = [
  { id: 1, aspect: "portrait", bg: "linear-gradient(165deg,#0d1020 0%,#1a0d28 40%,#0a1a35 100%)", caption: "Yunnan, 2025" },
  { id: 2, aspect: "landscape", bg: "linear-gradient(145deg,#1a1205 0%,#2e2010 50%,#1a0d05 100%)", caption: "Shanghai, 2025" },
  { id: 3, aspect: "square", bg: "linear-gradient(135deg,#0d1a10 0%,#1a2e15 50%,#0d200a 100%)", caption: "Tokyo, 2024" },
  { id: 4, aspect: "portrait", bg: "linear-gradient(160deg,#200d1a 0%,#1a0d20 50%,#2e1510 100%)", caption: "Beijing, 2025" },
  { id: 5, aspect: "landscape", bg: "linear-gradient(140deg,#10151a 0%,#0d1a25 50%,#151020 100%)", caption: "Chengdu, 2024" },
  { id: 6, aspect: "square", bg: "linear-gradient(150deg,#1a1005 0%,#251a0d 50%,#1a0d0a 100%)", caption: "Lijiang, 2025" },
  { id: 7, aspect: "landscape", bg: "linear-gradient(145deg,#051a10 0%,#0d2510 50%,#051a1a 100%)", caption: "Hong Kong, 2024" },
  { id: 8, aspect: "portrait", bg: "linear-gradient(155deg,#0d0520 0%,#1a0d28 50%,#05101a 100%)", caption: "Guilin, 2025" },
  { id: 9, aspect: "square", bg: "linear-gradient(135deg,#201505 0%,#2e1a0d 50%,#201005 100%)", caption: "Dali, 2024" },
  { id: 10, aspect: "landscape", bg: "linear-gradient(145deg,#051520 0%,#0d2030 50%,#05151a 100%)", caption: "Suzhou, 2025" },
  { id: 11, aspect: "portrait", bg: "linear-gradient(160deg,#1a0510 0%,#250d1a 50%,#100520 100%)", caption: "Xiamen, 2024" },
  { id: 12, aspect: "square", bg: "linear-gradient(140deg,#151a05 0%,#202510 50%,#101a0d 100%)", caption: "Hangzhou, 2025" },
];

export default function PhotographyPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-6xl px-6 pb-24" style={{ paddingTop: "120px" }}>
        <header className="mb-16">
          <h1
            className="text-5xl font-bold mb-4 md:text-6xl"
            style={{ fontFamily: "var(--font-playfair)", color: "#f0ede8" }}
          >
            Photography
          </h1>
          <p className="text-base" style={{ color: "#7a7672", fontFamily: "var(--font-inter)" }}>
            Places, light, and things worth looking at twice.
          </p>
        </header>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-2 space-y-2">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="group relative break-inside-avoid overflow-hidden"
              style={{ background: photo.bg }}
            >
              <div
                className={
                  photo.aspect === "portrait"
                    ? "aspect-[3/4]"
                    : photo.aspect === "landscape"
                    ? "aspect-[4/3]"
                    : "aspect-square"
                }
              />
              <div
                className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }}
              >
                <span
                  className="text-xs tracking-wide"
                  style={{ color: "rgba(240,237,232,0.7)", fontFamily: "var(--font-inter)" }}
                >
                  {photo.caption}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-16 py-12 text-center border"
          style={{ borderColor: "rgba(240,237,232,0.07)", background: "#141310" }}
        >
          <p
            className="text-sm mb-2"
            style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
          >
            More photos arriving soon.
          </p>
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: "#3a3632", fontFamily: "var(--font-inter)" }}
          >
            Film & Digital · 35mm · Medium Format
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
