# SAMRUDDHI_OS

An interactive mission-control portfolio for **Samruddhi Jivan Katole** — a dark, cinematic operating-system experience built to make recruiters stop scrolling.

Next.js 15 · TypeScript · TailwindCSS · Framer Motion · Three.js / React Three Fiber · GSAP.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

> Node 18.18+ recommended. The 3D scene renders client-side only, so first paint stays fast.

Deploy free on **Vercel**: push to GitHub → import the repo → done. After deploy, update the
`SITE` constant in `app/layout.tsx`, `app/robots.ts`, and `app/sitemap.ts` to your real URL.

---

## The one file you edit: `data/resume.ts`

Everything in the OS — the planet timeline, skill galaxy, projects, vault, terminal answers,
and the AI assistant — reads from `data/resume.ts`. Change a job, add a project, bump your
LeetCode count there and the whole site updates. No component edits needed.

---

## Architecture

```
app/
  layout.tsx        Fonts + SEO metadata + JSON-LD (Person schema)
  page.tsx          Orchestrates boot screen → sections
  globals.css       Token system, glassmorphism, HUD, reduced-motion
  api/chat/route.ts Optional grounded-LLM endpoint (off by default)
  robots.ts / sitemap.ts
components/
  BootScreen.tsx    Cinematic boot: terminal log + GSAP progress + particles
  Hud.tsx           Live mission clock + corner frame overlay
  Nav.tsx           Floating glass nav
  Hero.tsx          3D core + rotating role transitions + CTAs
  scene/
    CoreScene.tsx   R3F <Canvas>, scroll-driven camera rig, perf caps
    AvatarCore.tsx  Procedural energy-core avatar  ← swap point for rigged GLB
    Starfield.tsx   Instanced particle field
  Timeline.tsx      Career as interactive planets
  SkillGalaxy.tsx   Floating skill clusters
  Projects.tsx      Expandable mission-log project cards
  Achievements.tsx  Glassmorphism vault + animated coding stats
  GitHubDashboard.tsx  Live GitHub API telemetry
  Contact.tsx       Comms console (composes a mailto draft)
  Terminal.tsx      Easter egg — press ` for a real command shell
  Assistant.tsx     Resume-aware chatbot (client-side intent engine)
data/resume.ts      ← single source of truth
```

## Animation plan

- **Boot:** GSAP-driven progress + staggered terminal lines, blur-out exit.
- **Hero:** Framer entrance choreography; R3F idle breathing core + scroll-driven camera dolly.
- **Sections:** `whileInView` reveals; planets scale on select; cards expand with layout animation.
- **Vault:** spring flip-in + IntersectionObserver count-up.
- All motion respects `prefers-reduced-motion` (see `globals.css`).

---

## Swapping in a real 3D avatar (walking / pointing)

The brief asked for a rigged character. That needs an actual `.glb` asset, so the project
ships with a premium **procedural energy-core** stand-in and a clearly marked swap point in
`components/scene/AvatarCore.tsx`. To upgrade:

1. Export a rigged avatar from **Ready Player Me** (free) or rig one in **Mixamo + Blender**.
2. Drop it at `public/avatar.glb`.
3. Follow the commented recipe at the top of `AvatarCore.tsx` (`useGLTF` + `useAnimations`),
   and trigger clips (`Idle` / `Walk` / `Point`) from a `section` prop driven by scroll.

---

## Upgrading the AI assistant to a real LLM (optional)

It works offline today via a grounded intent engine. To use a model:

1. `cp .env.example .env.local` and add `ANTHROPIC_API_KEY`.
2. Set `USE_API = true` in `components/Assistant.tsx`.
3. `app/api/chat/route.ts` already assembles the resume context so the model can only
   answer from real data.

---

## Notes

- Built and reviewed offline; run `npm install && npm run build` once to confirm in your
  environment and to let Next generate `next-env.d.ts`.
- GitHub telemetry uses the unauthenticated API (60 req/hr per IP) and degrades gracefully.
```
