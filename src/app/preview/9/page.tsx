import Link from "next/link";

export default function Design9() {
  const stream = [
    { type: "writing", date: "2026.04.12", title: "On Slowness",                    lang: "EN", excerpt: "There is a particular kind of clarity that arrives only when you slow down enough to notice it." },
    { type: "writing", date: "2026.04.12", title: "慢下来",                           lang: "中", excerpt: "有一种清醒，只有在你慢下来之后才会到来。" },
    { type: "photo",   date: "2026.04.08", title: "Yunnan, March",                   lang: "",   excerpt: "12 frames from the mountains." },
    { type: "writing", date: "2026.03.28", title: "Building Games with Celine",      lang: "EN", excerpt: "My daughter is five. She cannot read yet, but she has strong opinions about fonts." },
    { type: "app",     date: "2026.03.15", title: "Released: Celine's Game Land",    lang: "",   excerpt: "A browser game hub — Food Bowl Rush and Number Bond Star, with a family leaderboard." },
    { type: "writing", date: "2026.02.15", title: "Notes on Looking",                lang: "EN", excerpt: "Photography as a practice of attention, not equipment." },
    { type: "photo",   date: "2026.02.01", title: "Shanghai, Winter",                lang: "",   excerpt: "8 frames." },
    { type: "writing", date: "2026.01.20", title: "观看的笔记",                       lang: "中", excerpt: "摄影是一种注意力的练习，与器材无关。" },
  ];

  const typeColor: Record<string, string> = {
    writing: "#c8a96e",
    photo:   "#7a9e9f",
    app:     "#a070c8",
  };

  return (
    <div style={{ background: "#111110", minHeight: "100dvh", fontFamily: "'Inter', system-ui, sans-serif", color: "#d4d0c8" }}>
      {/* Nav — minimal, just name + nav */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 3rem", borderBottom: "1px solid #1e1e1c" }}>
        <span style={{ fontWeight: 700, fontSize: "1rem", color: "#e8e4dc" }}>Tao</span>
        <div style={{ display: "flex", gap: "2rem" }}>
          {["Writing", "Photography", "Apps"].map(l => (
            <a key={l} href="#" style={{ fontSize: "0.8rem", color: "#4a4a46", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
      </nav>

      <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "4rem 3rem 8rem" }}>
        {/* Brief bio */}
        <div style={{ marginBottom: "4rem', paddingBottom: '2rem", borderBottom: "1px solid #1e1e1c" }}>
          <p style={{ fontSize: "1rem", color: "#6a6a66", lineHeight: 1.75, margin: 0, paddingBottom: "2rem" }}>
            Writing in English and Chinese. Photography. Making things.<br />
            <span style={{ color: "#3a3a36" }}>Shanghai · 2026</span>
          </p>
        </div>

        {/* Stream */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {stream.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: "2rem", paddingTop: "1.8rem", paddingBottom: "1.8rem", borderBottom: "1px solid #1a1a18" }}>
              {/* Left: date + type dot */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", flexShrink: 0, paddingTop: "0.15rem" }}>
                <time style={{ fontSize: "0.65rem", color: "#3a3a36", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                  {item.date}
                </time>
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: typeColor[item.type], marginTop: "0.25rem" }} />
              </div>

              {/* Right: content */}
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", marginBottom: "0.4rem" }}>
                  <a href="#" style={{ fontSize: "0.95rem", fontWeight: 600, color: "#e8e4dc", textDecoration: "none" }}>{item.title}</a>
                  {item.lang && (
                    <span style={{ fontSize: "0.6rem", color: typeColor[item.type], background: typeColor[item.type] + "18", padding: "1px 5px", borderRadius: "2px" }}>
                      {item.lang}
                    </span>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: "0.82rem", color: "#4a4a46", lineHeight: 1.65 }}>{item.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Legend */}
      <div style={{ position: "fixed", bottom: "2rem", left: "3rem", display: "flex", gap: "1.5rem" }}>
        {Object.entries(typeColor).map(([type, color]) => (
          <div key={type} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: color }} />
            <span style={{ fontSize: "0.6rem", color: "#3a3a36", letterSpacing: "0.08em" }}>{type}</span>
          </div>
        ))}
      </div>

      <BackLink />
    </div>
  );
}

function BackLink() {
  return (
    <div style={{ position: "fixed", bottom: "1.5rem", right: "2rem" }}>
      <Link href="/preview" style={{ fontSize: "0.65rem", color: "#2a2a28", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        ← All designs
      </Link>
    </div>
  );
}
