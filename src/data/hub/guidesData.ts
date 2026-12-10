import type { Locale } from '../../context/SiteContext'

export interface CharacterGuideData {
  title: string
  lead: string
  classesSection: {
    title: string
    subtitle: string
    featured: Array<{
      id: string
      name: string
      archetype: string
      primaryStat: string
      hitDie: string
      summary: string
      image: string
    }>
    allTwelveNote: string
    allTwelve: Array<{ name: string; role: string; flavor: string }>
  }
  speciesSection: {
    title: string
    subtitle: string
    featured: Array<{
      name: string
      traits: string
      summary: string
      image: string
    }>
    note2024: string
  }
  backgroundsSection: {
    title: string
    subtitle: string
    points: Array<{ title: string; detail: string }>
  }
  abilitiesSection: {
    title: string
    subtitle: string
    scores: Array<{ abbr: string; name: string; governs: string; example: string }>
    modifierChartNote: string
    modifierRows: Array<{ score: string; mod: string }>
  }
  skillsEquipmentSection: {
    skillsTitle: string
    skillsBody: string
    proficiencyExample: string
    equipmentTitle: string
    equipmentItems: Array<{ name: string; category: string; note: string; image: string }>
  }
  progressionSection: {
    title: string
    body: string
    tiers: Array<{ levels: string; title: string; scope: string }>
  }
}

export interface MechanicsGuideData {
  title: string
  lead: string
  educationalNotice: string
  coreD20: {
    title: string
    subtitle: string
    formulaParts: Array<{ symbol: string; label: string; meaning: string }>
    targetTypes: Array<{ code: string; name: string; usedFor: string }>
  }
  diceNotation: {
    title: string
    subtitle: string
    dice: Array<{ die: string; range: string; role: string }>
    notationExample: string
  }
  checksVsSaves: {
    title: string
    subtitle: string
    abilityCheck: { title: string; trigger: string; example: string }
    savingThrow: { title: string; trigger: string; example: string }
    advantageNote: string
  }
  combatAnatomy: {
    title: string
    subtitle: string
    acTitle: string
    acBody: string
    hpTitle: string
    hpBody: string
    deathSaveTitle: string
    deathSaveBody: string
    bannerImage: string
  }
  turnsAndInitiative: {
    title: string
    subtitle: string
    initiativeSummary: string
    turnParts: Array<{ part: string; limit: string; examples: string }>
  }
  conditionsSection: {
    title: string
    subtitle: string
    ruleNote: string
    conditions: Array<{ name: string; effect: string }>
  }
}

export interface PlayerGuideData {
  title: string
  lead: string
  pillars: Array<{
    number: string
    title: string
    subtitle: string
    guidance: string[]
  }>
  spotlightImage: string
  sessionZeroChecklist: {
    title: string
    items: string[]
  }
}

export interface DungeonMasterData {
  title: string
  lead: string
  principles: Array<{
    number: string
    title: string
    summary: string
    practicalTip: string
  }>
  bestiarySection: {
    title: string
    subtitle: string
    entries: Array<{
      name: string
      role: string
      lesson: string
      image: string
    }>
  }
  campaignCraft: {
    title: string
    bannerDark: string
    bannerLight: string
    points: string[]
  }
}

export interface CompanionPageData {
  title: string
  lead: string
  statusBanner: {
    badge: string
    text: string
  }
  philosophy: {
    title: string
    body: string[]
    principles: Array<{ title: string; detail: string }>
  }
  perspectives: {
    title: string
    subtitle: string
    playerTabLabel: string
    dmTabLabel: string
    playerFeatures: Array<{ name: string; detail: string }>
    dmFeatures: Array<{ name: string; detail: string }>
    playerScreens: Array<{ code: string; label: string; imageDark: string; imageLight: string }>
    dmScreens: Array<{ code: string; label: string; imageDark: string; imageLight: string }>
  }
  scopeTable: {
    title: string
    subtitle: string
    columns: [string, string, string]
    rows: Array<{ area: string; mvp: string; later: string }>
    excludedTitle: string
    excludedItems: string[]
  }
  ctaSection: {
    title: string
    body: string
    ctaLabel: string
  }
}

