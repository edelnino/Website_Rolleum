# Website Content Strategy — D&D Campaign Companion

**Source Authority:** Grounded in `reference/DnD-Companion/docs/product/product-blueprint.md`, `approved-decisions.md`, `mvp-requirements.md`, and `docs/data/srd-5.2.1/` (`CC BY 4.0`).

---

## 1. Voice, Tone & Beginner Accessibility Rules

- **Voice:** Warm, welcoming, grounded high-fantasy storyteller—never intimidating rulebook jargon, never corporate SaaS buzzwords, and never hyperactive mobile-gacha hype.
- **Beginner-First Rule:** Assume the visitor has **never** played a tabletop RPG. Explain terms like *Dungeon Master*, *Character Sheet*, *D20*, *HP*, *AC*, and *Initiative* through everyday metaphors and short visual steps.
- **Honesty & Accuracy Guardrails:**
  - Never invent download links, App Store / Play Store badges, user counts, testimonials, or fake release dates.
  - State transparently that **D&D Campaign Companion** is an Android companion app currently in active MVP development (`0.1.0-mvp`).
  - Never misrepresent D&D 5e (2024 / SRD 5.2.1) mechanics or imply the app is a Virtual Tabletop (VTT), voice/video platform, or AI Co-DM.

---

## 2. Open Content Decisions Requiring Owner Confirmation

Before writing final UI copy in Phase 7, confirm two items observed across project prompts vs. repository files:
1. **Primary Website Language:** The Android repo UI (`strings.xml`, FigCraft screens) and Phase 4 website spec are in **English**, while `product-blueprint.md` / `mvp-requirements.md` and an earlier prompt use **Indonesian**.
   - *Recommendation:* Confirm whether the website should launch in **English** (matching the app UI & Phase 4 headlines like *"YOUR STORY BEGINS WITH A SINGLE ROLL."*) or **Indonesian** (matching beginner audience outreach), or include an EN/ID toggle.
2. **Public Product Name:** The repository (`README.md`, `strings.xml`, `design.md`, `AuthScreen.kt`) consistently uses **`D&D Campaign Companion`**, whereas an earlier standalone prompt mentioned **`Rolleum`**.
   - *Recommendation:* Keep **`D&D Campaign Companion`** to maintain 1:1 visual and naming parity with the Android app unless officially renamed in the repo.

---

## 3. Section-by-Section Content & Visual Plan

### Section 01 — Hero (`#hero`)
- **Eyebrow:** `In-Person Tabletop Companion · D&D 5e (2024 Rules)`
- **Headline (`Cinzel`):** `"YOUR STORY BEGINS WITH A SINGLE ROLL."`
- **Supporting Copy:** `"Gather your party, create your hero, and step into a world where every decision shapes your adventure."`
- **CTAs:**
  - Primary (`BevelPrimaryButton`): `"Discover D&D"` → `#what-is-dnd`
  - Secondary (Outlined Brass): `"Meet Your Companion"` → `#companion`
- **Visual Assets:** Layered high-fantasy composition using `stage-hero-lyra-{dark,vellum}.png` (or `hero-lyra-fullbody.jpg`, `hero-bram-fullbody.jpg`, `hero-kaelith-fullbody.jpg`) over `banner-sanctuary-{dark,vellum}.png` with subtle atmospheric vignette and brass corner finials.

### Section 02 — What Is D&D? (`#what-is-dnd`)
- **Headline (`Cinzel`):** `"MORE THAN A GAME. A WORLD OF POSSIBILITIES."`
- **Beginner Narrative (3 concise beats, max 2–3 sentences each):**
  - *Shared Storytelling:* D&D is a tabletop role-playing game played with friends—either around a table or together in person—where you create a hero and live through an unfolding story.
  - *Freedom of Choice:* Unlike video games with preset dialogue trees, you can try almost anything your imagination suggests.
  - *No Acting Degree Required:* You don't need funny voices, memorized rules, or expensive miniatures—just curiosity, friends, and a set of dice.
- **Visual Support:** Painterly portrait cards (`avatar-lyra-bust.jpg`, `avatar-bram-bust.jpg`, `avatar-seraphina-bust.jpg`) illustrating ordinary friends stepping into heroic roles.

