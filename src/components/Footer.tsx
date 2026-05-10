export default function Footer() {
  return (
    <footer
      className="mt-auto border-t py-10 text-center"
      style={{ borderColor: "rgba(240,237,232,0.07)" }}
    >
      <p
        className="text-sm tracking-widest uppercase"
        style={{ color: "#4e4a46", fontFamily: "var(--font-inter)" }}
      >
        © {new Date().getFullYear()} Tao
      </p>
    </footer>
  );
}
