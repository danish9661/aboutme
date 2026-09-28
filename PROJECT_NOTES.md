# Project Notes — Md. Danish's Portfolio

Working log so any future session can pick up with full context. Last updated: 2026-09-27.

---

## 1. What this is

A personal developer portfolio for **Md. Danish** (CS undergrad / systems engineer). Audience: YC / early-stage founders / engineering teams reading a cold email. The page's one job: make them think "this person can ship."

- **Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v3.4 · Framer Motion 11.
- **Single main page** at `/`, plus case-study pages and blog.
- **Deploy target:** Vercel / GitHub Pages.
- Mobile-first, responsive, accessible, fully respects `prefers-reduced-motion`.

### Run / build
```bash
npm install
npm run dev      # http://localhost:3000 (or next free port)
npm run build    # static export-style prerender; must stay green
```

### Real links (already wired)
- GitHub: https://github.com/danish9661
- LinkedIn: https://www.linkedin.com/in/md-danish966
- Email: 9661346164h@gmail.com

---

## 2. Design system — "Ultraviolet Neon" (LOCKED: Variant A + brighter Variant-C terminal)

Single source of truth is `PALETTE.md`, implemented in `app/globals.css` (`:root`) and surfaced as Tailwind utilities in `tailwind.config.ts`. **To re-theme, edit the `:root` block only.**

| token | light | dark | use |
|---|---|---|---|
| `--bg` | `#FFFFFF` | `#150A2E` | page background (dark = neon-tinted night) |
| `--surface` | `#F8F7FF` | `#1E0F42` | cards |
| `--ink` / `--ink-2` / `--ink-3` | `#1A1033` / `#4C3F73` / `#6F6394` | `#F1EAFE` / `#BCAEE3` / `#8A7BB8` | text (dark→muted) |
| `--accent` / `--accent-bright` | `#7C3AED` / `#6D28D9` | `#C084FC` / `#E9D5FF` | ultraviolet identity + CTAs |
| `--accent-2` / `--accent-2-bright` | `#C084FC` / `#A855F7` | `#E9D5FF` / `#E9D5FF` | neon lilac: live systems + data |
| `--accent-3` | `#B45309` | `#FBBF24` | signal amber: warnings + notebook highlighter only |
| `--candy` | `linear-gradient(135deg,#7C3AED,#C084FC)` | same | signature ramp: primary CTA + laptop home only |
| `--term-bg` / `--term-line` | `#1E0E44` / `#6D28D9` | `#1E0E44` / `#7C3AED` | terminal is always dark glass (Variant C) |

Utilities: `.bg-candy` (ramp bg, CTA/home only), `.text-candy` (solid accent text — never gradient text), `.k-glass` / `.k-aurora` / `.k-gradient-text` aliases.

**Fonts (next/font/google):** Inter → `--font-sans` (all prose/headings/UI), JetBrains Mono → `--font-mono` (notation only: code, symbols, mono labels), Caveat → `--font-hand` (notebook handwriting). Never swap Inter/mono roles.

**Section eyebrows:** mono 12px, lowercase `~/name`, ink-3 with a soft-violet dot + `~/` prefix. No ALL-CAPS tracking, no centered ornament, no 01/02/03 numbering.

**Banned hues:** no cyan/blue/green-phosphor/pink/nord anywhere except macOS traffic lights + cricket-ball reds. Verify with the grep in `PALETTE.md` (expect matches only in `globals.css` + `PALETTE.md`).

> Note: the old "Gradient Candy" pink/purple/cyan system was fully replaced by Ultraviolet Neon in 2026-09 (see `git log`).

---

## 3. File map

