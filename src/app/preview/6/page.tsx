import Link from "next/link";

export default function Design6() {
  return (
    <div style={{ background: "#f2ede4", minHeight: "100dvh", fontFamily: "'Inter', system-ui, sans-serif", color: "#1a1510" }}>
      {/* Masthead */}
      <header style={{ borderBottom: "3px solid #1a1510", padding: "0 3rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 0", borderBottom: "1px solid #1a1510" }}>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8a7e6a" }}>Est. 2026 · Shanghai</span>
          <div style={{ display: "flex", gap: "2.5rem" }}>
            {["Writing","Photography","Apps"].map(l => (
              <a key={l} href="#" style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#1a1510", textDecoration: "none" }}>{l}</a>
            ))}
          </div>
        </div>
        <div style={{ textAlign: "center", padding: "1.5rem 0 1rem" }}>
          <h1 style={{ fontSize: "clamp(3rem,9vw,8rem)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 0.9, margin: 0, fontFamily: "'Georgia', serif" }}>TAO</h1>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "2rem", marginTop: "0.75rem" }}>
            <div style={{ height: "1px", width: "4rem", background: "#1a1510" }} />
            <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8a7e6a" }}>Writing · Photography · Making Things</span>
            <div style={{ height: "1px", width: "4rem", background: "#1a1510" }} />
          </div>
        </div>
      </header>

      {/* Magazine grid */}
      <main style={{ display: "grid", gridTemplateColumns: "1fr 1px 2fr 1px 1fr", borderBottom: "1px solid #1a1510" }}>
        {/* Col 1 — small writing list */}
        <div style={{ padding: "2rem", borderBottom: "none" }}>
          <p style={{ fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8a7e6a", marginBottom: "1.5rem" }}>Latest</p>
          {[
            ["On Slowness", "Apr 2026"],
            ["慢下来", "Apr 2026"],
            ["Building Games…", "Mar 2026"],
          ].map(([t,d]) => (
            <div key={t} style={{ marginBottom: "1.2rem", paddingBottom: "1.2rem", borderBottom: "1px solid #ddd5c5" }}>
              <a href="#" style={{ fontSize: "0.85rem", fontFamily: "'Georgia',serif", color: "#1a1510", textDecoration: "none", lineHeight: 1.4, display: "block", marginBottom: "0.2rem" }}>{t}</a>
              <span style={{ fontSize: "0.65rem", color: "#8a7e6a" }}>{d}</span>
            </div>
          ))}
        </div>
        <div style={{ background: "#1a1510" }} />

        {/* Col 2 — hero story */}
        <div style={{ padding: "2rem" }}>
          <div style={{ background: "linear-gradient(165deg,#1a1208,#2e1e08,#1a1510)", aspectRatio: "16/9", marginBottom: "1.5rem" }} />
          <p style={{ fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>Featured</p>
          <h2 style={{ fontSize: "1.8rem", fontFamily: "'Georgia',serif", lineHeight: 1.2, marginBottom: "1rem", color: "#1a1510" }}>
            On Slowness
          </h2>
          <p style={{ fontSize: "0.85rem", color: "#6a5e4a", lineHeight: 1.75, marginBottom: "1rem" }}>
            There is a particular kind of clarity that arrives only when you slow down enough to notice it. A note on choosing to move at a human pace.
          </p>
          <a href="#" style={{ fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#c8a96e", textDecoration: "none" }}>Read essay →</a>
        </div>
        <div style={{ background: "#1a1510" }} />

        {/* Col 3 — photos + app */}
        <div style={{ padding: "2rem" }}>
          <p style={{ fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8a7e6a", marginBottom: "1.2rem" }}>Photography</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.4rem", marginBottom: "2rem" }}>
            {["linear-gradient(145deg,#1a1208,#2e1e10)","linear-gradient(160deg,#0d1a10,#0a1218)","linear-gradient(140deg,#1a1010,#1a0810)","linear-gradient(150deg,#101a10,#101808)"].map((bg,i) => (
              <div key={i} style={{ background: bg, aspectRatio: i%2?"3/4":"1/1" }} />
            ))}
          </div>
          <div style={{ borderTop: "2px solid #1a1510", paddingTop: "1.5rem" }}>
            <p style={{ fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8a7e6a", marginBottom: "1rem" }}>Apps</p>
            <div style={{ display: "flex", gap: "0.8rem", alignItems: "center" }}>
              <span style={{ fontSize: "1.5rem" }}>🎮</span>
              <div>
                <p style={{ margin: 0, fontSize: "0.85rem", fontFamily: "'Georgia',serif", color: "#1a1510" }}>Celine&apos;s Game Land</p>
                <p style={{ margin: 0, fontSize: "0.7rem", color: "#8a7e6a" }}>With my daughter</p>
              </div>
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
      <Link href="/preview" style={{ fontSize: "0.65rem", color: "#8a7e6a", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        ← All designs
      </Link>
    </div>
  );
}
