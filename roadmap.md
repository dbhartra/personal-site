# Personal Website Roadmap — Dev Bhartra

## Project Goal
Build a personal portfolio website from the ground up as a hands-on software engineering & web development learning project.

- **Primary audience:** Recruiters & engineers — must be scannable, functional, fast, and visually intentional (avoiding generic AI / shadcn tropes), while still showing personality.
- **Mobile-first:** Most traffic is expected on mobile, so fast load times (minimal JS) and mobile-first responsive design are core requirements from Day 1.
- **Long-term features:** Deep user analytics, strong personal-name SEO (`"Dev Bhartra"`), live personal data (Strava, Steam/SteamDB on free tiers), and AI features.

---

## Working Style & Collaboration Rules
When continuing this project in a new session, follow these rules:

1. **Hands-on, step-by-step learning (fast iteration):** Do **not** build the entire roadmap in one shot, and iterate quickly by making the code edits directly once we align on a step—while still walking Dev through *what* changed, *why* each decision was made, and what to watch out for.
2. **Karpathy Guidelines:**
   - **Think before coding:** State assumptions explicitly, ask clarifying questions when ambiguous, and present tradeoffs before picking an approach.
   - **Simplicity first:** Write the minimum code needed for the current phase—no speculative abstractions, premature libraries, or unrequested polish.
   - **Surgical changes:** Only touch what belongs to the current phase.
   - **Goal-driven execution:** Verify the current phase's "Done when…" check before moving on.

---

## Confirmed Decisions & Environment
- **OS:** Omarchy Linux (Arch-based, `mise` for runtime management)
- **Runtime:** Node `v26.13.1`, npm `11.20.0`
- **Repository:** `/home/devbhartra/Documents/personal-site`
- **Remote:** `git@github.com:dbhartra/personal-site.git` (`main` branch)
- **Stack:** **Astro + TypeScript**
  - *Why:* Zero client JS by default (fast mobile loads & strong Core Web Vitals), pure static HTML for SEO, first-class Cloudflare Workers adapter, hybrid rendering when we add server-side APIs (Strava, Steam, AI), and islands architecture so we only ship JS where needed.
- **Hosting:** **Cloudflare Workers (Static Assets)** via Git integration (`wrangler.jsonc`), live at `https://devbhartra.dev` (with `www.devbhartra.dev` → `https://devbhartra.dev` 301 redirect).
- **Domain:** `devbhartra.dev` registered and managed on Cloudflare.
- **Analytics:** Hybrid approach — a real analytics platform (e.g., PostHog / Cloudflare Web Analytics) + custom event instrumentation built ourselves.

---

## Phases

### [x] Phase 0: Local Setup & Git Foundations
- Configured `git` (`init.defaultBranch = main`, `user.name`, `user.email`).
- Generated Ed25519 SSH key and authenticated GitHub CLI (`gh auth login`).
- Installed Node LTS via `mise`.
- Initialized repo with `.gitignore` and `README.md`, committed (`00f59e5`), and pushed to GitHub.

### [x] Phase 1: Stack & Architecture Decision
- Selected **Astro + TypeScript** after weighing tradeoffs against Next.js, SvelteKit, and plain HTML/Vite.

### [x] Phase 2: Barebones "Hello World"
- Scaffold a minimal Astro + TypeScript project inside this existing Git repo.
- Walk through and understand every generated file (`package.json`, `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro`).
- Render clean, semantic, mobile-friendly HTML displaying `"Hi, my name is Dev Bhartra."` (no fancy components, no animations, no CSS frameworks yet).
- **Done when:** Site runs cleanly on `localhost`, looks clean in mobile viewport DevTools, and is committed & pushed to `main`.

### [x] Phase 3: Hosting on Cloudflare Workers & Web Security Fundamentals
- Deployed repo to **Cloudflare Workers (Static Assets)** via Git integration (`wrangler.jsonc`, `NODE_VERSION=24`, preview builds enabled), live at `https://personal-site.bhartra-d.workers.dev` (custom domain + zone-level WAF/TLS deferred until domain purchase).
- Configured and verified HTTP security headers via `public/_headers` (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), reviewed Cloudflare DDoS/WAF basics, and updated `.gitignore` for Workers secret hygiene (`.dev.vars`, `.wrangler/`).
- **Done when:** Live site is accessible from mobile and other devices with verified security headers.