```
app/
  layout.tsx          root: fonts, sticky header (ScrollProgress + Nav), Footer, metadata, skip link
  page.tsx            main page assembly + STACK/FACTS data + section markup
  globals.css         tokens, keyframes, utilities
components/
  Hero.tsx            hero: status pill, solid-ink H1, lede, CTAs, Avatar3D
  Avatar3D.tsx        articulated SVG avatar (rig animates via CSS), speech bubble (plain text, no emoji)
  ScrollProgress.tsx  solid violet bar + soft-violet live node (top of header)
  LaptopShowcase.tsx  the big interactive MacBook (see §4)
  CricketSix.tsx      scroll-driven straight-six animation (see §4)
  Notebook.tsx        spiral notebook, handwriting "field notes" (Daniel Sun inspired)
  PhoneMockup.tsx     realistic phone showing OpenHW Studio dashboard (About section)
  ProjectCard.tsx     "use client" register card: monogram tile, full title, tag, chips; click opens floating readout dialog (description, why, id/demo/source registers, actions); dialog has Esc/backdrop close, scroll lock, focus return
  Section.tsx         section wrapper + Eyebrow (`~/name`, lowercase); renders Divider at top
  Divider.tsx         left-anchored dot + plain 1px line (no gradient, no centered ornament)
  Reveal.tsx          scroll reveal (IntersectionObserver, fail-safe)
  Badge.tsx           badge variants: live | wash | warm | candy | muted (all bordered, square-ish)
  Chip.tsx            mono tech chip
  PulseDot.tsx        pulsing accent dot
  Nav.tsx             sticky translucent nav, "Danish." brand
Footer.tsx          © + real social links
config/
  portfolio.ts        PORTFOLIO_CONFIG: brand, socials, projects[] (single source of truth; monogram glyph, tag, chips, demo link, sourceUrl), terminal copy
lib/
  projects.ts         PROJECTS[] + PROJECTS_BY_ID (re-export of config; terminal `ls`/`open` read this)
  posts.ts            POSTS[] + POST_ACCENTS (ultraviolet cycle) + postMetadata()
PROJECT_NOTES.md      this file
README.md             short public readme
```

**Removed during iteration (do not recreate):** `HeroWave.tsx`, `Mascot.tsx` (photo-based), `VitalsMonitor.tsx`, `LaptopTerminal.tsx`, and `buildSinePath` from signal.ts.

---

## 4. Signature interactions (how they work)

### Avatar3D
Chibi SVG of Danish (glasses, brown hair, plaid-gradient shirt). Grouped limbs animate on their own joints via CSS keyframes in globals.css: `.char-bob` (body), `.char-leg-l/-r` (swing), `.char-arm-l` (sway), `.char-wave` (waving right arm), `.char-blink` (both eyes — wink was removed per feedback). Speech bubble "Hi, I'm Danish" sits by the waving hand (upper-left, `left-0 top-6`, tail `rounded-bl-sm`). Note: all emoji were removed from the rendered site in 2026-09 — cards use ASCII monograms (OH/F4/F1/RP/E32/S3/RV/86/uB/R4/SF/SK), terminal/avatar use plain text.

### ScrollProgress (replaced the old ECG "vitals monitor")
`useScroll().scrollYProgress` → `useSpring` → bar `width`; a glowing node rides the leading edge. Hidden under reduced motion. Lives in the sticky header above the nav.

### LaptopShowcase — the centerpiece
A big MacBook whose lid opens (`rotateX` on scroll-in). The screen is an "OS" with three views via `view` state: `home | cli | project`, plus a `minimized` boolean.
- **home:** signature-ramp "DanishOS · N projects — org flagship, emulator fleet & security" (count is dynamic via `PROJECTS.length`), scrollable monogram pills (`glyph · title`) that open the detail view, "▶ Click to view projects".
- **cli:** real terminal. Commands: `ls`/`projects` (lists projects, rows clickable), `open <id>` / `cat` / `know` (opens detail), `about|stack|contact` (scrolls), `whoami`, `help`, `clear`, `home`/`exit`. Terminal themes are Ultraviolet only: `default | royal | palace | neon` (old `cyberpunk|matrix|nord` still work as aliases); `matrix` renders Violet Signal Rain. Hint comments shown.
- **project:** detail window inside the laptop (badge, description, callout, chips, real link) with `← back` to cli.
- **macOS traffic lights are functional:** red = close → home; yellow = minimize → returns to home with a "Terminal — click to restore" **dock** at the bottom; green decorative. Hover shows ×/– glyphs. (The old "⌂ home" text button was removed; red does it now.)
- Reduced motion: lid starts open, still interactive.

