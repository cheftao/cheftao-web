import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Photography" };

// Three columns of photos for a proper masonry feel
const col1 = [
  { bg: "linear-gradient(160deg,#080b14,#0f1628)", caption: "Yunnan · 2025",     tall: true  },
  { bg: "linear-gradient(150deg,#120b08,#221508)", caption: "Shanghai · 2025",   tall: false },
  { bg: "linear-gradient(140deg,#060e0a,#0c1c10)", caption: "Hong Kong · 2024",  tall: false },
  { bg: "linear-gradient(155deg,#100814,#1c0e22)", caption: "Xiamen · 2024",     tall: true  },
];
const col2 = [
  { bg: "linear-gradient(145deg,#080f0b,#0d1e10)", caption: "Tokyo · 2024",      tall: false },
  { bg: "linear-gradient(155deg,#100814,#1c0e22)", caption: "Beijing · 2025",    tall: true  },
  { bg: "linear-gradient(150deg,#120e06,#201808)", caption: "Lijiang · 2025",    tall: false },
  { bg: "linear-gradient(140deg,#080c12,#0f1820)", caption: "Chengdu · 2024",    tall: true  },
];
const col3 = [
  { bg: "linear-gradient(150deg,#120b08,#221508)", caption: "Suzhou · 2025",     tall: true  },
  { bg: "linear-gradient(160deg,#080b14,#0f1628)", caption: "Guilin · 2025",     tall: false },
  { bg: "linear-gradient(145deg,#0a0f08,#141e0c)", caption: "Hangzhou · 2025",   tall: false },
  { bg: "linear-gradient(155deg,#100814,#1c0e22)", caption: "Dali · 2024",       tall: true  },
];

function PhotoCell({ bg, caption, tall }: { bg: string; caption: string; tall: boolean }) {
  return (
    <div
      className="group relative overflow-hidden w-full"
      style={{
        background: bg,
        aspectRatio: tall ? "2/3" : "4/3",
      }}
    >
      {/* Grayscale-to-color reveal on hover */}
      <div
        className="absolute inset-0 transition-all duration-700 group-hover:opacity-0"
        style={{ background: "rgba(12,11,9,0.45)", mixBlendMode: "color" }}
      />
      <div
        className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(to top,rgba(0,0,0,0.65) 0%,transparent 60%)" }}
      >
        <span
          className="text-xs tracking-[0.15em]"
          style={{ color: "rgba(236,233,227,0.7)", fontFamily: "var(--font-inter)" }}
        >
          {caption}
        </span>
      </div>
    </div>
  );
}

export default function PhotographyPage() {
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
            Photography
          </h1>
          <p
            className="mt-5 text-sm"
            style={{ color: "#7c7870", fontFamily: "var(--font-inter)" }}
          >
            Places, light, and things worth looking at twice. Film &amp; digital.
          </p>
        </div>

        {/* Three-column masonry */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 px-8 md:px-14 mb-24">
          <div className="flex flex-col gap-1">
            {col1.map((p, i) => <PhotoCell key={i} {...p} />)}
          </div>
          <div className="flex flex-col gap-1" style={{ marginTop: "3rem" }}>
            {col2.map((p, i) => <PhotoCell key={i} {...p} />)}
          </div>
          <div className="hidden md:flex flex-col gap-1" style={{ marginTop: "6rem" }}>
            {col3.map((p, i) => <PhotoCell key={i} {...p} />)}
          </div>
        </div>

        {/* Footer note */}
        <div
          className="mx-8 md:mx-14 mb-24 pt-8 border-t flex items-center justify-between"
          style={{ borderColor: "rgba(236,233,227,0.06)" }}
        >
          <p
            className="text-xs uppercase tracking-[0.2em]"
            style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
          >
            35mm · Medium Format · Digital
          </p>
          <p
            className="text-xs"
            style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
          >
            More arriving soon
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
