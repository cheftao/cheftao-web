import Link from "next/link";

export default function Design10() {
  return (
    <div style={{ background: "#080810", minHeight: "100dvh", fontFamily: "'Inter', system-ui, sans-serif", color: "#c8c4e0", overflow: "hidden" }}>

      {/* Background blobs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: "60vw", height: "60vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(120,80,255,0.08) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: "50vw", height: "50vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,180,255,0.07) 0%, transparent 70%)", filter: "blur(50px)" }} />
        <div style={{ position: "absolute", top: "40%", right: "20%", width: "30vw", height: "30vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,100,150,0.05) 0%, transparent 70%)", filter: "blur(30px)" }} />
      </div>

      {/* Nav */}
      <nav style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.8rem 4rem" }}>
        <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "#e8e4f8", letterSpacing: "0.08em" }}>Tao</span>
        <div style={{ display: "flex", gap: "3rem", alignItems: "center" }}>
          {["Writing", "Photography", "Apps"].map(l => (
            <a key={l} href="#" style={{ fontSize: "0.8rem", color: "rgba(200,196,224,0.35)", textDecoration: "none", letterSpacing: "0.05em" }}>{l}</a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "8rem 4rem 5rem" }}>
        <div style={{
          display: "inline-block",
          fontSize: "0.65rem",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "rgba(200,196,224,0.3)",
          border: "1px solid rgba(200,196,224,0.12)",
          padding: "0.4rem 1rem",
          borderRadius: "20px",
          marginBottom: "3rem",
        }}>
          Shanghai · {new Date().getFullYear()}
        </div>

        <h1 style={{
          fontSize: "clamp(4rem,12vw,10rem)",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 0.95,
          margin: "0 auto 2rem",
          background: "linear-gradient(135deg, #e8e4f8 0%, #a090e8 40%, #60a0f0 70%, #e8e4f8 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          Tao
        </h1>

        <p style={{ fontSize: "1.1rem", color: "rgba(200,196,224,0.45)", maxWidth: "32rem", margin: "0 auto 4rem", lineHeight: 1.7 }}>
          Writing, photography, and making things with people I love.
        </p>

        {/* CTA pills */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { label: "Read writing", color: "rgba(120,80,255,0.2)", border: "rgba(120,80,255,0.3)" },
            { label: "See photos",   color: "rgba(0,180,255,0.15)",  border: "rgba(0,180,255,0.25)" },
            { label: "View apps",    color: "rgba(255,100,150,0.15)", border: "rgba(255,100,150,0.25)" },
          ].map(p => (
            <a key={p.label} href="#" style={{ padding: "0.7rem 1.8rem", borderRadius: "50px", border: `1px solid ${p.border}`, background: p.color, color: "#c8c4e0", textDecoration: "none", fontSize: "0.82rem", letterSpacing: "0.05em" }}>
              {p.label}
            </a>
          ))}
        </div>
      </div>

      {/* Writing section */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: "56rem", margin: "0 auto", padding: "2rem 4rem 4rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1px", background: "rgba(200,196,224,0.06)" }}>
          {[
            { title: "On Slowness", date: "Apr 2026", lang: "EN", color: "rgba(120,80,255,0.06)" },
            { title: "慢下来",       date: "Apr 2026", lang: "中", color: "rgba(0,180,255,0.06)" },
            { title: "Notes on Looking", date: "Feb 2026", lang: "EN", color: "rgba(255,100,150,0.06)" },
          ].map(p => (
            <a key={p.title} href="#" style={{ display: "block", padding: "1.8rem", background: p.color, textDecoration: "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                <span style={{ fontSize: "0.6rem", color: "rgba(200,196,224,0.4)" }}>{p.date}</span>
                <span style={{ fontSize: "0.6rem", color: "rgba(200,196,224,0.25)", background: "rgba(200,196,224,0.08)", padding: "1px 5px", borderRadius: "2px" }}>{p.lang}</span>
              </div>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "#c8c4e0", lineHeight: 1.4 }}>{p.title}</p>
            </a>
          ))}
        </div>

        {/* Photo row */}
        <div style={{ marginTop: "1px", display: "flex", gap: "1px", background: "rgba(200,196,224,0.06)" }}>
          {[
            "linear-gradient(145deg,#0d0a20,#18103a)",
            "linear-gradient(160deg,#0a0d1e,#0d1830)",
            "linear-gradient(140deg,#0d1020,#101828)",
            "linear-gradient(150deg,#0a0a18,#141028)",
          ].map((bg, i) => (
            <div key={i} style={{ flex: i === 0 ? 2 : 1, aspectRatio: i === 0 ? "16/9" : "1/1", background: bg }} />
          ))}
        </div>

        {/* App card */}
        <div style={{ marginTop: "1px", padding: "2rem", background: "rgba(120,80,255,0.04)", border: "1px solid rgba(120,80,255,0.12)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: "1.2rem", alignItems: "center" }}>
            <span style={{ fontSize: "2rem" }}>🎮</span>
            <div>
              <p style={{ margin: "0 0 0.3rem", fontWeight: 600, color: "#e8e4f8" }}>Celine&apos;s Game Land</p>
              <p style={{ margin: 0, fontSize: "0.78rem", color: "rgba(200,196,224,0.4)" }}>A browser game hub built with my daughter.</p>
            </div>
          </div>
          <a href="#" style={{ fontSize: "0.75rem", color: "rgba(120,80,255,0.7)", textDecoration: "none", border: "1px solid rgba(120,80,255,0.25)", padding: "0.5rem 1rem", borderRadius: "4px" }}>
            View →
          </a>
        </div>
      </div>

      <BackLink />
    </div>
  );
}

function BackLink() {
  return (
    <div style={{ position: "fixed", bottom: "1.5rem", right: "2rem", zIndex: 20 }}>
      <Link href="/preview" style={{ fontSize: "0.65rem", color: "rgba(200,196,224,0.2)", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        ← All designs
      </Link>
    </div>
  );
}
