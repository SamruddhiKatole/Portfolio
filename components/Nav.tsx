"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NAV = [
  ["01", "career", "Career"],
  ["02", "skills", "Skills"],
  ["03", "projects", "Projects"],
  ["04", "vault", "Vault"],
  ["05", "uplink", "GitHub"],
  ["06", "contact", "Contact"],
] as const;

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });

    // IntersectionObserver for active section tracking
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );

    NAV.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      obs.disconnect();
    };
  }, []);

  return (
    <>
      {/* Desktop nav */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="fixed left-1/2 top-4 z-50 hidden -translate-x-1/2 md:block"
      >
        <ul
          className={`glass flex items-center gap-0.5 rounded-full px-2 py-1.5 text-xs transition-all duration-500 ${
            scrolled ? "shadow-glow/30" : ""
          }`}
        >
          {NAV.map(([n, href, label]) => {
            const isActive = active === href;
            return (
              <li key={href}>
                <a
                  href={`#${href}`}
                  className={`group relative flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono transition-colors duration-200 ${
                    isActive ? "text-ink" : "text-mute hover:text-ink/80"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.08]"
                      transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    />
                  )}
                  <span
                    className={`relative text-[10px] transition-colors ${
                      isActive ? "text-cyan" : "text-cyan/40 group-hover:text-cyan/70"
                    }`}
                  >
                    {n}
                  </span>
                  <span className="relative">{label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="relative h-1 w-1 rounded-full bg-cyan"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </motion.nav>

      {/* Mobile hamburger */}
      <div className="fixed right-4 top-4 z-50 md:hidden">
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="glass flex h-10 w-10 items-center justify-center rounded-full"
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 bg-ink"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-0.5 w-5 bg-ink"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 bg-ink"
            />
          </div>
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 60 }}
          className="glass fixed inset-y-0 right-0 z-40 flex w-56 flex-col gap-1 px-4 py-20 md:hidden"
        >
          {NAV.map(([n, href, label]) => (
            <a
              key={href}
              href={`#${href}`}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 font-mono text-sm transition-colors ${
                active === href
                  ? "bg-cyan/10 text-cyan"
                  : "text-mute hover:bg-white/5 hover:text-ink"
              }`}
            >
              <span className="text-[10px] text-cyan/60">{n}</span>
              {label}
            </a>
          ))}
        </motion.div>
      )}
    </>
  );
}
