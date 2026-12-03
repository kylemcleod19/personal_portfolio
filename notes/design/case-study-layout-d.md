# Case study layout "D" — build handoff

Design source (Claude Design canvas): https://claude.ai/artifact/TMv1kuRnnrQzfzyiVZ7XNp
Frames to build from: **D · Primary** (`OptionD`), **Original article sections** (`BodyD`),
**D · Mobile, full page** (`MobileD`), **D · Mobile, jump menu open** (`MobileDMenu`).
B and the "Mid-scroll" frame are alternates — ignore them.

First page: `/work/fishward`. The layout is the **template for every case study**, so build it
in `src/pages/work/[slug].astro` and make every new block render only when its data exists
(ERPForge must still render cleanly with none of the new front-matter fields).

Follow the existing design system (sky accent, gray ink ramp, 12px radius, hairline borders,
no resting shadows, no new icon set, no webfont). Keep the site's real dark sticky header
(61px) — the mockups show a simplified white header; that part is not a change.

---

## 1. Page layout (desktop, ≥ 900px)

- Outer: `max-w-6xl mx-auto px-6 md:px-12 pt-14 pb-24`.
- Row: `flex flex-wrap gap-16 items-start`.
  - **Rail** (`<aside>`): `flex: 1 1 260px; max-width: 280px; align-self: stretch` (stretch is
    required so the sticky card inside can travel the full page height).
  - **Main**: `flex: 999 1 560px; min-width: 0`. Hero and prose capped at 760px.
- Drop the old `max-w-3xl` article wrapper, the tag chips and the Role / Duration / Outcome
  meta bar from this template (tags still show on `/work`). Keep the `← All builds` back link
  above the H1 (mockup shows a "Work / Fishward" breadcrumb — either is fine, prefer the
  existing `.back-link`).

## 2. Hero (top of main column)

1. Back link.
2. H1 = `title` (48px, bold, tracking-tight, gray-900).
3. Lead = `description` (20px, gray-600, leading 1.4) — unchanged copy.
4. **Hero row** (new, optional): `flex flex-wrap gap-8 items-center`
   - Image well: `flex: 0 1 240px`, `bg-gray-50 border border-gray-100 rounded-xl p-5`,
     phone screenshot inside, `max-width: 200px`, `rounded-[10px]`.
     Source: new front-matter `heroImage` (fallback: `cover`). Fishward uses
     `/images/work/Fishward Home.png`.
   - Text block (`flex: 1 1 300px`, gap 12px): eyebrow (12px uppercase, tracking 0.1em,
     gray-400/500), headline (22px, semibold, gray-900, leading 1.35), supporting text
     (16px, gray-700, leading 1.625). Fields: `heroEyebrow`, `heroHeadline`, `heroText`.
     **Copy is still placeholder — do not invent it.** Render nothing for an empty field.
5. 56px gap, then the MDX body.

## 3. Rail (desktop)

Three cards, 16px apart, each `bg-white border border-gray-100 rounded-xl`, no shadow.

### 3a. Facts card (p-5) — scrolls away normally
- Row: project name (16px bold, tracking-tight) left; status badge right
  ("Live": green-50 bg / green-700 text / green-100 border, pill, 12px).
- `dl`, 13px, leading 1.45; `dt` 12px gray-500, `dd` gray-800:
  - **Since** — new field `since` (Fishward: "March 2026"). Fallback: month/year of `pubDate`.
  - **Built with** — new field `builtWith: string[]` joined with ", "
    (Fishward: Claude Code, Gemini API, Supabase, Cloudflare). Fallback: `tools`.
  - No Role (it lives on the homepage).
- **Try the demo →** button: full width, `bg-gray-900 text-white rounded-full text-sm
  font-semibold py-2.5`, links to `liveUrl` (new tab).
