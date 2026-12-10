# Website Implementation Plan — D&D Campaign Companion

**Target Directory:** `./website/` (strictly isolated from `./reference/DnD-Companion/`).
**Validated Toolchain:** React + TypeScript + Vite + Tailwind CSS + `motion` (`15.0.2` installed) + `lucide-react` + UI/UX Pro Max guidance + selective `21st.dev` component references (2 of 2 daily free fetches currently untouched).

---

## 1. Tech Stack & Scaffolding Plan (`./website/`)

1. **Framework:** React 19 + TypeScript + Vite (`vite` + `@vitejs/plugin-react`), keeping builds fast and zero-SSR-overhead for a static/editorial product showcase.
2. **Styling & Tokens:** Tailwind CSS v4 (`@tailwindcss/vite`) configured with semantic CSS variables matching `docs/design-system.md` (`[data-theme="dark"]` Warm Obsidian & Burnished Brass default + `[data-theme="light"]` Illuminated Vellum & Bronze).
3. **Typography:** Self-hosted or Google Fonts `Cinzel` (`600`, `700`) and `Alegreya Sans` (`400`, `500`, `700`) with `font-feature-settings: "tnum", "lnum"` utility class `.tabular-stats`.
4. **Animation (`motion/react`):**
   - Wrap app root in `<MotionConfig reducedMotion="user">` so OS `prefers-reduced-motion` disables non-essential motion automatically.
   - Use **Motion** for:
     - Staggered hero entrance & subtle scroll-linked parallax on background hero banner (`useScroll` + `useTransform`, guarded by `useReducedMotion()`).
     - Viewport-triggered editorial chapter reveals (`whileInView`, `viewport={{ once: true, amount: 0.2 }}`).
     - Animated `layoutId` active pill/underline inside `#features` (`Player Experience` ↔ `DM Experience`) and `#elements` selector tabs.
     - Interactive D20 beginner roll micro-interaction in `#how-it-works`.
     - Accessible accordion/FAQ expand transitions (`AnimatePresence`).
5. **Selective `21st.dev` Usage (Max 2 Free Fetches/Day):**
   - Already located via free metadata search:
     - `Editorial Hero` / `Editorial Collage Hero` (`hero-05` / `hero-04`) for asymmetric editorial layout inspiration.
     - `Accessible Accordion` (`id 23530` or `id 29230`) for keyboard-accessible FAQ/details if needed.
   - Only fetch a component (`get_component`) during implementation if its interaction logic saves meaningful effort; restyle 100% into Warm Obsidian & Burnished Brass / Illuminated Vellum & Bronze tokens.

---

## 2. Asset Curation & Copy Plan (`./website/public/assets/`)

Copy **only** the curated visual assets needed by the website from `./reference/DnD-Companion/` into `./website/public/assets/` (never modifying the reference folder):
- **Hero & Atmosphere:** `stage-hero-lyra-dark.png`, `stage-hero-lyra-vellum.png`, `hero-lyra-fullbody.jpg`, `hero-bram-fullbody.jpg`, `hero-kaelith-fullbody.jpg`, `banner-sanctuary-dark.png`, `banner-sanctuary-vellum.png`, `seal-d20-brass.png`, `seal-d20-bronze.png`.
- **Beginner / Archetype Portraits & Monsters:** `avatar-lyra-bust.jpg`, `avatar-bram-bust.jpg`, `avatar-seraphina-bust.jpg`, `species-elf-card.jpg`, `species-dragonborn-card.jpg`, `species-tiefling-card.jpg`, `class-fighter-card.jpg`, `class-wizard-card.jpg`, `class-cleric-card.jpg`, `monster-goblin.jpg`, `monster-owlbear.jpg`, `monster-dire-wolf.jpg`, `gear-longbow.jpg`, `gear-heater-shield.jpg`, `gear-spellbook.jpg`.
- **Authentic App Mockups (FigCraft Exports):** `scr-p01-expanded-dark.png`, `scr-p01-expanded-light.png`, `scr-p01-mobile-dark.png`, `scr-d01-mobile.png`, `scr-d02-mobile.png`, `scr-g01-g02-expanded.png`.
- **UI Chrome Ornaments:** `ui-divider-sym-scroll-brass.png`, `ui-divider-sym-scroll-bronze.png`, plus corner brackets (`ui-corner-002-*-brass/bronze.png`) or crisp inline SVGs.
- **License Compliance:** Include full attribution in the website footer matching `docs/design/assets/ATTRIBUTIONS.md`.

