// src/types/index.ts

export interface MinecraftVersion {
  id: string
  versionNumber: string
  edition: 'JAVA' | 'BEDROCK'
  releaseType: 'SNAPSHOT' | 'PRE_RELEASE' | 'RELEASE' | 'BETA'
  releaseDate: Date
  description?: string
  highlights: string[]
}

export interface ChangelogEntry {
  type: 'ADDITION' | 'REMOVAL' | 'CHANGE' | 'BUG_FIX' | 'TECHNICAL'
  title: string
  description: string
  category: string
}

export interface WorldRecord {
  id: string
  player: string
  category: RecordCategory
  timeMs: number
  timeDisplay: string
  date: Date
  version: string
  seed?: string
  videoUrl?: string
  isWorldRecord: boolean
}

export type RecordCategory = 
  | 'ANY_PERCENT'
  | 'GLITCHLESS'
  | 'RANDOM_SEED'
  | 'SET_SEED'
  | 'HARDCORE'
  | 'RSG'
  | 'SSG'
  | 'DOOR_ONLY'
  | 'NO_NETHER'
  | 'SPEEDRUNNER_RACE'

export interface Tournament {
  id: string
  name: string
  slug: string
  date: Date
  location?: string
  organizer: string
  prizePool?: number
  teams: Team[]
  status: 'UPCOMING' | 'ONGOING' | 'COMPLETED'
}

export interface Team {
  id: string
  name: string
  players: Player[]
  standing?: number
}

export interface Player {
  id: string
  username: string
  country?: string
  twitchUrl?: string
  youtubeUrl?: string
}

export interface WikiPage {
  id: string
  title: string
  slug: string
  category: string
  content: string
  viewCount: number
}

export interface SearchResult {
  type: 'VERSION' | 'RECORD' | 'PLAYER' | 'TOURNAMENT' | 'WIKI'
  id: string
  title: string
  description?: string
  url: string
  image?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface UserSession {
  id: string
  email: string
  username: string
  role: 'USER' | 'MODERATOR' | 'ADMIN'
}