- Under it, 12px gray-500 centered: `Login: {demoLogin}` — new field `demoLogin`
  (Fishward value: **[DEMO EMAIL] / [DEMO PASSWORD] — Kyle to provide**). Hide if empty.
- Give this card an `id`/ref: section 3d watches it.

### 3b. Features card — visually distinct from the contents card
- Outer border gray-200; inner `bg-gray-50 rounded-xl p-5`, gap 14px.
- Eyebrow "Features" (gray-500).
- List, 13px, gap 12px. Each item: glyph column (14px) + name (semibold, gray-900) over a
  one-line description (gray-600).
  - `done` → green-600 `✓`; `active` → sky-600 `▸` plus an "In testing" sky badge after the
    name; `planned` → no glyph, gray name.
- **No progress bar, no "x of y" count, no "Before production" list.**
- Data: existing `features` array — extend schema with optional `description`
  (see §7 for Fishward values).

### 3c. Contents card (sticky) — `p-3`
- Wrapper `position: sticky; top: 85px` (61px site header + 24px) at ≥ 900px only.
- Eyebrow "On this page" (padding 6px 10px 8px), then one link per section:
  `flex gap-2.5 px-2.5 py-2 rounded-lg text-sm`; number `01…` in gray-500, label gray-600.
  Active item: `bg-sky-50 text-sky-700 font-medium`, number inherits.
- Items = every **h2** in the MDX (`const { Content, headings } = await entry.render()`,
  filter `depth === 2`, use `slug` for the href) **plus a final "Build log"** item → `#build-log`.
- Active state: scroll-spy via IntersectionObserver on the h2s + `#build-log`
  (small client script or island; no framer-motion needed).

### 3d. Sticky demo card (appears on scroll)
- Lives inside the same sticky wrapper, 12px below the contents card.
- Hidden until the Facts card has scrolled fully above the viewport
  (IntersectionObserver: `!isIntersecting && boundingClientRect.top < 0`); hide again when
  it returns. Simple fade (≤ 250ms), no slide/bounce.
- Content: name + "Live" badge row; **Try the demo →** (same button); login line.

## 4. Body (MDX)

Render `fishward.mdx` through `.prose-portfolio` exactly as today, with these removals
(the rail now carries them):
- the `<BuildTimeline … />` phases block at the top (moves to the bottom as the build log, §5)
- the `[See how the planner works] · [Read the build log]` jump-link line
- the "Still missing before production:" lead-in and its four bullets

Everything else in the article stays word for word — Kyle is editing copy separately.
Note `fishward.mdx` has **uncommitted edits** in the working tree: apply these removals on
top of them, don't overwrite.

## 5. Build log (bottom of main column) — replaces the current `<ol>` list

- `<section id="build-log" class="mt-16">`, h2 "Build log" (prose h2 style).
- Use `BuildTimeline` (terminal card style) fed from the `updates` collection for this build,
  **sorted oldest → newest**; the newest entry is `active` (▸), earlier ones `done` (✓).
  - `phase` = update `title`
  - `description` = new optional update field `summary`, fallback `description`
  - `stats` = `[{ value: <short date> }]` — short form of `dateLabel`/`pubDate`
    ("Mar 2026", "May 2026", "Nov 2026")
  - **`href` = `/work/{slug}/updates/{file}` — every row is clickable.**
