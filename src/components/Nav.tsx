"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/writing", label: "Writing" },
  { href: "/photography", label: "Photography" },
  { href: "/apps", label: "Apps" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className="absolute inset-0 border-b"
        style={{
          background: "rgba(12,11,9,0.85)",
          backdropFilter: "blur(12px)",
          borderColor: "rgba(240,237,232,0.07)",
        }}
      />
      <nav className="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-wide text-ink hover:text-gold transition-colors duration-200"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Tao
        </Link>

        <ul className="flex items-center gap-7">
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm tracking-wide transition-colors duration-200"
                  style={{
                    color: active ? "#c8a96e" : "#9a948e",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