export const CHARACTER_GUIDE_DATA: Record<Locale, CharacterGuideData> = {
  en: {
    title: 'Character Guide (D&D 5e 2024)',
    lead: 'Every Dungeons & Dragons hero starts with three narrative building blocks — Class, Species, and Background — expressed cleanly through six Ability Scores.',
    classesSection: {
      title: '1. Character Classes — What Your Hero Does',
      subtitle:
        'Your class defines your adventuring profession, signature tactics, Hit Die size, and how you help the party survive.',
      featured: [
        {
          id: 'fighter',
          name: 'Fighter',
          archetype: 'Martial Frontliner',
          primaryStat: 'Strength or Dexterity',
          hitDie: 'd10 Hit Die',
          summary: 'Master of armor, shields, and battlefield weapons. Forgiving and rewarding for a very first character.',
          image: '/assets/art/class-fighter-card.jpg',
        },
        {
          id: 'wizard',
          name: 'Wizard',
          archetype: 'Arcane Scholar',
          primaryStat: 'Intelligence',
          hitDie: 'd6 Hit Die',
          summary: 'Studies a personal spellbook to shape fire, illusions, and utility magic across tough problems.',
          image: '/assets/art/class-wizard-card.jpg',
        },
        {
          id: 'cleric',
          name: 'Cleric',
          archetype: 'Divine Conduit',
          primaryStat: 'Wisdom',
          hitDie: 'd8 Hit Die',
          summary: 'Blends armored resilience with healing prayers, protective wards, and radiant magic.',
          image: '/assets/art/class-cleric-card.jpg',
        },
        {
          id: 'rogue',
          name: 'Rogue',
          archetype: 'Cunning Expert',
          primaryStat: 'Dexterity',
          hitDie: 'd8 Hit Die',
          summary: 'Excels at stealth, disarming traps, persuasion, and striking vital weak spots in combat.',
          image: '/assets/art/class-rogue-card.jpg',
        },
      ],
      allTwelveNote:
        'In D&D 5e (2024), twelve core classes form four broad tabletop roles:',
      allTwelve: [
        { name: 'Barbarian', role: 'Martial', flavor: 'Instinctive primal fury and durability' },
        { name: 'Fighter', role: 'Martial', flavor: 'Versatile weapons mastery and grit' },
        { name: 'Monk', role: 'Martial', flavor: 'Unarmed focus and swift agility' },
        { name: 'Paladin', role: 'Half-Caster / Martial', flavor: 'Sacred oath, smites, and party auras' },
        { name: 'Ranger', role: 'Half-Caster / Expert', flavor: 'Wilderness tracker and sharpshooter' },
        { name: 'Rogue', role: 'Expert', flavor: 'Precision strikes, stealth, and skills' },
        { name: 'Bard', role: 'Arcane / Support', flavor: 'Inspiration, lore, and social versatility' },
        { name: 'Cleric', role: 'Divine Caster', flavor: 'Healing, wards, and sacred domains' },
        { name: 'Druid', role: 'Primal Caster', flavor: 'Wild Shape transformations and nature magic' },
        { name: 'Sorcerer', role: 'Arcane Caster', flavor: 'Innate magical bloodline and Metamagic' },
        { name: 'Warlock', role: 'Arcane Pact', flavor: 'Eldritch invocations forged via an otherworldly pact' },
        { name: 'Wizard', role: 'Arcane Scholar', flavor: 'Deep spellbook preparation and rituals' },
      ],
    },
    speciesSection: {
      title: '2. Species — Ancestry & Innate Gifts',
      subtitle:
        'In the 2024 ruleset, biological ancestry is called Species. It grants physical traits such as Darkvision, elemental breath, or innate resistances — separate from your upbringing.',
      featured: [
        {
          name: 'Elf',
          traits: 'Darkvision · Keen Senses · Trance',
          summary: 'Graceful and observant, needing only four hours of meditative Trance instead of long sleep.',
          image: '/assets/art/species-elf-card.jpg',
        },
        {
          name: 'Dwarf',
          traits: 'Darkvision · Poison Resilience · Dwarven Toughness',
          summary: 'Steadfast subterranean heritage granting extra Hit Points per level and resistance to poison.',
          image: '/assets/art/species-dwarf-card.jpg',
        },
        {
          name: 'Dragonborn',
          traits: 'Draconic Ancestry · Breath Weapon · Damage Resistance',
          summary: 'Proud dragon-kin carrying an elemental breath weapon and matching elemental protection.',
          image: '/assets/art/species-dragonborn-card.jpg',
        },
        {
          name: 'Tiefling',
          traits: 'Darkvision · Fiendish Legacy · Resistance',
          summary: 'Planar-touched heritage granting innate cantrips and natural defiance against elemental harm.',
          image: '/assets/art/species-tiefling-card.jpg',
        },
      ],
      note2024:
        '2024 Rules Note: Ability score increases moved from Species into Backgrounds so any Species can naturally excel in any Class.',
    },
    backgroundsSection: {
      title: '3. Backgrounds — Your Life Before Adventure',
      subtitle:
        'Why did your character leave quiet work behind to explore ruins? In 2024 rules, Background ties story and mechanics together cleanly.',
      points: [
        {
          title: 'Ability Score Adjustments',
          detail: 'Choose which stats sharpened during your past trade — whether a Soldier, Scribe, Farmer, or Wayfarer.',
        },
        {
          title: 'Skill & Tool Proficiencies',
          detail: 'Start with two trained skills and one artisan or practical tool kit tied to your upbringing.',
        },
        {
          title: 'Origin Feat & Starting Gear',
          detail: 'Every 2024 Background grants a level-1 Origin Feat (like Alert, Tough, or Skilled) plus practical pack equipment.',
        },
      ],
    },
    abilitiesSection: {
      title: '4. The Six Ability Scores & Modifiers',
      subtitle:
        'Every creature in D&D is measured across six core attributes. While scores typically run 8–20, the derived Modifier (+1, +2, +3...) is what you actually add to dice rolls.',
      scores: [
        { abbr: 'STR', name: 'Strength', governs: 'Raw physical power, climbing, heavy melee swings', example: 'Bram forcing open a rusted portcullis' },
        { abbr: 'DEX', name: 'Dexterity', governs: 'Reflexes, stealth, bows, light armor AC, Initiative', example: 'Lyra leaping clear of a swinging blade' },
        { abbr: 'CON', name: 'Constitution', governs: 'Stamina, Hit Points per level, resisting toxins', example: 'Standing firm against freezing cavern air' },
        { abbr: 'INT', name: 'Intelligence', governs: 'Memory, deduction, arcane lore, investigation', example: 'Deciphering an ancient dwarven rune' },
        { abbr: 'WIS', name: 'Wisdom', governs: 'Perception, intuition, reading motives, nature', example: 'Noticing mud footprints behind a tapestry' },
        { abbr: 'CHA', name: 'Charisma', governs: 'Presence, persuasion, deception, inner resolve', example: 'Convincing a bridge captain to let the party pass' },
      ],
      modifierChartNote: 'Official 5e Formula: floor((Ability Score - 10) / 2)',
      modifierRows: [
        { score: '8–9', mod: '-1' },
        { score: '10–11', mod: '+0' },
        { score: '12–13', mod: '+1' },
        { score: '14–15', mod: '+2' },
        { score: '16–17', mod: '+3' },
        { score: '18–19', mod: '+4' },
        { score: '20', mod: '+5' },
      ],
    },
    skillsEquipmentSection: {
      skillsTitle: '5. Skills & Proficiency Bonus',
      skillsBody:
        'There are 18 standard skills (Stealth, Perception, Persuasion, Athletics, Arcana, etc.), each linked to a core Ability. Whenever your character is Proficient in a skill, you add your Proficiency Bonus (+2 at levels 1–4) on top of the Ability Modifier.',
      proficiencyExample:
        'Example: With 16 Dexterity (+3) and Proficiency in Stealth (+2), Lyra rolls 1d20 + 5 whenever sneaking.',
      equipmentTitle: '6. Equipment & Tools of the Trade',
      equipmentItems: [
        { name: 'Greatsword', category: 'Heavy Martial Weapon', note: '2d6 slashing damage for dedicated frontline strength', image: '/assets/art/gear-greatsword.jpg' },
        { name: 'Longbow', category: 'Ranged Weapon', note: '1d8 piercing across long distances using Dexterity', image: '/assets/art/gear-longbow.jpg' },
        { name: 'Shield', category: 'Defense (+2 AC)', note: 'Occupied off-hand boosts Armor Class immediately', image: '/assets/art/gear-heater-shield.jpg' },
        { name: 'Spellbook', category: 'Wizard Focus / Archive', note: 'Stores arcane rituals and prepared spells', image: '/assets/art/gear-spellbook.jpg' },
        { name: 'Potion of Healing', category: 'Consumable Aid', note: 'Restores 2d4 + 2 Hit Points during crisis moments', image: '/assets/art/gear-healing-potion.jpg' },
      ],
    },
    progressionSection: {
      title: '7. Character Progression (Tiers of Play)',
      body: 'Characters advance from Level 1 to Level 20 either by earning Experience Points (XP) or through DM Story Milestones when major chapters conclude.',
      tiers: [
        { levels: 'Levels 1–4', title: 'Local Heroes', scope: 'Protecting villages, clearing bandits, discovering your party’s chemistry.' },
        { levels: 'Levels 5–10', title: 'Heroes of the Realm', scope: 'Extra Attacks, iconic spells, and threats facing entire provinces.' },
        { levels: 'Levels 11–16', title: 'Masters of the Realm', scope: 'Extraordinary magic, planar travel, and kingdoms leaning on your choices.' },
        { levels: 'Levels 17–20', title: 'Masters of the World', scope: 'Mythic stakes shaping the fate of worlds and pantheons.' },
      ],
    },
  },
  id: {
    title: 'Panduan Karakter (D&D 5e 2024)',
    lead: 'Setiap pahlawan D&D dibangun dari tiga pilar cerita — Class, Species, dan Background — yang diterjemahkan secara rapi menjadi enam Ability Score.',
    classesSection: {
      title: '1. Character Class — Peran & Keahlian Pahlawan',
      subtitle:
        'Class menentukan profesi petualanganmu, ukuran Hit Die, taktik tempur, dan peranmu di dalam party.',
      featured: [
        {
          id: 'fighter',
          name: 'Fighter',
          archetype: 'Garda Depan Bela Diri',
          primaryStat: 'Strength atau Dexterity',
          hitDie: 'd10 Hit Die',
          summary: 'Ahli zirah, perisai, dan aneka senjata. Paling bersahabat untuk karakter pemula pertama.',
          image: '/assets/art/class-fighter-card.jpg',
        },
        {
          id: 'wizard',
          name: 'Wizard',
          archetype: 'Cendekiawan Sihir',
          primaryStat: 'Intelligence',
          hitDie: 'd6 Hit Die',
          summary: 'Mempelajari buku mantra pribadi untuk menghadirkan api, ilusi, dan sihir utilitas.',
          image: '/assets/art/class-wizard-card.jpg',
        },
        {
          id: 'cleric',
          name: 'Cleric',
          archetype: 'Pembawa Kuasa Ilahi',
          primaryStat: 'Wisdom',
          hitDie: 'd8 Hit Die',
          summary: 'Memadukan ketahanan zirah dengan doa penyembuhan, perisai pelindung, dan cahaya suci.',
          image: '/assets/art/class-cleric-card.jpg',
        },
        {
          id: 'rogue',
          name: 'Rogue',
          archetype: 'Pakar Kelincahan',
          primaryStat: 'Dexterity',
          hitDie: 'd8 Hit Die',
          summary: 'Unggul dalam penyusupan, menjinakkan jebakan, negosiasi, dan serangan presisi.',
          image: '/assets/art/class-rogue-card.jpg',
        },
      ],
      allTwelveNote: 'Pada D&D 5e (2024), terdapat 12 Class inti dalam empat kelompok besar:',
      allTwelve: [
        { name: 'Barbarian', role: 'Martial', flavor: 'Amarah primal dan ketahanan fisik tinggi' },
        { name: 'Fighter', role: 'Martial', flavor: 'Penguasaan senjata serbabisa dan stamina' },
        { name: 'Monk', role: 'Martial', flavor: 'Seni bela diri tangan kosong dan kecepatan' },
        { name: 'Paladin', role: 'Half-Caster / Martial', flavor: 'Sumpah suci, smite, dan aura pelindung' },
        { name: 'Ranger', role: 'Half-Caster / Expert', flavor: 'Pelacak alam liar dan pemanah tangguh' },
        { name: 'Rogue', role: 'Expert', flavor: 'Serangan celah, penyusupan, dan keahlian' },
        { name: 'Bard', role: 'Arcane / Support', flavor: 'Inspirasi musik, pengetahuan, dan diplomasi' },
        { name: 'Cleric', role: 'Divine Caster', flavor: 'Penyembuhan dan mukjizat ilahi' },
        { name: 'Druid', role: 'Primal Caster', flavor: 'Transformasi wujud hewan dan sihir alam' },
        { name: 'Sorcerer', role: 'Arcane Caster', flavor: 'Bakat sihir bawaan lahir dan Metamagic' },
        { name: 'Warlock', role: 'Arcane Pact', flavor: 'Sihir perjanjian dengan entitas misterius' },
        { name: 'Wizard', role: 'Arcane Scholar', flavor: 'Persiapan mantra lewat buku sihir luas' },
      ],
    },
    speciesSection: {
      title: '2. Species — Garis Keturunan & Sifat Bawaan',
      subtitle:
        'Dalam aturan 2024, asal-usul biologis disebut Species. Bagian ini memberi ciri alami seperti penglihatan gelap (Darkvision) atau napas elemen — terpisah dari latar belakang hidupmu.',
      featured: [
        {
          name: 'Elf',
          traits: 'Darkvision · Keen Senses · Trance',
          summary: 'Anggun dan peka, hanya butuh empat jam meditasi Trance menggantikan tidur panjang.',
          image: '/assets/art/species-elf-card.jpg',
        },
        {
          name: 'Dwarf',
          traits: 'Darkvision · Tahan Racun · Ketangguhan',
          summary: 'Ketahanan tinggi dengan tambahan Hit Points per level dan daya tahan terhadap racun.',
          image: '/assets/art/species-dwarf-card.jpg',
        },
        {
          name: 'Dragonborn',
          traits: 'Napas Naga · Resistensi Elemen',
          summary: 'Keturunan naga yang memiliki serangan napas berelemen dan perlindungan unsur senada.',
          image: '/assets/art/species-dragonborn-card.jpg',
        },
        {
          name: 'Tiefling',
          traits: 'Darkvision · Warisan Planar · Cantrip Bawaan',
          summary: 'Memiliki sentuhan darah planar dengan mantra bawaan serta ketahanan elemen.',
          image: '/assets/art/species-tiefling-card.jpg',
        },
      ],
      note2024:
        'Catatan Aturan 2024: Kenaikan Ability Score dipindahkan dari Species ke Background agar semua Species bebas memilih Class apa pun.',
    },
    backgroundsSection: {
      title: '3. Background — Masa Lalu Sebelum Berpetualang',
      subtitle:
        'Mengapa karaktermu meninggalkan pekerjaan lama demi menantang bahaya? Dalam aturan 2024, Background menghubungkan cerita dan statistik awal.',
      points: [
        {
          title: 'Penyesuaian Ability Score',
          detail: 'Menentukan atribut mana yang terasah oleh profesimu dahulu — misalnya Soldier, Scribe, atau Artisan.',
        },
        {
          title: 'Skill & Tool Proficiency',
          detail: 'Memulai petualangan dengan dua keterampilan terlatih serta satu keahlian alat kerja.',
        },
        {
          title: 'Origin Feat & Perlengkapan Awal',
          detail: 'Setiap Background 2024 memberi Origin Feat level 1 (seperti Alert, Tough, atau Skilled) beserta perbekalan awal.',
        },
      ],
    },
    abilitiesSection: {
      title: '4. Enam Ability Score & Modifier',
      subtitle:
        'Semua makhluk di D&D diukur lewat enam atribut dasar. Angka skornya lazimnya 8–20, namun Modifier (+1, +2, +3...) adalah bonus yang benar-benar dijumlahkan ke dadu.',
      scores: [
        { abbr: 'STR', name: 'Strength', governs: 'Kekuatan otot, memanjat, senjata jarak dekat berat', example: 'Bram mendorong gerbang besi berkarat' },
        { abbr: 'DEX', name: 'Dexterity', governs: 'Refleks, menyelinap, busur, zirah ringan, Initiative', example: 'Lyra menghindar dari jebakan ayunan' },
        { abbr: 'CON', name: 'Constitution', governs: 'Stamina, jumlah Hit Points per level, daya tahan', example: 'Bertahan di tengah badai salju gunung' },
        { abbr: 'INT', name: 'Intelligence', governs: 'Ingatan, logika, pengetahuan sihir, investigasi', example: 'Mengurai makna prasasti kuno' },
        { abbr: 'WIS', name: 'Wisdom', governs: 'Kewaspadaan, intuisi, membaca niat, alam', example: 'Melihat jejak samar di balik tirai' },
        { abbr: 'CHA', name: 'Charisma', governs: 'Wibawa, persuasi, gertakan, keteguhan batin', example: 'Meyakinkan kapten penjaga membuka gerbang' },
      ],
      modifierChartNote: 'Rumus Resmi 5e: floor((Skor - 10) / 2)',
      modifierRows: [
        { score: '8–9', mod: '-1' },
        { score: '10–11', mod: '+0' },
        { score: '12–13', mod: '+1' },
        { score: '14–15', mod: '+2' },
        { score: '16–17', mod: '+3' },
        { score: '18–19', mod: '+4' },
        { score: '20', mod: '+5' },
      ],
    },
    skillsEquipmentSection: {
      skillsTitle: '5. Skill & Proficiency Bonus',
      skillsBody:
        'Ada 18 keterampilan standar (Stealth, Perception, Persuasion, Athletics, Arcana, dll.), masing-masing terhubung ke satu Ability. Jika karaktermu terlatih (Proficient) pada skill itu, tambahkan Proficiency Bonus (+2 di level 1–4) di atas Ability Modifier.',
      proficiencyExample:
        'Contoh: Dengan Dexterity 16 (+3) dan keahlian Stealth (+2), Lyra melempar 1d20 + 5 saat menyelinap.',
      equipmentTitle: '6. Perlengkapan Petualang',
      equipmentItems: [
        { name: 'Greatsword', category: 'Senjata Berat', note: 'Kerusakan tebasan 2d6 untuk petarung garda depan', image: '/assets/art/gear-greatsword.jpg' },
        { name: 'Longbow', category: 'Senjata Jarak Jauh', note: '1d8 piercing dari kejauhan memakai Dexterity', image: '/assets/art/gear-longbow.jpg' },
        { name: 'Shield', category: 'Pertahanan (+2 AC)', note: 'Meningkatkan Armor Class selama dipegang', image: '/assets/art/gear-heater-shield.jpg' },
        { name: 'Spellbook', category: 'Kitab Sihir Wizard', note: 'Menyimpan ritual dan mantra yang dipelajari', image: '/assets/art/gear-spellbook.jpg' },
        { name: 'Potion of Healing', category: 'Ramuan Pemulih', note: 'Memulihkan 2d4 + 2 HP saat kondisi genting', image: '/assets/art/gear-healing-potion.jpg' },
      ],
    },
    progressionSection: {
      title: '7. Perkembangan Karakter (Tier Bermain)',
      body: 'Karakter berkembang dari Level 1 hingga Level 20 melalui Experience Points (XP) maupun Milestone cerita yang ditentukan DM.',
      tiers: [
        { levels: 'Level 1–4', title: 'Pahlawan Lokal', scope: 'Melindungi desa, menghadapi bandit, mengenal dinamika tim.' },
        { levels: 'Level 5–10', title: 'Pahlawan Kerajaan', scope: 'Serangan ganda, sihir ikonik, dan ancaman berskala provinsi.' },
        { levels: 'Level 11–16', title: 'Penguasa Alam', scope: 'Sihir tingkat tinggi, perjalanan antardimensi, dan nasib kerajaan.' },
        { levels: 'Level 17–20', title: 'Legenda Dunia', scope: 'Konflik mitologis yang menentukan masa depan semesta.' },
      ],
    },
  },
}

