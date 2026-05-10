import Link from "next/link";

export default function Design1() {
  return (
    <div style={{ background: "#fafaf9", minHeight: "100dvh", fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Nav */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "2rem 3rem", maxWidth: "52rem", margin: "0 auto" }}>
        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#111", letterSpacing: "0.05em" }}>Tao</span>
        <div style={{ display: "flex", gap: "2.5rem" }}>
          {["Writing", "Photography", "Apps"].map(l => (
            <a key={l} href="#" style={{ fontSize: "0.8rem", color: "#999", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
      </nav>

      <main style={{ maxWidth: "52rem", margin: "0 auto", padding: "5rem 3rem 8rem" }}>
        {/* Identity */}
        <div style={{ marginBottom: "5rem" }}>
          <h1 style={{ fontSize: "1.1rem", fontWeight: 600, color: "#111", margin: "0 0 0.6rem 0" }}>Tao</h1>
          <p style={{ fontSize: "0.875rem", color: "#666", margin: 0, lineHeight: 1.6 }}>
            Writing, photography, and making things with people I love. Based in Shanghai.
          </p>
        </div>

        {/* Writing */}
        <section style={{ marginBottom: "4rem" }}>
          <p style={{ fontSize: "0.7rem", fontWeight: 600, color: "#bbb", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Writing</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {[
              ["On Slowness", "2026.04.12"],
              ["Building Games with Celine", "2026.03.28"],
              ["Notes on Looking", "2026.02.15"],
            ].map(([title, date]) => (
              <div key={title} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0.85rem 0", borderBottom: "1px solid #f0efee" }}>
                <a href="#" style={{ fontSize: "0.875rem", color: "#111", textDecoration: "none", fontWeight: 450 }}>{title}</a>
                <span style={{ fontSize: "0.75rem", color: "#bbb", marginLeft: "2rem", flexShrink: 0 }}>{date}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Recent photos row */}
        <section style={{ marginBottom: "4rem" }}>
          <p style={{ fontSize: "0.7rem", fontWeight: 600, color: "#bbb", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Photography</p>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {["#e8e5e0", "#dcd8d2", "#e2dfda", "#d8d4ce", "#e0ddd8"].map((c, i) => (
              <div key={i} style={{ flex: 1, aspectRatio: i % 2 ? "3/4" : "4/3", background: c, borderRadius: "2px" }} />
            ))}
          </div>
        </section>

        {/* Apps */}
        <section>
          <p style={{ fontSize: "0.7rem", fontWeight: 600, color: "#bbb", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Apps</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "0.85rem 0", borderBottom: "1px solid #f0efee", borderTop: "1px solid #f0efee" }}>
            <a href="#" style={{ fontSize: "0.875rem", color: "#111", textDecoration: "none" }}>Celine&apos;s Game Land</a>
            <span style={{ fontSize: "0.75rem", color: "#bbb" }}>Family · Web</span>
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
      <Link href="/preview" style={{ fontSize: "0.65rem", color: "#bbb", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        ← All designs
      </Link>
    </div>
  );
}
