import Link from "next/link";

export default function Design3() {
  return (
    <div style={{ background: "#0c0b09", minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div style={{ textAlign: "center" }}>
        <p style={{ color: "#c8a96e", fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Design 03 — Dark Editorial</p>
        <p style={{ color: "#7c7870", fontSize: "0.9rem", marginBottom: "2.5rem", lineHeight: 1.6, maxWidth: "28rem" }}>
          This is the design currently live on the site — film grain, gold cursor, asymmetric hero, numbered writing index, horizontal photo strip.
        </p>
        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center" }}>
          <Link href="/" style={{ color: "#c8a96e", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}>
            View live site →
          </Link>
          <Link href="/preview" style={{ color: "#3e3c38", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}>
            ← All designs
          </Link>
        </div>
      </div>
    </div>
  );
}
