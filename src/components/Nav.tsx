"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/writing",      label: "Writing" },
  { href: "/photography",  label: "Photography" },
  { href: "/projects",     label: "Projects" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-8 py-5"
      style={{
        background: "rgba(12,11,9,0.82)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(236,233,227,0.06)",
      }}
    >
      <Link
        href="/"
        className="text-sm font-bold uppercase tracking-[0.22em] transition-opacity duration-200 hover:opacity-60"
        style={{ fontFamily: "var(--font-inter)", color: "#ece9e3", letterSpacing: "0.22em" }}
      >
        Tao
      </Link>

      <nav>
        <ul className="flex items-center gap-8">
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="text-xs uppercase tracking-[0.18em] transition-opacity duration-200 hover:opacity-100"
                  style={{
                    fontFamily: "var(--font-inter)",
                    color: active ? "#c8a96e" : "#3e3c38",
                    opacity: active ? 1 : undefined,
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