### Section 03 — How Does It Work? (`#how-it-works`)
- **Headline (`Cinzel`):** `"EVERY ADVENTURE HAS A STORY."`
- **5-Step Storytelling Sequence:**
  1. **Create Your Character:** Choose a species, class, background, and abilities to shape who your hero is.
  2. **Enter the Adventure:** The Dungeon Master describes the tavern, forest, or dungeon—and the challenges waiting inside.
  3. **Make Your Choices:** Players say what their characters attempt—persuade a guard, search a ruined shrine, or draw a blade.
  4. **Roll the Dice:** When an action has risk or uncertainty, rolling a 20-sided die (D20) plus your hero's skill bonus decides what happens.
  5. **Experience the Story:** Successes, twists, and narrow escapes ripple forward into the next session.
- **Interactive Element:** A lightweight **Beginner D20 Outcome Simulator** (e.g., *"Try crossing the crumbling rope bridge — DEX +3 vs DC 12"*): visitors click to roll a visual D20 and immediately see how `Roll + Modifier` compares to a Difficulty Class, reinforcing how simple the core D&D loop is. *(Purely educational web interaction—distinct from the app's Initiative/Dice workflows.)*

### Section 04 — Meet the Roles (`#roles`)
- **Headline (`Cinzel`):** `"TWO SIDES. ONE SHARED ADVENTURE."`
- **Dungeon Master Panel:**
  - *Identity:* The storyteller, world builder, and impartial referee.
  - *Responsibilities:* Prepares the adventure, voices NPCs and monsters, describes environments, runs encounters, and rules on uncertain outcomes.
- **Player Panel:**
  - *Identity:* The adventurer bringing one hero's choices to life.
  - *Responsibilities:* Creates a character, decides how they act, explores the world, cooperates with the party, and fights alongside allies.
- **Bridge Callout (Grounded in Decision 1):** *"And you aren't locked into one seat forever—in D&D Campaign Companion, a single account lets you be the DM at Friday's table and a Player in Sunday's campaign."*

### Section 05 — The Elements of D&D (`#elements`)
- **Headline (`Cinzel`):** `"THE TOOLS OF EVERY ADVENTURER."`
- **6 Interactive Elements (Plain-Language Explanations):**
  1. **Character Sheet:** Your hero's stats, health, gear, and abilities in one place.
  2. **The Iconic D20 (and Polyhedral Dice):** The 20-sided die that drives attacks, saves, and risky checks, joined by d4–d12 for damage and healing.
  3. **Species & Classes:** *9 SRD Species* (Elf, Dwarf, Tiefling, Dragonborn, etc.) & *12 Classes* (Fighter, Wizard, Cleric, Rogue, etc.)—displayed using real `species-*-card.jpg` & `class-*-card.jpg` artwork.
  4. **Campaigns:** Multi-session storylines where heroes grow across weeks or months.
  5. **Monsters:** Creatures controlled by the DM—illustrated with `monster-goblin.jpg`, `monster-owlbear.jpg`, `monster-dire-wolf.jpg`.
  6. **Combat & Initiative:** Turn-based action order so every player gets a clear moment to act when battle breaks out.

### Section 06 — Introducing Our Companion (`#companion`)
- **Headline (`Cinzel`):** `"THE ADVENTURE IS YOURS. THE MANAGEMENT IS OURS."`
- **Supporting Copy:** `"Meet D&D Campaign Companion, an Android application in active development designed to connect Dungeon Masters and Players while keeping your tabletop adventure organized."`
- **Tabletop-First Philosophy Pillars:**
  - Physical dice and face-to-face conversation stay front and center.
  - No VTT battlemaps, token grids, or voice/video replacement.
  - Real-time table sync (`Supabase Realtime`) keeps everyone aligned on HP, turns, and conditions without shouting across the table.
- **Visual Direction:** Showcase authentic FigCraft renders (`scr-p01-expanded-dark.png` / `scr-p01-expanded-light.png` adapting to the website's active Dark/Light theme!).

### Section 07 — Features (`#features`)
- **Headline (`Cinzel`):** `"EVERYTHING YOUR PARTY NEEDS, IN ONE PLACE."`
- **Interactive Role Switcher (`Player Experience` | `DM Experience`):**
  - **Player Experience Tab (Grounded in `FR-01`–`FR-05`, `SCR-P01`–`P04`):**
    - Reusable **Global Character Library** isolated per campaign (`CharacterProfile` vs. `CampaignCharacterState`).
    - **Guided SRD 5.2.1 Character Wizard** (9 Species, 12 Classes, 4 Backgrounds, draft saving).
    - **2.5D Hero Showcase + Traditional D&D 2024 Sheet** synced to the exact same live data.
    - **Live Vitals & Gear:** Current/Temp HP, AC, Death Saving Throws (at 0 HP), Standard/Custom/Cosmetic conditions, and basic campaign equipment.
    - **Strictly Private Character Notes:** Author-only categorized journal protected by backend RLS—never visible to the DM.
    - **Combat & Initiative:** View turn order, DM-shared monster info, and submit digital `d20 + mod` or physical dice initiative rolls.
  - **DM Experience Tab (Grounded in `FR-02`, `FR-06`–`FR-10`, `SCR-D01`–`D05`):**
    - **Campaign Rooms & Simple Sessions:** Invite-only rooms with reusable invite codes, Active/Archived lifecycle, Start/End Session, and 11 selectable scene banners.
    - **DM Control Center:** At-a-glance party HP, AC, conditions, Death Saves, and manual Level updates.
    - **Rapid HP & Status Effect Controls:** Adjust HP/Temp HP and apply Standard D&D 2024 Conditions, Custom Effects, or Cosmetic Effects with round/turn duration tracking.
    - **Monster Management with Per-Field Visibility:** Full DM statblocks and isolated encounter instances—reveal Name, Health Tier, Exact HP, AC, Abilities, or Weaknesses selectively to Players.
    - **Initiative Tracker:** Mixed digital/physical rolls, instant Player sync, manual tie-breaking, and turn/round advancement.
  - **Honest Roadmap Note:** Clearly distinguish **Core MVP (`0.1.0-mvp`)** from planned **Post-Release** expansions (Full Campaign Roll History, Hybrid Inventory DM approval, XP/Milestone & Short/Long Rest recovery, Campaign Reference Maps, Quests, NPCs, Lore/Timeline, and Campaign Chat).

### Section 08 — How the Companion Helps (`#value`)
- **Headline (`Cinzel`):** `"LESS TIME MANAGING. MORE TIME ADVENTURING."`
- **Clean Unboxed Comparison:**
  - *Without the Companion:* Scattered paper sheets, erasing HP every turn, losing track of poisoned/prone durations, asking the DM what is happening, and accidentally spoiling monster stats.
  - *With the Companion:* One shared campaign space, live-synced HP & Death Saves, clean initiative order, per-field monster secrets, and reusable characters across tables.

### Section 09 — Final CTA (`#cta`)
- **Headline (`Cinzel`):** `"YOUR PARTY IS WAITING."`
- **Supporting Copy:** `"Every legendary adventure starts with a group of friends and a story waiting to unfold. D&D Campaign Companion is currently in active MVP development for Android."`
- **CTAs (Honest, Non-Fake-Download):**
  - Primary: `"Review MVP Features"` / `"Explore the Android Architecture on GitHub"` (linking to `https://github.com/Arthursakaa/DnD-Companion`)
  - Secondary: `"Revisit How D&D Works"` (`#how-it-works`)
- *(Optional compact Beginner FAQ accordion right above Final CTA if helpful for common beginner myths—included cleanly in `implementation-plan.md` so visitors have zero lingering confusion.)*

### Section 10 — Footer (`#footer`)
- Product name, section anchor links, GitHub repo link (`https://github.com/Arthursakaa/DnD-Companion`), transparent `0.1.0-mvp (In Development)` status badge, and full open-source attributions (`SRD 5.2.1 CC BY 4.0`, `Game-Icons.net CC BY 3.0`, `Kenney CC0 1.0`, `Cinzel & Alegreya Sans SIL OFL 1.1`).
