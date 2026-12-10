# D&D Campaign Companion — Design System Extraction & Web Translation

**Source Authority:** `reference/DnD-Companion/docs/design/design.md` (`v0.4`), `docs/design/compose-handoff.md`, `docs/design/assets/ATTRIBUTIONS.md`, `app/src/main/java/com/dndcompanion/core/designsystem/{DndColor.kt, DndTheme.kt, DndTypography.kt, DndShapes.kt, DndComponents.kt}`, and FigCraft PNG exports under `docs/design/{system,global,player,dm}/`.

---

## 1. Visual Identity & Aesthetic Direction

- **Canonical Direction (`v0.4` — Fantasy Craft 9/10):**
  - **Dark Theme (Primary Tabletop Atmosphere):** **Warm Obsidian & Burnished Brass** — engineered for dimly lit evening game rooms without cold OLED blue-slate glare.
  - **Light Theme (Daylight Pairing):** **Illuminated Vellum & Bronze** — crisp bookplate-parchment surfaces designed as a first-class tonal pair (never auto-inverted).
- **Art & Atmospheric Style:** Hand-painted semi-realistic high-fantasy RPG sourcebook digital painting with subtle anime facial aesthetics and crisp expressive ink linework (`design.md` §3.6 & `ATTRIBUTIONS.md` §2).
- **Strict Visual Anti-Patterns (Must Avoid on Website):**
  - No generic SaaS dark slate (`#0F172A`) or electric purple/blue gradients.
  - No neon Tailwind greens/reds/ambers.
  - No heavy gacha/idle-RPG clutter (currencies, star ratings, red `!` notification dots, Combat Power counters).
  - No repetitive card-in-card bento grids wrapping every line of text; favor unboxed ledger rules and generous whitespace.
  - No pure chibi or pixel-art aesthetics.

---

## 2. Verified Color Tokens (`DndColor.kt` & `design.md` v0.4)

All pairs below are WCAG 2.2 AA/AAA verified in `design.md` §6.4.

### 2.1 Core Semantic Palette (CSS Custom Properties Mapping)

| Role | CSS Token | Dark (`Warm Obsidian & Burnished Brass`) | Light (`Illuminated Vellum & Bronze`) | Usage |
|---|---|---|---|---|
| **Background** | `--color-bg` | `#12100E` | `#F3ECE0` | Page canvas |
| **Surface** | `--color-surface` | `#1A1714` | `#FAF6EE` | Primary section surfaces, navbar, hero stage base |
| **Surface Container Low** | `--color-surface-low` | `#201C18` | `#F2EBD9` | Subtle alternating bands, side rails, footer |
| **Surface Container** | `--color-surface-container` | `#25201B` | `#EBE1CE` | Feature panels, device mockup frames, stat tiles |
| **Surface Container High** | `--color-surface-high` | `#2F2922` | `#E0D3BC` | Sticky headers, active tabs, elevated callouts |
| **On Surface / Text** | `--color-on-surface` | `#F2EAE0` | `#1E1812` | Primary headings, body copy, tabular numbers |
| **On Surface Variant** | `--color-on-surface-variant` | `#BDB2A3` | `#5C5245` | Secondary captions, metadata, inactive tabs |
| **Primary (Brass / Bronze)** | `--color-primary` | `#D4A853` | `#7A5412` | Primary CTAs, active tabs, brass borders, level badges |
| **On Primary** | `--color-on-primary` | `#1D1405` | `#FFFFFF` | Text/icons inside solid primary buttons |
| **Primary Container** | `--color-primary-container` | `#3D2E14` | `#F2DFB8` | Active pills, DM role tags, medallion fills |
| **On Primary Container** | `--color-on-primary-container` | `#F7DFA8` | `#332205` | Text/icons inside `primary-container` |
| **Secondary (Verdigris Jade)** | `--color-secondary` | `#68A88B` | `#1F6347` | Temp HP, live sync dot, magic/spell cues, focus rings |
| **On Secondary** | `--color-on-secondary` | `#072116` | `#FFFFFF` | Text/icons inside solid secondary |
| **Secondary Container** | `--color-secondary-container` | `#1B3529` | `#D2E8DC` | Live sync badge, shared-monster tag, cosmetic chip |
| **On Secondary Container** | `--color-on-secondary-container` | `#C3E8D5` | `#0B3624` | Text/icons inside `secondary-container` |
| **Tertiary (Parchment Clay)** | `--color-tertiary` | `#D9935B` | `#8F4A18` | Private Notes seal, DM custom effects, player-role emphasis |
| **On Tertiary** | `--color-on-tertiary` | `#241103` | `#FFFFFF` | Text/icons inside solid tertiary |
| **Tertiary Container** | `--color-tertiary-container` | `#422612` | `#F5DEC9` | Private Notes callout, custom effect chip |
| **On Tertiary Container** | `--color-on-tertiary-container` | `#FAD8BC` | `#3D1C04` | Text/icons inside `tertiary-container` |
| **Outline** | `--color-outline` | `#877764` | `#7A6D5D` | Interactive borders, input outlines, AC shield rim (`>=3:1`) |
| **Outline Variant** | `--color-outline-variant` | `#3D342A` | `#CEC1AA` | `1px` ledger hairlines, subtle section dividers |
| **Error / Critical** | `--color-error` | `#E67777` | `#9E2A2B` | `0 HP` / Dying states, error borders |
| **Error Container** | `--color-error-container` | `#591D1D` | `#F7D7D7` | Critical alerts, Death Saving Throws callout |
| **On Error Container** | `--color-on-error-container` | `#FAD6D6` | `#470909` | Text/icons inside `error-container` |

