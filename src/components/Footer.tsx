export default function Footer() {
  return (
    <footer className="px-8 py-12 md:px-14">
      <div
        className="flex items-center justify-between border-t pt-8"
        style={{ borderColor: "rgba(236,233,227,0.06)" }}
      >
        <p
          className="text-xs uppercase tracking-[0.22em]"
          style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
        >
          © {new Date().getFullYear()} Tao
        </p>
        <p
          className="text-xs uppercase tracking-[0.22em]"
          style={{ color: "#3e3c38", fontFamily: "var(--font-inter)" }}
        >
          Shanghai
        </p>
      </div>
    </footer>
  );
}
