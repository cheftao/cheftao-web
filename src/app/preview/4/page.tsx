import Link from "next/link";

export default function Design4() {
  return (
    <div style={{ background: "#000", minHeight: "100dvh", fontFamily: "'Inter', system-ui, sans-serif", color: "#fff" }}>
      {/* Nav */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 3rem", borderBottom: "1px solid #1a1a1a" }}>
        <span style={{ fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#444" }}>Tao — 2026</span>
        <div style={{ display: "flex", gap: "3rem" }}>
          {["Writing", "Photography", "Apps"].map(l => (
            <a key={l} href="#" style={{ fontSize: "0.7rem", color: "#333", textDecoration: "none", letterSpacing: "0.15em", textTransform: "uppercase" }}>{l}</a>
          ))}
        </div>
      </nav>

      {/* Hero — giant type */}
      <div style={{ padding: "3rem 3rem 0", borderBottom: "1px solid #1a1a1a", overflow: "hidden" }}>
        <h1 style={{
          fontSize: "clamp(6rem, 28vw, 22rem)",
          fontWeight: 900,
          lineHeight: 0.88,
          letterSpacing: "-0.04em",
          color: "#fff",
          margin: "0 0 -0.1em 0",
          mixBlendMode: "normal",
        }}>
          TAO
        </h1>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingBottom: "2rem", paddingTop: "1rem" }}>
          <p style={{ fontSize: "0.875rem", color: "#555", maxWidth: "24rem", lineHeight: 1.6, margin: 0 }}>
            Writing, photography, and making things with people I love.
          </p>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#e63329" }}>
            Shanghai
          </span>
        </div>
      </div>

      {/* Content grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #1a1a1a" }}>
        {/* Writing */}
        <div style={{ borderRight: "1px solid #1a1a1a", padding: "3rem" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#333", marginBottom: "2.5rem" }}>Writing</p>
          {[
            ["On Slowness", "04.12"],
            ["Building Games with Celine", "03.28"],
            ["Notes on Looking", "02.15"],
          ].map(([t, d]) => (
            <div key={t} style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #111", padding: "1.2rem 0" }}>
              <a href="#" style={{ color: "#fff", textDecoration: "none", fontSize: "1rem", fontWeight: 600 }}>{t}</a>
              <span style={{ color: "#333", fontSize: "0.75rem" }}>{d}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #111", padding: "1.2rem 0" }}>
            <a href="#" style={{ color: "#fff", textDecoration: "none", fontSize: "1rem", fontWeight: 600 }}>慢下来</a>
            <span style={{ color: "#e63329", fontSize: "0.65rem", letterSpacing: "0.1em" }}>中</span>
          </div>
        </div>

        {/* Photo + Apps */}
        <div>
          {/* Photo grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "#1a1a1a", borderBottom: "1px solid #1a1a1a" }}>
            {["#0d0d0d","#111","#0a0a0a","#0f0f0f","#0d0d0d","#111"].map((c,i) => (
              <div key={i} style={{ background: c, aspectRatio: "1/1" }} />
            ))}
          </div>
          {/* Apps */}
          <div style={{ padding: "2rem 3rem" }}>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#333", marginBottom: "1.5rem" }}>Apps</p>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ width: "2.5rem", height: "2.5rem", background: "#e63329", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>🎮</div>
              <div>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "0.9rem" }}>Celine&apos;s Game Land</p>
                <p style={{ margin: 0, fontSize: "0.7rem", color: "#444" }}>Family · Web · 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BackLink />
    </div>
  );
}

function BackLink() {
  return (
    <div style={{ position: "fixed", bottom: "1.5rem", right: "2rem" }}>
      <Link href="/preview" style={{ fontSize: "0.65rem", color: "#333", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        ← All designs
      </Link>
    </div>
  );
}
