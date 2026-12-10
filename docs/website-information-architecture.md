# Website Information Architecture — D&D Campaign Companion

**Design & Product Alignment:** Grounded in `reference/DnD-Companion/docs/design/design.md` (`v0.4`), `docs/product/mvp-requirements.md`, and **UI/UX Pro Max** `scroll-triggered-storytelling` + `product-demo-features` guidance.

---

## 1. Strategic Objectives & Visitor Journey

The website serves two sequential objectives in a **single-page editorial storytelling experience**:
1. **Educate Beginners on Dungeons & Dragons:** Demystify tabletop role-playing for visitors who have never played D&D—showing that it is collaborative storytelling around a table, not acting school or math homework.
2. **Introduce D&D Campaign Companion:** Present the Android application honestly as an in-development (`0.1.0-mvp`) table-side digital companion that keeps characters, combat, and campaign state organized without replacing physical dice or face-to-face play.

**Core Narrative Arc:**
`DISCOVER D&D` → `UNDERSTAND THE GAME` → `IMAGINE THE ADVENTURE` → `MEET THE COMPANION` → `UNDERSTAND ITS VALUE`

---

## 2. Top-Level Navigation & Global Shell

- **Sticky Editorial Header (`<header>`):**
  - **Brand Mark:** `seal-d20` brass/bronze emblem + `D&D Campaign Companion` wordmark (returns to `#hero`).
  - **Primary Anchor Links (4 concise links, desktop `>=1024px` + accessible mobile drawer/menu):**
    1. `What is D&D` (`#what-is-dnd`)
    2. `How It Works` (`#how-it-works`)
    3. `The Companion` (`#companion`)
    4. `Features` (`#features`)
  - **Theme Toggle:** First-class `Warm Obsidian` (Dark, default) ↔ `Illuminated Vellum` (Light) switch matching the Android app's dual-theme system (`SCR-G08`).
  - **Header Utility CTA:** `Explore Companion` (smooth-scrolls to `#companion` — never a fake download link).
- **Sticky Focus Offset:** `scroll-padding-top` matched to header height (`72px`) so keyboard-navigated anchor targets are never obscured (`WCAG 2.2 AA Focus Not Obscured`).

---

## 3. Single-Page Section Sitemap (10 Sections)

| # | Anchor ID | Section Title | Core Purpose | Primary Visual / Interactive Pattern |
|---|---|---|---|---|
| **01** | `#hero` | **Hero: Your Story Begins With a Single Roll** | Immediately convey the thrill of D&D + introduce the companion | Split/cinematic composition with `Cinzel` display headline, `"Discover D&D"` + `"Meet Your Companion"` CTAs, layered party artwork (`hero-lyra`, `hero-bram`, `hero-kaelith`), subtle scroll parallax (disabled under `prefers-reduced-motion`), and scroll cue. |
| **02** | `#what-is-dnd` | **What Is D&D?: More Than a Game** | Explain tabletop RPGs in plain, inviting beginner language and dispel myths (no acting skill or expensive gear needed) | Editorial narrative blocks paired with bespoke character portraits + unboxed key principles (`Story First`, `You Choose`, `Dice Add Suspense`, `Together at the Table`). |
| **03** | `#how-it-works` | **How Does It Work?: Every Adventure Has a Story** | Walk through the 5-step D&D session loop | Interactive 5-step storytelling progression (`Create Hero` → `DM Sets Scene` → `Make Choices` → `Roll the Dice` → `Story Continues`) with an **interactive beginner D20 outcome preview** (demonstrating how a `d20 + modifier` roll resolves uncertainty). |
| **04** | `#roles` | **Meet the Roles: Two Sides. One Shared Adventure** | Contrast the Dungeon Master and Player roles clearly | Dual-panel symmetrical comparison (`Dungeon Master` in Burnished Brass vs. `Player` in Verdigris/Clay), showing how one table connects both perspectives—mirroring the app's per-campaign role model. |
| **05** | `#elements` | **The Elements of D&D: Tools of Every Adventurer** | Introduce core D&D concepts without rules overload | Interactive 6-item codex selector (`Character Sheet`, `The Iconic D20`, `Classes & Species`, `Campaigns`, `Monsters`, `Combat & Initiative`) using real SRD 5.2.1 art cards (`species-*`, `class-*`, `monster-*`, `gear-*`). |
| **06** | `#companion` | **Introducing D&D Campaign Companion** | Bridge from D&D concept to our mobile app without pretending to be a VTT | Authentic FigCraft app showcase (`scr-p01-expanded-dark/light.png`, `scr-d01-mobile.png`), explicitly highlighting the **"Tabletop First"** philosophy (physical dice stay at the table; app organizes data & syncs state). |
| **07** | `#features` | **Everything Your Party Needs, In One Place** | Present verified Core MVP workflows clearly separated from Roadmap items | **Interactive Role Tabs (`Player Experience` ↔ `DM Experience`)** with animated tab indicator (`layoutId`), authentic `SCR-P01` / `SCR-D01` / `SCR-D02` screen previews, and an honest badge separating **Core MVP (`0.1.0-mvp`)** from **Planned Post-Release**. |
| **08** | `#value` | **How the Companion Helps: Less Time Managing** | Show concrete table-side pain points solved | Clean side-by-side unboxed ledger comparison (`Without the Companion` vs. `With the Companion`) focusing on centralized sheets, real-time HP/status sync, monster visibility control, and faster combat flow. |
| **09** | `#cta` | **Final CTA: Your Party Is Waiting** | Close the story with an honest, inspiring next step | Framed `OrnamentalCard` climax with `"Begin Your Adventure"` / `"Inspect the Project on GitHub"` + transparent `0.1.0-mvp` active-development status note + beginner FAQ drawer/accordion if needed. |
| **10** | `#footer` | **Footer & Attributions** | Identity, navigation, repo links, and mandatory open-source licenses | Compact editorial footer with section links, GitHub repository link, and verified `CC BY 4.0` (SRD 5.2.1), `CC BY 3.0` (Game-Icons.net), `CC0 1.0` (Kenney), and `SIL OFL 1.1` (Cinzel / Alegreya Sans) attributions. |

---

## 4. Responsive Architecture (`375px` → `1440px`)

- **Mobile (`375px`):** Single-column editorial flow, collapsible hamburger/sheet nav, stacked Player/DM role comparison, horizontal swipeable or accordion codex for `#elements`, vertical stacked showcase previews, `>= 48px` tap targets.
- **Tablet (`768px`):** 2-column grids for `#roles`, `#elements`, and `#value`; side-by-side feature breakdown + device preview in `#features`.
- **Laptop & Desktop (`1024px` – `1440px`):** `max-w-7xl` (`1280px`) editorial container, asymmetric 12-column hero composition, split interactive storytelling in `#how-it-works` and `#features`, generous vertical section cadence (`80px–120px` padding).
