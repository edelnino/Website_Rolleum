import type { KnowledgeRoute, Locale } from '../../context/SiteContext'

export interface HomePageData {
  hero: {
    headline: string
    subcopy: string
    primaryCta: string
    secondaryCta: string
    d20Caption: string
  }
  whatIsDnd: {
    title: string
    lead: string
    paragraphs: string[]
    keyPillars: Array<{ title: string; detail: string }>
    imageDark: string
    imageLight: string
    imageCaption: string
  }
  howItWorks: {
    title: string
    lead: string
    steps: Array<{ step: string; title: string; body: string }>
    rolesSplit: {
      playerTitle: string
      playerRole: string
      playerPoints: string[]
      dmTitle: string
      dmRole: string
      dmPoints: string[]
    }
  }
  exploreWorld: {
    title: string
    lead: string
    topics: Array<{
      route: KnowledgeRoute
      title: string
      summary: string
      meta: string
      image: string
    }>
  }
  featuredResources: {
    title: string
    lead: string
    articles: Array<{
      route: KnowledgeRoute
      tag: string
      title: string
      excerpt: string
      readTime: string
    }>
  }
  companionIntro: {
    title: string
    lead: string
    paragraphs: string[]
    highlights: string[]
    cta: string
    mockupDark: string
    mockupLight: string
    mockupCaption: string
  }
}

export interface LearnDndData {
  title: string
  lead: string
  sections: Array<{
    id: string
    title: string
    lead: string
    body: string[]
    callout?: { label: string; text: string }
    image?: string
  }>
  sessionTimeline: Array<{
    phase: string
    title: string
    description: string
  }>
  gameplayLoop: Array<{
    numeral: string
    actor: string
    title: string
    example: string
  }>
  diceExample: {
    title: string
    ruleDistinction: string
    scenario: string
    breakdown: Array<{ label: string; value: string; note: string }>
    outcome: string
  }
  mythsFaq: {
    title: string
    items: Array<{ q: string; a: string }>
  }
}

