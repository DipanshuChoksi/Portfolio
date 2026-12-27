"use client";

import { useEffect, useRef } from "react";

export function HeroSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      parent.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      parent.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    parent.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => parent.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/hero:opacity-100 motion-reduce:hidden"
      style={{
        background:
          "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), color-mix(in oklch, var(--blue-button) 7%, transparent), transparent 60%)",
      }}
    />
  );
}
