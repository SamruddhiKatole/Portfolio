"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { profile } from "@/data/resume";

const ASCII_LOGO = `
 ░██████╗░█████╗░███╗░░░███╗██████╗░██╗░░░██╗██████╗░██████╗░██╗░░██╗██╗  ░█████╗░░██████╗
 ██╔════╝██╔══██╗████╗░████║██╔══██╗██║░░░██║██╔══██╗██╔══██╗██║░░██║██║  ██╔══██╗██╔════╝
 ╚█████╗░███████║██╔████╔██║██████╔╝██║░░░██║██║░░██║██║░░██║███████║██║  ██║░░██║╚█████╗░
 ░╚═══██╗██╔══██║██║╚██╔╝██║██╔══██╗██║░░░██║██║░░██║██║░░██║██╔══██║██║  ██║░░██║░╚═══██╗
 ██████╔╝██║░░██║██║░╚═╝░██║██║░░██║╚██████╔╝██████╔╝██████╔╝██║░░██║██║  ╚█████╔╝██████╔╝
 ╚═════╝░╚═╝░░╚═╝╚═╝░░░░╚═╝╚═╝░░╚═╝░╚═════╝░╚═════╝░╚═════╝░╚═╝░░╚═╝╚═╝  ░╚════╝░╚═════╝░`;

const BOOT_LINES = [
  { text: "BIOS v3.14 POST: OK", delay: 0 },
  { text: `INITIALIZING ${profile.callsign} v2.0 ...`, delay: 80 },
  { text: "MOUNTING /career /projects /skills /vault ... [OK]", delay: 120 },
  { text: `LOADING NEURAL PROFILE: ${profile.name} ... [OK]`, delay: 140 },
  { text: "CALIBRATING MISSION CLOCK: IST +05:30 ... [OK]", delay: 160 },
  { text: `ESTABLISHING UPLINK → github.com/${profile.links.githubUser} ... [OK]`, delay: 180 },
  { text: "CHECKING ACHIEVEMENTS: 3 UNLOCKED ... [OK]", delay: 200 },
  { text: "LOADING SKILL GALAXY: 25 NODES ... [OK]", delay: 220 },
  { text: "RENDERING HOLOGRAPHIC CORE ... [OK]", delay: 240 },
  { text: "ALL SYSTEMS NOMINAL. LAUNCHING OS ...", delay: 260 },
  { text: "▄▄▄ SYSTEM READY. WELCOME, RECRUITER. ▄▄▄", delay: 300 },
];

type Particle = { id: number; x: number; y: number; size: number; dur: number; delay: number; color: string };

export default function BootScreen({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState<string[]>([]);
  const [pct, setPct] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [showAscii, setShowAscii] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [clock, setClock] = useState("");
  const doneRef = useRef(false);

  const COLORS = ["#5ee9f5", "#8b6cff", "#ff8a3d", "#ffb347"];

  function finish() {
    if (doneRef.current) return;
    doneRef.current = true;
    setExiting(true);
    setTimeout(onDone, 900);
  }

  useEffect(() => {
    // Client-only clock to avoid SSR hydration mismatch
    const tickClock = () =>
      setClock(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    tickClock();
    const clockId = setInterval(tickClock, 1000);

    // Generate particles
    setParticles(
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 1.5 + Math.random() * 2.5,
        dur: 2 + Math.random() * 4,
        delay: Math.random() * 3,
        color: COLORS[i % COLORS.length],
      }))
    );

    // Skip on any key or click
    const skip = () => finish();
    window.addEventListener("keydown", skip);
    window.addEventListener("click", skip);

    // Show ASCII logo after short pause
    const asciiTimer = setTimeout(() => setShowAscii(true), 200);

    // Type boot lines
    BOOT_LINES.forEach(({ text, delay }) => {
      setTimeout(() => setShown((s) => [...s, text]), 400 + delay * 3);
    });

    // GSAP progress bar
    const obj = { v: 0 };
    gsap.to(obj, {
      v: 100,
      duration: 3.2,
      ease: "power2.inOut",
      onUpdate: () => setPct(Math.round(obj.v)),
      onComplete: () => { setTimeout(finish, 400); },
    });

    return () => {
      clearTimeout(asciiTimer);
      clearInterval(clockId);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("click", skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="scanlines fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-void px-4"
          exit={{ opacity: 0, scale: 1.06, filter: "blur(10px)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(94,233,245,0.06),transparent)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_20%_80%,rgba(139,108,255,0.08),transparent)]" />
          </div>

          {/* Floating particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {particles.map((p) => (
              <span
                key={p.id}
                className="absolute rounded-full"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  background: p.color,
                  boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
                  animation: `flicker ${p.dur}s ease-in-out ${p.delay}s infinite`,
                }}
              />
            ))}
          </div>

          {/* ASCII logo */}
          <AnimatePresence>
            {showAscii && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="mb-6 hidden overflow-hidden lg:block"
              >
                <pre
                  className="font-mono text-[6px] leading-tight text-cyan/60 xl:text-[7px]"
                  style={{ textShadow: "0 0 12px rgba(94,233,245,0.4)" }}
                >
                  {ASCII_LOGO}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Boot console */}
          <div className="relative w-full max-w-2xl">
            {/* Horizontal scan line animation */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
              <div className="scan-line-h" />
            </div>

            <div className="glass hud-corner rounded-xl p-6">
              {/* Header */}
              <div className="mb-5 flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan" />
                </span>
                <span className="eyebrow text-cyan">{profile.callsign} · BOOT SEQUENCE</span>
                <span className="ml-auto font-mono text-[10px] text-mute" suppressHydrationWarning>
                  {clock} IST
                </span>
              </div>

              {/* Terminal output */}
              <div className="min-h-[220px] space-y-1 font-mono text-[12px] leading-relaxed">
                {shown.map((line, i) => {
                  const isLast = i === shown.length - 1;
                  const isReady = line.startsWith("▄▄▄");
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex gap-2 ${
                        isReady
                          ? "text-cyan text-glow font-bold"
                          : line.includes("[OK]")
                          ? "text-ink/80"
                          : "text-mute"
                      }`}
                    >
                      <span className={isReady ? "text-cyan" : "text-amber"}>›</span>
                      <span>{line}</span>
                      {isLast && !isReady && (
                        <span className="animate-blink text-cyan">▌</span>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Progress bar */}
              <div className="mt-5">
                <div className="mb-1.5 flex justify-between font-mono text-[11px]">
                  <span className="text-mute">CORE LOADING</span>
                  <span className="text-cyan">{pct}%</span>
                </div>
                <div className="relative h-[4px] w-full overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      background:
                        "linear-gradient(90deg, #5EE9F5, #8B6CFF, #FF8A3D)",
                      boxShadow: "0 0 16px rgba(94,233,245,0.6)",
                    }}
                  />
                  {/* Shimmer */}
                  <div
                    className="absolute inset-y-0 w-8 blur-sm"
                    style={{
                      left: `${Math.max(pct - 5, 0)}%`,
                      background:
                        "linear-gradient(90deg, transparent, rgba(94,233,245,0.9), transparent)",
                    }}
                  />
                </div>
              </div>

              <p className="mt-4 font-mono text-[11px] text-mute/60">
                press any key or click to skip ▸
              </p>
            </div>
          </div>

          {/* Bottom copyright */}
          <p className="mt-6 font-mono text-[10px] text-mute/40">
            {profile.name} · Portfolio OS · {new Date().getFullYear()}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
