"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { missions } from "@/data/resume";
import Section from "./Section";

/* Orbital ring CSS decoration around planet */
function PlanetRing({ color, size, angle }: { color: string; size: number; angle: number }) {
  return (
    <span
      className="pointer-events-none absolute rounded-full border"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderColor: `${color}40`,
        top: "50%",
        left: "50%",
        transform: `translate(-50%,-50%) rotateX(70deg) rotateZ(${angle}deg)`,
      }}
    />
  );
}

/* Single planet button in the orbital selector */
function PlanetButton({
  mission,
  isActive,
  onClick,
}: {
  mission: (typeof missions)[0];
  isActive: boolean;
  onClick: () => void;
}) {
  const { planet, org, period, status } = mission;

  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <button
        onClick={onClick}
        className="group flex w-full items-center gap-5 text-left"
      >
        {/* Planet orb */}
        <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
          {/* Orbit trail rings */}
          {planet.ring && (
            <>
              <PlanetRing color={planet.color} size={52} angle={0} />
              <PlanetRing color={planet.color} size={64} angle={15} />
            </>
          )}

          {/* Glow halo */}
          <motion.span
            animate={{
              boxShadow: isActive
                ? `0 0 32px 8px ${planet.color}60`
                : `0 0 12px 2px ${planet.color}30`,
            }}
            className="absolute h-8 w-8 rounded-full"
          />

          {/* Planet body */}
          <motion.span
            animate={{
              scale: isActive ? 1.2 : 1,
              boxShadow: isActive
                ? `0 0 24px 6px ${planet.color}`
                : `0 0 8px 2px ${planet.color}80`,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="relative z-10 h-7 w-7 rounded-full"
            style={{ background: planet.color }}
          />

          {/* Active indicator pulse */}
          {isActive && (
            <motion.span
              className="absolute h-7 w-7 rounded-full"
              animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ background: planet.color }}
            />
          )}
        </span>

        {/* Label */}
        <span className="flex-1">
          <span
            className={`block font-display text-sm font-semibold leading-tight transition-colors ${
              isActive ? "text-ink" : "text-mute group-hover:text-ink/70"
            }`}
          >
            {org}
          </span>
          <span className="mt-0.5 block font-mono text-[11px] text-mute/70">
            {period}
          </span>
          {status === "active" && (
            <span
              className="mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px]"
              style={{ color: planet.color, background: `${planet.color}18` }}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: planet.color }} />
              LIVE
            </span>
          )}
        </span>
      </button>
    </motion.li>
  );
}

export default function Timeline() {
  const [active, setActive] = useState(missions[0].id);
  const current = missions.find((m) => m.id === active)!;

  return (
    <Section id="career" index="01" eyebrow="Flight Path" title="Career Trajectory">
      <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
        {/* ── Orbital planet selector ───────────────────────────── */}
        <div className="relative">
          {/* Vertical orbital line */}
          <div className="absolute bottom-4 left-8 top-4 w-px bg-gradient-to-b from-cyan/60 via-violet/50 to-ember/40" />

          {/* Animated scan along the line */}
          <div
            className="absolute left-8 h-6 w-px"
            style={{
              background: "linear-gradient(to bottom, transparent, #5EE9F5, transparent)",
              animation: "scan 4s linear infinite",
            }}
          />

          <ul className="space-y-8">
            {missions.map((m) => (
              <PlanetButton
                key={m.id}
                mission={m}
                isActive={m.id === active}
                onClick={() => setActive(m.id)}
              />
            ))}
          </ul>
        </div>

        {/* ── Mission detail card ───────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -22, scale: 0.98 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="glass hud-corner mission-card rounded-xl p-7"
            style={{
              borderColor: `${current.planet.color}30`,
              boxShadow: `inset 0 0 60px -30px ${current.planet.color}18`,
            }}
          >
            {/* Header row */}
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span
                className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest"
                style={{
                  color: current.planet.color,
                  background: `${current.planet.color}18`,
                  border: `1px solid ${current.planet.color}40`,
                }}
              >
                {current.status === "active" ? "● ACTIVE MISSION" : "✓ MISSION COMPLETE"}
              </span>
              <span className="font-mono text-xs text-mute">
                {current.location}
              </span>
            </div>

            {/* Role and org */}
            <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {current.role}
            </h3>
            <p className="mt-1 font-mono text-sm" style={{ color: current.planet.color }}>
              {current.org}
            </p>
            <p className="mt-1 font-mono text-xs text-mute">{current.period}</p>

            <p className="mt-4 text-sm leading-relaxed text-mute">
              {current.summary}
            </p>

            {/* Highlights */}
            <ul className="mt-5 space-y-3">
              {current.highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.07 }}
                  className="flex gap-3 text-sm text-ink/85 leading-relaxed"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: current.planet.color }}
                  />
                  {h}
                </motion.li>
              ))}
            </ul>

            {/* Tech stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {current.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border px-2.5 py-1 font-mono text-[11px] transition"
                  style={{
                    borderColor: `${current.planet.color}30`,
                    color: "var(--mute)",
                    background: `${current.planet.color}0d`,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