export const HOME_DATA: Record<Locale, HomePageData> = {
  en: {
    hero: {
      headline: 'YOUR ADVENTURE STARTS HERE.',
      subcopy:
        'Discover the world of Dungeons & Dragons. Learn the rules, explore your character, and understand the adventures that await around the table.',
      primaryCta: 'Start Exploring',
      secondaryCta: 'Explore D&D Companion',
      d20Caption: 'The iconic 20-sided die — symbol of uncertain fate. Move your cursor to inspect.',
    },
    whatIsDnd: {
      title: 'A story told together around a table.',
      lead: 'Dungeons & Dragons (D&D) is a collaborative tabletop role-playing game (TTRPG). There is no screen to beat and no single winner — your group weaves an unfolding fantasy chronicle through conversation, imagination, and the roll of dice.',
      paragraphs: [
        'One participant takes the role of the Dungeon Master (DM), acting as narrator, worldbuilder, and referee. Everyone else becomes a Player, portraying an individual adventurer — from a shielded dwarf fighter to a studious elf wizard.',
        'Everything happens through shared dialogue: the DM sets the scene, Players declare what their heroes attempt, and polyhedral dice decide the outcome only when a choice carries real risk or uncertainty.',
      ],
      keyPillars: [
        {
          title: 'Collaborative Storytelling',
          detail: 'There is no pre-written script. Choices permanently alter towns, alliances, and mysteries.',
        },
        {
          title: 'Meaningful Uncertainty',
          detail: 'You do not roll dice to walk down a quiet hallway — only when leaping a chasm or bluffing a guard.',
        },
        {
          title: 'Built for Friends',
          detail: 'All you need to begin is imagination, paper or a companion sheet, a set of dice, and a curious group.',
        },
      ],
      imageDark: '/assets/chrome/banner-sanctuary-dark.png',
      imageLight: '/assets/chrome/banner-sanctuary-vellum.png',
      imageCaption: 'Concept illustration from the Rolleum visual archive: a party gathering before the next quest.',
    },
    howItWorks: {
      title: 'How a single moment unfolds',
      lead: 'From opening a dusty dungeon door to negotiating with a dragon, every scene follows one natural conversational rhythm.',
      steps: [
        {
          step: '01',
          title: 'The DM describes the scene',
          body: 'The Dungeon Master paints what your characters see, hear, and sense — a flickering torchlit bridge guarded by suspicious silhouettes.',
        },
        {
          step: '02',
          title: 'Players decide what to do',
          body: 'You respond in any creative way you imagine: speak carefully, inspect the stonework for traps, or ready your bow.',
        },
        {
          step: '03',
          title: 'Dice resolve the risk',
          body: 'When success is uncertain, you roll a 20-sided die (d20) and add the modifier representing your character’s training.',
        },
        {
          step: '04',
          title: 'The story reacts',
          body: 'High rolls spark triumphs; low rolls create clever twists, setbacks, and memorable complications that propel the tale forward.',
        },
      ],
      rolesSplit: {
        playerTitle: 'The Player',
        playerRole: 'Protagonist & Decision Maker',
        playerPoints: [
          'Shapes one hero’s personality, backstory, and choices.',
          'Cooperates with party allies to solve problems creatively.',
          'Tracks abilities, equipment, spells, and personal notes.',
        ],
        dmTitle: 'The Dungeon Master',
        dmRole: 'Worldbuilder, Narrator & Referee',
        dmPoints: [
          'Prepares locations, mysteries, non-player characters, and encounters.',
          'Plays the world’s reactions fairly without playing against the party.',
          'Calls for ability checks, manages combat order, and keeps pace engaging.',
        ],
      },
    },
    exploreWorld: {
      title: 'Explore the Pillars of D&D',
      lead: 'Choose a chapter below to step inside a focused, beginner-friendly field guide.',
      topics: [
        {
          route: 'learn',
          title: 'Learn D&D',
          summary: 'Absolute beginner orientation: session flow, storytelling etiquette, and dispelling common myths.',
          meta: 'Foundation Guide',
          image: '/assets/dungeon/scene_banner_tavern_hearth.webp',
        },
        {
          route: 'characters',
          title: 'Character Guide',
          summary: 'Understand Classes, 2024 Species, Backgrounds, the Six Ability Scores, equipment, and growth.',
          meta: 'D&D 5e (2024)',
          image: '/assets/art/avatar-lyra-bust.jpg',
        },
        {
          route: 'mechanics',
          title: 'Game Mechanics',
          summary: 'Visual diagrams of the d20 formula, dice notation, Armor Class, Hit Points, Initiative, and Conditions.',
          meta: 'Rules Anatomy',
          image: '/assets/editorial/editorial-combat-defense.jpg',
        },
        {
          route: 'player',
          title: 'Player Guide',
          summary: 'Practical table habits for roleplaying comfortably, sharing spotlight, and staying tactical.',
          meta: 'At the Table',
          image: '/assets/art/avatar-bram-bust.jpg',
        },
        {
          route: 'dm',
          title: 'Dungeon Master',
          summary: 'How to prep situations instead of rigid scripts, balance monsters, and lead memorable campaigns.',
          meta: 'Campaign Craft',
          image: '/assets/editorial/editorial-dm-campaign-craft.jpg',
        },
      ],
    },
    featuredResources: {
      title: 'Featured Reading for First-Timers',
      lead: 'Short editorial primers designed to answer the exact questions newcomers ask before their first session.',
      articles: [
        {
          route: 'learn',
          tag: 'Beginner Mythbusting',
          title: 'Do I have to speak in theatrical voices to play D&D?',
          excerpt: 'No — describing your character’s actions in the third person ("Lyra checks the lock") is just as authentic as first-person acting.',
          readTime: '3 min read',
        },
        {
          route: 'mechanics',
          tag: 'Rules Primer',
          title: 'Why the 20-sided die (d20) sits at the center of almost every rule',
          excerpt: 'See how one visual pattern — d20 + Ability Modifier + Proficiency Bonus — unifies checks, saves, and attacks.',
          readTime: '4 min read',
        },
        {
          route: 'characters',
          tag: 'D&D 2024 Anatomy',
          title: 'From Species & Background to Class: assembling your first hero',
          excerpt: 'Understand how your character’s ancestry, past craft, and heroic calling combine into clear numbers.',
          readTime: '5 min read',
        },
        {
          route: 'dm',
          tag: 'First Session Prep',
          title: 'Preparing a playable dungeon scene in twenty minutes',
          excerpt: 'Learn why preparing three interesting problems and flexible NPCs beats writing a forty-page novel.',
          readTime: '4 min read',
        },
      ],
    },
    companionIntro: {
      title: 'Meet Rolleum: Built to Serve the Physical Table',
      lead: 'Our upcoming Android application, Rolleum (D&D Campaign Companion), keeps campaign records and combat math organized while you keep rolling physical dice face-to-face.',
      paragraphs: [
        'Great tabletop tools stay invisible until you need them. Rolleum is not a Virtual Tabletop, not a voice chat room, and not an automated idle game — there are no battlemaps stealing eye contact across the table.',
        'Instead, Dungeon Masters control HP, monster visibility, conditions, and initiative order in real time, while Players keep reusable characters, equipment lists, and strictly private notes right in their hands.',
      ],
      highlights: [
        'Supports physical dice first — players enter real table rolls or use integrated digital Initiative.',
        'Separate Character Library vs. Campaign State so one hero never leaks progress across campaigns.',
        'Clear privacy rules: Player private notes remain hidden even from the Dungeon Master.',
      ],
      cta: 'Explore D&D Companion',
      mockupDark: '/assets/mockups/scr-p01-expanded-dark.png',
      mockupLight: '/assets/mockups/scr-p01-expanded-light.png',
      mockupCaption: 'Verified FigCraft design concept (SCR-P01) for the upcoming Android app — currently in pre-implementation.',
    },
  },
  id: {
    hero: {
      headline: 'PETUALANGANMU DIMULAI DI SINI.',
      subcopy:
        'Kenali dunia Dungeons & Dragons dari dasar. Pelajari aturan main, pahami pembentukan karakter, dan siapkan dirimu untuk kisah di meja permainan.',
      primaryCta: 'Mulai Menjelajah',
      secondaryCta: 'Kenali D&D Companion',
      d20Caption: 'Dadu 20 sisi yang ikonik — simbol ketidakpastian nasib. Arahkan kursor untuk melihat detail.',
    },
    whatIsDnd: {
      title: 'Cerita yang dirajut bersama di satu meja.',
      lead: 'Dungeons & Dragons (D&D) adalah permainan role-playing tabletop (TTRPG) kolaboratif. Tidak ada layar untuk ditamatkan dan tidak ada satu pemenang tunggal — kelompokmu menulis kisah fantasi lewat percakapan, imajinasi, dan lemparan dadu.',
      paragraphs: [
        'Satu orang berperan sebagai Dungeon Master (DM) yang menggambarkan dunia, menjiwai karakter pendukung, dan menjadi wasit aturan. Peserta lainnya menjadi Pemain yang menghidupkan satu pahlawan unik.',
        'Semuanya mengalir lewat dialog tatap muka: DM melukiskan situasi, Pemain memilih langkah kreatif karakternya, dan dadu hanya digulirkan ketika suatu tindakan mengandung risiko.',
      ],
      keyPillars: [
        {
          title: 'Cerita Kolaboratif',
          detail: 'Tidak ada naskah kaku. Keputusan pemain benar-benar mengubah nasib kota, sekutu, dan misteri.',
        },
        {
          title: 'Risiko yang Bermakna',
          detail: 'Kamu tidak melempar dadu untuk berjalan santai — hanya saat melompati jurang atau meyakinkan penjaga.',
        },
        {
          title: 'Ramah Pemula',
          detail: 'Yang dibutuhkan untuk mulai hanyalah rasa ingin tahu, catatan karakter, seperangkat dadu, dan teman bermain.',
        },
      ],
      imageDark: '/assets/chrome/banner-sanctuary-dark.png',
      imageLight: '/assets/chrome/banner-sanctuary-vellum.png',
      imageCaption: 'Ilustrasi arsip visual Rolleum: rombongan petualang bersiap sebelum memulai misi.',
    },
    howItWorks: {
      title: 'Bagaimana satu adegan berjalan',
      lead: 'Dari membuka pintu ruang bawah tanah hingga bernegosiasi dengan naga, setiap sesi selalu mengalir lewat empat langkah sederhana.',
      steps: [
        {
          step: '01',
          title: 'DM menggambarkan situasi',
          body: 'Dungeon Master melukiskan apa yang terlihat, terdengar, dan terasa — misalnya jembatan batu yang diterangi obor dan dijaga bayangan mencurigakan.',
        },
        {
          step: '02',
          title: 'Pemain memilih tindakan',
          body: 'Kamu bebas merespons sesuai nalar karaktermu: berbicara hati-hati, memeriksa jebakan di lantai, atau menyiapkan busur panah.',
        },
        {
          step: '03',
          title: 'Dadu menentukan hasil berisiko',
          body: 'Saat hasil belum pasti, kamu melempar dadu 20 sisi (d20) lalu menambahkan bonus keahlian karaktermu.',
        },
        {
          step: '04',
          title: 'Cerita terus bereaksi',
          body: 'Angka tinggi membuahkan keberhasilan; angka rendah memicu komplikasi seru yang tetap mendorong cerita ke babak baru.',
        },
      ],
      rolesSplit: {
        playerTitle: 'Pemain (Player)',
        playerRole: 'Protagonis & Pengambil Keputusan',
        playerPoints: [
          'Membentuk kepribadian, latar belakang, dan pilihan satu pahlawan.',
          'Bekerja sama dengan anggota party untuk memecahkan rintangan.',
          'Mengelola kemampuan, perlengkapan, sihir, dan catatan pribadi.',
        ],
        dmTitle: 'Dungeon Master (DM)',
        dmRole: 'Pengisah Dunia, Sutradara & Wasit',
        dmPoints: [
          'Menyiapkan lokasi, misteri, NPC, dan pertempuran yang hidup.',
          'Memainkan reaksi dunia secara adil, bukan menjadi lawan pribadi pemain.',
          'Meminta uji kemampuan (check), menjaga urutan giliran, dan mengatur ritme cerita.',
        ],
      },
    },
    exploreWorld: {
      title: 'Jelajahi Pilar Pengetahuan D&D',
      lead: 'Pilih bab di bawah ini untuk membuka panduan terstruktur sesuai kebutuhanmu.',
      topics: [
        {
          route: 'learn',
          title: 'Belajar D&D',
          summary: 'Pengenalan pemula mutlak: alur satu sesi, cara bercerita di meja, dan meluruskan mitos umum.',
          meta: 'Panduan Dasar',
          image: '/assets/dungeon/scene_banner_tavern_hearth.webp',
        },
        {
          route: 'characters',
          title: 'Panduan Karakter',
          summary: 'Mengenal Class, Species 2024, Background, 6 Ability Score, perlengkapan, dan perkembangan level.',
          meta: 'D&D 5e (2024)',
          image: '/assets/art/avatar-lyra-bust.jpg',
        },
        {
          route: 'mechanics',
          title: 'Mekanik Gim',
          summary: 'Diagram edukatif rumus d20, notasi dadu, Armor Class, Hit Points, Initiative, dan Conditions.',
          meta: 'Anatomi Aturan',
          image: '/assets/editorial/editorial-combat-defense.jpg',
        },
        {
          route: 'player',
          title: 'Panduan Pemain',
          summary: 'Kebiasaan baik di meja agar nyaman ber-roleplay, berbagi panggung, dan menjaga kerja tim.',
          meta: 'Etika & Taktik',
          image: '/assets/art/avatar-bram-bust.jpg',
        },
        {
          route: 'dm',
          title: 'Dungeon Master',
          summary: 'Menyiapkan situasi alih-alih naskah kaku, mengelola monster, dan meramu campaign jangka panjang.',
          meta: 'Seni Memandu',
          image: '/assets/editorial/editorial-dm-campaign-craft.jpg',
        },
      ],
    },
    featuredResources: {
      title: 'Bacaan Pilihan untuk Pemula',
      lead: 'Ringkasan ringkas untuk menjawab pertanyaan yang paling sering muncul sebelum sesi pertama.',
      articles: [
        {
          route: 'learn',
          tag: 'Meluruskan Mitos',
          title: 'Apakah saya harus jago akting suara teater untuk bermain D&D?',
          excerpt: 'Tidak perlu — menggambarkan tindakan karakter sebagai narasi ("Lyra memeriksa kunci") sama sahnya dengan berbicara langsung.',
          readTime: '3 mnt baca',
        },
        {
          route: 'mechanics',
          tag: 'Dasar Aturan',
          title: 'Mengapa dadu 20 sisi (d20) menjadi jantung hampir semua aturan',
          excerpt: 'Lihat bagaimana satu pola visual — d20 + Ability Modifier + Proficiency Bonus — menyatukan check, save, dan serangan.',
          readTime: '4 mnt baca',
        },
        {
          route: 'characters',
          tag: 'Anatomi D&D 2024',
          title: 'Dari Species & Background ke Class: merangkai pahlawan pertama',
          excerpt: 'Pahami bagaimana asal-usul, profesi lama, dan panggilan kepahlawanan bersatu menjadi angka yang mudah dibaca.',
          readTime: '5 mnt baca',
        },
        {
          route: 'dm',
          tag: 'Persiapan Sesi Pertama',
          title: 'Menyiapkan adegan dungeon dalam dua puluh menit',
          excerpt: 'Alasan mengapa menyiapkan tiga masalah menarik dan NPC yang luwes jauh lebih efektif daripada menulis novel panjang.',
          readTime: '4 mnt baca',
        },
      ],
    },
    companionIntro: {
      title: 'Kenali Rolleum: Pendamping untuk Meja Tatap Muka',
      lead: 'Aplikasi Android kami yang sedang dikembangkan, Rolleum (D&D Campaign Companion), merapikan catatan campaign dan hitungan combat sementara dadu fisik tetap bergulir di atas meja.',
      paragraphs: [
        'Alat pendamping yang baik tidak merebut perhatian dari teman bermainmu. Rolleum bukan Virtual Tabletop (VTT), bukan ruang obrolan video, dan bukan game idle otomatis.',
        'DM memegang kontrol HP, visibilitas monster, status effect, dan urutan initiative secara real-time, sementara Pemain menyimpan daftar karakter lintas campaign dan catatan privat yang tidak terlihat bahkan oleh DM.',
      ],
      highlights: [
        'Menjaga dadu fisik sebagai pengalaman utama — pemain bisa mencatat hasil lemparan dadu fisik.',
        'Memisahkan Character Library global dan state per-campaign agar progres tidak saling bercampur.',
        'Batas privasi jelas: catatan pribadi Pemain hanya bisa dibaca oleh pembuatnya sendiri.',
      ],
      cta: 'Lihat Halaman D&D Companion',
      mockupDark: '/assets/mockups/scr-p01-expanded-dark.png',
      mockupLight: '/assets/mockups/scr-p01-expanded-light.png',
      mockupCaption: 'Konsep desain FigCraft resmi (SCR-P01) untuk aplikasi Android yang sedang dalam tahap pengembangan.',
    },
  },
}

