// src/services/esports-scraper.ts
import axios from 'axios'
import * as cheerio from 'cheerio'

interface EsportsEvent {
  name: string
  date: Date
  location?: string
  organizer: string
  url: string
  prizePool?: number
  participants?: number
}

export async function fetchMCC(): Promise<EsportsEvent[]> {
  try {
    // Minecraft Championship events
    const response = await axios.get('https://www.mccisland.net/schedule', { timeout: 30000 })
    const $ = cheerio.load(response.data)

    const events: EsportsEvent[] = []
    $('[data-event]').each((_, elem) => {
      const $elem = $(elem)
      const event: EsportsEvent = {
        name: 'Minecraft Championship ' + $elem.attr('data-mcc-number'),
        date: new Date($elem.attr('data-date') || ''),
        organizer: 'Noxcrew',
        url: $elem.attr('href') || '',
      }
      events.push(event)
    })

    return events
  } catch (error) {
    console.error('Error fetching MCC events:', error)
    return []
  }
}

export async function fetchTwitchRivalsMinecraft(): Promise<EsportsEvent[]> {
  try {
    // Twitch Rivals events
    const response = await axios.get('https://twitchrivals.com/', { timeout: 30000 })
    const $ = cheerio.load(response.data)

    const events: EsportsEvent[] = []
    $('[data-game*="Minecraft"], [data-title*="Minecraft"]').each((_, elem) => {
      const $elem = $(elem)
      const event: EsportsEvent = {
        name: $elem.attr('data-title') || 'Twitch Rivals Minecraft',
        date: new Date($elem.attr('data-date') || ''),
        organizer: 'Twitch',
        url: $elem.attr('href') || 'https://twitchrivals.com',
      }
      events.push(event)
    })

    return events
  } catch (error) {
    console.error('Error fetching Twitch Rivals events:', error)
    return []
  }
}

export async function fetchMinecraftEsportsEvents(): Promise<EsportsEvent[]> {
  try {
    const mcc = await fetchMCC()
    const rivals = await fetchTwitchRivalsMinecraft()

    return [...mcc, ...rivals].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )
  } catch (error) {
    console.error('Error fetching esports events:', error)
    return []
  }
}

export async function scrapeRedditMinecraftNews(): Promise<
  Array<{ title: string; url: string; votes: number; comments: number; date: Date }>
> {
  try {
    const response = await axios.get('https://www.reddit.com/r/Minecraft/top.json?t=week', {
      timeout: 30000,
      headers: { 'User-Agent': 'MinecraftHub/1.0' },
    })

    return response.data.data.children
      .map((post: any) => ({
        title: post.data.title,
        url: `https://reddit.com${post.data.permalink}`,
        votes: post.data.ups,
        comments: post.data.num_comments,
        date: new Date(post.data.created_utc * 1000),
      }))
      .slice(0, 20)
  } catch (error) {
    console.error('Error scraping Reddit:', error)
    return []
  }
}
