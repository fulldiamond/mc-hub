// src/lib/constants.ts

export const MINECRAFT_COLORS = {
  green: '#4CAF50',
  darkGreen: '#3D8B40',
  black: '#0F0F0F',
  darkGray: '#2D2D2D',
  purple: '#7C3AED',
  netherRed: '#C41E3A',
  endPurple: '#170B3B',
  stone: '#8C8C8C',
  lightGray: '#BFBFBF',
} as const

export const RECORD_CATEGORIES = [
  { id: 'ANY_PERCENT', label: 'Any%' },
  { id: 'GLITCHLESS', label: 'Glitchless' },
  { id: 'RANDOM_SEED', label: 'Random Seed' },
  { id: 'SET_SEED', label: 'Set Seed' },
  { id: 'HARDCORE', label: 'Hardcore' },
  { id: 'RSG', label: 'RSG' },
  { id: 'SSG', label: 'SSG' },
] as const

export const WIKI_CATEGORIES = [
  'Blocks',
  'Items',
  'Mobs',
  'Biomes',
  'Structures',
  'Dimensions',
  'Mechanics',
  'Commands',
  'Advancements',
  'Enchantments',
] as const

export const EDITIONS = ['JAVA', 'BEDROCK'] as const

export const RELEASE_TYPES = ['SNAPSHOT', 'PRE_RELEASE', 'RELEASE', 'BETA'] as const

export const SITE_CONFIG = {
  name: 'Minecraft Hub',
  description: 'La plateforme complète Minecraft: News, Records, Esports & Wiki',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  author: 'Minecraft Hub Community',
  keywords: [
    'Minecraft',
    'Changelogs',
    'World Records',
    'Speedrun',
    'Esports',
    'Wiki',
    'News',
  ],
}

export const PAGINATION = {
  defaultPageSize: 20,
  maxPageSize: 100,
}

export const CACHE = {
  versions: 3600, // 1 hour
  records: 1800, // 30 minutes
  tournaments: 1800,
  wiki: 7200, // 2 hours
  general: 300, // 5 minutes
}

export const SCRAPER_CONFIG = {
  timeout: 30000,
  retries: 3,
  retryDelay: 5000,
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
}
