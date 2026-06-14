"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  profile,
  missions,
  projects,
  skillClusters,
  coding,
  achievements,
  education,
} from "@/data/resume";

type Msg = { role: "user" | "ai"; text: string };

// Set USE_API = true and configure ANTHROPIC_API_KEY in .env.local for richer answers.
const USE_API = false;

function localAnswer(q: string): string {
  const s = q.toLowerCase();
  const has = (...k: string[]) => k.some((w) => s.includes(w));

  if (has("hi", "hello", "hey", "greet"))
    return `Hi! I'm ${profile.name}'s AI liaison. You can ask me about her experience, projects, skills, stats, and why she'd be a strong hire. What would you like to know?`;

  if (has("current", "now", "doing", "where", "company", "working"))
    return `Currently a ${missions[0].role} at ${missions[0].org} (${missions[0].period}), building scalable ERP modules with ASP.NET MVC, C# and SQL Server in Nagpur, India.`;

  if (has("experience", "work", "background", "career", "job"))
    return missions
      .map((m) => `• ${m.role} — ${m.org} (${m.period})\n  ${m.summary}`)
      .join("\n\n");

  if (has("project", "built", "build", "made", "created"))
    return projects
      .map((p) => `• ${p.name} — ${p.tagline}\n  Stack: ${p.stack.join(", ")}\n  ${p.highlights[0]}`)
      .join("\n\n");

  if (has("skill", "tech", "stack", "language", "know", "familiar", "proficient"))
    return skillClusters
      .map((c) => `${c.cluster}: ${c.skills.join(", ")}`)
      .join("\n");

  if (has("leetcode", "dsa", "competitive", "coding", "problem", "algorithm"))
    return `Solved ${coding.leetcodeSolved}+ LeetCode problems and holds a ${coding.hackerrankStars}★ HackerRank rating.\n\nAlso: NPTEL Data Structures & Algorithms in Java — Top 1% nationwide, Elite + Gold certification from IIT Kharagpur.`;

  if (has("achievement", "award", "cert", "accomplishment", "notable"))
    return achievements.map((a) => `• ${a.title}\n  ${a.detail}`).join("\n\n");

  if (has("ai", "gemini", "ml", "machine learning", "artificial intelligence"))
    return `Built Eloqify — an AI-powered interview preparation platform using React.js, Python/Flask, and the Gemini API for intelligent analysis, performance evaluation, and personalized feedback.`;

  if (has("erp", "enterprise", "asp.net", "c#", "bizsense", "backend", ".net"))
    return `Currently building and maintaining ERP modules at Bizsense Solutions with ASP.NET MVC, C#, SQL Server and REST APIs. Handles debugging, root-cause analysis, feature development and DB query optimization.`;

  if (has("react", "frontend", "web", "javascript", "js"))
    return `Strong frontend background: built a Certificate Designer Tool with React.js + Konva.js at TruScholar, and the Eloqify platform frontend. Also built Meraki, a full-stack e-commerce platform (HTML, CSS, JS, PHP, MySQL).`;

  if (has("android", "mobile", "java", "firebase"))
    return `Built LocoInsight — an Android exam-prep app in Java with Firebase for Indian Railways employees (mock tests, section-wise question banks, performance analytics). Also interned at Electric Loco Shed (Indian Railways).`;

  if (has("education", "degree", "college", "university", "cgpa", "study", "gpa"))
    return `B.E. in Computer Science & Engineering from Shri Sant Gajanan Maharaj College of Engineering, Shegaon — CGPA 8.6, graduated June 2025.`;

  if (has("why hire", "why should", "strong", "good fit", "hire", "candidate", "recommend"))
    return `She ships across the full stack — ERP backends (C#/ASP.NET/SQL Server) plus React/Python front-of-house.\n\n→ Debugs production issues with root-cause rigor\n→ Proven problem-solver (400+ LeetCode, NPTEL Top 1%)\n→ Ships AI-powered products (Eloqify + Gemini API)\n→ Demonstrated persistence: 400+ day learning streak\n→ Strong fundamentals: OOP, DSA, SDLC, Agile\n\nHire her before someone else does.`;

  if (has("contact", "email", "reach", "hire her", "available", "connect"))
    return `Reach her at:\n✉  ${profile.email}\n⌥  ${profile.links.github}\n⌁  ${profile.links.linkedin}\n\nOr use the contact console in the OS footer section.`;

  if (has("location", "where", "india", "maharashtra", "city"))
    return `Based in Shegaon, Maharashtra, India. Currently working at Bizsense Solutions in Nagpur.`;

  if (has("duolingo", "japanese", "language", "streak"))
    return `Maintained a 400+ day Japanese learning streak on Duolingo — a testament to her consistency and commitment to continuous learning. 語学習慣素晴らしい！`;

  return `I can answer questions about ${profile.name.split(" ")[0]}'s experience, projects, skills, achievements, coding stats, and why she'd be a great hire.\n\nTry asking: "Why should we hire her?" or "What's her tech stack?"`;
}

