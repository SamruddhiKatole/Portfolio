"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { achievements, coding, education } from "@/data/resume";
import Section from "./Section";

/* Animated counter that triggers on viewport entry */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !done.current) {
          done.current = true;
          const start = performance.now();
          const dur = 1400;
          const step = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* Particle burst when vault card reveals */
function ParticleBurst({ color }: { color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full"
          style={{
            background: color,
            left: "50%",
            top: "50%",
          }}
          initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
          animate={{
            scale: [0, 1, 0],
            x: (Math.cos((i / 10) * Math.PI * 2) * 80),
            y: (Math.sin((i / 10) * Math.PI * 2) * 80),
            opacity: [1, 0.8, 0],
          }}
          transition={{ duration: 0.7, delay: i * 0.04, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

/* Single achievement vault card */
function VaultCard({
  achievement,
  index,
}: {
  achievement: (typeof achievements)[0];
  index: number;
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [burst, setBurst] = useState(false);

  const colors = ["#FFB347", "#5EE9F5", "#8B6CFF"];
  const color = colors[index % colors.length];

  return (
    <motion.div
      initial={{ opacity: 0, rotateX: -20, y: 30 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.15,
        type: "spring",
        stiffness: 110,
        damping: 16,
      }}
      onViewportEnter={() => {
        setTimeout(() => {
          setUnlocked(true);
          setBurst(true);
          setTimeout(() => setBurst(false), 800);
        }, 400 + index * 180);
      }}
      className="glass hud-corner group relative overflow-hidden rounded-xl p-6"
      style={{ borderColor: `${color}25` }}
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl transition-all duration-500 group-hover:h-36 group-hover:w-36"
        style={{ background: `${color}15` }}
      />

      {/* Particle burst on unlock */}
      <AnimatePresence>{burst && <ParticleBurst color={color} />}</AnimatePresence>

      {/* Metric */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={unlocked ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="font-display text-3xl font-bold"
        style={{ color, textShadow: `0 0 20px ${color}60` }}
      >
        {achievement.metric}
      </motion.div>

      {/* Title */}
      <h3 className="mt-3 font-display text-base font-semibold leading-snug text-ink">
        {achievement.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-mute">{achievement.detail}</p>

      {/* Unlock badge */}
      <AnimatePresence>
        {unlocked && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest"
            style={{ color }}
          >
            <span>🔓</span>
            <span>Achievement Unlocked</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Locked state overlay */}
      <AnimatePresence>
        {!unlocked && (
          <motion.div
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center rounded-xl bg-void/60 backdrop-blur-sm"
          >
            <span className="font-mono text-2xl text-mute/50">🔒</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <Section id="vault" index="04" eyebrow="Encrypted Archive" title="Achievement Vault">
      {/* Achievement cards */}
      <div className="grid gap-5 md:grid-cols-3">
        {achievements.map((a, i) => (
          <VaultCard key={a.id} achievement={a} index={i} />
        ))}
      </div>

      {/* Coding journey strip */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* LeetCode */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0 }}
          className="glass hud-corner group relative overflow-hidden rounded-xl p-6"
        >
          <div className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-amber/10 blur-xl transition-all duration-300 group-hover:h-24 group-hover:w-24 group-hover:bg-amber/18" />
          <div className="font-display text-4xl font-bold text-amber text-glow-amber">
            <Counter to={coding.leetcodeSolved} suffix="+" />
          </div>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-mute">
            LeetCode Problems
          </p>
          <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full bg-amber"
              initial={{ width: "0%" }}
              whileInView={{ width: "80%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* HackerRank */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass hud-corner group relative overflow-hidden rounded-xl p-6"
        >
          <div className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-cyan/10 blur-xl transition-all duration-300 group-hover:h-24 group-hover:w-24 group-hover:bg-cyan/18" />
          <div className="font-display text-4xl font-bold text-cyan text-glow">
            {coding.hackerrankStars}★
          </div>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-mute">
            HackerRank Rating
          </p>
          <div className="mt-2 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="h-1.5 flex-1 rounded-full"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.08 }}
                style={{
                  background: i < coding.hackerrankStars ? "#5EE9F5" : "rgba(255,255,255,0.08)",
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Education cards */}
        {education.map((e, ei) => (
          <motion.div
            key={e.school}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + ei * 0.1 }}
            className="glass hud-corner group relative overflow-hidden rounded-xl p-6"
          >
            <div className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-violet/10 blur-xl transition-all duration-300 group-hover:h-24 group-hover:w-24 group-hover:bg-violet/18" />
            <p className="eyebrow mb-2">Education</p>
            <div className="font-display text-sm font-semibold leading-snug text-ink">
              {e.degree}
            </div>
            <p className="mt-1.5 text-xs text-cyan">{e.detail}</p>
            <p className="mt-1 font-mono text-[11px] text-mute">{e.period}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
