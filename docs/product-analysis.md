# D&D Campaign Companion — Product Analysis

**Source Authority:** Reverse-engineered from `./reference/DnD-Companion/` (read-only reference).
**Primary Verified Sources:** `README.md`, `AGENTS.md`, `docs/product/approved-decisions.md`, `docs/product/product-blueprint.md`, `docs/product/mvp-requirements.md`, `docs/ux/information-architecture.md`, `docs/ux/screen-inventory.md`, `docs/architecture/technical-architecture.md`, `app/src/main/java/com/dndcompanion/**`, `app/src/main/res/values/strings.xml`, `supabase/migrations/0001..0004.sql`.

---

## 1. Verified Repository State & Critical Discrepancy Note

> **Important Verification Finding (Docs vs. Code):**
> - `README.md` (§11) and `docs/architecture/technical-architecture.md` still state that *"Application implementation (Android Gradle project scaffolding and Supabase PostgreSQL/RLS execution) has not started yet."*
> - **However**, direct inspection of `./reference/DnD-Companion/` confirms that Android + Supabase implementation **is actively underway in the repository**:
>   - `app/build.gradle.kts` configures Android `compileSdk = 37.1`, `minSdk = 26`, `targetSdk = 36`, `versionName = "0.1.0-mvp"`, Jetpack Compose + Material 3 + Navigation 3 + Supabase Kotlin SDK (`auth-kt`, `postgrest-kt`, `realtime-kt`) + Ktor OkHttp + DataStore + Coil 3.
>   - `app/src/main/java/com/dndcompanion/` contains implemented screens (`AuthScreen`, `CampaignHomeScreen`, `CharacterLibraryScreen`, `CharacterWizardScreen`, `CharacterDetailScreen`, `CharacterPickerScreen`, `PlayerCampaignShell`, `PlayerShowcaseScreen`, `PlayerCombatScreen`, `DmCampaignShell`, `DmControlScreen`, `DmModals`, `SettingsDialog`), repositories (`AuthRepository`, `CampaignRepository`, `CharacterRepository`, `PlayerCampaignRepository`, `DmCampaignRepository`), `Dnd2024RulesEngine`, `SrdCatalogLoader`, custom renderers (`Hero25DStageView`, `Hero2DAvatarPortrait`, `ThreeD20RollerView`), and `DndSoundManager`.
>   - `supabase/migrations/` contains 4 SQL migration scripts (`0001_core_mvp_schema.sql` through `0004_seed_srd_5_2_1_monsters.sql`) and `supabase/tests/rls_negative_tests.sql`.
>   - `app/src/main/java/com/dndcompanion/app/MainActivity.kt` explicitly supports a **UI Preview / Demo Mode** (`previewWithoutBackend`) when `local.properties` Supabase credentials are not configured, and `AuthRepository` / `CampaignRepository` gate live operations behind `SupabaseClientProvider.isConfigured`.
>
> **Website Positioning Consequence:** The website must **never** fabricate Play Store download links, claim production release status, or invent live backend telemetry. It should present **D&D Campaign Companion** honestly as an Android companion application currently in active MVP development (`0.1.0-mvp`), showcasing only verified Core MVP capabilities and authentic in-app visuals.

---

## 2. Product Identity & Purpose

- **Official Application Name:** **D&D Campaign Companion** (`app/src/main/res/values/strings.xml`: `app_name = "D&D Campaign Companion"`). *(Note: An earlier standalone prompt mentioned "Rolleum", which does not appear anywhere in the reference repository; requires owner confirmation if a rename is desired.)*
- **Category & Platform:** Android-first native mobile companion (`Kotlin`, `Jetpack Compose`, `Material 3`, `Supabase` backend).
- **Ruleset Baseline:** **D&D 5th Edition (2024 ruleset)** grounded in the official **SRD 5.2.1 (`CC BY 4.0`)** bundled JSON dataset (`app/src/main/assets/srd/` and `docs/data/srd-5.2.1/`).
- **Core Purpose:** Support **in-person, face-to-face tabletop Dungeons & Dragons sessions** by centralizing campaign coordination, reusable character sheets, and real-time combat tracking—**without** replacing the Dungeon Master, physical dice, table conversation, or tabletop imagination.
- **Explicit Non-Goals (Guardrails from `AGENTS.md` §5 & `approved-decisions.md`):**
  - Not a full Virtual Tabletop (no tactical grid battlemaps, token movement, or voice/video chat).
  - Not an idle RPG game (no gacha currencies, combat power counters, or auto-play mechanics).
  - Not an automated AI Co-DM in MVP (AI features remain long-term future scope).
  - Online-first synchronization (`Supabase Realtime`), not full offline-first conflict-resolving sync.

---

## 3. Target Audience & Per-Campaign Role Model

Per **Decision 1** (`approved-decisions.md`), **DM** and **Player** are **per-campaign membership roles**, not global account types. Every user signs into one unified account (`SCR-G01` → `SCR-G02 Unified Home / Campaign List`) and can serve as **DM** in one campaign and **Player** in another.

### 3.1 Dungeon Master (DM)
- **Role in D&D:** Storyteller, world facilitator, referee, and controller of NPCs, monsters, and encounters.
- **Core Problems Solved by App:**
  - Tracking party HP, Temp HP, Death Saving Throws, and expiring status effects across 4–6 players without losing pace.
  - Managing monster statblocks and encounter HP while hiding unrevealed monster info from players.
  - Sorting initiative ties and advancing rounds smoothly at the table.
