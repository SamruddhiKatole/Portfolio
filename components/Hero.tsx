"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { profile, missions, coding } from "@/data/resume";

/* Animated status dot */
function StatusDot({ color = "bg-cyan" }: { color?: string }) {
  return (
    <span className="relative flex h-2 w-2 shrink-0">
      <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${color} opacity-75`} />
      <span className={`relative inline-flex h-2 w-2 rounded-full ${color}`} />
    </span>
  );
}

/* Draggable floating HUD panel. Inline-style positioning guarantees the
   corner placement regardless of Tailwind JIT, and Framer drag lets the
   visitor reposition any panel that feels crowded. */
function HudPanel({
  pos,
  delay,
  show,
  dragRef,
  children,
}: {
  pos: React.CSSProperties;
  delay: number;
  show: string;
  dragRef: React.RefObject<HTMLElement | null>;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      drag
      dragConstraints={dragRef}
      dragMomentum={false}
      dragElastic={0.08}
      whileDrag={{ scale: 1.04, zIndex: 30, cursor: "grabbing" }}
      style={pos}
      className={`glass hud-corner group absolute z-20 max-w-[220px] cursor-grab rounded-xl px-4 py-3 active:cursor-grabbing ${show}`}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <span className="absolute right-2 top-2 select-none font-mono text-[9px] text-mute/40 opacity-0 transition group-hover:opacity-100">
        ⠿
      </span>
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 600], [0, -80]);
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const id = setInterval(
      () => setRoleIdx((i) => (i + 1) % profile.roles.length),
      2800
    );
    return () => clearInterval(id);
  }, []);

  return (
    <header
      ref={containerRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Top/bottom gradient only — keeps heading + footer text readable
          WITHOUT darkening the orb in the center of the viewport. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/55 via-transparent to-void/75" />

      {/* ── Draggable floating HUD panels (desktop) ───────────────── */}
      <HudPanel
        pos={{ top: "16%", left: "3%" }}
        show="hidden lg:block"
        delay={1.4}
        dragRef={containerRef}
      >
        <p className="eyebrow mb-2 text-[10px]">Active Mission</p>
        <p className="font-display text-sm font-semibold text-ink">{missions[0].role}</p>
        <p className="mt-0.5 font-mono text-[11px] text-cyan">{missions[0].org}</p>
        <div className="mt-2 flex items-center gap-2">
          <StatusDot color="bg-cyan" />
          <span className="font-mono text-[10px] text-mute">STATUS · ACTIVE</span>
        </div>
      </HudPanel>

      <HudPanel
        pos={{ top: "15%", right: "3%" }}
        show="hidden lg:block"
        delay={1.6}
        dragRef={containerRef}
      >
        <p className="eyebrow mb-2 text-[10px]">Combat Stats</p>
        <div className="space-y-2">
          {[
            { label: "LeetCode", val: `${coding.leetcodeSolved}+`, color: "text-amber" },
            { label: "HackerRank", val: `${coding.hackerrankStars}★`, color: "text-cyan" },
            { label: "CGPA", val: "8.6 / 10", color: "text-violet" },
            { label: "NPTEL", val: "Top 1%", color: "text-ember" },
          ].map(({ label, val, color }) => (
            <div key={label} className="flex items-center justify-between gap-8">
              <span className="font-mono text-[10px] text-mute">{label}</span>
              <span className={`font-mono text-xs font-semibold ${color}`}>{val}</span>
            </div>
          ))}
        </div>
      </HudPanel>

      <HudPanel
        pos={{ bottom: "16%", left: "3%" }}
        show="hidden xl:block"
        delay={1.8}
        dragRef={containerRef}
      >
        <p className="eyebrow mb-2 text-[10px]">Primary Stack</p>
        <div className="flex flex-wrap gap-1.5">
          {["C#", "ASP.NET", "React.js", "SQL", "Python"].map((s) => (
            <span
              key={s}
              className="rounded-md border border-cyan/25 bg-cyan/10 px-2 py-0.5 font-mono text-[10px] text-cyan"
            >
              {s}
            </span>
          ))}
        </div>
      </HudPanel>

      <HudPanel
        pos={{ bottom: "17%", right: "3%" }}
        show="hidden xl:block"
        delay={2.0}
        dragRef={containerRef}
      >
        <p className="eyebrow mb-2 text-[10px]">Signal Origin</p>
        <p className="font-mono text-[11px] text-ink">📍 {profile.location}</p>
        <div className="mt-2 flex items-center gap-2">
          <StatusDot color="bg-amber" />
          <span className="font-mono text-[10px] text-mute">UPLINK READY</span>
        </div>
      </HudPanel>

      {/* ── Main hero content ──────────────────────────────────────── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="pointer-events-none relative z-10 mx-auto max-w-3xl px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="eyebrow mb-5"
        >
          {profile.callsign} · MISSION CONTROL ONLINE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl font-bold leading-[1.04] tracking-tight sm:text-7xl"
        >
          <span className="bg-gradient-to-br from-ink via-ink to-ink/70 bg-clip-text text-transparent drop-shadow-[0_2px_30px_rgba(5,7,13,0.9)]">
            {profile.name}
          </span>
        </motion.h1>

        <div className="mt-5 flex h-10 items-center justify-center overflow-hidden font-mono text-xl text-cyan sm:text-2xl">
          <span className="mr-2 font-mono text-mute/50">$</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={roleIdx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="text-glow"
            >
              {profile.roles[roleIdx]}
              <span className="ml-0.5 animate-pulse">_</span>
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05 }}
          className="mx-auto mt-6 max-w-xl text-balance text-sm text-mute sm:text-base"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#career"
            className="hud-corner group inline-flex items-center gap-2 rounded-md bg-cyan px-7 py-3 text-sm font-semibold text-void shadow-glow transition-all duration-200 hover:brightness-110 hover:shadow-glow-lg"
          >
            Explore the mission
            <span className="transition-transform duration-200 group-hover:translate-x-1">▸</span>
          </a>
          <a
            href="#contact"
            className="glass group inline-flex items-center gap-2 rounded-md px-7 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:bg-white/10"
          >
            Open uplink
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.8 }}
          className="mt-10 font-mono text-[11px] text-mute"
        >
          press{" "}
          <kbd className="rounded border border-cyan/30 px-1 py-0.5 text-[10px] text-cyan">
            `
          </kbd>{" "}
          for terminal · <span className="text-violet">AI</span> button for assistant
        </motion.p>
      </motion.div>

      {/* ── Scroll indicator ───────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-9 w-5 items-start justify-center rounded-full border border-cyan/30 pt-2"
        >
          <div className="h-1.5 w-0.5 rounded-full bg-cyan" />
        </motion.div>
      </motion.div>
    </header>
  );
}
