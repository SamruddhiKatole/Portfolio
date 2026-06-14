"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/resume";
import Section from "./Section";

/* Color map for project classifications */
const CLASS_COLORS: Record<string, string> = {
  "AI / PRODUCT": "#8B6CFF",
  "MOBILE / EDU": "#5EE9F5",
  "FULL-STACK / COMMERCE": "#FF8A3D",
};

/* Status bar chart for each project */
function MetricBar({ label, val, color }: { label: string; val: number; color: string }) {
  return (
    <div>
      <div className="mb-1 flex justify-between font-mono text-[10px]">
        <span className="text-mute">{label}</span>
        <span style={{ color }}>{val}%</span>
      </div>
      <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/8">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${val}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          style={{ background: color, boxShadow: `0 0 8px ${color}80` }}
        />
      </div>
    </div>
  );
}

/* Project metrics (illustrative) */
const PROJECT_METRICS: Record<string, { label: string; val: number }[]> = {
  eloqify: [
    { label: "AI Integration", val: 92 },
    { label: "Auth Security", val: 88 },
    { label: "UX Polish", val: 78 },
  ],
  locoinsight: [
    { label: "Exam Coverage", val: 95 },
    { label: "Firebase Real-time", val: 90 },
    { label: "Analytics Depth", val: 82 },
  ],
  meraki: [
    { label: "Full-Stack", val: 100 },
    { label: "Payment Integration", val: 85 },
    { label: "Responsiveness", val: 90 },
  ],
};

export default function Projects() {
  const [open, setOpen] = useState<string | null>(projects[0].id);

  return (
    <Section id="projects" index="03" eyebrow="Mission Logs" title="Project Command Center">
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((p, i) => {
          const isOpen = open === p.id;
          const accentColor = CLASS_COLORS[p.classification] ?? "#5EE9F5";
          const metrics = PROJECT_METRICS[p.id] ?? [];

          return (
            <motion.div
              layout
              key={p.id}
              onClick={() => setOpen(isOpen ? null : p.id)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass hud-corner mission-card relative cursor-pointer overflow-hidden rounded-xl p-6 transition-all duration-300 ${
                isOpen ? "md:col-span-3" : "hover:bg-white/[0.06]"
              }`}
              style={
                isOpen
                  ? {
                      borderColor: `${accentColor}40`,
                      boxShadow: `0 0 0 1px ${accentColor}25, inset 0 0 60px -24px ${accentColor}18`,
                    }
                  : {}
              }
            >
              {/* Background glow */}
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-3xl transition-opacity duration-300"
                style={{
                  background: accentColor,
                  opacity: isOpen ? 0.08 : 0.04,
                }}
              />

              {/* Top row */}
              <div className="flex items-start justify-between gap-2">
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest"
                  style={{
                    color: accentColor,
                    background: `${accentColor}18`,
                    border: `1px solid ${accentColor}35`,
                  }}
                >
                  {p.classification}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-mute">
                  {isOpen ? "▾ DECRYPTED" : "▸ OPEN LOG"}
                </span>
              </div>

              {/* Title with glitch effect */}
              <div className="glitch mt-4" data-text={p.name}>
                <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  {p.name}
                </h3>
              </div>
              <p className="mt-0.5 font-mono text-sm" style={{ color: accentColor }}>
                {p.tagline}
              </p>

              {/* Expanded content */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 grid gap-8 md:grid-cols-2">
                      {/* Highlights */}
                      <div>
                        <p className="eyebrow mb-4 text-[10px]">Mission Briefing</p>
                        <ul className="space-y-3">
                          {p.highlights.map((h, hi) => (
                            <motion.li
                              key={hi}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 + hi * 0.08 }}
                              className="flex gap-3 text-sm leading-relaxed text-ink/85"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ background: accentColor }}
                              />
                              {h}
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Right: metrics + stack */}
                      <div className="space-y-6">
                        {metrics.length > 0 && (
                          <div>
                            <p className="eyebrow mb-4 text-[10px]">Performance Metrics</p>
                            <div className="space-y-3">
                              {metrics.map((m) => (
                                <MetricBar
                                  key={m.label}
                                  label={m.label}
                                  val={m.val}
                                  color={accentColor}
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        <div>
                          <p className="eyebrow mb-3 text-[10px]">Tech Stack</p>
                          <div className="flex flex-wrap gap-2">
                            {p.stack.map((s) => (
                              <span
                                key={s}
                                className="rounded-md border px-2.5 py-1 font-mono text-[11px] text-mute"
                                style={{
                                  borderColor: `${accentColor}30`,
                                  background: `${accentColor}0d`,
                                }}
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Collapsed stack preview */}
              {!isOpen && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-mute"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
