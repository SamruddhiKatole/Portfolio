"use client";

import { useEffect, useState } from "react";

/**
 * Scrim — a fixed darkening layer between the 3D avatar stage (z-0) and the
 * content (z-10). It's light over the hero (so the avatar reads clearly) and
 * ramps darker as you scroll into content sections, keeping text legible while
 * the avatar stays visible behind the glass panels.
 */
export default function Scrim() {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const p = doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight);
      // ~0 over hero (orb stays crisp) → ~0.5 in deep content for readability
      setOpacity(Math.min(0.5, Math.max(0, p - 0.06) * 1.5));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] transition-opacity duration-300"
      style={{
        background:
          "radial-gradient(120% 80% at 50% 30%, transparent 0%, rgba(5,7,13,0.5) 55%, rgba(5,7,13,0.85) 100%)",
        opacity,
      }}
    />
  );
}