export const MECHANICS_GUIDE_DATA: Record<Locale, MechanicsGuideData> = {
  en: {
    title: 'Game Mechanics Reference',
    lead: 'D&D rules are built around one transparent core pattern. These diagrams break down the numbers without overwhelming math — purely educational, with no playable game simulations.',
    educationalNotice:
      'Educational Anatomy Only: Worked diagrams below follow D&D 5e (2024) structure to help you read a character sheet cleanly.',
    coreD20: {
      title: '1. The Core D20 System Formula',
      subtitle: 'Nearly every tense action in Dungeons & Dragons uses the exact same three-part equation.',
      formulaParts: [
        { symbol: '1d20', label: 'The Die Roll', meaning: 'Generates dramatic uncertainty from 1 to 20.' },
        { symbol: '+ Ability Mod', label: 'Innate Talent', meaning: 'Derived from STR, DEX, CON, INT, WIS, or CHA.' },
        { symbol: '+ Prof. Bonus', label: 'Training (+2 at Lv 1–4)', meaning: 'Added only when proficient in that weapon, tool, or skill.' },
      ],
      targetTypes: [
        { code: 'DC', name: 'Difficulty Class', usedFor: 'Non-combat challenges like picking locks, recalling lore, or dodging a trap (e.g. DC 10 Easy, DC 15 Medium, DC 20 Hard).' },
        { code: 'AC', name: 'Armor Class', usedFor: 'Combat defense rating representing how hard an opponent is to strike cleanly.' },
      ],
    },
    diceNotation: {
      title: '2. Understanding Polyhedral Dice Notation',
      subtitle: 'D&D uses a 7-die set. Written notation like "2d6 + 3" simply means: roll two 6-sided dice, add their faces together, then add 3.',
      notationExample: 'Example: 1d8 + 3 = Roll one 8-sided die and add your Strength/Dexterity modifier (+3).',
      dice: [
        { die: 'd4', range: '1–4', role: 'Light weapons (dagger), healing potions, small boosts' },
        { die: 'd6', range: '1–6', role: 'Shortswords, sneaking damage, classic Fireball dice' },
        { die: 'd8', range: '1–8', role: 'Longbows, longswords, shields/healing prayers' },
        { die: 'd10', range: '1–10', role: 'Heavy polearms, eldritch blasts, Fighter Hit Dice' },
        { die: 'd12', range: '1–12', role: 'Greataxes and Barbarian Hit Dice' },
        { die: 'd20', range: '1–20', role: 'Checks, Saves, Attacks & Initiative — the centerpiece die' },
        { die: 'd100', range: '1–100', role: 'Percentile wild-surge and rare encounter tables' },
      ],
    },
    checksVsSaves: {
      title: '3. Ability Checks vs. Saving Throws',
      subtitle: 'Both roll d20 + modifier, but they answer opposite questions at the table.',
      abilityCheck: {
        title: 'Ability Check — Active Choice',
        trigger: 'Triggered when YOU attempt something risky.',
        example: 'Picking an iron padlock (Dexterity check) or spotting an ambush (Wisdom Perception check).',
      },
      savingThrow: {
        title: 'Saving Throw — Sudden Reaction',
        trigger: 'Triggered when DANGER tries to affect you.',
        example: 'Diving out of a collapsing archway (Dexterity save) or resisting fear magic (Wisdom save).',
      },
      advantageNote:
        'Advantage & Disadvantage (5e Signature Rule): When circumstances strongly help or hinder you, the DM grants Advantage (roll two d20s, keep the higher) or Disadvantage (roll two, keep the lower).',
    },
    combatAnatomy: {
      title: '4. Armor Class, Hit Points & Death Saving Throws',
      subtitle: 'Combat numbers represent momentum, protection, and grit — not just flesh wounds.',
      acTitle: 'Armor Class (AC)',
      acBody: 'Your AC combines armor protection and agility (for example, Leather Armor 11 + DEX +3 = AC 14, or AC 16 with a Shield). An enemy attack must meet or exceed your AC to land.',
      hpTitle: 'Hit Points (HP) & Temp HP',
      hpBody: 'HP blends physical endurance, luck, and stamina. Temporary Hit Points act as an extra buffer absorbed before your real HP drops.',
      deathSaveTitle: 'Death Saving Throws (0 HP)',
      deathSaveBody: 'Falling to 0 HP renders a hero unconscious rather than instantly defeated. Rolling three 10+ saves stabilizes you; three failures prove fatal unless allies intervene.',
      bannerImage: '/assets/editorial/editorial-combat-defense.jpg',
    },
    turnsAndInitiative: {
      title: '5. Initiative & Anatomy of a 6-Second Combat Turn',
      subtitle: 'When tension erupts into battle, time slows into ordered 6-second rounds.',
      initiativeSummary:
        'Everyone rolls Initiative (1d20 + Dexterity modifier) once at the start of combat to establish turn order from highest to lowest.',
      turnParts: [
        { part: 'Movement', limit: 'Up to Speed (e.g. 30 ft)', examples: 'Reposition behind cover or close distance (can split before/after Action).' },
        { part: 'Action', limit: '1 per turn', examples: 'Attack, Cast a Spell, Dash, Disengage, Dodge, Help an ally, or Hide.' },
        { part: 'Bonus Action', limit: '1 if a feature grants it', examples: 'Quick second strike, healing prayer, or Ranger mark.' },
        { part: 'Reaction', limit: '1 per round', examples: 'Instant response outside your turn (e.g. Opportunity Attack or Shield spell).' },
      ],
    },
    conditionsSection: {
      title: '6. Conditions & Status Effects',
      subtitle: 'Conditions capture temporary situations clearly without inventing ad-hoc penalties.',
      ruleNote:
        'Official 5e 2024 defines 15 standard conditions (like Blinded, Poisoned, Prone, Restrained). At the table, DMs may also track custom environmental notes or cosmetic flavor.',
      conditions: [
        { name: 'Prone', effect: 'Lying down: harder to hit with distant arrows, easier for nearby melee strikes.' },
        { name: 'Poisoned', effect: 'Suffers Disadvantage on attack rolls and ability checks while nauseated.' },
        { name: 'Restrained', effect: 'Speed becomes 0; pinned by webs, vines, or chains with exposed defense.' },
        { name: 'Blinded', effect: 'Cannot see surroundings; attacks against you gain Advantage.' },
        { name: 'Incapacitated', effect: 'Cannot take Actions, Bonus Actions, or Reactions — requires urgent party help.' },
      ],
    },
  },
  id: {
    title: 'Referensi Mekanik Gim',
    lead: 'Aturan D&D bertumpu pada satu pola inti yang jernih. Diagram berikut membedah mekanik angka tanpa terasa rumit — murni edukatif, bukan simulator permainan.',
    educationalNotice:
      'Anatomi Edukatif: Diagram berikut mengikuti kerangka D&D 5e (2024) agar lembar karakter mudah dipahami, bukan pengocok dadu interaktif.',
    coreD20: {
      title: '1. Rumus Inti Sistem D20',
      subtitle: 'Hampir seluruh tindakan menegangkan di Dungeons & Dragons memakai tiga komponen yang sama.',
      formulaParts: [
        { symbol: '1d20', label: 'Hasil Dadu', meaning: 'Menciptakan ketidakpastian dramatis dari 1 sampai 20.' },
        { symbol: '+ Ability Mod', label: 'Bakat Alami', meaning: 'Berasal dari skor STR, DEX, CON, INT, WIS, atau CHA.' },
        { symbol: '+ Prof. Bonus', label: 'Latihan (+2 di Lv 1–4)', meaning: 'Hanya ditambahkan jika karakter terlatih di senjata atau skill terkait.' },
      ],
      targetTypes: [
        { code: 'DC', name: 'Difficulty Class', usedFor: 'Tantangan non-tempur seperti mencongkel kunci, mengingat sejarah, atau menghindari jebakan (DC 10 Mudah, DC 15 Sedang, DC 20 Sulit).' },
        { code: 'AC', name: 'Armor Class', usedFor: 'Tingkat pertahanan tempur yang harus dicapai serangan lawan agar mengenai sasaran.' },
      ],
    },
    diceNotation: {
      title: '2. Membaca Notasi Dadu Polihedral',
      subtitle: 'D&D memakai set 7 dadu. Notasi "2d6 + 3" artinya: lempar dua dadu 6 sisi, jumlahkan hasilnya, lalu tambah 3.',
      notationExample: 'Contoh: 1d8 + 3 = Lempar satu dadu 8 sisi lalu tambahkan bonus kemampuan (+3).',
      dice: [
        { die: 'd4', range: '1–4', role: 'Senjata ringan (belati), ramuan penyembuh dasar' },
        { die: 'd6', range: '1–6', role: 'Shortsword, serangan celah, mantra Fireball' },
        { die: 'd8', range: '1–8', role: 'Busur panjang, pedang panjang, doa penyembuhan' },
        { die: 'd10', range: '1–10', role: 'Tombak berat, mantra Eldritch Blast, Hit Dice Fighter' },
        { die: 'd12', range: '1–12', role: 'Kapak besar dan Hit Dice Barbarian' },
        { die: 'd20', range: '1–20', role: 'Check, Save, Serangan & Initiative — pusat permainan' },
        { die: 'd100', range: '1–100', role: 'Tabel kejadian acak berskala persentase' },
      ],
    },
    checksVsSaves: {
      title: '3. Ability Check vs. Saving Throw',
      subtitle: 'Keduanya memakai 1d20 + bonus, namun menjawab situasi yang berkebalikan di meja.',
      abilityCheck: {
        title: 'Ability Check — Aksi Aktif',
        trigger: 'Terjadi saat KAMU sengaja mencoba sesuatu yang berisiko.',
        example: 'Membuka gembok besi atau mengamati gerak-gerik mencurigakan di lorong.',
      },
      savingThrow: {
        title: 'Saving Throw — Reaksi Darurat',
        trigger: 'Terjadi saat BAHAYA tiba-tiba mengancam karaktermu.',
        example: 'Melompat menghindari reruntuhan langit-langit (Dexterity save) atau menahan sihir rasa takut (Wisdom save).',
      },
      advantageNote:
        'Advantage & Disadvantage (Aturan Ikonik 5e): Saat kondisi sangat menguntungkan, DM memberi Advantage (lempar dua d20, ambil yang terbesar) atau sebaliknya Disadvantage.',
    },
    combatAnatomy: {
      title: '4. Armor Class, Hit Points & Death Saving Throws',
      subtitle: 'Angka tempur menggambarkan pertahanan, energi batin, dan ketangguhan — bukan sekadar luka fisik.',
      acTitle: 'Armor Class (AC)',
      acBody: 'AC memadukan zirah dan kelincahan (misalnya Leather Armor 11 + DEX +3 = AC 14, atau 16 dengan Perisai). Serangan musuh harus menyamai atau melampaui AC agar kena.',
      hpTitle: 'Hit Points (HP) & Temp HP',
      hpBody: 'HP adalah cadangan daya tahan fisik dan stamina. Temporary HP berfungsi sebagai perisai sementara yang terkikis lebih dulu sebelum HP asli turun.',
      deathSaveTitle: 'Death Saving Throws (Saat 0 HP)',
      deathSaveBody: 'Jatuh ke 0 HP membuat karakter pingsan, belum langsung gugur. Tiga kali hasil 10+ menstabilkan keadaan; tiga kegagalan berisiko fatal jika tak ditolong.',
      bannerImage: '/assets/editorial/editorial-combat-defense.jpg',
    },
    turnsAndInitiative: {
      title: '5. Initiative & Struktur Giliran 6 Detik',
      subtitle: 'Ketika ketegangan pecah menjadi pertempuran, waktu dibagi rapi menjadi putaran 6 detik.',
      initiativeSummary:
        'Semua peserta melempar Initiative (1d20 + Dexterity modifier) sekali di awal combat untuk mengurutkan giliran dari angka tertinggi ke terendah.',
      turnParts: [
        { part: 'Movement', limit: 'Sesuai Speed (mis. 30 ft)', examples: 'Bergeser ke balik perlindungan atau mendekati musuh.' },
        { part: 'Action', limit: '1 per giliran', examples: 'Menyerang, merapal mantra, Dash, Disengage, Dodge, Help, atau Hide.' },
        { part: 'Bonus Action', limit: '1 jika ada fitur pemicu', examples: 'Serangan cepat tambahan atau doa penyembuh singkat.' },
        { part: 'Reaction', limit: '1 per putaran penuh', examples: 'Respons kilat di luar giliranmu (mis. Opportunity Attack).' },
      ],
    },
    conditionsSection: {
      title: '6. Conditions & Status Effect',
      subtitle: 'Condition merangkum efek sementara secara jelas agar DM tidak perlu mengarang hukuman dadakan.',
      ruleNote:
        'Aturan resmi 5e 2024 menetapkan 15 Condition standar (seperti Blinded, Poisoned, Prone, Restrained). Di meja, DM juga boleh mencatat efek kustom atau hiasan kosmetik.',
      conditions: [
        { name: 'Prone', effect: 'Tengkurap: serangan panah jarak jauh lebih sulit mengenai, serangan dekat lebih berpeluang kena.' },
        { name: 'Poisoned', effect: 'Mendapat Disadvantage pada serangan dan ability check selama teracuni.' },
        { name: 'Restrained', effect: 'Kecepatan menjadi 0; terikat jaring atau rantai sehingga pertahanan terbuka.' },
        { name: 'Blinded', effect: 'Tidak bisa melihat sekitar; serangan terhadapmu mendapat Advantage.' },
        { name: 'Incapacitated', effect: 'Tidak bisa mengambil Action maupun Reaction — butuh pertolongan cepat rekan.' },
      ],
    },
  },
}

