import type { KnowledgeRoute, Locale } from '../../context/SiteContext'

export interface NavItem {
  id: KnowledgeRoute
  label: string
  shortLabel: string
}

export interface NavigationContent {
  brandName: string
  brandSubtitle: string
  skipToContent: string
  navItems: NavItem[]
  themeLabel: { toLight: string; toDark: string }
  localeLabel: string
  menuToggle: { open: string; close: string }
  footer: {
    tagline: string
    statusBadge: string
    sectionsHeading: string
    attributionsHeading: string
    attributions: string[]
    disclaimer: string
  }
}

export const HUB_NAV_DATA: Record<Locale, NavigationContent> = {
  en: {
    brandName: 'ROLLEUM',
    brandSubtitle: 'D&D Knowledge Hub',
    skipToContent: 'Skip to main content',
    navItems: [
      { id: 'home', label: 'Home', shortLabel: 'Home' },
      { id: 'learn', label: 'Learn D&D', shortLabel: 'Learn' },
      { id: 'characters', label: 'Character Guide', shortLabel: 'Characters' },
      { id: 'mechanics', label: 'Game Mechanics', shortLabel: 'Mechanics' },
      { id: 'player', label: 'Player Guide', shortLabel: 'Players' },
      { id: 'dm', label: 'Dungeon Master', shortLabel: 'DM Guide' },
      { id: 'companion', label: 'D&D Companion', shortLabel: 'Companion' },
    ],
    themeLabel: {
      toLight: 'Switch to Illuminated Vellum light theme',
      toDark: 'Switch to Warm Obsidian dark theme',
    },
    localeLabel: 'Switch language to Indonesian',
    menuToggle: {
      open: 'Open navigation menu',
      close: 'Close navigation menu',
    },
    footer: {
      tagline:
        'An educational gateway into Dungeons & Dragons (5e 2024 rules baseline) and the official guide to Rolleum — our in-person tabletop Android companion.',
      statusBadge: 'Product Design v0.4 Complete · Android App in Pre-Implementation',
      sectionsHeading: 'Knowledge Library',
      attributionsHeading: 'Open Licensing & Credits',
      attributions: [
        'D&D 5e (2024) System Reference Document 5.2.1 (SRD 5.2.1), Wizards of the Coast LLC, used under CC BY 4.0.',
        '3D D20 Relic model ("Dice d20 low-poly PBR") by Trung Le, Sketchfab (CC-BY-NC-4.0), normalized with obsidian & brass finish.',
        'RPG icons derived from Game-icons.net (Lorc, Delapouite, Sbed, Willdabeast, Skoll, Lucasms, Faithtoken, Badges, DarkZaitzev), CC BY 3.0. Fantasy UI borders by Kenney (CC0 1.0).',
      ],
      disclaimer:
        'Informational & educational publication. Original summaries based on D&D 5e (2024) concepts and approved Android product specifications.',
    },
  },
  id: {
    brandName: 'ROLLEUM',
    brandSubtitle: 'Pusat Pengetahuan D&D',
    skipToContent: 'Lewati ke konten utama',
    navItems: [
      { id: 'home', label: 'Beranda', shortLabel: 'Beranda' },
      { id: 'learn', label: 'Belajar D&D', shortLabel: 'Belajar' },
      { id: 'characters', label: 'Panduan Karakter', shortLabel: 'Karakter' },
      { id: 'mechanics', label: 'Mekanik Gim', shortLabel: 'Mekanik' },
      { id: 'player', label: 'Panduan Pemain', shortLabel: 'Pemain' },
      { id: 'dm', label: 'Dungeon Master', shortLabel: 'DM' },
      { id: 'companion', label: 'D&D Companion', shortLabel: 'Companion' },
    ],
    themeLabel: {
      toLight: 'Ubah ke tema terang Illuminated Vellum',
      toDark: 'Ubah ke tema gelap Warm Obsidian',
    },
    localeLabel: 'Ganti bahasa ke Inggris',
    menuToggle: {
      open: 'Buka menu navigasi',
      close: 'Tutup menu navigasi',
    },
    footer: {
      tagline:
        'Gerbang edukasi untuk mengenal Dungeons & Dragons (referensi aturan 5e 2024) serta pengenalan resmi Rolleum — aplikasi Android pendamping sesi tatap muka.',
      statusBadge: 'Desain Produk v0.4 Selesai · Aplikasi Android Tahap Pengembangan',
      sectionsHeading: 'Pustaka Pengetahuan',
      attributionsHeading: 'Lisensi Terbuka & Kredit',
      attributions: [
        'Referensi aturan merujuk D&D 5e (2024) System Reference Document 5.2.1 (SRD 5.2.1), Wizards of the Coast LLC, lisensi CC BY 4.0.',
        'Model 3D Relik D20 ("Dice d20 low-poly PBR") oleh Trung Le, Sketchfab (CC-BY-NC-4.0), dengan material obsidian & kuningan.',
        'Ikon RPG bersumber dari Game-icons.net (CC BY 3.0) dan ornamen batas UI oleh Kenney (CC0 1.0).',
      ],
      disclaimer:
        'Situs informasi & edukasi. Penjelasan orisinal yang merujuk konsep D&D 5e (2024) serta dokumen produk Android resmi.',
    },
  },
}