- **App Experience Focus (`SCR-D01`–`SCR-D05`):** Tactical Warm Obsidian console prioritizing high scan clarity, fast `>=48dp` combat actions, session start/end, permanent invite code management, party overview, and per-field monster visibility toggles.

### 3.2 Player
- **Role in D&D:** Creator and controller of an adventurer who explores the world, makes choices, rolls dice, and collaborates with the party.
- **Core Problems Solved by App:**
  - Replacing scattered paper sheets and static PDFs with an engaging, readable hero dashboard + full D&D 2024 traditional sheet backed by the same data.
  - Seeing real-time HP, Temp HP, Death Saves, active conditions, and DM-shared monster status without interrupting the DM to ask *"What's my HP again?"*
  - Reusing a character across multiple campaigns without cross-campaign HP/inventory contamination.
  - Keeping strictly private character notes hidden from everyone, including the DM.
- **App Experience Focus (`SCR-P01`–`SCR-P04`, `SCR-G05`–`SCR-G07`):** Expressive RPG Hero Sanctuary Showcase (`9/10` Fantasy Craft) paired with unboxed tabular stats, traditional D&D 2024 sheet drill-down, live combat/initiative view, and author-only Private Journal (`Notes`).

---

## 4. Core Domain Architecture & User Workflows

### 4.1 Strict Separation of Character Profile vs. Campaign Character State
Verified in `DomainModels.kt`, `CharacterRepository.kt`, `PlayerCampaignRepository.kt`, and `0001_core_mvp_schema.sql`:
1. **`CharacterProfile` (`public.character_profiles`):** Global, reusable hero identity owned exclusively by the Player (`name`, `species`, `subspecies`, `background`, `class_name`, `base_level`, ability scores, proficiencies, base combat stats, base equipment, spells, avatar appearance, draft/archive flags). The DM has **zero** `INSERT`/`UPDATE`/`DELETE` rights on a Player's global profile.
2. **`CampaignCharacterState` (`public.campaign_character_states`):** Isolated per-campaign runtime state (`current_hp`, `max_hp`, `temp_hp`, `campaign_level`, `death_save_successes`, `death_save_failures`, `basic_inventory`, `extra_visibility`). Updating HP in Campaign A never alters the character in Campaign B.
3. **`PrivateCharacterNote` (`public.campaign_character_private_notes`):** Stored in a dedicated isolated PostgreSQL table with RLS restricting `SELECT`/`INSERT`/`UPDATE`/`DELETE` strictly to `(select auth.uid()) = author_user_id`—mathematically unreadable by the DM.

### 4.2 End-to-End Tabletop Workflows

#### Global Onboarding & Room Flow (`SCR-G01` – `SCR-G08`, `SCR-C01`)
1. **Authenticate (`SCR-G01`):** Register or sign in via Supabase Auth (or enter UI Preview Mode when backend is unconfigured).
2. **Unified Home (`SCR-G02`):** View all Active & Archived campaigns with per-campaign `DM` / `Player` role badges, `Session Live` indicators, and quick actions for **Create Campaign**, **Join via Invite Code**, and **Character Library**.
3. **Create Room (`SCR-G03`):** DM creates an invite-only campaign, gets a random permanent reusable invite code, and enters `SCR-D01`.
4. **Join Room (`SCR-G04`) & Pick Character (`SCR-C01`):** Player enters an invite code (validated server-side by `join_campaign_by_invite_code` RPC against active status, capacity, and duplicate membership), then selects a completed character from their global library (`SCR-G05`) or builds one in the guided Character Wizard (`SCR-G06`).

#### Live Tabletop Session Flow (Player & DM)
1. **Session Prep / Start (`SCR-D01`, `SCR-D05`):** DM starts a Session (with optional scene banner selection syncing in real time to Players) and shares the campaign invite code. DM can also prepare encounters and monsters ahead of a session (`UX-02`).
2. **Character Reference (`SCR-P01` & `SCR-P02`):** Player keeps the Hero Showcase open for HP/Temp HP/AC/Conditions/Gear/Spells/Private Notes, or opens the Traditional D&D 2024 Character Sheet (`SCR-P02`) reading the exact same live state.
3. **Combat & Initiative (`SCR-D02`, `SCR-P03`):**
   - DM adds party characters and isolated monster instances (`SCR-D03`) to an encounter.
   - DM and Players submit Initiative (`d20 + modifier` digital roll or physical dice result via `MOD-04`). Player submissions sync immediately and lock against Player re-editing; DM retains full override & tie-breaking authority.
   - DM advances turns/rounds (`advance_encounter_turn` RPC), adjusts character/monster HP & Death Saving Throws (`MOD-01`), applies Standard/Custom/Cosmetic status effects with turn/round/minute durations (`MOD-02`), and controls **per-field monster visibility** (`name`, `health_tier`, `exact_hp`, `ac`, `abilities`, `weaknesses`) via a trigger-projected `encounter_monster_shared_state` table.
4. **Real-Time Sync & Honest Connectivity (`FR-11`):** Supabase Realtime streams campaign updates across devices around the table while displaying non-blocking `Offline` / `FailedToSave` banners with `Retry` if connectivity drops.
