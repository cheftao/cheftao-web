import Link from "next/link";

export default function Design7() {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
  const date = now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div style={{ background: "#0e0e0e", minHeight: "100dvh", fontFamily: "'SF Mono','Fira Code','Fira Mono','Roboto Mono',monospace", color: "#d0d0d0", fontSize: "12px" }}>

      {/* Grid overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      {/* Status bar */}
      <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", padding: "0.6rem 2rem", borderBottom: "1px solid #1e1e1e", background: "#0a0a0a" }}>
        <span style={{ color: "#444" }}>tao@localhost</span>
        <div style={{ display: "flex", gap: "3rem", color: "#444" }}>
          <span>Shanghai</span>
          <span style={{ color: "#555" }}>{date}</span>
          <span style={{ color: "#555" }}>{time}</span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ position: "relative", zIndex: 1, display: "flex", gap: "0", borderBottom: "1px solid #1e1e1e" }}>
        {["/", "/writing", "/photography", "/apps"].map((href, i) => (
          <a key={href} href="#" style={{
            padding: "0.6rem 1.5rem",
            color: i === 0 ? "#fff" : "#444",
            textDecoration: "none",
            borderRight: "1px solid #1e1e1e",
            background: i === 0 ? "#1e1e1e" : "transparent",
            fontSize: "11px",
          }}>
            {href === "/" ? "~" : href}
          </a>
        ))}
        <div style={{ flex: 1 }} />
        <a href="#" style={{ padding: "0.6rem 1.5rem", color: "#333", borderLeft: "1px solid #1e1e1e", textDecoration: "none" }}>×</a>
      </nav>

      <main style={{ position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "220px 1fr", minHeight: "calc(100dvh - 5rem)", borderTop: "none" }}>

        {/* Left panel — file tree */}
        <aside style={{ borderRight: "1px solid #1e1e1e", padding: "1.5rem 1rem" }}>
          <p style={{ color: "#333", marginBottom: "1rem", fontSize: "11px" }}>EXPLORER</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.1rem" }}>
            {[
              { icon: "📁", name: "writing/", expanded: true },
              { icon: "  📄", name: "on-slowness.md", indent: true },
              { icon: "  📄", name: "慢下来.md", indent: true },
              { icon: "  📄", name: "notes-on-looking.md", indent: true },
              { icon: "📁", name: "photography/" },
              { icon: "📁", name: "apps/" },
              { icon: "📄", name: "README.md" },
            ].map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.25rem 0.4rem", cursor: "default", borderRadius: "2px", color: f.indent ? "#888" : "#bbb" }}>
                <span style={{ fontSize: "10px", flexShrink: 0 }}>{f.icon}</span>
                <span style={{ fontSize: "11px" }}>{f.name}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Right panel — content */}
        <div style={{ padding: "2rem 3rem", overflowY: "auto" }}>
          {/* Terminal intro */}
          <div style={{ marginBottom: "3rem" }}>
            <p style={{ color: "#333", marginBottom: "0.5rem" }}>$ whoami</p>
            <p style={{ color: "#d0d0d0", marginBottom: "1.5rem" }}>tao</p>
            <p style={{ color: "#333", marginBottom: "0.5rem" }}>$ cat README.md</p>
            <div style={{ borderLeft: "2px solid #2a2a2a", paddingLeft: "1.5rem" }}>
              <p style={{ color: "#c8a96e", margin: "0 0 0.5rem", fontSize: "14px" }}># Tao</p>
              <p style={{ color: "#888", margin: "0 0 0.5rem" }}>Writing, photography, and making things.</p>
              <p style={{ color: "#444", margin: 0 }}>Based in Shanghai · 2026</p>
            </div>
          </div>

          {/* Writing output */}
          <div style={{ marginBottom: "3rem" }}>
            <p style={{ color: "#333", marginBottom: "0.5rem" }}>$ ls writing/ -la</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
              {[
                ["-rw-r--r--", "1", "2026-04-12", "on-slowness.md"],
                ["-rw-r--r--", "1", "2026-04-12", "慢下来.md"],
                ["-rw-r--r--", "1", "2026-03-28", "building-games-with-celine.md"],
                ["-rw-r--r--", "1", "2026-02-15", "notes-on-looking.md"],
              ].map(([perms, links, date, name]) => (
                <div key={name} style={{ display: "flex", gap: "2rem", color: "#555" }}>
                  <span style={{ color: "#3a3a3a" }}>{perms}</span>
                  <span>{links}</span>
                  <span>{date}</span>
                  <a href="#" style={{ color: "#6a9fd8", textDecoration: "none" }}>{name}</a>
                </div>
              ))}
            </div>
          </div>

          {/* Photo thumbs */}
          <div style={{ marginBottom: "3rem" }}>
            <p style={{ color: "#333", marginBottom: "1rem" }}>$ ls photography/ --thumbs</p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {["linear-gradient(145deg,#0d0d10,#1a1820)","linear-gradient(160deg,#100d08,#1e1508)","linear-gradient(140deg,#080d0a,#0c180e)","linear-gradient(150deg,#10080d,#1e0c18)","linear-gradient(145deg,#0d100d,#18201a)"].map((bg,i) => (
                <div key={i} style={{ width: "4rem", height: "4rem", background: bg, borderRadius: "2px", flexShrink: 0, border: "1px solid #1e1e1e" }} />
              ))}
              <div style={{ width: "4rem", height: "4rem", border: "1px dashed #2a2a2a", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: "#333", fontSize: "10px" }}>+48</span>
              </div>
            </div>
          </div>

          {/* Cursor blink */}
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <span style={{ color: "#333" }}>$</span>
            <div style={{ width: "6px", height: "13px", background: "#c8a96e", opacity: 0.8 }} />
          </div>
        </div>
      </main>

      <BackLink />
    </div>
  );
}

function BackLink() {
  return (
    <div style={{ position: "fixed", bottom: "1.5rem", right: "2rem", zIndex: 10 }}>
      <Link href="/preview" style={{ fontSize: "11px", color: "#333", textDecoration: "none", letterSpacing: "0.1em" }}>
        ← /preview
      </Link>
    </div>
  );
}
