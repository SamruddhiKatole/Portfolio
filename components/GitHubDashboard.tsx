"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/resume";
import Section from "./Section";

type Repo = { name: string; stars: number; lang: string | null; url: string };
type Stats = { repos: number; followers: number; following: number; topRepos: Repo[] };

/* Language color map */
const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3572A5",
  Java: "#B07219",
  "C#": "#178600",
  HTML: "#E34C26",
  CSS: "#563D7C",
  PHP: "#4F5D95",
};

/* Simulated contribution heatmap (52 weeks × 7 days) */
function ContributionHeatmap() {
  const weeks = 26;
  const days = 7;

  const cells = useMemo(() => {
    return Array.from({ length: weeks * days }, (_, i) => ({
      id: i,
      level: Math.random() < 0.3 ? 0 : Math.floor(Math.random() * 4) + 1,
    }));
  }, []);

  const intensities = ["bg-white/5", "bg-cyan/20", "bg-cyan/40", "bg-cyan/65", "bg-cyan"];

  return (
    <div>
      <p className="eyebrow mb-3">Contribution Activity</p>
      <div
        className="grid gap-[3px] overflow-hidden rounded-xl"
        style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0,1fr))` }}
      >
        {cells.map((c) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (c.id % (weeks * days)) * 0.0005 }}
            whileHover={{ scale: 1.5, zIndex: 10 }}
            className={`aspect-square rounded-[2px] ${intensities[c.level]}`}
            style={
              c.level > 0
                ? {
                    boxShadow:
                      c.level === 4
                        ? "0 0 4px rgba(94,233,245,0.7)"
                        : undefined,
                  }
                : {}
            }
          />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-2 font-mono text-[10px] text-mute">
        <span>Less</span>
        {intensities.map((cls, i) => (
          <div key={i} className={`h-2.5 w-2.5 rounded-sm ${cls}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

export default function GitHubDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const user = profile.links.githubUser;
    let cancelled = false;
    (async () => {
      try {
        const [u, r] = await Promise.all([
          fetch(`https://api.github.com/users/${user}`).then((x) => x.json()),
          fetch(
            `https://api.github.com/users/${user}/repos?per_page=100&sort=updated`
          ).then((x) => x.json()),
        ]);
        if (cancelled) return;
        if (u.message || !Array.isArray(r)) throw new Error("rate-limited");
        const topRepos: Repo[] = r
          .sort((a: any, b: any) => b.stargazers_count - a.stargazers_count)
          .slice(0, 5)
          .map((repo: any) => ({
            name: repo.name,
            stars: repo.stargazers_count,
            lang: repo.language,
            url: repo.html_url,
          }));
        setStats({
          repos: u.public_repos ?? r.length,
          followers: u.followers ?? 0,
          following: u.following ?? 0,
          topRepos,
        });
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Section id="uplink" index="05" eyebrow="Live Telemetry" title="GitHub Uplink">
      {error && (
        <div className="glass hud-corner rounded-xl p-6 font-mono text-sm text-mute">
          <span className="text-ember">⚠</span> Telemetry temporarily unavailable (GitHub API rate limit).
          Visit directly:{" "}
          <a className="text-cyan hover:underline" href={profile.links.github}>
            {profile.links.github}
          </a>
        </div>
      )}

      {!error && !stats && (
        <div className="glass rounded-xl p-6 font-mono text-sm text-cyan">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 animate-ping rounded-full bg-cyan" />
            Establishing uplink to {profile.links.githubUser}…
          </span>
        </div>
      )}

      {stats && (
        <div className="space-y-5">
          {/* Stat counters */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Repos", val: stats.repos, color: "text-cyan", glow: "text-glow" },
              { label: "Followers", val: stats.followers, color: "text-violet", glow: "text-glow-violet" },
              { label: "Following", val: stats.following, color: "text-amber", glow: "text-glow-amber" },
            ].map(({ label, val, color, glow }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-5 text-center"
              >
                <div className={`font-display text-4xl font-bold ${color} ${glow}`}>
                  {val}
                </div>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-mute">
                  {label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Main grid: repos + heatmap */}
          <div className="grid gap-5 lg:grid-cols-[1fr_1.6fr]">
            {/* Top repos */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass hud-corner rounded-xl p-5"
            >
              <p className="eyebrow mb-4">Top Repositories</p>
              <ul className="space-y-2">
                {stats.topRepos.map((r, i) => (
                  <motion.li
                    key={r.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-white/[0.05]"
                    >
                      <div className="flex items-center gap-2.5">
                        {r.lang && (
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{
                              background: LANG_COLORS[r.lang] ?? "#7E8CA0",
                            }}
                          />
                        )}
                        <span className="font-mono text-ink/90">{r.name}</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono text-xs text-mute">
                        {r.lang && (
                          <span style={{ color: LANG_COLORS[r.lang] ?? "#7E8CA0" }}>
                            {r.lang}
                          </span>
                        )}
                        <span className="text-amber">★ {r.stars}</span>
                      </div>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2 font-mono text-xs text-mute transition-colors hover:border-cyan/30 hover:text-cyan"
              >
                View all on GitHub ↗
              </a>
            </motion.div>

            {/* Contribution heatmap */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass hud-corner rounded-xl p-5"
            >
              <ContributionHeatmap />

              {/* Divider */}
              <div className="my-4 h-px bg-white/6" />

              {/* GitHub link button */}
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="hud-corner flex items-center justify-between rounded-xl bg-white/[0.04] px-4 py-3 transition-all hover:bg-white/[0.08]"
              >
                <div>
                  <p className="font-mono text-xs text-mute">Open source profile</p>
                  <p className="font-display text-sm font-semibold text-ink">
                    github.com/{profile.links.githubUser}
                  </p>
                </div>
                <span className="font-mono text-xl text-cyan/70">↗</span>
              </a>
            </motion.div>
          </div>
        </div>
      )}
    </Section>
  );
}
