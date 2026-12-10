# D&D Campaign Companion — Feature Matrix (Verified Reality vs. Roadmap)

**Source Authority:** Verified against `./reference/DnD-Companion/docs/product/approved-decisions.md`, `mvp-requirements.md`, `supabase/migrations/0001..0004.sql`, and Kotlin source under `app/src/main/java/com/dndcompanion/`.

> **Truthfulness Policy:** The website must **never** advertise unimplemented Post-Release or Long-Term features as available, nor claim a live public release/Play Store download while `0.1.0-mvp` is in pre-release development and requires per-developer `local.properties` Supabase setup. Features in **Group A** reflect verified code in the Android + Supabase codebase; **Group B** reflects approved Core MVP items with remaining gaps; **Group C** reflects approved Post-Release and Long-Term Roadmap items.

---

## Group A — Implemented in Android Codebase & Supabase Migrations (`0.1.0-mvp`)

*Note: Verified in Kotlin/Compose source and SQL migrations, though `README.md` §11 has not yet been updated from its pre-implementation status and live backend execution requires `SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY` in `local.properties` (otherwise falls back to UI Preview Mode).*

| Feature | Verified Code / SQL Evidence | Public Website Framing |
|---|---|---|
| **Email Auth & Unified Home** (`FR-01`, Dec 1) | `AuthScreen.kt`, `AuthViewModel.kt`, `AuthRepository.kt`, `CampaignHomeScreen.kt`, `0001` `user_profiles`, `0003` `handle_new_user()` | Unified account entry: one account can DM one table and play as a hero in another. |
| **Create & Join Invite-Only Campaigns** (`FR-02`, `FR-03`, Dec 29–31) | `CampaignRepository.kt`, `CampaignHomeScreen.kt`, `0003` `create_campaign_with_dm` & `join_campaign_by_invite_code` RPCs | Invite-only campaign rooms with reusable invite codes, capacity checks, and Active/Archived status. |
| **Simple Session Management & Scene Banners** (`FR-02.6`, Dec 101) | `DmCampaignRepository.kt` (`startSession`, `endSession`, `updateSessionSceneBanner`), `CampaignSceneBannerCatalog.kt` (`11` WebP scenes), `0001` `sessions` | DM starts/ends sessions and sets scene banners; campaign & character progress persist across sessions. |
| **Global Character Library & State Isolation** (`FR-04`, Dec 25–26) | `CharacterRepository.kt`, `CharacterLibraryScreen.kt`, `CharacterDetailScreen.kt`, `CharacterPickerScreen.kt`, `0001` `character_profiles` vs. `campaign_character_states` | Reusable hero profiles stored separately from each campaign's HP, Level, and conditions. |
| **Guided Character Creation Wizard (SRD 5.2.1)** (`FR-05`, Dec 24) | `CharacterWizardScreen.kt`, `CharacterWizardViewModel.kt`, `Dnd2024RulesEngine.kt`, `SrdCatalogLoader.kt`, `assets/srd/*.json` | Step-by-step D&D 5e (2024 / SRD 5.2.1) builder with draft saving, 9 Species, 12 Classes, 4 Backgrounds, Standard Array / Point Buy, equipment, and spells. |
| **2.5D Hero Showcase + Traditional 2024 Sheet** (`SCR-P01`, `SCR-P02`, Dec 21) | `PlayerShowcaseScreen.kt`, `PlayerCampaignShell.kt`, `Hero25DStageView.kt`, `Hero2DAvatarPortrait.kt`, `AvatarAppearance` | Interactive RPG character dashboard (Vitals, Stats, Gear, Spells, Notes) linked live to a complete Traditional D&D 2024 Character Sheet. *(Code goes beyond MVP's "basic preset" baseline by implementing `Hero25DStageView` & modular `AvatarAppearance`.)* |
| **Basic Campaign Inventory & Gear Equipping** (`FR-04.7`, Dec 97) | `PlayerCampaignViewModel.kt` (`toggleEquipItem`, `unequipSlot`, `useConsumableItem`), `DmCampaignViewModel.kt` (`grantEquipmentToHero`) | View and equip campaign gear/consumables; DM can grant items or spells to heroes. |
| **Author-Only Private Character Journal** (`FR-04.7`, Dec 103) | `PrivateJournalModels.kt` (`PrivateJournalCodec`: 7 categories, pinning, 10-version history), `0001` `campaign_character_private_notes`, `0002` RLS | Strictly private player journal stored in an RLS-isolated table—never visible to the DM. |
| **DM Control Center & Party Roster** (`FR-06`, Dec 2, 44, 98) | `DmControlScreen.kt`, `DmCampaignShell.kt`, `DmModals.kt`, `DmCampaignRepository.kt` (`updateCampaignLevel`, `removeMember`) | DM cockpit for session controls, invite code management, party HP/AC/status overview, and manual Level updates. |
| **DM HP, Temp HP & Death Saving Throws** (`FR-07`, Dec 2, 99, 100) | `DmCampaignRepository.kt` (`updatePartyHpAndDeathSaves`), `DmModals.kt`, `0003` `guard_ccs_player_update` trigger | DM adjusts Current HP, Temp HP, and Death Saving Throws (`0 HP` contextual UI); Players view updates live. |
| **Monster Catalog & Per-Field Player Visibility** (`FR-08`, Dec 3) | `DmCampaignRepository.kt`, `0001` `monsters` / `encounter_monsters` / `encounter_monster_shared_state`, `0003` projection trigger, `0004` (`341` SRD monsters) | DM sees full statblocks and spawns encounter instances; Players only receive fields explicitly revealed by DM. |
| **Initiative Tracker (Digital + Physical Entry)** (`FR-09`, Dec 7) | `PlayerCombatScreen.kt`, `PlayerCampaignRepository.kt` (`submitPlayerInitiative`), `DmCampaignShell.kt`, `0003` `advance_encounter_turn` RPC | Players & DM roll digital `d20 + modifier` or enter physical dice rolls; DM controls turn order, ties, and overrides. |
| **3D Polyhedral Dice Tray (`d4`–`d100`) & RPG SFX** *(Built Ahead of MVP)* | `ThreeD20RollerView.kt` (`DndPolyhedralDiceTray` with Adv/Dis & local roll history), `DndSoundManager.kt`, `SettingsDialog.kt` | Offline 3D polyhedral dice tray (`d4`–`d100`) and optional RPG sound effects. *(Note: Full shared campaign Roll History & visibility modes remain Post-Release per Dec 96.)* |
| **Status Effect Management** (`FR-10`, Dec 8) | `DmCampaignRepository.kt` (`applyStatusEffect`, `removeStatusEffect`), `0001` `status_effects` | Tracks Standard D&D 2024 Conditions, DM Custom Effects, and Cosmetic Effects with source & duration. |
| **Real-Time Sync & Dual Theme** (`FR-11`, `SCR-G08`) | `PlayerCampaignRepository.kt` & `DmCampaignRepository.kt` (`postgresChangeFlow`), `ThemePreferencesDataStore.kt`, `DndTheme.kt` | Online-first Supabase Realtime sync with `Offline`/`FailedToSave` banners, plus Warm Obsidian (Dark) and Illuminated Vellum (Light) themes. |

---

## Group B — Approved Core MVP Items Requiring Verification / Remaining Gaps

| Item | Verified Gap / Open Status | Website Constraint |
|---|---|---|
| **Live Production Deployment & Store Release** | `local.properties` holds developer-configured Supabase keys; `release` build uses `debug` signing (`app/build.gradle.kts` line 55); `README.md` §11 still lists app as pre-implementation. | **Never** present fake Play Store links, release dates, or download buttons. State clearly that the app is in active development. |
| **End-to-End Live Supabase & Negative RLS Execution** | SQL migrations (`0001`–`0004`) and `rls_negative_tests.sql` exist in repo, plus 5 JVM unit test files (`app/src/test/`), but live multi-device (`1 DM + 5 Players`) integration & `rls_negative_tests.sql` execution against production Supabase cannot be assumed complete from static files alone. | Do not claim production load-test metrics or live user counts. |
| **Archived Campaign Read-Only Enforcement & Member UX** | `UX-03` & `SCR-D04` are modeled in SQL (`campaigns.status IN ('active','archived')`), and `archiveCampaign` exists in `DmCampaignViewModel.kt`; full edge-case QA across all screens remains part of MVP completion criteria (`mvp-requirements.md` §9). | Describe the design capability accurately without overpromising live availability. |
| **Unreconciled Product Decisions 85 & 95** | Explicitly missing from `approved-decisions.md` and flagged in `README.md` §10. | Not surfaced on the public website. |

---

## Group C — Post-Release & Long-Term Roadmap (Never Presented as Current MVP)

### C.1 Approved Post-Release Modules (`approved-decisions.md` & `mvp-requirements.md` §2.3)
- **Complete Shared Dice Roller & Campaign Roll History** (Public / Private / DM-Only visibility modes — Dec 9, 96; *note: local 3D dice tray exists in app, shared campaign roll log does not*).
- **Full Hybrid Inventory Approval / Copy Workflow** (Global Inventory → DM approval → Campaign Inventory — Dec 4, 20, 97).
- **XP / Milestone Tracking, Automated Level-Up Approval & Rest Workflows** (`Short Rest` / `Long Rest` automated recovery — Dec 5, 6, 17, 98, 99).
- **Resurrection Workflows & Dedicated Campaign Activity Log** (Dec 10, 18, 100, 102).
- **Official DM Session Notes, Detailed Session History, Session Recaps & Scheduling/Attendance** (Dec 11, 12, 34–37, 101, 103).
- **Campaign / World Reference Maps & Markers** (uploaded images, zoom/pan, Hidden/Unrevealed markers — Dec 15, 77–94; *distinct from excluded tactical VTT*).
- **Quests, NPCs, Locations, Character Relationships, Worldbuilding/Lore, House Rules, Resource Library, World Timeline & Custom Calendar** (Dec 13–16, 48–76).
- **Campaign Chat, Pinned Announcements, Notification Preferences, Extended Member Profiles, DM Transfer** (Dec 28, 38–47).
- **Dashboard Widget Customization & Granular Privacy** (Dec 22, 23, 104).

### C.2 Long-Term Future / Out-of-Scope Opportunities (`mvp-requirements.md` §2.4)
- **AI Co-DM & AI Generators** (Monster/Encounter/NPC/Quest drafts — `product-blueprint.md` §13).
- **Full Tactical VTT** (battlemaps, grid/token movement, voice/video chat) — explicitly excluded from the product's in-person philosophy.
- **Full Offline-First Write Queue & Conflict Resolution**.
- **Campaign Marketplace, Character Hub, Cosmetic Shop, Subscriptions**.