### 2.2 Extended Semantic Tokens (`DndExtendedColors` in `DndColor.kt`)
- **HP Thresholds:** Healthy `--color-hp-healthy` (`#5FA876` Dark / `#1D613B` Light), Bloodied `--color-hp-bloodied` (`#D6943A` / `#824906`), Critical `--color-hp-critical` (`#E67777` / `#9E2A2B`) — always paired with text/icon status labels, never color alone.
- **Info:** `--color-info` (`#73A2C7` / `#2B5B84`), `--color-info-container` (`#1E2C3A` / `#DCE8F2`).
- **Alcove Backdrop:** `--color-alcove` (`#171411` Dark / `#E5DCC7` Light) — recessed backdrop behind character & dice showcases.
- **Bevel Specular:** `--color-bevel-specular` (`rgba(255, 243, 209, 0.35)`) — `1px` top specular highlight on primary brass/bronze bevel CTAs (`BevelPrimaryButton`).

---

## 3. Typography (`DndTypography.kt` & `design.md` §7)

Only **two SIL OFL 1.1 font families** are used across the entire product:
1. **`Cinzel`** (SemiBold `600`, plus optional Bold `700` on web hero): Monumental engraved small-caps/uppercase serif.
   - **Strict Guardrail (`design.md` §7.2):** Reserve `Cinzel` strictly for the hero headline, major section/chapter headings, and character display names. **Never** use `Cinzel` for body copy, dense lists, navigation menus, or stat numbers.
2. **`Alegreya Sans`** (`400` Regular, `500` Medium, `700` Bold): Humanist sans-serif used across all body text, navigation, UI labels, buttons, and statistical numerals.
   - **Mandatory OpenType Settings:** Apply `font-variant-numeric: tabular-nums lining-nums` (`font-feature-settings: "tnum", "lnum"`) to all HP, AC, Initiative, Level, and step numbers.

### Web Type Scale Translation (preserving app proportions)
- **Hero Display (`Cinzel` 600):** `clamp(2.25rem, 4.5vw, 3.75rem)`, `line-height: 1.12`, `letter-spacing: 0.03em`
- **Section Heading (`Cinzel` 600):** `clamp(1.625rem, 3vw, 2.5rem)`, `line-height: 1.18`, `letter-spacing: 0.02em`
- **Subheading / Card Title (`Alegreya Sans` 700):** `1.25rem–1.5rem`, `line-height: 1.3`
- **Eyebrow / Ledger Header (`Alegreya Sans` 700, uppercase):** `0.8125rem` (`13px`), `letter-spacing: 0.08em`
- **Body (`Alegreya Sans` 400):** `1rem–1.125rem` (`16–18px`), `line-height: 1.55`, prose max-width `65ch`
- **UI Label / Chip (`Alegreya Sans` 500/700):** `0.75rem–0.875rem` (`12–14px`, minimum `12px` floor on web)

---

## 4. Component Grammar, Borders & Ornate Restraint

Extracted directly from `DndComponents.kt`, `DndShapes.kt`, and `components-v0.4-figcraft.png`:
- **Shape Scale (`DndShapes.kt`):** `4px` (progress tracks), `8px` (buttons, stat tiles, chips, list rows), `12px` (feature/campaign/monster cards), `16px` (stage frames, modal sheets), `9999px` (status pills, role badges). Avoid overly bubbly `24px–32px` SaaS cards.
- **Primary Button (`BevelPrimaryButton`):** Filled `--color-primary` (`#D4A853` Dark / `#7A5412` Light), `8px` radius, `>= 48px` touch height, with a crisp `1px` top inner specular edge (`#FFF3D1` at 35% opacity) for forged-brass tactility.
- **Secondary / Outlined Action:** Transparent or `--color-surface-container`, `1px` `--color-outline` border, `>= 48px` height.
- **Ornamental Containers (`OrnamentalCard`) & Dividers (`OrnamentalDivider`):**
  - Thin `1px–1.25px` brass/bronze borders paired with delicate corner brackets/finials reserved strictly for **high-hierarchy focal blocks** (Hero showcase, Companion showcase frame, Final CTA).
  - Symmetrical brass/bronze scroll dividers (`ui-chrome/ui_divider_sym_scroll_{brass,bronze}.png` or crisp SVG equivalent) used sparingly between major narrative chapters.
