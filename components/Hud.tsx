"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/resume";

export default function Hud() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", { hour12: false }) + " IST"
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 hidden md:block">
      {/* corner frame */}
      <div className="absolute left-5 top-5 h-8 w-8 border-l border-t border-cyan/40" />
      <div className="absolute right-5 top-5 h-8 w-8 border-r border-t border-cyan/40" />
      <div className="absolute bottom-5 left-5 h-8 w-8 border-b border-l border-cyan/40" />
      <div className="absolute bottom-5 right-5 h-8 w-8 border-b border-r border-cyan/40" />

      <div className="absolute left-8 top-7 font-mono text-[11px] tracking-widest text-cyan/80">
        {profile.callsign}
      </div>
      <div className="absolute right-8 top-7 font-mono text-[11px] tracking-widest text-amber/80">
        {time}
      </div>
      <div className="absolute bottom-7 left-8 font-mono text-[11px] tracking-widest text-mute">
        LAT 20.79°N · LON 76.69°E
      </div>
      {/* Raised above the AI assistant FAB (bottom-right) so they don't collide */}
      <div className="absolute bottom-[5.5rem] right-8 font-mono text-[11px] tracking-widest text-mute">
        STATUS: <span className="text-cyan">ONLINE</span>
      </div>
    </div>
  );
}
