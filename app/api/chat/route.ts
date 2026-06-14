import { NextResponse } from "next/server";
import { profile, missions, projects, skillClusters, achievements, coding } from "@/data/resume";

// OPTIONAL UPGRADE PATH for the resume assistant.
// By default the assistant runs fully client-side (see components/Assistant.tsx,
// USE_API = false). To enable richer answers:
//   1. Add an API key to .env.local  (e.g. ANTHROPIC_API_KEY=...)
//   2. Set USE_API = true in components/Assistant.tsx
//   3. Implement the provider call below.
// The resume context is assembled here so the model can only answer from real data.

export const runtime = "edge";

function buildContext() {
  return [
    `Name: ${profile.name}. ${profile.bio}`,
    `Experience: ${missions.map((m) => `${m.role} at ${m.org} (${m.period}) — ${m.summary}`).join(" | ")}`,
    `Projects: ${projects.map((p) => `${p.name}: ${p.tagline} [${p.stack.join(", ")}]`).join(" | ")}`,
    `Skills: ${skillClusters.map((c) => `${c.cluster}: ${c.skills.join(", ")}`).join(" | ")}`,
    `Coding: ${coding.leetcodeSolved}+ LeetCode, ${coding.hackerrankStars}-star HackerRank.`,
    `Achievements: ${achievements.map((a) => a.title).join("; ")}`,
    `Contact: ${profile.email}, ${profile.links.github}`,
  ].join("\n");
}

export async function POST(req: Request) {
  const { question } = await req.json();
  const key = process.env.ANTHROPIC_API_KEY;

  if (!key) {
    // No key configured → tell the client to use its local engine.
    return NextResponse.json({ answer: null, fallback: true }, { status: 200 });
  }

  const context = buildContext();
  const system = `You are the resume assistant for ${profile.name}. Answer ONLY using the facts below. If asked something not covered, say you can only speak to her resume. Be concise, warm and recruiter-friendly.\n\n${context}`;

  // Example provider call (Anthropic). Implement to taste:
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 400,
      system,
      messages: [{ role: "user", content: String(question) }],
    }),
  });

  const data = await res.json();
  const answer =
    data?.content?.map((c: any) => c.text).filter(Boolean).join("\n") ?? null;

  return NextResponse.json({ answer });
}
