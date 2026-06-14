"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/resume";
import Section from "./Section";

/* Radar sweep SVG animation */
function RadarDisplay() {
  return (
    <div className="relative mx-auto h-44 w-44">
      {/* Base circles */}
      {[1, 0.75, 0.5, 0.25].map((scale, i) => (
        <div
          key={i}
          className="absolute inset-0 rounded-full border border-cyan/15"
          style={{ transform: `scale(${scale})`, top: 0, left: 0, right: 0, bottom: 0, margin: "auto" }}
        />
      ))}

      {/* Cross-hairs */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute h-px w-full bg-cyan/10" />
        <div className="absolute h-full w-px bg-cyan/10" />
      </div>

      {/* Center dot */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_#5EE9F5]" />
      </div>

      {/* Rotating sweep */}
      <div
        className="absolute inset-0 rounded-full overflow-hidden"
      >
        <div
          className="radar-sweep absolute inset-0 rounded-full"
          style={{ transformOrigin: "50% 50%" }}
        />
      </div>

      {/* Blip dots */}
      {[
        { top: "25%", left: "65%", color: "#5EE9F5", delay: "0.5s" },
        { top: "60%", left: "30%", color: "#8B6CFF", delay: "1.2s" },
        { top: "40%", left: "45%", color: "#FFB347", delay: "2s" },
      ].map((blip, i) => (
        <div
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            top: blip.top,
            left: blip.left,
            background: blip.color,
            boxShadow: `0 0 8px ${blip.color}`,
            animation: `flicker 1.5s ease-in-out ${blip.delay} infinite`,
          }}
        />
      ))}

      {/* Label */}
      <div className="absolute -bottom-7 left-0 right-0 text-center font-mono text-[10px] uppercase tracking-widest text-mute">
        Signal Active
      </div>
    </div>
  );
}

export default function Contact() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Uplink from ${name || "a recruiter"}`
  )}&body=${encodeURIComponent(msg)}`;

  const handleTransmit = () => {
    setSending(true);
    setTimeout(() => setSending(false), 1500);
  };

  return (
    <Section id="contact" index="06" eyebrow="Open Channel" title="Communication Console">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* ── Transmission form ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass hud-corner rounded-xl p-7"
        >
          {/* Header */}
          <div className="mb-5 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-sm text-cyan">
              › incoming transmission channel open
            </span>
          </div>

          <div className="space-y-4">
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-widest text-mute">
                Your callsign
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name · Company"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-cyan/50 focus:bg-white/[0.07] placeholder:text-mute/50"
              />
            </label>

            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-widest text-mute">
                Message payload
              </span>
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                rows={5}
                placeholder="Let's talk about an opportunity…"
                className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-cyan/50 focus:bg-white/[0.07] placeholder:text-mute/50"
              />
            </label>

            <a
              href={mailto}
              onClick={handleTransmit}
              className="hud-corner group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan py-3.5 text-sm font-semibold text-void shadow-glow transition-all duration-200 hover:brightness-110 hover:shadow-glow-lg"
            >
              {sending ? (
                <>
                  <span className="animate-spin font-mono">◌</span>
                  Transmitting…
                </>
              ) : (
                <>
                  Transmit message
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    ▸
                  </span>
                </>
              )}
            </a>
            <p className="text-center font-mono text-[10px] text-mute/60">
              Opens your mail client · nothing sent automatically
            </p>
          </div>
        </motion.div>

        {/* ── Right side: radar + frequencies ───────────────────── */}
        <div className="flex flex-col gap-5">
          {/* Radar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-7"
          >
            <p className="eyebrow mb-8 text-center">Radar Scan</p>
            <RadarDisplay />
          </motion.div>

          {/* Direct frequencies */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass hud-corner rounded-xl p-6"
          >
            <p className="eyebrow mb-4">Direct Frequencies</p>
            <ul className="space-y-3">
              {[
                {
                  icon: "✉",
                  label: "Email",
                  href: `mailto:${profile.email}`,
                  text: profile.email,
                  color: "#5EE9F5",
                },
                {
                  icon: "⌥",
                  label: "GitHub",
                  href: profile.links.github,
                  text: `github.com/${profile.links.githubUser}`,
                  color: "#8B6CFF",
                },
                {
                  icon: "⌁",
                  label: "LinkedIn",
                  href: profile.links.linkedin,
                  text: "linkedin.com/in/samruddhikatole",
                  color: "#FFB347",
                },
              ].map(({ icon, label, href, text, color }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 transition-all hover:border-white/10 hover:bg-white/[0.04]"
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm"
                      style={{ background: `${color}18`, color }}
                    >
                      {icon}
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-mute">
                        {label}
                      </p>
                      <p
                        className="truncate font-mono text-xs transition-colors group-hover:underline"
                        style={{ color }}
                      >
                        {text}
                      </p>
                    </div>
                    <span className="ml-auto font-mono text-mute/40 transition-all group-hover:translate-x-1 group-hover:text-mute">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
