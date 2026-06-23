// src/app/api/tournaments/route.ts
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { PAGINATION } from '@/lib/constants'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Math.max(1, Number(searchParams.get('page')) || 1)
    const limit = Math.min(PAGINATION.maxPageSize, Number(searchParams.get('limit')) || PAGINATION.defaultPageSize)
    const status = searchParams.get('status')

    const skip = (page - 1) * limit

    const where = {
      ...(status && { status }),
    }

    const [tournaments, total] = await Promise.all([
      prisma.tournament.findMany({
        where,
        include: { teams: { include: { players: true } }, standings: true },
        orderBy: { date: 'desc' },
        skip,
        take: limit,
      }),
      prisma.tournament.count({ where }),
    ])

    return NextResponse.json({
      data: tournaments,
      pagination: {
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching tournaments:', error)
    return NextResponse.json({ error: 'Failed to fetch tournaments' }, { status: 500 })
  }
}
