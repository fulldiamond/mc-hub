// src/services/minecraft-scraper.ts
import axios from 'axios'
import { SCRAPER_CONFIG } from '@/lib/constants'

interface MinecraftVersionData {
  id: string
  version: string
  url: string
  time: number
  releaseTime: number
  type: string
  downloads?: Record<string, any>
}

export async function fetchMinecraftVersions(): Promise<MinecraftVersionData[]> {
  try {
    const response = await axios.get(
      'https://launcher.mojang.com/v1/objects/c0898ec5d5e21cd58cc989e6d4d10da27e4111d9/version_manifest_v2.json',
      { timeout: SCRAPER_CONFIG.timeout }
    )
    return response.data.versions
  } catch (error) {
    console.error('Error fetching Minecraft versions:', error)
    throw error
  }
}

export async function fetchVersionDetails(url: string): Promise<any> {
  try {
    const response = await axios.get(url, { timeout: SCRAPER_CONFIG.timeout })
    return response.data
  } catch (error) {
    console.error(`Error fetching version details from ${url}:`, error)
    throw error
  }
}

export async function scrapeMinecraftWiki(url: string): Promise<string> {
  try {
    const response = await axios.get(url, {
      timeout: SCRAPER_CONFIG.timeout,
      headers: { 'User-Agent': SCRAPER_CONFIG.userAgent },
    })
    return response.data
  } catch (error) {
    console.error(`Error scraping wiki ${url}:`, error)
    throw error
  }
}

export function parseVersionType(typeString: string): 'SNAPSHOT' | 'PRE_RELEASE' | 'RELEASE' | 'BETA' {
  if (typeString === 'snapshot') return 'SNAPSHOT'
  if (typeString === 'old_beta') return 'BETA'
  if (typeString === 'old_alpha') return 'RELEASE'
  if (typeString.includes('pre')) return 'PRE_RELEASE'
  return 'RELEASE'
}
