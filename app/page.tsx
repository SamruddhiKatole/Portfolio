"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import BootScreen from "@/components/BootScreen";
import Hud from "@/components/Hud";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import SkillGalaxy from "@/components/SkillGalaxy";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import GitHubDashboard from "@/components/GitHubDashboard";
import Contact from "@/components/Contact";
import Terminal from "@/components/Terminal";
import Assistant from "@/components/Assistant";
import Scrim from "@/components/Scrim";
import { profile } from "@/data/resume";

// Persistent 3D avatar stage — client-only, lazy-loaded behind all content.
const AvatarStage = dynamic(() => import("@/components/scene/AvatarStage"), {
  ssr: false,
  loading: () => null,
});

export default function Home() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      {!booted && <BootScreen onDone={() => setBooted(true)} />}

      {/* Persistent 3D avatar — fixed background across the whole journey */}
      {booted && <AvatarStage />}
      {booted && <Scrim />}

      <div
        className="relative transition-opacity duration-1000"
        style={{ opacity: booted ? 1 : 0 }}
      >
        <Hud />
        <Nav />

        {/* Content sits above the fixed 3D stage */}
        <main className="relative z-10">
          <Hero />
          <Timeline />
          <SkillGalaxy />
          <Projects />
          <Achievements />
          <GitHubDashboard />
          <Contact />
        </main>

        <footer className="relative z-10 border-t border-white/5 py-10 text-center font-mono text-xs text-mute">
          <p>
            {profile.callsign} · built with Next.js · Three.js · Framer Motion · GSAP
          </p>
          <p className="mt-1 opacity-60">
            © {new Date().getFullYear()} {profile.name} · press ` for terminal
          </p>
        </footer>

        <Terminal />
        <Assistant />
      </div>
    </>
  );
}
