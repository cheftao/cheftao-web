import Link from "next/link";

export default function Design8() {
  return (
    <div style={{ background: "#0f0d0b", minHeight: "100dvh", fontFamily: "'Inter', system-ui, sans-serif", color: "#e8e0d0" }}>

      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.2rem 3rem", borderBottom: "1px solid rgba(232,224,208,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <div style={{ width: "3px", height: "1.4rem", background: "#d42b2b" }} />
          <span style={{ fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.12em", color: "#e8e0d0" }}>TAO</span>
        </div>
        <div style={{ display: "flex", gap: "3rem" }}>
          {["Writing", "Photography", "Apps"].map(l => (
            <a key={l} href="#" style={{ fontSize: "0.7rem", color: "rgba(232,224,208,0.35)", textDecoration: "none", letterSpacing: "0.12em", textTransform: "uppercase" }}>{l}</a>
          ))}
        </div>
      </div>

      {/* Hero — left text + right large vertical accent */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", minHeight: "70vh", borderBottom: "1px solid rgba(232,224,208,0.08)" }}>
        <div style={{ padding: "5rem 3rem", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#d42b2b", marginBottom: "2rem" }}>上海 · 2026</p>
          <h1 style={{
            fontSize: "clamp(5rem,15vw,13rem)",
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
            color: "#e8e0d0",
            margin: "0 0 2.5rem 0",
          }}>
            Tao
          </h1>
          <p style={{ fontSize: "1rem", color: "rgba(232,224,208,0.45)", lineHeight: 1.7, maxWidth: "28rem" }}>
            Writing in English and Chinese.<br />Photography. Making things.
          </p>
        </div>

        {/* Vertical text accent */}
        <div style={{
          width: "4rem",
          borderLeft: "1px solid rgba(232,224,208,0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "3rem 0",
        }}>
          <div style={{ writingMode: "vertical-rl", textOrientation: "mixed", fontSize: "0.6rem", letterSpacing: "0.25em", color: "rgba(232,224,208,0.15)", textTransform: "uppercase" }}>
            WRITING PHOTOGRAPHY MAKING
          </div>
          <div style={{ width: "1px", height: "4rem", background: "#d42b2b" }} />
        </div>
      </div>

      {/* Content — three equal columns separated by rules */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", borderBottom: "1px solid rgba(232,224,208,0.08)" }}>
        {/* Writing */}
        <div style={{ padding: "2.5rem 3rem", borderRight: "1px solid rgba(232,224,208,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "2rem" }}>
            <div style={{ width: "2px", height: "0.9rem", background: "#d42b2b" }} />
            <p style={{ fontSize: "0.6rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(232,224,208,0.35)", margin: 0 }}>Writing</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              { title: "On Slowness", date: "04.12", tag: "EN" },
              { title: "慢下来", date: "04.12", tag: "中" },
              { title: "Notes on Looking", date: "02.15", tag: "EN" },
            ].map(p => (
              <div key={p.title} style={{ padding: "1.1rem 0", borderTop: "1px solid rgba(232,224,208,0.06)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "0.85rem", color: "#e8e0d0" }}>{p.title}</span>
                  <span style={{ fontSize: "0.6rem", color: "#d42b2b", background: "rgba(212,43,43,0.12)", padding: "1px 5px" }}>{p.tag}</span>
                </div>
                <span style={{ fontSize: "0.65rem", color: "rgba(232,224,208,0.2)" }}>{p.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Photography */}
        <div style={{ padding: "2.5rem 3rem", borderRight: "1px solid rgba(232,224,208,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "2rem" }}>
            <div style={{ width: "2px", height: "0.9rem", background: "#d42b2b" }} />
            <p style={{ fontSize: "0.6rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(232,224,208,0.35)", margin: 0 }}>Photography</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.4rem" }}>
            {[
              { bg: "linear-gradient(145deg,#0d0d10,#1a1820)", t: true },
              { bg: "linear-gradient(160deg,#100d08,#1e1508)", t: false },
              { bg: "linear-gradient(140deg,#080d0a,#0c180e)", t: false },
              { bg: "linear-gradient(150deg,#10080d,#1e0c18)", t: true },
              { bg: "linear-gradient(155deg,#0d1008,#18200a)", t: false },
              { bg: "linear-gradient(145deg,#080a0d,#0c1018)", t: false },
            ].map((p, i) => (
              <div key={i} style={{ background: p.bg, aspectRatio: p.t ? "3/4" : "4/3", borderRadius: "1px" }} />
            ))}
          </div>
        </div>

        {/* Apps + about */}
        <div style={{ padding: "2.5rem 3rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "2rem" }}>
            <div style={{ width: "2px", height: "0.9rem", background: "#d42b2b" }} />
            <p style={{ fontSize: "0.6rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(232,224,208,0.35)", margin: 0 }}>Apps</p>
          </div>
          <div style={{ marginBottom: "3rem" }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start", padding: "1.2rem 0", borderTop: "1px solid rgba(232,224,208,0.06)" }}>
              <span style={{ fontSize: "1.5rem" }}>🎮</span>
              <div>
                <p style={{ margin: "0 0 0.3rem", fontSize: "0.85rem", color: "#e8e0d0" }}>Celine&apos;s Game Land</p>
                <p style={{ margin: 0, fontSize: "0.7rem", color: "rgba(232,224,208,0.3)", lineHeight: 1.5 }}>A game hub built with my daughter.</p>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(232,224,208,0.06)", paddingTop: "2rem" }}>
            <p style={{ fontSize: "0.75rem", color: "rgba(232,224,208,0.3)", lineHeight: 1.8, margin: 0 }}>
              Based in Shanghai. Writing in English and Chinese about slowness, craft, and the things worth paying attention to.
            </p>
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
      <Link href="/preview" style={{ fontSize: "0.65rem", color: "rgba(232,224,208,0.2)", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        ← All designs
      </Link>
    </div>
  );
}