export const PLAYER_GUIDE_DATA: Record<Locale, PlayerGuideData> = {
  en: {
    title: 'Player Guide: Thriving at the Table',
    lead: 'Being a memorable Player has nothing to do with optimizing every decimal or overshadowing friends. It comes down to curiosity, teamwork, and clear intentions.',
    spotlightImage: '/assets/art/hero-kaelith-fullbody.jpg',
    pillars: [
      {
        number: '01',
        title: 'Understand Your Hero’s Heart — Not Every Paragraph',
        subtitle: 'Know your primary stats and one go-to tactic.',
        guidance: [
          'Before your first session, learn two things: what weapon or cantrip you reach for under pressure, and why your hero cares about this quest.',
          'Keep Armor Class, Max HP, and your two highest skills highlighted — those cover roughly eighty percent of your table questions.',
        ],
      },
      {
        number: '02',
        title: 'Roleplay Comfortably in Your Own Style',
        subtitle: 'Third-person narration counts as full roleplay.',
        guidance: [
          'Speak in first person ("Watch out, Bram!") whenever inspired, or switch effortlessly to third person ("Kaelith narrows her eyes and checks the ledger for forged seals").',
          'Focus on what your hero wants in the scene — curiosity, caution, loyalty, or humor — rather than performing a dramatic voice.',
        ],
      },
      {
        number: '03',
        title: 'Declare Intent Clearly Instead of Asking to Roll',
        subtitle: 'Describe the action first; let the DM ask for dice.',
        guidance: [
          'Say "I tap the hollow brick with my dagger hilt to listen for hidden hinges" rather than "Can I roll Investigation?"',
          'Clear descriptions help the DM reward smart ideas — sometimes you succeed without needing to risk a die roll at all!',
        ],
      },
      {
        number: '04',
        title: 'Protect Party Teamwork & Share the Spotlight',
        subtitle: 'D&D shines brightest when allies set each other up.',
        guidance: [
          'Notice when a quiet friend has not spoken in ten minutes and turn in-character: "Lyra, what do those tracks tell you?"',
          'Taking the Help action, flanking for a Rogue, or spending a spell slot to shield a comrade builds unforgettable table camaraderie.',
        ],
      },
      {
        number: '05',
        title: 'Stay Ready During Combat Turns',
        subtitle: 'Plan your next move while others resolve theirs.',
        guidance: [
          'Think roughly about where you want to move and which Action you favor before your name comes up in Initiative.',
          'Ask short clarifying questions ("Can I reach the bridge pillar?") early so turns feel crisp and cinematic.',
        ],
      },
      {
        number: '06',
        title: 'Grow Through Consequences, Not Only Numbers',
        subtitle: 'Let failed rolls and scars shape character evolution.',
        guidance: [
          'A Ranger who narrowly escapes an owlbear might adopt new caution around caves or learn a protective spell next level.',
          'Keep private character notes on NPC promises, suspicions, and personal debts to weave back into future sessions.',
        ],
      },
    ],
    sessionZeroChecklist: {
      title: 'Before Joining Any Campaign (Session Zero Habits)',
      items: [
        'Clarify campaign tone (heroic high fantasy, mystery, horror, or lighthearted comedy) before creating your hero.',
        'Agree on boundaries, schedule expectations, and how absences will be handled.',
        'Tie at least one thread of your backstory to another Player’s character so the party starts with natural trust.',
      ],
    },
  },
  id: {
    title: 'Panduan Pemain: Hidup di Meja Permainan',
    lead: 'Menjadi Pemain yang berkesan tidak menuntut hafalan rumus matematika. Kuncinya ada pada rasa ingin tahu, kerja sama tim, dan niat aksi yang jelas.',
    spotlightImage: '/assets/art/hero-kaelith-fullbody.jpg',
    pillars: [
      {
        number: '01',
        title: 'Pahami Inti Karaktermu, Bukan Semua Halaman Buku',
        subtitle: 'Cukup kenali atribut utama dan satu langkah andalan.',
        guidance: [
          'Sebelum sesi perdana, ketahui dua hal: senjata atau mantra andalanmu saat terdesak, dan alasan karaktermu ikut dalam perjalanan ini.',
          'Tandai AC, Max HP, dan dua skill terkuatmu — itu sudah menjawab mayoritas pertanyaan di meja.',
        ],
      },
      {
        number: '02',
        title: 'Ber-roleplay dengan Gaya yang Paling Nyaman',
        subtitle: 'Narasi orang ketiga sama sahnya dengan akting suara.',
        guidance: [
          'Berbicaralah sebagai karakter ("Awas, Bram!") bila bersemangat, atau tuturkan secara naratif ("Kaelith mengamati segel surat untuk mencari tanda pemalsuan").',
          'Fokuslah pada motivasi karaktermu di adegan tersebut — entah rasa penasaran, kehati-hatian, atau kesetiaan.',
        ],
      },
      {
        number: '03',
        title: 'Nyatakan Niat Aksi Terlebih Dahulu',
        subtitle: 'Ceritakan apa yang dilakukan karakter; biarkan DM meminta dadu.',
        guidance: [
          'Ucapkan "Saya ketuk batu dinding dengan gagang belati untuk mendengar rongga kosong" daripada langsung bertanya "Boleh lempar Investigation?"',
          'Deskripsi yang hidup memudahkan DM memberi apresiasi — ide cermat bahkan sering berhasil tanpa perlu melempar dadu!',
        ],
      },
      {
        number: '04',
        title: 'Jaga Kerja Tim & Bagikan Sorotan Meja',
        subtitle: 'D&D paling bersinar saat rekan saling membuka peluang.',
        guidance: [
          'Jika teman di sebelahmu belum mendapat giliran bicara, ajak ia berinteraksi: "Lyra, menurutmu jejak ini mengarah ke mana?"',
          'Mengambil aksi Help, menjaga posisi teman, atau melindungi penyihir ber-HP tipis menciptakan momen kebersamaan yang kuat.',
        ],
      },
      {
        number: '05',
        title: 'Siapkan Rencana Sebelum Giliran Combat Tiba',
        subtitle: 'Bayangkan langkahmu saat pemain lain sedang bergiliran.',
        guidance: [
          'Sudah memiliki gambaran kasar arah gerak dan Action pilihan membuat pertarungan mengalir cepat dan menegangkan.',
          'Ajukan pertanyaan singkat ("Apakah pilar itu terjangkau?") lebih awal agar tempo tidak melambat.',
        ],
      },
      {
        number: '06',
        title: 'Tumbuh Melalui Cerita, Bukan Sekadar Angka',
        subtitle: 'Biarkan kegagalan dan pengalaman membentuk karaktermu.',
        guidance: [
          'Kejadian nyaris celaka saat melawan owlbear bisa menginspirasi pilihan skill atau mantra pelindung di level berikutnya.',
          'Simpan catatan pribadi tentang janji NPC dan kecurigaan karaktermu agar alur cerita terasa menyatu.',
        ],
      },
    ],
    sessionZeroChecklist: {
      title: 'Kebiasaan Sehat Sebelum Memulai Campaign (Session Zero)',
      items: [
        'Sepakati nuansa cerita bersama meja (fantasi heroik, misteri gelap, atau komedi ringan) sejak awal.',
        'Diskusikan batas kenyamanan topik cerita, jadwal berkumpul, serta aturan jika ada yang berhalangan hadir.',
        'Hubungkan sedikit latar belakang karaktermu dengan karakter Pemain lain agar party langsung punya ikatan.',
      ],
    },
  },
}