const SUGGESTIONS = [
  "Why should we hire her?",
  "What is she working on now?",
  "Tell me about her projects",
  "What's her tech stack?",
];

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "ai",
      text: `Hi — I'm ${profile.name.split(" ")[0]}'s AI liaison. Ask me anything from her resume.`,
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    if (!text.trim() || busy) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setBusy(true);

    let reply = "";
    if (USE_API) {
      try {
        const r = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: text }),
        });
        const data = await r.json();
        reply = data.answer ?? localAnswer(text);
      } catch {
        reply = localAnswer(text);
      }
    } else {
      await new Promise((r) => setTimeout(r, 480));
      reply = localAnswer(text);
    }

    setMsgs((m) => [...m, { role: "ai", text: reply }]);
    setBusy(false);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  return (
    <>
      {/* FAB button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI assistant"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full text-void shadow-violet"
        style={{
          background: "linear-gradient(135deg, #8B6CFF, #5EE9F5)",
        }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="font-display text-base font-bold"
            >
              ✕
            </motion.span>
          ) : (
            <motion.span
              key="ai"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="font-display text-sm font-bold"
            >
              AI
            </motion.span>
          )}
        </AnimatePresence>
        {/* Ping ring */}
        {!open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-violet/35" />
        )}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 340, damping: 32 }}
            className="glass hud-corner fixed bottom-24 right-5 z-[70] flex h-[500px] w-[min(92vw,400px)] flex-col overflow-hidden rounded-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-2.5 border-b border-white/8 bg-white/[0.02] px-4 py-3">
              <div
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-void"
                style={{ background: "linear-gradient(135deg, #8B6CFF, #5EE9F5)" }}
              >
                AI
              </div>
              <div>
                <p className="font-mono text-xs font-semibold text-ink">Resume Assistant</p>
                <p className="font-mono text-[10px] text-mute">grounded · offline-ready</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
                <span className="font-mono text-[10px] text-cyan">LIVE</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {m.role === "ai" && (
                    <div
                      className="mr-2 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-void"
                      style={{
                        background: "linear-gradient(135deg, #8B6CFF, #5EE9F5)",
                      }}
                    >
                      AI
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      m.role === "user"
                        ? "rounded-tr-sm bg-cyan/15 text-ink"
                        : "rounded-tl-sm bg-white/[0.06] text-ink/90"
                    }`}
                  >
                    <pre className="whitespace-pre-wrap font-body">{m.text}</pre>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {busy && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div
                    className="mr-2 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-void"
                    style={{ background: "linear-gradient(135deg, #8B6CFF, #5EE9F5)" }}
                  >
                    AI
                  </div>
                  <div className="rounded-2xl rounded-tl-sm bg-white/[0.06] px-4 py-3">
                    <div className="flex gap-1.5">
                      {[0, 0.2, 0.4].map((delay, i) => (
                        <motion.div
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-violet"
                          animate={{ y: [0, -5, 0] }}
                          transition={{
                            duration: 0.8,
                            delay,
                            repeat: Infinity,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggestion chips */}
            {msgs.length <= 1 && (
              <div className="flex flex-wrap gap-1.5 px-4 pb-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-mute transition-all hover:border-violet/40 hover:bg-violet/10 hover:text-ink"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-white/8 bg-white/[0.02] px-3 py-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Samruddhi…"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-mute/50"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet/20 font-mono text-sm text-violet transition-all hover:bg-violet/30 disabled:opacity-40"
              >
                ▸
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
