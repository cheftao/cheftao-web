import Link from "next/link";

export default function Design5() {
  return (
    <div style={{ background: "#0a0f1e", minHeight: "100dvh", display: "flex", fontFamily: "'Inter', system-ui, sans-serif", color: "#c8d4f0" }}>
      {/* Fixed left sidebar */}
      <aside style={{
        width: "280px",
        flexShrink: 0,
        position: "sticky",
        top: 0,
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "3.5rem 2.5rem",
        borderRight: "1px solid rgba(100,120,180,0.12)",
        background: "#0a0f1e",
      }}>
        <div>
          <h1 style={{ fontSize: "1.6rem", fontWeight: 700, color: "#e8eef8", marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>Tao</h1>
          <p style={{ fontSize: "0.8rem", color: "#4a5a8a", lineHeight: 1.6, marginBottom: "3rem" }}>
            Writing, photography, and making things with people I love.
          </p>
          <nav style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
            {[
              ["01", "Writing"],
              ["02", "Photography"],
              ["03", "Apps"],
            ].map(([n, l]) => (
              <a key={l} href="#" style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.6rem 0", color: "#4a5a8a", textDecoration: "none", fontSize: "0.8rem", letterSpacing: "0.05em" }}>
                <span style={{ fontSize: "0.6rem", color: "#2a3a6a" }}>{n}</span>
                <span>{l}</span>
              </a>
            ))}
          </nav>
        </div>

        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["GitHub", "Twitter", "Email"].map(l => (
            <a key={l} href="#" style={{ fontSize: "0.65rem", color: "#2a3a6a", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</a>
          ))}
        </div>
      </aside>

      {/* Scrollable content */}
      <main style={{ flex: 1, padding: "3.5rem 4rem", overflowY: "auto" }}>

        {/* About */}
        <section style={{ marginBottom: "6rem", maxWidth: "44rem" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3a4a7a", marginBottom: "1.5rem" }}>About</p>
          <p style={{ fontSize: "1.05rem", color: "#8898cc", lineHeight: 1.8 }}>
            I&apos;m Tao — based in Shanghai. I write in English and Chinese about slowness, craft, and small things. I photograph places and light. I build browser tools for family and friends.
          </p>
        </section>

        {/* Writing */}
        <section style={{ marginBottom: "6rem", maxWidth: "44rem" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3a4a7a", marginBottom: "2rem" }}>Writing</p>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              { title: "On Slowness", date: "2026.04", lang: "EN" },
              { title: "慢下来", date: "2026.04", lang: "中" },
              { title: "Building Games with Celine", date: "2026.03", lang: "EN" },
              { title: "Notes on Looking", date: "2026.02", lang: "EN" },
            ].map(p => (
              <a key={p.title} href="#" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "1.1rem 0", borderTop: "1px solid rgba(100,120,180,0.1)", textDecoration: "none", color: "inherit" }}>
                <div style={{ display: "flex", gap: "1rem", alignItems: "baseline" }}>
                  <span style={{ fontSize: "0.6rem", color: "#3a4a7a", background: "rgba(100,120,180,0.12)", padding: "2px 6px", borderRadius: "2px" }}>{p.lang}</span>
                  <span style={{ color: "#c8d4f0", fontSize: "0.9rem" }}>{p.title}</span>
                </div>
                <span style={{ fontSize: "0.7rem", color: "#3a4a7a" }}>{p.date}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Photography */}
        <section style={{ marginBottom: "6rem" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3a4a7a", marginBottom: "2rem" }}>Photography</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.5rem" }}>
            {[
              { bg: "linear-gradient(145deg,#0a0f20,#0f1830)", aspect: "1/1" },
              { bg: "linear-gradient(160deg,#0d1228,#080f1e)", aspect: "3/4" },
              { bg: "linear-gradient(135deg,#080d1a,#0c1225)", aspect: "1/1" },
              { bg: "linear-gradient(150deg,#0f1428,#090e1c)", aspect: "3/4" },
              { bg: "linear-gradient(140deg,#0a0f20,#0d1228)", aspect: "1/1" },
              { bg: "linear-gradient(155deg,#080d1a,#0f1428)", aspect: "1/1" },
              { bg: "linear-gradient(145deg,#0c1125,#080d1a)", aspect: "3/4" },
              { bg: "linear-gradient(160deg,#090e1c,#0a0f20)", aspect: "1/1" },
            ].map((p, i) => (
              <div key={i} style={{ background: p.bg, aspectRatio: p.aspect, borderRadius: "2px" }} />
            ))}
          </div>
        </section>

        {/* Apps */}
        <section style={{ maxWidth: "44rem" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3a4a7a", marginBottom: "2rem" }}>Apps</p>
          <div style={{ border: "1px solid rgba(100,120,180,0.12)", borderRadius: "4px", padding: "1.8rem", display: "flex", gap: "1.2rem" }}>
            <div style={{ width: "3rem", height: "3rem", background: "rgba(108,52,131,0.25)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", flexShrink: 0 }}>🎮</div>
            <div>
              <p style={{ margin: "0 0 0.4rem", fontWeight: 600, color: "#c8d4f0" }}>Celine&apos;s Game Land</p>
              <p style={{ margin: 0, fontSize: "0.8rem", color: "#4a5a8a", lineHeight: 1.6 }}>A browser game hub built with my daughter — racing, math, and a family leaderboard.</p>
            </div>
          </div>
        </section>
      </main>

      <BackLink />
    </div>
  );
}

function BackLink() {
  return (
    <div style={{ position: "fixed", bottom: "1.5rem", right: "2rem" }}>
      <Link href="/preview" style={{ fontSize: "0.65rem", color: "#2a3a6a", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        ← All designs
      </Link>
    </div>
  );
}