- **Unboxed Ledger Rows:** Secondary metrics (e.g., Initiative · Speed · Proficiency, FAQ rows, feature breakdowns) use clean `1px` `--color-outline-variant` horizontal rules rather than nested boxes.
- **Elevation Philosophy:** Use tonal surface stepping (`bg` → `surface` → `surface-container` → `surface-high`) rather than heavy drop shadows.
- **Interactive States:** Hover (`8%` tint), Focus (`2px` `--color-secondary` Verdigris Jade focus ring + `2px` offset), Pressed (`12%` tint).

---

## 5. Iconography, Audio & Visual Assets Available in Reference Repo

All assets below exist under `reference/DnD-Companion/docs/design/` and `app/src/main/res/`, with verified provenance in `docs/design/assets/ATTRIBUTIONS.md`:

| Asset Family | Source & License | Count / Details | Recommended Website Use |
|---|---|---|---|
| **App Screen Renders (FigCraft PNGs)** | Project original (`docs/design/{global,player,dm,system}/`) | `scr-p01` (dark/light, mobile/expanded), `scr-p02`–`p04`, `scr-d01`–`d05`, `scr-g01`–`g08`, `components-v0.4-figcraft.png` | **Primary authentic product visuals** in the Companion Showcase & Interactive Player/DM Features section (zero fake mockups). |
| **Bespoke RPG Character & Monster Art** | Project bespoke (`docs/design/assets/generated/`) | `44` painterly JPGs: `21` SRD 5.2.1 Species (9) & Class (12) `896×1200` portrait cards, `3` full-body heroes (`Lyra`, `Bram`, `Kaelith`), `7` bust portraits, `8` painted gear icons, `5` monster tokens (`Goblin`, `Dire Wolf`, `Vampire Spawn`, `Skeleton Warrior`, `Owlbear`) | Hero party composition, "What is D&D?" character archetype examples, "Tools of Every Adventurer" cards, and interactive Character/Monster previews. |
| **Atmospheric Stage & Scene Banners** | Project composites + Kenney (`docs/design/assets/ui-chrome/` & `res/drawable-nodpi/scene_banner_*`) | Sanctuary/campaign banners, woodland/arcane/citadel stage backdrops, `11` location scene banners, `seal-d20-{brass,bronze}.png`, `crest-shield-{brass,bronze}.png`, `texture-{obsidian,vellum}-grain.png` | Subtle hero backdrop atmosphere, chapter transitions, and D20/shield heraldic emblems (using subtle grain at low opacity without hurting text contrast). |
| **Kenney Fantasy UI Borders & Dividers** | Kenney (`CC0 1.0`) tinted to `#D4A853` & `#7A5412` | `71` UI chrome sprites | Corner ornaments & section dividers. |
| **Game-Icons.net RPG SVGs** | Game-Icons.net (`CC BY 3.0` — requires attribution) | `113` SVGs (weapons, armor, shields, 15 conditions, dice, spells, DM crown, padlocks) | D&D tools, conditions, and role icons (paired with Lucide UI icons for standard navigation/controls). |
| **SRD 5.2.1 Rules Data** | Wizards of the Coast (`CC BY 4.0` — requires attribution) | `25` JSON files (`9` species, `12` classes, `4` backgrounds, `15` conditions, `341` monsters, `339` spells, `182` equipment) | Accurate beginner-friendly examples (e.g., Species/Classes/Conditions) without misrepresenting D&D 2024 rules. |

**Mandatory Attribution Requirement for Website Footer / Credits Modal:**
1. D&D SRD 5.2.1 (`CC BY 4.0`, Wizards of the Coast LLC, `https://www.dndbeyond.com/srd`).
2. Game-Icons.net contributors (`CC BY 3.0`: Lorc, Delapouite, Sbed, Willdabeast, Skoll, Lucasms, Faithtoken, Badges, DarkZaitzev).
3. Kenney Fantasy UI Borders / Audio (`CC0 1.0`).
4. Fonts `Cinzel` and `Alegreya Sans` (`SIL Open Font License 1.1`).

---

## 6. Responsive & Accessibility Contract (Web Translation)

Informed by `design.md` §12, `compose-handoff.md` §1–2, and **UI/UX Pro Max** guidelines (`reduced motion`, `focus not obscured`, `contrast readability`):
- **First-Class Theme Switcher:** Default to **Warm Obsidian & Burnished Brass (Dark)** (matching tabletop immersion), with an accessible **Illuminated Vellum & Bronze (Light)** toggle persisted in `localStorage` and respecting `prefers-color-scheme`.
- **Breakpoints:** Tested cleanly across `375px` (mobile), `768px` (tablet), `1024px` (small laptop), and `1440px` (desktop).
- **Touch & Focus:** Minimum `44px–48px` interactive targets; `2px` `--color-secondary` focus ring with `scroll-margin-top` for sticky nav (`focus-not-obscured`).
- **Reduced Motion:** Honor `@media (prefers-reduced-motion: reduce)` and Motion's `<MotionConfig reducedMotion="user">`; disable hero parallax and scroll-scrubbing under reduced motion, rendering static final states cleanly.
