"use client";

import { useEffect, useRef } from "react";

export default function CursorDot() {
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const cur = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const loop = () => {
      const ease = 0.12;
      cur.current.x += (pos.current.x - cur.current.x) * ease;
      cur.current.y += (pos.current.y - cur.current.y) * ease;

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${cur.current.x - 4}px, ${cur.current.y - 4}px)`;
      }
      raf.current = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    raf.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className="pointer-events-none fixed top-0 left-0 z-[99999] h-2 w-2 rounded-full transition-opacity duration-300"
      style={{ background: "#c8a96e", opacity: 0.85, willChange: "transform" }}
      aria-hidden
    />
  );
}
