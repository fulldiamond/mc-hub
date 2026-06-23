// src/app/api/search/route.ts
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const q = searchParams.get('q')
    const type = searchParams.get('type')

    if (!q || q.length < 2) {
      return NextResponse.json({ data: [] })
    }

    const searchQuery = `%${q}%`
    const results = []

    if (!type || type === 'versions') {
      const versions = await prisma.minecraftVersion.findMany({
        where: {
          OR: [
            { versionNumber: { contains: q } },
            { description: { contains: q } },
          ],
        },
        take: 5,
      })
      results.push(
        ...versions.map((v) => ({
          type: 'VERSION',
          id: v.id,
          title: v.versionNumber,
          description: v.description,
          url: `/changelogs/${v.id}`,
        }))
      )
    }

    if (!type || type === 'records') {
      const players = await prisma.player.findMany({
        where: {
          username: { contains: q },
        },
        take: 5,
      })
      results.push(
        ...players.map((p) => ({
          type: 'PLAYER',
          id: p.id,
          title: p.username,
          url: `/records?player=${p.id}`,
        }))
      )
    }

    if (!type || type === 'tournaments') {
      const tournaments = await prisma.tournament.findMany({
        where: {
          OR: [{ name: { contains: q } }, { organizer: { contains: q } }],
        },
        take: 5,
      })
      results.push(
        ...tournaments.map((t) => ({
          type: 'TOURNAMENT',
          id: t.id,
          title: t.name,
          description: t.organizer,
          url: `/tournaments/${t.slug}`,
        }))
      )
    }

    if (!type || type === 'wiki') {
      const pages = await prisma.wikiPage.findMany({
        where: {
          OR: [{ title: { contains: q } }, { content: { contains: q } }],
        },
        take: 5,
      })
      results.push(
        ...pages.map((p) => ({
          type: 'WIKI',
          id: p.id,
          title: p.title,
          description: p.summary,
          url: `/wiki/${p.slug}`,
        }))
      )
    }

    return NextResponse.json({ data: results.slice(0, 20) })
  } catch (error) {
    console.error('Error searching:', error)
    return NextResponse.json({ error: 'Search failed' }, { status: 500 })
  }
}
