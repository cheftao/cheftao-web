import Link from "next/link";

export default function Design2() {
  return (
    <div style={{ background: "#f5f0e8", minHeight: "100dvh", fontFamily: "'Georgia', 'Times New Roman', serif" }}>
      {/* Nav */}
      <nav style={{ display: "flex", justifyContent: "space-between", padding: "2rem 4rem", borderBottom: "1px solid #e0d8c8" }}>
        <span style={{ fontSize: "1.1rem", fontStyle: "italic", color: "#2a2318", letterSpacing: "0.02em" }}>Tao</span>
        <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
          {["Writing", "Photography", "Apps"].map(l => (
            <a key={l} href="#" style={{ fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", color: "#8a7e6a", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</a>
          ))}
        </div>
      </nav>

      <main style={{ maxWidth: "64rem", margin: "0 auto", padding: "6rem 4rem" }}>
        {/* Hero */}
        <div style={{ marginBottom: "6rem", maxWidth: "40rem" }}>
          <h1 style={{ fontSize: "clamp(3.5rem,8vw,7rem)", fontWeight: 400, color: "#1a1510", lineHeight: 1.05, marginBottom: "2rem", fontStyle: "italic" }}>
            Tao
          </h1>
          <p style={{ fontSize: "1.15rem", color: "#6a5e4a", lineHeight: 1.75, margin: 0 }}>
            Personal writings on slowness, craft, and making things — in English and Chinese.
            Photography from cities I&apos;ve loved.
          </p>
        </div>

        {/* Two columns */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", marginBottom: "5rem" }}>
          {/* Writing */}
          <div>
            <p style={{ fontSize: "0.65rem", fontFamily: "'Inter',sans-serif", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a8987c", marginBottom: "2rem" }}>Recent writing</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              {[
                { title: "On Slowness", date: "April 2026", lang: "EN" },
                { title: "慢下来", date: "April 2026", lang: "中" },
                { title: "Notes on Looking", date: "Feb 2026", lang: "EN" },
              ].map(p => (
                <div key={p.title}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
                    <a href="#" style={{ fontSize: "1rem", color: "#1a1510", textDecoration: "none", fontStyle: "italic" }}>{p.title}</a>
                    <span style={{ fontSize: "0.65rem", fontFamily: "'Inter',sans-serif", color: "#c8a96e", background: "rgba(200,169,110,0.15)", padding: "2px 6px", borderRadius: "2px" }}>{p.lang}</span>
                  </div>
                  <span style={{ fontSize: "0.75rem", fontFamily: "'Inter',sans-serif", color: "#a8987c" }}>{p.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Photo stack */}
          <div>
            <p style={{ fontSize: "0.65rem", fontFamily: "'Inter',sans-serif", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a8987c", marginBottom: "2rem" }}>Photography</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              {["#d8d0c0","#ccc4b2","#d4ccbc","#c8c0ae","#d0c8b8","#c4bcaa"].map((c,i) => (
                <div key={i} style={{ background: c, aspectRatio: i===0?"2/3":"1/1", borderRadius: "1px" }} />
              ))}
            </div>
          </div>
        </div>

        {/* Quote */}
        <blockquote style={{ borderLeft: "2px solid #c8a96e", paddingLeft: "2rem", margin: "0 0 5rem 0" }}>
          <p style={{ fontSize: "1.1rem", fontStyle: "italic", color: "#6a5e4a", lineHeight: 1.7, margin: 0 }}>
            &ldquo;There is a particular kind of clarity that arrives only when you slow down enough to notice it.&rdquo;
          </p>
        </blockquote>

        {/* Apps */}
        <div style={{ paddingTop: "2rem", borderTop: "1px solid #e0d8c8" }}>
          <p style={{ fontSize: "0.65rem", fontFamily: "'Inter',sans-serif", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a8987c", marginBottom: "1.5rem" }}>Apps</p>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "1.5rem" }}>🎮</span>
            <div>
              <a href="#" style={{ fontSize: "1rem", color: "#1a1510", textDecoration: "none", fontStyle: "italic" }}>Celine&apos;s Game Land</a>
              <p style={{ margin: "0.2rem 0 0", fontSize: "0.8rem", fontFamily: "'Inter',sans-serif", color: "#a8987c" }}>A game hub built with my daughter.</p>
            </div>
          </div>
        </div>
      </main>

      <BackLink />
    </div>
  );
}

function BackLink() {
  return (
    <div style={{ position: "fixed", bottom: "1.5rem", right: "2rem" }}>
      <Link href="/preview" style={{ fontSize: "0.65rem", color: "#a8987c", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'Inter',sans-serif" }}>
        ← All designs
      </Link>
    </div>
  );
}
