"use client";
import Link from "next/link";

const designs = [
  { n: 1,  name: "Ultra-minimal",         desc: "Paco Coursey inspired — pure text, zero decoration, obsessive spacing. The restraint is the design." },
  { n: 2,  name: "Warm literary",         desc: "Cream background, heavy serif, like a literary journal. Light mode, calm and readable." },
  { n: 3,  name: "Dark editorial",        desc: "Current direction — film grain, gold cursor, asymmetric hero, numbered writing index." },
  { n: 4,  name: "Bold brutalist",        desc: "Giant type that breaks the grid. Pure black/white, one red accent. High drama." },
  { n: 5,  name: "Sidebar nav",           desc: "Brittany Chiang inspired — sticky left sidebar, content scrolls right, dark navy palette." },
  { n: 6,  name: "Magazine grid",         desc: "4-column editorial grid, mixed content cells, newspaper layout energy." },
  { n: 7,  name: "System / OS-like",      desc: "Rauno Freiberg inspired — monospaced elements, grid lines, interface aesthetics." },
  { n: 8,  name: "Japanese editorial",    desc: "Influenced by Japanese print design — tight grid, red accent, vertical type accents." },
  { n: 9,  name: "Content stream",        desc: "Anthony Fu inspired — everything chronological, dark mode, blog IS the portfolio." },
  { n: 10, name: "Neon dark",             desc: "Maxime Heckel inspired — dark base, glowing gradient accents, shader-style backgrounds." },
];

export default function PreviewIndex() {
  return (
    <div style={{ background: "#0c0b09", minHeight: "100dvh", padding: "4rem 3rem", fontFamily: "monospace" }}>
      <p style={{ color: "#3e3c38", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "3rem" }}>
        cheftao.com — 10 design directions
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1px", background: "rgba(255,255,255,0.06)" }}>
        {designs.map((d) => (
          <Link
            key={d.n}
            href={`/preview/${d.n}`}
            style={{
              display: "block",
              background: "#0c0b09",
              padding: "2rem",
              textDecoration: "none",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#141310")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0c0b09")}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: "1rem", marginBottom: "0.75rem" }}>
              <span style={{ color: "#3e3c38", fontSize: "0.65rem" }}>{String(d.n).padStart(2,"0")}</span>
              <span style={{ color: "#c8a96e", fontSize: "0.85rem", fontWeight: "bold" }}>{d.name}</span>
            </div>
            <p style={{ color: "#7c7870", fontSize: "0.75rem", lineHeight: 1.6, margin: 0 }}>{d.desc}</p>
          </Link>
        ))}
      </div>
      <p style={{ color: "#3e3c38", fontSize: "0.65rem", marginTop: "3rem", letterSpacing: "0.15em" }}>
        Click any card to preview full design. Use browser back to return here.
      </p>
    </div>
  );
}