export const DUNGEON_MASTER_DATA: Record<Locale, DungeonMasterData> = {
  en: {
    title: 'Dungeon Master Guide: Crafting Living Worlds',
    lead: 'Running D&D does not mean memorizing every monster statblock or writing a fantasy novel. A great Dungeon Master creates enticing problems and stays curious about how the Players solve them.',
    principles: [
      {
        number: '01',
        title: 'Facilitator & Referee, Never an Adversary',
        summary: 'You portray antagonists truthfully, while rooting privately for a thrilling story.',
        practicalTip: 'Ask yourself what intelligent monsters realistically do next — flee when outmatched, negotiate, or guard their lair — rather than trying to outsmart the party at all costs.',
      },
      {
        number: '02',
        title: 'Prepare Situations, Not Rigid Scripts',
        summary: 'Players always surprise you — prepare problems instead of predetermined solutions.',
        practicalTip: 'Know who wants what in a town or ruin, place three vivid clues, and stay ready to improvise when the party knocks on an unexpected door.',
      },
      {
        number: '03',
        title: 'Pace Encounters Around Tension & Variety',
        summary: 'Mix social dilemmas, environmental hazards, and meaningful battles.',
        practicalTip: 'Give combat rooms elevation, locked levers, or shifting weather so Victory means more than trading HP numbers until zero.',
      },
      {
        number: '04',
        title: 'Keep Combat Crisp & Information Fair',
        summary: 'Protect table clarity by hiding secret monster stats while telegraphing visible danger.',
        practicalTip: 'Describe wounds cinematically ("The owlbear’s feathers bristle as it staggers below half strength") before players check raw monster HP numbers.',
      },
    ],
    bestiarySection: {
      title: 'Encounter Design Examples — Thinking Beyond Statblocks',
      subtitle: 'Curated bestiary art illustrating how four classic D&D creatures teach distinct DM encounter lessons.',
      entries: [
        {
          name: 'Goblin Scout',
          role: 'Cunning Skirmisher',
          lesson: 'Teaches DMs about ambush terrain, hit-and-run tactics, and enemies that surrender or bargain when outnumbered.',
          image: '/assets/art/monster-goblin.jpg',
        },
        {
          name: 'Dire Wolf',
          role: 'Pack Predator',
          lesson: 'Demonstrates Pack Tactics — rewarding teamwork on the monster side while giving Rangers or Druids non-combat ways to handle beasts.',
          image: '/assets/art/monster-dire-wolf.jpg',
        },
        {
          name: 'Owlbear',
          role: 'Territorial Brute',
          lesson: 'Shows how raw damage and roar intimidation turn a simple forest clearing into an unforgettable survival encounter.',
          image: '/assets/art/monster-owlbear.jpg',
        },
        {
          name: 'Vampire Spawn',
          role: 'Gothic Lurker',
          lesson: 'Introduces dramatic stakes: darkness, regeneration hints, and why silvered steel or sunlight changes a fight.',
          image: '/assets/art/monster-vampire-spawn.jpg',
        },
      ],
    },
    campaignCraft: {
      title: 'Building Sustainable Campaigns',
      bannerDark: '/assets/editorial/editorial-dm-campaign-craft.jpg',
      bannerLight: '/assets/editorial/editorial-dm-campaign-craft.jpg',
      points: [
        'Start small: one tavern hub, two rumors, and one short three-room ruin beat designing an entire continent before Session 1.',
        'End every session with a clear cliffhanger or choice so preparing next week takes half the effort.',
        'Listen closely to Player theories during breaks — sometimes their wildest guess is even better than your original mystery!',
      ],
    },
  },
  id: {
    title: 'Panduan Dungeon Master: Merangkai Dunia Hidup',
    lead: 'Menjadi Dungeon Master bukan soal menghafal seluruh isi buku monster atau menulis novel tebal. DM hebat cukup menyiapkan persoalan menarik dan penasaran melihat cara Pemain memecahkannya.',
    principles: [
      {
        number: '01',
        title: 'Wasit & Pengisah Dunia, Bukan Lawan Pemain',
        summary: 'Kamu memerankan musuh secara jujur, sambil diam-diam berharap kisah terbaik tercipta.',
        practicalTip: 'Tanyakan pada dirimu apa tindakan realistis monster — mundur saat terdesak, bernegosiasi, atau menjaga sarangnya — bukan berusaha mengalahkan teman bermain.',
      },
      {
        number: '02',
        title: 'Siapkan Situasi, Bukan Naskah Kaku',
        summary: 'Pemain selalu penuh kejutan — siapkan masalahnya, bukan satu jawaban tunggal.',
        practicalTip: 'Tentukan siapa menginginkan apa di sebuah kota atau reruntuhan, siapkan tiga petunjuk jelas, lalu bersiaplah berimprovisasi ketika party mengambil jalan tak terduga.',
      },
      {
        number: '03',
        title: 'Atur Ritme Tantangan & Variasi Adegan',
        summary: 'Padukan dilema sosial, bahaya lingkungan, dan pertempuran bermakna.',
        practicalTip: 'Beri medan tempur variasi ketinggian, tuas pintu, atau cuaca agar kemenangan terasa lebih kaya daripada sekadar mengadu angka HP.',
      },
      {
        number: '04',
        title: 'Jaga Kejelasan Combat & Batas Informasi',
        summary: 'Rahasiakan angka monster yang belum terungkap sambil melukiskan tanda bahaya secara visual.',
        practicalTip: 'Gambarkan kondisi musuh secara sinematik ("Bulu owlbear rontok dan napasnya memburu di separuh tenaga") tanpa harus membuka seluruh statblock ke meja.',
      },
    ],
    bestiarySection: {
      title: 'Contoh Desain Encounter — Belajar dari Bestiary',
      subtitle: 'Empat makhluk klasik D&D yang memberi pelajaran praktis tentang penyusunan adegan bagi DM pemula.',
      entries: [
        {
          name: 'Goblin Scout',
          role: 'Penyerang Cerdik',
          lesson: 'Mengajarkan taktik penyergapan, pemanfaatan persembunyian, serta musuh yang bisa menyerah atau ditanyai jika terkepung.',
          image: '/assets/art/monster-goblin.jpg',
        },
        {
          name: 'Dire Wolf',
          role: 'Pemburu Berkelompok',
          lesson: 'Memperlihatkan bahaya koordinasi kawanan — sekaligus membuka peluang non-tempur untuk menjinakkan atau mengalihkan perhatian hewan liar.',
          image: '/assets/art/monster-dire-wolf.jpg',
        },
        {
          name: 'Owlbear',
          role: 'Penjaga Teritori',
          lesson: 'Menunjukkan bagaimana ancaman fisik kuat mengubah jalur hutan biasa menjadi momen bertahan hidup yang mendebarkan.',
          image: '/assets/art/monster-owlbear.jpg',
        },
        {
          name: 'Vampire Spawn',
          role: 'Ancaman Gotik',
          lesson: 'Memperkenalkan ketegangan misteri, regenerasi malam hari, serta pentingnya petunjuk kelemahan cahaya matahari.',
          image: '/assets/art/monster-vampire-spawn.jpg',
        },
      ],
    },
    campaignCraft: {
      title: 'Merawat Campaign Jangka Panjang',
      bannerDark: '/assets/editorial/editorial-dm-campaign-craft.jpg',
      bannerLight: '/assets/editorial/editorial-dm-campaign-craft.jpg',
      points: [
        'Mulai dari skala kecil: satu kedai, dua rumor lokal, dan satu reruntuhan tiga ruangan jauh lebih efektif daripada menggambar seluruh benua di hari pertama.',
        'Akhiri sesi di titik pilihan yang jelas agar persiapan pertemuan berikutnya menjadi sangat ringan.',
        'Dengarkan teori para Pemain saat jeda — terkadang dugaan mereka bahkan lebih menarik daripada rencana awalmu.',
      ],
    },
  },
}