### CricketSix — scroll-driven "straight six"
Section ref + `useScroll({ target, offset:["start end","end start"] })`; a throttled rAF (`useMotionValueEvent` → `requestAnimationFrame`) sets SVG attributes directly (framer does NOT reliably bind a motion value to the SVG `transform` *attribute* — driving attrs by hand is the reliable pattern, same as ScrollProgress's node).
- **Bat swing:** single fluid sweep, `angle = lerp(135, 4, inv(p,0.2,0.6))` — low backlift → up through contact → high follow-through (a lofted six; finishing *up*, not a downward chop).
- **Ball:** launches at contact (~p 0.34), arcs up-and-right with a fading trail; flows toward the Contact section.
- **"SIX!"** gradient text scales/fades in.
- **Batsman faces right (toward the shot):** the head is mirrored about x=150 (`matrix(-1 0 0 1 300 0)`) with grille bars on the right/front. (Took a couple of iterations — verify visually when touching this.)
- Reduced motion: static end-state (bat high, ball up-field, SIX shown).

### Notebook (Field notes)
Spiral-bound notebook (binding rings, ruled lines, tape, margin line) with handwriting (Caveat) "how i build" list; "signal" highlighted with a yellow `<mark>` (`--accent-3`) — a nod to danielsun.space. Lives in its own section between About and Stack.

### PhoneMockup
Realistic phone using a true aspect ratio `aspect-[9/19.3]` (this was the fix — earlier it looked squat). Dynamic island, `9:41` status bar, side buttons, OpenHW Studio header (live pill), `12,480` KPI, gradient bar chart, stat tiles, home indicator. `.animate-float` bob.0` KPI, gradient bar chart, stat tiles, home indicator. `.animate-float` bob.

### Reveal
IntersectionObserver-driven (`useInView`, once, amount 0.15). **Fail-safe:** if `IntersectionObserver` is unavailable it shows immediately, so content can never get stuck at opacity:0 (that bug — reveals stuck hidden — was the real cause of an earlier "sections not readable" report). Final state shows immediately under reduced motion.

---

## 4b. Blog (`/blog`)

Added 2026-07-02. Single source of truth is `lib/posts.ts` (`POSTS[]`).

**States (automatic, driven by `POSTS.length`):**
- **Empty → "coming soon":** `components/blog/ComingSoon.tsx` — floating blobs, pulsing badge, dark terminal card with a JS typewriter cycling draft titles (`DRAFTS[]`), shimmer "progress 67%" bar, CTAs. Typewriter + shimmer are disabled under reduced motion (static first phrase).
- **≥1 post → index:** newest post renders as a full-width featured `PostCard`, the rest in a 3-col grid. Accent gradients cycle through `POST_ACCENTS` by index.

**Nav:** the Blog link is a highlighted pill (accent wash + PulseDot), visible on *all* breakpoints (the other links stay desktop-only). While `POSTS` is empty it shows a handwritten "soon" suffix, which disappears automatically once a post exists.

**To publish a post:**
1. Add an entry to `POSTS` in `lib/posts.ts` (slug, title, excerpt, date, readingTime, tags, glyph).
2. Create `app/blog/<slug>/page.tsx`:
   ```tsx
   import PostLayout from "@/components/blog/PostLayout";
   import { postMetadata } from "@/lib/posts";

   export const metadata = postMetadata("<slug>");

   export default function Post() {
     return (
       <PostLayout slug="<slug>">
         <p>Intro…</p>
         <h2>Section</h2>
         <p>Body… <mark>highlight</mark>, <code>inline code</code>.</p>
         <blockquote>Pull quote.</blockquote>
         <pre><code>{`code block`}</code></pre>
       </PostLayout>
     );
   }
   ```
3. That's it — the index, nav pill, sorting (newest first), and per-post `<head>` metadata all follow from `lib/posts.ts`.

Body typography lives in `globals.css` as `.prose-blog` (h2/h3, links, lists with violet markers, violet-wash inline code, dark `--term-bg` code blocks, accent blockquote border, signal-amber `mark`). `PostLayout` renders the back link, meta row, solid-accent title, tag pills, prose container, and an email CTA footer; unknown slugs `notFound()`.

**`AuthFlowDiagram`** (`components/blog/AuthFlowDiagram.tsx`): a dependency-free stand-in for a Mermaid sequence diagram — a vertical numbered flow between actors, with per-hop `highlight: "danger" | "success"` (red/green wash + corner pill). Built from `div`/`span` **only** so `.prose-blog` element rules never touch it (any `p`/`ul`/`li`/`code` inside a post's prose *would* pick up prose styling). Pass `caption` + `steps: FlowStep[]`. Used by the first post to render the before/after OAuth flows.

**First post (published):** `app/blog/jwts-in-redirect-urls/page.tsx` — "Why I Don't Put JWTs in Redirect URLs". Long-form, code-heavy, two `AuthFlowDiagram`s. Note the JSX conventions it uses: code blocks are module-level template-literal consts (backticks and `${` escaped as `` \` `` / `\${`); prose apostrophes/quotes are HTML entities (`&apos;`, `&ldquo;`/`&rdquo;`) to satisfy `react/no-unescaped-entities`, which `next build` treats as an error.

Files: `lib/posts.ts` · `app/blog/page.tsx` · `app/blog/<slug>/page.tsx` · `components/blog/{ComingSoon,PostCard,PostLayout,AuthFlowDiagram}.tsx`.

---

## 5. Accessibility & motion
- Skip link, semantic landmarks (`header`/`main`/`footer`/`nav`), labeled inputs/buttons, `aria-hidden` on decorative SVGs, visible focus rings.
- Every animation respects `prefers-reduced-motion`: avatar rig, scroll bar, laptop lid, reveals, cricket, float, ping — all disabled / final-state. The reduced-motion block is at the bottom of `globals.css`.

---

## 6. Verification workflow (important)

There is **no test suite**; verify visually with headless Chrome via `playwright-core` (a devDependency; reuses the system Chrome, no browser download).

- Chrome path: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- Pattern: start `npm run dev`, then a short node script `chromium.launch({ executablePath: CHROME })`, `page.goto`, scroll, `page.screenshot`. Run the script **from inside the project dir** so `playwright-core` resolves.
- For scroll reveals to show in a screenshot, set `reducedMotion: "reduce"` on the context (final state renders immediately) — otherwise an in-progress reveal or an IO timing quirk can look blank.
- To capture an element: `page.locator('svg[aria-label="..."]').screenshot(...)`.

### GOTCHAS
- **Do NOT run `npm run build` while `npm run dev` is running** — it clobbers `.next` and the dev server starts throwing `Cannot find module './###.js'` (blank pages). Fix: `pkill -f "next dev"`, `rm -rf .next`, restart. Always build with dev stopped.
- `next build` overwrites `.next`; `next dev` rebuilds it. Keep them separate.
- Bare `chrome --headless --screenshot` with `--virtual-time-budget` is flaky for IO-driven reveals (mobile especially). Prefer playwright + reducedMotion.

---

## 7. Feedback history (so intent is clear)
1. Initial build to the original biosignal/teal brief (hero ECG draw-in, vitals scroll monitor, 4 work cards incl. Sleep Apnea featured demo, About/Stack/Contact).
2. User pivoted: crisper hero wave, replace ECG scroll monitor (engineer not doctor → ScrollProgress bar), warmer palette + mascot, laptop-opening terminal idea.
3. Bigger redesign: **Gradient Candy** palette, articulated **Avatar3D** (replaced photo mascot), removed hero ECG (moved into Sleep Apnea panel), built the **MacBook OS** showcase (CLI + in-laptop project detail w/ back).
4. Lower sections looked bad/unreadable → fixed the Reveal stuck-hidden bug; redesigned Work cards (gradient glyphs), About (added PhoneMockup + colored facts), Stack (gradient-topped colored cards); added the **CricketSix** scroll animation; verified with screenshots.
5. Bat swing read backwards → reworked to a low→high lofted-six follow-through.
6. This round: removed avatar wink; moved speech bubble to the hand; **phone realistic proportions** (aspect ratio); more vibrant facts table & stack; gradient **Divider** between sections; added the **Notebook** (handwriting + yellow, danielsun-inspired); laptop **red=close / yellow=minimize** with restore dock; **batsman now faces the shot** (mirrored head).

---

## 8. Outstanding TODOs (marked in code)
- Résumé PDF: `public/resume/Md-Danish-Resume.pdf` is wired via `PORTFOLIO_CONFIG.resumePdfPath` — refresh the PDF when experience changes.
- Avatar likeness is hand-built SVG (`Avatar3D.tsx`) — tweak hair/skin/shirt to taste.
- First blog post is still pending (`POSTS[]` empty → `/blog` shows "coming soon"). When publishing, use an ASCII monogram glyph (no emoji), per the 2026-09 no-emoji rule.

---

## 9. Quick "continue" checklist
1. `npm install` then `npm run dev`.
2. Make changes; keep `npm run build` green (stop dev before building).
3. Verify visually with the playwright-core screenshot pattern (§6), reducedMotion for layout, motion frames for animations.
4. Single source of project data is `config/portfolio.ts` (`PORTFOLIO_CONFIG.projects`; `lib/projects.ts` re-exports). Palette is `PALETTE.md` → `globals.css :root`. Section rhythm is `Section.tsx` + `Divider.tsx`. Never commit until the user says so.