export const LEARN_DND_DATA: Record<Locale, LearnDndData> = {
  en: {
    title: 'Learn Dungeons & Dragons',
    lead: 'You do not need memorized rulebooks or acting training to sit at a D&D table. Learn how a tabletop RPG breathes, what happens in an evening session, and why every rule serves the story.',
    sections: [
      {
        id: 'what-is',
        title: 'What is a Tabletop Role-Playing Game?',
        lead: 'Imagine combining cooperative board games with shared improvisational storytelling.',
        body: [
          'In most video games, you choose from options pre-programmed by a studio. In Dungeons & Dragons, the world has no invisible walls. If your party reaches a locked iron gate, you can try picking the lock, climbing the ivy-covered tower wall, disguising yourselves as supply couriers, or bargaining with the sleepy sentry.',
          'Because there is a human Dungeon Master interpreting the world instead of a rigid script, unexpected creativity is rewarded rather than blocked.',
        ],
        callout: {
          label: 'Zero Hardware Barrier',
          text: 'D&D lives around a kitchen table, a living room, or a cafe — pencils, character sheets, and one set of polyhedral dice are plenty.',
        },
        image: '/assets/editorial/editorial-tabletop-party.jpg',
      },
      {
        id: 'storytelling',
        title: 'How Collaborative Storytelling Works',
        lead: 'Think of the DM as the camera lens and the Players as the protagonists inside the frame.',
        body: [
          'You never need to deliver dramatic monologues in a medieval accent unless you enjoy doing so. Describing your character from the outside ("Bram steps between the merchant and the bandit, raising his shield") works wonderfully and feels natural within minutes.',
          'Good D&D storytelling thrives on "Yes, and..." momentum: the DM presents an intriguing obstacle, and Players bounce ideas off one another until they decide on a plan.',
        ],
      },
    ],
    sessionTimeline: [
      {
        phase: 'Before the Session',
        title: 'Gather, Recap & Settle In',
        description:
          'Players bring their character sheets (or open their digital profile) while the group spends five minutes recapping where the story paused last time.',
      },
      {
        phase: 'During the Session',
        title: 'Explore, Converse & Encounter',
        description:
          'Hours pass seamlessly through three pillars of play: exploring mysterious ruins, talking with memorable NPCs, and resolving tense tactical combat when diplomacy breaks down.',
      },
      {
        phase: 'After the Session',
        title: 'Reflect & Update Progress',
        description:
          'Loot, surviving allies, lingering mysteries, HP state, and notes are recorded so the world picks up cleanly next week.',
      },
    ],
    gameplayLoop: [
      {
        numeral: 'I',
        actor: 'Dungeon Master',
        title: 'Describe the Environment',
        example: '"Rain lashes the rope bridge ahead. Halfway across, two planks have rotted loose above a rushing gorge."',
      },
      {
        numeral: 'II',
        actor: 'Players',
        title: 'Declare Intentions',
        example: '"I tie a hemp rope around my waist and hand the other end to Bram before testing the first wet board slowly."',
      },
      {
        numeral: 'III',
        actor: 'DM + Dice',
        title: 'Call for a Roll When Uncertain',
        example: '"Because the wood is slick and you are hurrying under storm winds, make a Dexterity (Acrobatics) check."',
      },
      {
        numeral: 'IV',
        actor: 'Dungeon Master',
        title: 'Narrate Consequences',
        example: 'Whether your hero leaps cleanly across or slips and dangles heroically from Bram’s rope, the story moves forward!',
      },
    ],
    diceExample: {
      title: 'How a Single Dice Roll Works (Worked Example)',
      ruleDistinction:
        'Educational Example: Simplified to show core 5e (2024) structure — not a playable die roller.',
      scenario: 'Lyra (Ranger) tries to leap across a cracked dungeon chasm under pressure.',
      breakdown: [
        { label: 'Natural Roll', value: '1d20 → 12', note: 'Rolled with physical or table die' },
        { label: 'Dexterity Modifier', value: '+3', note: 'Reflects Lyra’s natural agility' },
        { label: 'Proficiency (Acrobatics)', value: '+2', note: 'Earned training in nimble movement' },
        { label: 'Combined Total vs. Target (DC 15)', value: '17 ≥ 15', note: 'Success — clears the gap cleanly' },
      ],
      outcome:
        'Notice that Lyra’s training (+5 combined) turns a modest middle roll of 12 into a reliable heroic success.',
    },
    mythsFaq: {
      title: 'Common Beginner Myths — Cleared Up',
      items: [
        {
          q: 'Do I have to memorize hundreds of pages of rules before Session 1?',
          a: 'Not at all. As a beginner Player, you mainly need to know what your character wants to do and roughly what is written on your one-page sheet. The Dungeon Master guides you on which die to roll.',
        },
        {
          q: 'Is D&D only about fighting monsters?',
          a: 'No. Combat is only one of D&D’s three classic pillars alongside Exploration (puzzles, travel, discovery) and Social Interaction (negotiation, intrigue, comedy). Many unforgettable sessions contain zero combat.',
        },
        {
          q: 'Is the Dungeon Master trying to defeat the Players?',
          a: 'A fair DM is actually rooting for your party to have a compelling adventure! Monsters act according to their instincts, and tension feels real — but the DM’s goal is fun and fairness, not beating friends.',
        },
        {
          q: 'What if I roll badly or make a suboptimal choice?',
          a: 'Low rolls do not pause the game; they create dramatic twists. Dropping a torch, alerting a sleepy goblin, or breaking a lockpick often produces the funniest stories your group will retell for years.',
        },
      ],
    },
  },
  id: {
    title: 'Belajar Dungeons & Dragons',
    lead: 'Kamu tidak perlu menghafal buku tebal atau jago berakting untuk duduk di meja D&D. Pelajari bagaimana TTRPG bekerja, alur satu sesi, dan mengapa semua aturan hadir untuk melayani cerita.',
    sections: [
      {
        id: 'what-is',
        title: 'Apa Itu Permainan Role-Playing Tabletop (TTRPG)?',
        lead: 'Bayangkan memadukan papan permainan kooperatif dengan seni bercerita bersama teman.',
        body: [
          'Di kebanyakan video game, pilihanmu dibatasi oleh opsi yang sudah diprogram pengembang. Di D&D, dunia permainan tidak memiliki dinding tak kasatmata. Jika party menemukan gerbang besi terkunci, kamu bisa mencongkel kuncinya, memanjat menara, menyamar sebagai kurir logistik, atau membujuk penjaga.',
          'Karena ada Dungeon Master manusia yang merespons tindakanmu alih-alih komputer, ide kreatif yang tak terduga justru memperkaya permainan.',
        ],
        callout: {
          label: 'Mulai Tanpa Biaya Tinggi',
          text: 'D&D cukup dimainkan di meja makan, ruang tamu, atau kafe — bermodal pensil, lembar karakter, dan satu set dadu.',
        },
        image: '/assets/editorial/editorial-tabletop-party.jpg',
      },
      {
        id: 'storytelling',
        title: 'Cara Kerja Cerita Kolaboratif',
        lead: 'Anggap DM sebagai lensa kamera dunia, dan Pemain sebagai para tokoh utama di dalamnya.',
        body: [
          'Kamu sama sekali tidak wajib memakai suara teatrikal atau aksen abad pertengahan. Menuturkan aksi sebagai orang ketiga ("Bram melangkah ke depan melindungi rombongan dengan perisainya") sudah sepenuhnya benar dan nyaman untuk pemula.',
          'Cerita terbaik muncul dari kerja sama: DM menyajikan situasi menarik, lalu para Pemain berdiskusi menentukan rencana mereka.',
        ],
      },
    ],
    sessionTimeline: [
      {
        phase: 'Sebelum Sesi',
        title: 'Berkumpul & Mengulas Cerita',
        description:
          'Pemain membuka lembar karakter masing-masing sementara seluruh meja meluangkan lima menit mengingat titik berhentinya kisah minggu lalu.',
      },
      {
        phase: 'Selama Sesi',
        title: 'Eksplorasi, Dialog & Pertemuan',
        description:
          'Permainan mengalir melewati tiga pilar utama: menjelajahi reruntuhan misterius, berinteraksi dengan penduduk/NPC, serta pertempuran taktis bila diplomasi buntu.',
      },
      {
        phase: 'Sesudah Sesi',
        title: 'Menyimpan Progres & Catatan',
        description:
          'Sisa HP, perlengkapan baru, sekutu, dan misteri dicatat agar cerita bisa langsung dilanjutkan pada pertemuan berikutnya.',
      },
    ],
    gameplayLoop: [
      {
        numeral: 'I',
        actor: 'Dungeon Master',
        title: 'Melukiskan Lingkungan',
        example: '"Hujan deras mengguyur jembatan tali di depan kalian. Dua papan di bagian tengah tampak lapuk di atas jurang."',
      },
      {
        numeral: 'II',
        actor: 'Pemain',
        title: 'Menyatakan Niat & Aksi',
        example: '"Saya ikatkan tali di pinggang, lalu menyerahkan ujungnya ke Bram sebelum menapaki papan secara perlahan."',
      },
      {
        numeral: 'III',
        actor: 'DM + Dadu',
        title: 'Uji Dadu Saat Ada Risiko',
        example: '"Karena kayu licin diterpa angin kencang, silakan lakukan Dexterity (Acrobatics) check."',
      },
      {
        numeral: 'IV',
        actor: 'Dungeon Master',
        title: 'Menuturkan Konsekuensi',
        example: 'Baik melompat mulus maupun sempat terpeleset lalu ditahan oleh tali Bram, alur kisah tetap bergerak seru!',
      },
    ],
    diceExample: {
      title: 'Contoh Cara Kerja Satu Lemparan Dadu',
      ruleDistinction:
        'Contoh Edukatif: Disederhanakan untuk menunjukkan struktur 5e (2024) — bukan simulasi lempar dadu interaktif.',
      scenario: 'Lyra (Ranger) mencoba melompati celah batu dungeon yang licin saat terdesak.',
      breakdown: [
        { label: 'Hasil Dadu Alami', value: '1d20 → 12', note: 'Dilempar dengan dadu fisik di meja' },
        { label: 'Dexterity Modifier', value: '+3', note: 'Mencerminkan kelincahan alami Lyra' },
        { label: 'Proficiency (Acrobatics)', value: '+2', note: 'Latihan keterampilan akrobatik' },
        { label: 'Total vs Target (DC 15)', value: '17 ≥ 15', note: 'Berhasil menyeberangi celah dengan aman' },
      ],
      outcome:
        'Terlihat bahwa latihan karakter (+5 total bonus) mengubah angka dadu sedang (12) menjadi keberhasilan yang meyakinkan.',
    },
    mythsFaq: {
      title: 'Mitos Pemula yang Sering Keliru',
      items: [
        {
          q: 'Apakah saya harus hafal ratusan halaman aturan sebelum sesi pertama?',
          a: 'Tidak sama sekali. Sebagai pemula, cukup pahami keinginan karaktermu dan garis besar lembar karaktermu. Dungeon Master akan membantu memberi tahu dadu mana yang perlu dilempar.',
        },
        {
          q: 'Apakah D&D melulu soal bertarung melawan monster?',
          a: 'Tidak. Pertempuran hanyalah satu dari tiga pilar selain Eksplorasi (teka-teki, perjalanan, rahasia) dan Interaksi Sosial (negosiasi, intrik, komedi).',
        },
        {
          q: 'Apakah DM bertugas mengalahkan semua Pemain?',
          a: 'Sebaliknya — DM justru ingin petualanganmu terasa berkesan. Monster memang bertindak sesuai nalurinya agar tantangan terasa nyata, namun tujuan DM adalah keseruan bersama, bukan mengalahkan teman.',
        },
        {
          q: 'Bagaimana jika hasil dadu saya buruk atau rencana saya gagal?',
          a: 'Hasil buruk tidak menghentikan permainan; ia memicu kejutan dramatis. Obor padam atau membangunkan penjaga justru sering menjadi kenangan paling lucu di meja.',
        },
      ],
    },
  },
}