export const COMPANION_PAGE_DATA: Record<Locale, CompanionPageData> = {
  en: {
    title: 'Rolleum — About the Android D&D Companion',
    lead: 'Designed natively for Kotlin & Jetpack Compose with Supabase real-time sync, Rolleum supports face-to-face Dungeons & Dragons sessions without turning your table into a video game.',
    statusBanner: {
      badge: 'Honest Project Status',
      text: 'Product specifications, Core MVP UX baseline, Design System v0.4, FigCraft wireframes, and curated visual assets are complete — pending final sign-off ahead of Android & Supabase implementation. No APK download or release date is promised yet.',
    },
    philosophy: {
      title: 'Why Build a Companion Instead of a Virtual Tabletop?',
      body: [
        'Many tabletop apps try to pull players onto a shared screen with tactical grids, voice channels, and automated animations. At an in-person table, that replaces conversation with staring at phones.',
        'Rolleum takes the opposite path: eye contact stays across the table, physical dice stay in your hand, and the app acts purely as a quiet organizer for HP, initiative order, monster visibility, and character records.',
      ],
      principles: [
        {
          title: 'Physical Dice Stay Primary',
          detail: 'Players can roll real table dice and simply log their rolled Initiative score, or use the integrated d20 + modifier roll.',
        },
        {
          title: 'Reusable Characters, Isolated Campaigns',
          detail: 'Your global Character Profile lives in your library separately from Campaign State — HP and loot in one campaign never leak into another.',
        },
        {
          title: 'Clear Authority & Privacy Boundaries',
          detail: 'The DM owns HP, conditions, monster visibility, and final turn order; Players own private Character Notes hidden even from the DM.',
        },
      ],
    },
    perspectives: {
      title: 'Two Tailored Experiences in One Unified System',
      subtitle: 'Role assignment is per campaign membership — the same user account can serve as DM in one campaign and Player in another.',
      playerTabLabel: 'Player Experience',
      dmTabLabel: 'Dungeon Master Workspace',
      playerFeatures: [
        { name: 'Global Character Library & Guided Creation', detail: 'Build heroes step-by-step with draft saving, reusable profiles, and preset fantasy portraits.' },
        { name: 'Hero Showcase & Traditional 5e Sheet Toggle', detail: 'Enjoy a clean RPG hero focus (`SCR-P01`) or inspect full 2024 sheet breakdowns (`SCR-P02`) from the exact same data.' },
        { name: 'Real-Time Campaign State & Basic Equipment', detail: 'Watch HP, Temp HP, Death Saving Throws, campaign Level, and conditions update live while keeping Private Notes encrypted from the DM.' },
      ],
      dmFeatures: [
        { name: 'Invite-Only Campaign Room & Session Control', detail: 'Generate/rotate reusable invite codes, oversee party readiness, and open or close Sessions cleanly (`SCR-D01`).' },
        { name: 'Live Combat Initiative, HP & Status Authority', detail: 'Track turns with physical or digital rolls, adjust HP/Temp HP manually, log Death Saves, and separate Rules Conditions from Custom/Cosmetic effects (`SCR-D02`).' },
        { name: 'Monster Manager with Per-Field Visibility', detail: 'Keep full statblocks behind the DM screen while selectively revealing monster name, portrait, wounded condition, or HP bar to Players (`SCR-D03`).' },
      ],
      playerScreens: [
        { code: 'SCR-P01', label: 'Hero Showcase (Dark / Light)', imageDark: '/assets/mockups/scr-p01-expanded-dark.png', imageLight: '/assets/mockups/scr-p01-expanded-light.png' },
        { code: 'SCR-P01 Mobile', label: 'Tabletop One-Handed View', imageDark: '/assets/mockups/scr-p01-mobile-dark.png', imageLight: '/assets/mockups/scr-p01-expanded-light.png' },
      ],
      dmScreens: [
        { code: 'SCR-D01', label: 'DM Control Center & Party Overview', imageDark: '/assets/mockups/scr-d01-mobile.png', imageLight: '/assets/mockups/scr-g01-g02-expanded.png' },
        { code: 'SCR-D02', label: 'Initiative Tracker & Combat Controls', imageDark: '/assets/mockups/scr-d02-mobile.png', imageLight: '/assets/mockups/scr-g01-g02-expanded.png' },
      ],
    },
    scopeTable: {
      title: 'Verified Product Roadmap Boundary',
      subtitle: 'Guided strictly by approved-decisions.md & mvp-requirements.md so newcomers know exactly what ships first versus later.',
      columns: ['Domain', 'Core MVP (First Release Baseline)', 'Deferred to Post-Release Development'],
      rows: [
        { area: 'Dice Support', mvp: 'Integrated Initiative roll (d20 + modifier) plus physical table dice score entry.', later: 'Full multi-die roller interface, Advantage toggle, and Roll History.' },
        { area: 'HP & Rest', mvp: 'DM manual HP / Temp HP / Death Saving Throw control synced in real time.', later: 'Automated Short Rest / Long Rest workflows and Resurrection tracking.' },
        { area: 'Notes & Logs', mvp: 'Private Player Character Notes invisible to everyone else including the DM.', later: 'DM Official Session Notes, Recaps, and dedicated Campaign Activity Log.' },
        { area: 'World & Maps', mvp: 'Simple Session start/end persistence across sessions.', later: 'Quests, NPCs, Timelines, House Rules, and zoom/pan Reference Maps.' },
      ],
      excludedTitle: 'Explicitly Out of Scope (What Rolleum Will Never Become)',
      excludedItems: [
        'No Tactical VTT battlemap grids or token dragging stealing tabletop eye contact.',
        'No voice/video calling or automated AI Co-DM generating unapproved story decisions.',
        'No gacha cosmetic shop or idle auto-battler mechanics.',
      ],
    },
    ctaSection: {
      title: 'Ready to Step Into Your First Tabletop Session?',
      body: 'Start with our beginner-friendly D&D guide to understand storytelling, roles, and characters while Rolleum prepares for Android implementation.',
      ctaLabel: 'Explore Beginner D&D Guide',
    },
  },
  id: {
    title: 'Rolleum — Mengenal Aplikasi Android D&D Companion',
    lead: 'Dirancang secara native dengan Kotlin & Jetpack Compose serta sinkronisasi real-time Supabase, Rolleum mendampingi sesi D&D tatap muka tanpa mengubah meja bermain menjadi video game.',
    statusBanner: {
      badge: 'Status Pengembangan Jujur',
      text: 'Dokumen produk, baseline UX Core MVP, Design System v0.4, wireframe FigCraft, serta aset visual sudah rampung — menunggu persetujuan final sebelum implementasi Android & Supabase dimulai. Belum ada file unduhan APK maupun janji tanggal rilis.',
    },
    philosophy: {
      title: 'Mengapa Pendamping Meja, Bukan Virtual Tabletop?',
      body: [
        'Banyak aplikasi RPG digital justru menarik perhatian pemain ke layar melalui grid tempur virtual dan efek otomatis. Saat bermain tatap muka, hal itu mengurangi interaksi hangat antarteman.',
        'Rolleum memilih arah sebaliknya: tatapan mata tetap terjaga di meja, dadu fisik tetap menjadi bintang utama, dan ponsel cukup meringkas HP, urutan giliran, monster, serta catatan karakter.',
      ],
      principles: [
        {
          title: 'Dadu Fisik Tetap Utama',
          detail: 'Pemain bebas menggulirkan dadu fisik lalu mencatat angka Initiative-nya, atau memakai guliran d20 + modifier terintegrasi.',
        },
        {
          title: 'Karakter Terpakai Ulang, State Terpisah',
          detail: 'Character Profile global terpisah dari Campaign State — HP dan perlengkapan di satu campaign tidak bercampur ke campaign lain.',
        },
        {
          title: 'Batas Hak Akses & Privasi Tegas',
          detail: 'DM memegang kendali HP, status effect, dan visibilitas monster; Pemain memiliki catatan privat yang tidak bisa dibuka bahkan oleh DM.',
        },
      ],
    },
    perspectives: {
      title: 'Dua Sudut Pandang dalam Satu Sistem',
      subtitle: 'Peran ditetapkan per keanggotaan campaign — satu akun bisa menjadi DM di satu petualangan dan Pemain di petualangan lain.',
      playerTabLabel: 'Pengalaman Pemain',
      dmTabLabel: 'Ruang Kerja DM',
      playerFeatures: [
        { name: 'Character Library Global & Pembuatan Terpandu', detail: 'Buat pahlawan langkah demi langkah dengan fitur simpan draf, profil lintas campaign, dan potret fantasi resmi.' },
        { name: 'Hero Showcase & Lembar 5e Tradisional', detail: 'Nikmati tampilan RPG hero (`SCR-P01`) atau buka lembar data 2024 lengkap (`SCR-P02`) dari satu sumber data yang sama.' },
        { name: 'Update Campaign Real-Time & Catatan Privat', detail: 'Pantau HP, Temp HP, Death Saves, Level, dan kondisi secara real-time sambil menjaga catatan pribadi tetap rahasia dari DM.' },
      ],
      dmFeatures: [
        { name: 'Room Undangan & Manajemen Sesi Sederhana', detail: 'Buat kode undangan unik, pantau kesiapan party, serta buka atau akhiri sesi dengan rapi (`SCR-D01`).' },
        { name: 'Kontrol Initiative, HP & Kondisi Terpadu', detail: 'Kelola giliran dari dadu fisik atau digital, ubah HP/Temp HP manual, catat Death Saves, dan bedakan Condition resmi dengan efek kustom (`SCR-D02`).' },
        { name: 'Manajemen Monster dengan Visibilitas Per-Field', detail: 'Lihat data monster lengkap di balik layar DM sambil memilih kolom mana (nama, potret, kondisi luka, atau HP) yang tampak di layar Pemain (`SCR-D03`).' },
      ],
      playerScreens: [
        { code: 'SCR-P01', label: 'Hero Showcase (Dark / Light)', imageDark: '/assets/mockups/scr-p01-expanded-dark.png', imageLight: '/assets/mockups/scr-p01-expanded-light.png' },
        { code: 'SCR-P01 Mobile', label: 'Tampilan Meja Satu Tangan', imageDark: '/assets/mockups/scr-p01-mobile-dark.png', imageLight: '/assets/mockups/scr-p01-expanded-light.png' },
      ],
      dmScreens: [
        { code: 'SCR-D01', label: 'DM Control Center & Ringkasan Party', imageDark: '/assets/mockups/scr-d01-mobile.png', imageLight: '/assets/mockups/scr-g01-g02-expanded.png' },
        { code: 'SCR-D02', label: 'Initiative Tracker & Kontrol Combat', imageDark: '/assets/mockups/scr-d02-mobile.png', imageLight: '/assets/mockups/scr-g01-g02-expanded.png' },
      ],
    },
    scopeTable: {
      title: 'Batas Cakupan Pengembangan Resmi',
      subtitle: 'Mengacu langsung pada approved-decisions.md dan mvp-requirements.md agar ruang lingkup rilis awal selalu jujur dan jelas.',
      columns: ['Area', 'Core MVP (Rilis Pertama)', 'Pengembangan Pasca-Rilis'],
      rows: [
        { area: 'Dukungan Dadu', mvp: 'Roll Initiative terintegrasi (d20 + modifier) dan input hasil dadu fisik.', later: 'Dice Roller penuh (d4–d100), mode Advantage, dan Roll History.' },
        { area: 'HP & Pemulihan', mvp: 'DM memperbarui HP, Temp HP, dan Death Saves secara manual & real-time.', later: 'Alur Short Rest / Long Rest otomatis dan Resurrection.' },
        { area: 'Catatan & Log', mvp: 'Private Character Notes per Pemain (rahasia bagi DM dan pemain lain).', later: 'Official Session Notes DM, Recap, dan Campaign Activity Log.' },
        { area: 'Dunia & Peta', mvp: 'Kontrol mulai/akhir Session dan ketahanan progres lintas sesi.', later: 'Quest, NPC, Linimasa, House Rules, dan Reference Maps zoom/pan.' },
      ],
      excludedTitle: 'Di Luar Ruang Lingkup Produk',
      excludedItems: [
        'Bukan VTT taktis dengan peta grid/token gerak dan obrolan suara/video.',
        'Bukan generator cerita AI otomatis atau AI Co-DM yang mengubah campaign tanpa persetujuan DM.',
        'Tanpa toko kosmetik gacha ataupun mekanik game idle.',
      ],
    },
    ctaSection: {
      title: 'Siap Memulai Sesi Tabletop Pertamamu?',
      body: 'Pelajari alur bercerita, peran pemain, dan dasar karakter lewat panduan pemula kami selagi Rolleum melanjutkan tahap pengembangan aplikasi Android.',
      ctaLabel: 'Buka Panduan Pemula D&D',
    },
  },
}