---

## 3. Proposed File Structure Inside `./website/`

```text
website/
├── docs/                              # Existing reverse-engineering & planning docs (6 files)
├── public/
│   └── assets/
│       ├── art/                       # Curated painterly RPG portraits, heroes, monsters, gear
│       ├── mockups/                   # Authentic FigCraft app screenshots (Dark & Light)
│       └── chrome/                    # Brass/bronze dividers, seals, subtle grain textures
├── index.html                         # SEO metadata, Google Fonts (Cinzel & Alegreya Sans), title
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx                        # <MotionConfig reducedMotion="user"> + ThemeProvider + Sections
    ├── styles/
    │   └── tokens.css                 # Canonical v0.4 Dark & Light CSS variables + typography utils
    ├── data/
    │   ├── dndContent.ts              # Beginner D&D copy, 5-step flow, 6 elements, FAQ
    │   └── companionFeatures.ts       # Verified Core MVP Player/DM workflows + Roadmap distinctions
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.tsx             # Sticky brass-trimmed header + mobile drawer + ThemeToggle
    │   │   └── Footer.tsx             # Navigation, GitHub link, MVP status, CC BY / OFL credits
    │   ├── ui/
    │   │   ├── BevelButton.tsx        # Web translation of BevelPrimaryButton & OutlinedButton
    │   │   ├── OrnamentalFrame.tsx    # Brass/bronze corner brackets & symmetrical divider
    │   │   ├── ThemeToggle.tsx        # Warm Obsidian <-> Illuminated Vellum switcher
    │   │   └── InteractiveD20.tsx     # Beginner-friendly D20 roll + modifier explainer
    │   └── sections/
    │       ├── HeroSection.tsx        # Section 01
    │       ├── WhatIsDndSection.tsx   # Section 02
    │       ├── HowItWorksSection.tsx  # Section 03 (5 steps + InteractiveD20)
    │       ├── RolesSection.tsx       # Section 04 (DM vs Player + shared account model)
    │       ├── ElementsSection.tsx    # Section 05 (6-tab interactive adventurer's toolkit)
    │       ├── CompanionSection.tsx   # Section 06 (Tabletop-first philosophy + app preview)
    │       ├── FeaturesSection.tsx    # Section 07 (Player/DM tabs + Core MVP vs Roadmap)
    │       ├── ComparisonSection.tsx  # Section 08 (Without vs With Companion + Beginner FAQ)
    │       └── FinalCtaSection.tsx    # Section 09 (Honest MVP CTA + GitHub link)
```

---

## 4. Implementation & Quality Verification Phases

1. **Phase A — Scaffold & Design Tokens:** Initialize Vite + React + TypeScript + Tailwind inside `website/`, copy curated assets from `reference/DnD-Companion/`, implement `tokens.css` (`v0.4` Dark & Light tokens), fonts, and base UI primitives (`BevelButton`, `OrnamentalFrame`, `Navbar`, `Footer`).
2. **Phase B — Beginner D&D Storytelling Sections (`01`–`05`):** Build Hero (with subtle reduced-motion-safe parallax), What Is D&D, How It Works + `InteractiveD20`, Meet the Roles, and Elements of D&D.
3. **Phase C — Companion Product Showcase (`06`–`09`):** Build Companion Intro with theme-matched FigCraft renders, Interactive Player/DM Features tabs, Comparison + Beginner FAQ, and Final CTA.
4. **Phase D — Accessibility, UI/UX Pro Max Audit & Build Verification:**
   - Run `npm run build` and `tsc --noEmit` to verify zero TypeScript/bundle errors.
   - Run local dev server + browser inspection across `375px`, `768px`, `1024px`, and `1440px` viewports in both **Warm Obsidian (Dark)** and **Illuminated Vellum (Light)** modes.
   - Verify keyboard navigation (`Tab`, `Enter`, `Space`, arrow keys on tabs), visible `:focus-visible` `2px` Verdigris Jade outlines, `prefers-reduced-motion` fallback, image loading (`naturalWidth > 0`), and zero console errors.
   - Run `21st review` if applicable for static UI checks.
