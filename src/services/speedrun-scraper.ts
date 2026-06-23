// src/services/speedrun-scraper.ts
import axios from 'axios'

const SPEEDRUN_API = 'https://www.speedrun.com/api/v1'

interface SpeedrunRecord {
  place: number
  run: {
    id: string
    weblink: string
    game: string
    category: string
    type: string
    primary_ranking: number
    times: Record<string, string>
    players: Array<{ id: string; weblink: string }>
    date: string
    submitted: string
    splits: any
    comment: string
    values: Record<string, string>
    status: { status: string; reason: string }
    videos: { links: Array<{ uri: string }> }
  }
}

export async function fetchWorldRecords(): Promise<SpeedrunRecord[]> {
  try {
    // Fetch Minecraft speedruns
    const response = await axios.get(
      `${SPEEDRUN_API}/games/pdv66y5/categories?embed=moderators`,
      { timeout: 30000 }
    )

    const categories = response.data.data
    let allRecords: SpeedrunRecord[] = []

    for (const category of categories) {
      try {
        const recordsResponse = await axios.get(
          `${SPEEDRUN_API}/leaderboards/${category.id}?embed=players&limit=100`,
          { timeout: 30000 }
        )
        allRecords = [...allRecords, ...recordsResponse.data.data.runs]
      } catch (error) {
        console.warn(`Failed to fetch records for category ${category.id}`, error)
      }
    }

    return allRecords
  } catch (error) {
    console.error('Error fetching world records:', error)
    throw error
  }
}

export async function fetchPlayerRecords(playerName: string): Promise<SpeedrunRecord[]> {
  try {
    const response = await axios.get(
      `${SPEEDRUN_API}/runs?game=pdv66y5&player=${playerName}&embed=players&limit=100`,
      { timeout: 30000 }
    )
    return response.data.data
  } catch (error) {
    console.error(`Error fetching records for player ${playerName}:`, error)
    throw error
  }
}

export function parseTimeString(timeStr: string): number {
  // Convert "1:23:45" or similar to milliseconds
  const parts = timeStr.split(':').map(Number)
  if (parts.length === 3) {
    return (parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000
  } else if (parts.length === 2) {
    return (parts[0] * 60 + parts[1]) * 1000
  }
  return parts[0] * 1000
}