- Component changes to `src/components/BuildTimeline.tsx`:
  - make `stats[].label` optional (don't render an empty label)
  - add optional `href` per milestone; when present wrap the row in `<a>` (whole row is the
    target), title turns sky-600 on hover, add a trailing `→` in sky-600. Keyboard focusable.
  - existing MDX usages without `href` must look unchanged.
- Fishward summaries from the mockup (add as `summary:` in each update's front matter):
  - first-build — "First version in Lovable, hosted as catchapp"
  - trip-planner — "Conversational and guided paths, both ending in a saved trip"
  - new-brand-and-hosting — "Moved to Claude Code, renamed Fishward, own domain"
  - adding-bays — "Tides, wind and forecast layers; the map is still cluttered"

## 6. Mobile (< 900px)

Single column, `px-5`. Order top → bottom:
1. Site header (existing).
2. **Sticky jump bar** directly under the header (`top: 61px`, white, bottom hairline,
   `py-2 px-5`): full-width button, min-height 44px, `rounded-xl border-gray-200`, shows the
   active section ("01 Closest to production") and "Jump to ▾". Tapping opens a dropdown
   card (border gray-200, `shadow-lg` allowed here, 8px padding) listing all sections incl.
   "Build log"; active row sky-50/sky-700; rows ≥ 40px tall; closes on select / outside tap /
   Esc. Button gets `aria-expanded`.
3. Back link, H1 (36px), lead (17px).
4. Hero row: image well fixed 140px wide beside eyebrow + headline (18px); supporting text
   below at full width (15px).
5. Facts card, then Features card (same content as desktop).
6. Article body; prose h2 at 22px. Two screenshots stay side by side; the SaaS table
   scrolls horizontally inside its box.
7. Build log.
8. **Sticky bottom demo bar** (`position: sticky; bottom: 0`, white, top hairline,
   `px-5 pt-2.5 pb-3.5`, respect `env(safe-area-inset-bottom)`): left "Fishward" (14px bold)
   over "Demo account ready" (12px gray-500); right **Try the demo →** pill (min-height 44px).
   Same visibility rule as §3d (only after the Facts card is off screen).

The rail's sticky contents card and §3d card are desktop-only.

## 7. Schema + content changes

`src/content/config.ts` — `work` (all optional):
```ts
since: z.string().optional(),
builtWith: z.array(z.string()).optional(),
demoLogin: z.string().optional(),
heroImage: z.string().optional(),
heroEyebrow: z.string().optional(),
heroHeadline: z.string().optional(),
heroText: z.string().optional(),
features: z.array(z.object({
  label: z.string(),
  status: z.enum(["done", "active", "planned"]),
  description: z.string().optional(),
})).default([]),
```
`updates`: add `summary: z.string().optional()`.
(config.ts also has uncommitted edits — merge, don't replace.)

`fishward.mdx` front matter additions:
```yaml
since: "March 2026"
builtWith: ["Claude Code", "Gemini API", "Supabase", "Cloudflare"]
heroImage: "/images/work/Fishward Home.png"
# demoLogin, heroEyebrow, heroHeadline, heroText: Kyle to write — leave unset for now
features:
  - { label: "Voice logging", status: "done", description: "Spoken notes become trip and catch records" }
  - { label: "AI trip planner", status: "done", description: "Plans from a conversation or a saved spot" }
  - { label: "Live conditions", status: "done", description: "USGS flow, NOAA tides, wind and forecast" }
  - { label: "Tackle ID", status: "done", description: "Catches linked to species and tackle records" }
  - { label: "Bay maps", status: "active", description: "Tides, wind and weather over a bay; still cluttered" }
```
(`phases` is no longer rendered on this page; leave the field in place.)

## 8. Open items (don't block the build)

- Demo login credentials and the three hero text fields — placeholders until Kyle writes them.
- Tackle ID description was inferred from the article — Kyle to confirm.
- `outcome`, `role`, `duration` and tags are no longer shown on case study pages — confirm
  that's fine for ERPForge too.
- Planner screenshots (TODO in the MDX) are still missing.

## 9. Done when

- [ ] `/work/fishward` matches the D frames at 1280px and 390px.
- [ ] Contents card sticks below the dark header and highlights the section in view.
- [ ] Demo card (desktop) / demo bar (mobile) appears only after the Facts card scrolls away.
- [ ] Every build log row links to its update page; keyboard focus visible.
- [ ] `/work/erpforge` still renders with no new front matter (rail shows only what exists).
- [ ] No new dependencies; `npm run build` passes.