### [x] Phase 4: SEO Foundations
- Audited SSG build output (`dist/index.html`) for clean semantic HTML with zero client JS.
- Configured `site` in `astro.config.mjs` (`https://personal-site.bhartra-d.workers.dev`), added `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph & Twitter/X tags, `public/robots.txt`, `@astrojs/sitemap` (`sitemap-index.xml`), and JSON-LD `Person` structured data (`jobTitle` + `sameAs` links).
- Validated structured data, verified `*.workers.dev` URL-prefix property in Google Search Console, and submitted `sitemap-index.xml`.
- **Done when:** Rich results / structured data validate cleanly and site is submitted for indexing.

### [x] Phase 5: Analytics & User Telemetry
- Implemented bundled, cookieless `posthog-js` (`persistence: 'memory'`, `person_profiles: 'identified_only'`, `disable_external_dependency_loading: true`) in `src/scripts/analytics.ts` with custom client-side telemetry: `section_viewed` (`IntersectionObserver`), `scroll_depth` (25/50/75/100% passive `rAF` listener), `time_on_page` (`visibilitychange` + `sendBeacon`), and `outbound_link_clicked` (event delegation + `sendBeacon`).
- Added self-exclusion guard (`?ignore_me=1` device opt-out + `localhost` skip unless `?analytics_debug=1`), kept `script-src 'self'` strictly intact while adding only PostHog's US ingest/config origins to `connect-src` in `public/_headers`, and enabled Wrangler PR previews (`"previews": {}` in `wrangler.jsonc`).
- Observed real-world ad-blocker (uBlock Origin) tradeoffs and verified live production events in PostHog Activity.
- **Done when:** Live visits and custom section-engagement events appear in the analytics dashboard.

### [x] Phase 6: Real Content & Continuous Deployment Loop
- Created typed content module `src/data/profile.ts` with real personal bio, skills, Tesla/Northeastern/Blinkit/Rakuten/CCBD experience, curated projects, education, and links (dedicated work email `dbhartra@gmail.com`).
- Wired `src/pages/index.astro` to render semantic HTML5 sections and enriched `Person` JSON-LD (`worksFor`, `alumniOf`, `sameAs`) from `profile.ts`, and lowered `IntersectionObserver` threshold (`0.15`) in `src/scripts/analytics.ts` for tall mobile sections.
- Exercised the full CD workflow: `feat/phase-6-real-content` branch → commit → PR #3 → Cloudflare Workers Preview URL verification → squash merge to `main` → live production deploy verified at `https://devbhartra.dev` with HTTP/2 200 and full security headers intact.
- **Done when:** Real content is live via automated Cloudflare preview & production deploys.

### [x] Phase 7: Intentional Visual Design & Recruiter UX
- Implemented an Editorial / Swiss Print design system in `src/styles/global.css` and `src/pages/index.astro` using vanilla CSS custom properties, Warm Paper + Editorial Vermilion palette, and automatic dark mode via `prefers-color-scheme`.
- Self-hosted `Newsreader` (serif), `Source Sans 3` (sans), and `IBM Plex Mono` (mono) via `@fontsource` to keep `font-src 'self'` CSP strict with zero third-party font requests.
- Improved recruiter UX with above-the-fold contact links, a mobile-first layout expanding to a sticky Swiss 2-column desktop grid, and a vertical career progression rail for multi-role Tesla experience.
- **Done when:** Cohesive, mobile-first, recruiter-ready design is live.


### [x] Phase 7.5: Tactile Editorial Hero & Mechanical Flip Clock
- Imported Newsreader's true optical italic (`@fontsource-variable/newsreader/wght-italic.css`) and added an architectural dot-grid + faint warm ambient wash (`body::before`) plus `prefers-reduced-motion`-safe `fade-up` entrance motion in `src/styles/global.css`.
- Upgraded `<header>` in `src/pages/index.astro` with a clean editorial masthead (bare monospace role label + custom zero-dependency 3D split-flap `FlipClock.astro` showing live San Francisco time, pausing automatically when the tab is hidden), oversized upright + italic Newsreader display headline, tactile Primary/Secondary CTA buttons, and a 3-column hairline-bordered "At a Glance" recruiter strip—preserving all `data-track-*` PostHog telemetry hooks and strict CSP.
- **Done when:** Verified in Firefox (mobile + desktop, light + dark), production build passes, and shipped to Cloudflare Workers via PR.

### [ ] Phase 8: Interactive Playground (`/fun`)
- Add a dedicated `/fun` route (`src/pages/fun.astro`) linked from a button on the homepage, keeping `/` completely isolated (0 bytes added to homepage JS/CSS, SEO & mobile Core Web Vitals untouched).
- Go all-out with creative interactive animations, 3D/WebGL components, and playful experiments—using Astro's per-page bundling and `client:visible` islands while respecting strict CSP (`script-src 'self'`), graceful WebGL fallbacks, and `prefers-reduced-motion`.
- **Done when:** `/fun` is live with interactive 3D/animated experiments while `/` maintains zero bundle/CWV regression.

### [ ] Phase 9: Live Personal Data Integrations
- Add Cloudflare Pages Functions / Workers with caching to safely integrate free-tier APIs (Strava, Steam/SteamDB, etc.) without exposing API keys or hitting rate limits.
- **Done when:** Live personal data renders reliably on the site with server-side caching.

### [ ] Phase 10: AI Features
- Build an AI feature fitting an AI developer's portfolio (e.g., grounded Q&A over work/projects or an interactive demo).
- Add rate limiting, cost guardrails, and prompt-injection defenses.
- **Done when:** AI feature is live, responsive on mobile, and protected against abuse.
