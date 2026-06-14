"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile, missions, projects, achievements, coding, skillClusters } from "@/data/resume";

type Line = { cmd?: string; out: string; color?: string };

const HELP = `
╔══════════════════════════════════════════╗
║   SAMRUDDHI_OS · SHELL v2.0              ║
╠══════════════════════════════════════════╣
  whoami        → identity module
  exp           → work experience log
  projects      → project mission files
  skills        → skill matrix
  stats         → combat statistics
  achievements  → vault contents
  education     → academic record
  contact       → open uplink channel
  sudo hire     → initiate hire sequence
  matrix        → launch matrix mode
  clear         → wipe terminal buffer
  exit          → close shell
╚══════════════════════════════════════════╝`.trim();

function run(raw: string): { out: string; color?: string } {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return { out: HELP };

    case "whoami":
      return {
        out: `NAME    : ${profile.name}
ROLE    : ${missions[0].role} @ ${missions[0].org}
STACK   : C#, ASP.NET MVC, React.js, Python, SQL
LOCATION: ${profile.location}
CGPA    : 8.6 | NPTEL: Top 1% (IIT Kharagpur)`,
      };

    case "exp":
      return {
        out: missions
          .map(
            (m) =>
              `${m.status === "active" ? "● " : "✓ "}${m.role}\n  ${m.org} — ${m.period}\n  ${m.summary}`
          )
          .join("\n\n"),
      };

    case "projects":
      return {
        out: projects
          .map((p) => `▸ ${p.name} [${p.classification}]\n  ${p.tagline}\n  Stack: ${p.stack.join(", ")}`)
          .join("\n\n"),
      };

    case "skills":
      return {
        out: skillClusters
          .map((c) => `${c.cluster.padEnd(12)} → ${c.skills.join(" · ")}`)
          .join("\n"),
      };

    case "stats":
      return {
        out: `LeetCode    : ${coding.leetcodeSolved}+ problems solved
HackerRank  : ${coding.hackerrankStars}★ rating
Achievements: ${achievements.length} unlocked
Duolingo    : 400+ day Japanese streak`,
      };

    case "achievements":
      return {
        out: achievements
          .map((a) => `🔓 ${a.metric?.padEnd(14)} ${a.title}\n   ${a.detail}`)
          .join("\n\n"),
      };

    case "education":
      return {
        out: `B.E. Computer Science & Engineering
  Shri Sant Gajanan Maharaj College of Engineering
  CGPA: 8.6 · 2021 – 2025 · Shegaon, Maharashtra

Higher Secondary (12th)
  Parijat Junior College, Shegaon · 2020 – 2021`,
      };

    case "contact":
      return {
        out: `✉  ${profile.email}
⌥  ${profile.links.github}
⌁  ${profile.links.linkedin}
📍 ${profile.location}`,
      };

    case "sudo hire":
      return {
        color: "#5EE9F5",
        out: `
[sudo] ACCESS GRANTED ✦
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Excellent decision, commander.
  Routing to /contact console…
  Transmit your offer to: ${profile.email}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`.trim(),
      };

    case "matrix":
      return {
        color: "#00FF41",
        out: `Entering the Matrix...
01001000 01101001 00100000 01010011 01100001 01101101
Wake up, Neo. The OS has you.
Follow the white rabbit → samruddhikatole@gmail.com`,
      };

    case "easter":
      return {
        color: "#FFB347",
        out: `🥚 You found the Easter egg!
  Fun facts about Samruddhi:
  → 400+ day Japanese learning streak on Duolingo
  → Solved CAPTCHA with 90%+ success rate (🤖)
  → NPTEL Top 1% nationwide (IIT Kharagpur certified)
  → Built an Android app for Indian Railways employees`,
      };

    case "uname":
      return {
        out: `SAMRUDDHI_OS 2.0 ${new Date().getFullYear()} #1 SMP PREEMPT`,
      };

    case "ls":
      return {
        out: `career/    projects/    skills/    vault/    github/    contact/`,
      };

    case "pwd":
      return { out: `/home/samruddhi/portfolio` };

    case "date":
      return { out: new Date().toString() };

    case "":
      return { out: "" };

    default:
      return {
        out: `zsh: command not found: ${cmd}\ntype 'help' to see available commands`,
        color: "#FF8A3D",
      };
  }
}

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("");
  const [hist, setHist] = useState<Line[]>([
    {
      out: `${profile.callsign} Terminal v2.0\ntype 'help' to begin · 'easter' for a secret`,
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const toggle = (e: KeyboardEvent) => {
      if (e.key === "`") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", toggle);
    return () => window.removeEventListener("keydown", toggle);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 80);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [hist]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const c = val.trim();
    if (c.toLowerCase() === "clear") {
      setHist([]);
      setVal("");
      return;
    }
    if (c.toLowerCase() === "exit") {
      setOpen(false);
      setVal("");
      return;
    }
    const result = run(c);
    setHist((h) => [...h, { cmd: c, out: result.out, color: result.color }]);
    if (c) setCmdHistory((ch) => [c, ...ch].slice(0, 30));
    setHistIdx(-1);
    setVal("");
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, cmdHistory.length - 1);
      setHistIdx(next);
      setVal(cmdHistory[next] ?? "");
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setVal(next === -1 ? "" : cmdHistory[next]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 48, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 340, damping: 32 }}
          className="fixed bottom-4 left-1/2 z-[80] w-[min(94vw,660px)] -translate-x-1/2"
        >
          <div className="glass scanlines hud-corner overflow-hidden rounded-2xl">
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.02] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-ember/70" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber/70" />
                  <div className="h-2.5 w-2.5 rounded-full bg-cyan/70" />
                </div>
                <span className="ml-2 font-mono text-xs text-cyan">
                  ▮ {profile.callsign} :: zsh
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="font-mono text-xs text-mute transition-colors hover:text-ink"
              >
                esc ✕
              </button>
            </div>

            {/* Output */}
            <div className="max-h-72 overflow-y-auto px-4 py-3 font-mono text-[12px] leading-relaxed">
              {hist.map((l, i) => (
                <div key={i} className="mb-2">
                  {l.cmd !== undefined && (
                    <div className="text-amber/90">
                      <span className="text-mute/60">samruddhi@os ~ %</span> {l.cmd}
                    </div>
                  )}
                  {l.out && (
                    <pre
                      className="whitespace-pre-wrap"
                      style={{ color: l.color ?? "rgba(234,242,251,0.88)" }}
                    >
                      {l.out}
                    </pre>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={submit}
              className="flex items-center gap-2 border-t border-white/8 bg-white/[0.02] px-4 py-2.5"
            >
              <span className="font-mono text-sm text-mute/60">
                samruddhi@os ~ %
              </span>
              <input
                ref={inputRef}
                value={val}
                onChange={(e) => setVal(e.target.value)}
                onKeyDown={handleKey}
                spellCheck={false}
                autoComplete="off"
                className="w-full bg-transparent font-mono text-sm text-cyan outline-none"
                placeholder="type a command…"
              />
              <span className="animate-blink font-mono text-cyan">▌</span>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
