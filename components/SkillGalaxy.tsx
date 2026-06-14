"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { skillClusters } from "@/data/resume";
import Section from "./Section";

/* Orbital decoration ring for each cluster card */
function OrbitalDecoration({ color }: { color: string }) {
  return (
    <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 opacity-40">
      <div
        className="absolute inset-0 rounded-full border"
        style={{ borderColor: color, animation: "spin-slow 12s linear infinite" }}
      />
      <div
        className="absolute inset-3 rounded-full border"
        style={{
          borderColor: color,
          animation: "spin-rev 18s linear infinite",
          borderStyle: "dashed",
        }}
      />
      {/* Orbiting dot */}
      <div
        className="absolute h-2 w-2 rounded-full"
        style={{
          background: color,
          boxShadow: `0 0 8px ${color}`,
          top: "0%",
          left: "50%",
          transformOrigin: "0 48px",
          animation: "spin-slow 6s linear infinite",
        }}
      />
    </div>
  );
}

/* Skill tag with float animation */
function SkillTag({
  skill,
  color,
  index,
}: {
  skill: string;
  color: string;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.span
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.12, y: -4 }}
      animate={{
        y: [0, index % 2 ? -5 : 5, 0],
      }}
      transition={{
        y: {
          duration: 3 + (index % 5) * 0.8,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="relative cursor-default select-none rounded-full border px-3.5 py-1.5 text-sm font-mono transition-all duration-200"
      style={{
        borderColor: hovered ? color : `${color}35`,
        color: hovered ? color : "var(--ink)",
        background: hovered ? `${color}1a` : `${color}0d`,
        boxShadow: hovered ? `0 0 16px ${color}50` : "none",
        textShadow: hovered ? `0 0 10px ${color}80` : "none",
      }}
    >
      {skill}
    </motion.span>
  );
}

/* Per-cluster card */
function ClusterCard({
  cluster,
  color,
  skills,
  index,
}: {
  cluster: string;
  color: string;
  skills: string[];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        delay: index * 0.1,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="glass hud-corner relative overflow-hidden rounded-xl p-6"
      style={{ borderColor: `${color}20` }}
    >
      {/* Decorative orbital */}
      <OrbitalDecoration color={color} />

      {/* Background radial glow */}
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `${color}12` }}
      />

      {/* Header */}
      <div className="relative mb-5 flex items-center gap-3">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{
            background: `${color}20`,
            border: `1px solid ${color}40`,
          }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              background: color,
              boxShadow: `0 0 10px ${color}`,
            }}
          />
        </div>
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-mute">
            Cluster
          </h3>
          <p className="font-display text-sm font-semibold text-ink">{cluster}</p>
        </div>
        <div className="ml-auto font-mono text-[10px] text-mute">
          {skills.length} nodes
        </div>
      </div>

      {/* Skills */}
      <div className="relative flex flex-wrap gap-2.5">
        {skills.map((s, i) => (
          <SkillTag key={s} skill={s} color={color} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillGalaxy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <Section id="skills" index="02" eyebrow="Star Chart" title="Skill Galaxy">
      <div ref={sectionRef} className="relative">
        {/* Decorative galaxy background */}
        <motion.div
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
          style={{ y: bgY }}
        >
          {/* Central glow */}
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(94,233,245,0.06),transparent_70%)]" />
          {/* Decorative constellation dots — deterministic sizing to avoid SSR hydration mismatch */}
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white/30"
              style={{
                width: `${1 + ((i * 7) % 3)}px`,
                height: `${1 + ((i * 5) % 3)}px`,
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53 + 11) % 100}%`,
                animation: `flicker ${2 + (i % 5)}s ease-in-out ${i * 0.3}s infinite`,
              }}
            />
          ))}
        </motion.div>

        {/* Cluster grid */}
        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillClusters.map((c, i) => (
            <ClusterCard
              key={c.cluster}
              cluster={c.cluster}
              color={c.color}
              skills={c.skills}
              index={i}
            />
          ))}
        </div>

        {/* Bottom stat bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-6"
        >
          {[
            { label: "Languages", val: "4", color: "#5EE9F5" },
            { label: "Frameworks", val: "8+", color: "#8B6CFF" },
            { label: "Databases", val: "3", color: "#FF8A3D" },
            { label: "Tools", val: "6+", color: "#FFB347" },
          ].map(({ label, val, color }) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: color, boxShadow: `0 0 8px ${color}` }}
              />
              <span className="font-mono text-xs text-mute">{label}</span>
              <span className="font-mono text-xs font-bold" style={{ color }}>
                {val}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
