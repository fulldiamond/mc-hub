// src/app/api/records/route.ts
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { PAGINATION } from '@/lib/constants'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Math.max(1, Number(searchParams.get('page')) || 1)
    const limit = Math.min(PAGINATION.maxPageSize, Number(searchParams.get('limit')) || PAGINATION.defaultPageSize)
    const category = searchParams.get('category')
    const playerId = searchParams.get('playerId')

    const skip = (page - 1) * limit

    const where = {
      ...(category && { category }),
      ...(playerId && { playerId }),
      isWorldRecord: true,
    }

    const [records, total] = await Promise.all([
      prisma.record.findMany({
        where,
        include: { player: true },
        orderBy: { timeMs: 'asc' },
        skip,
        take: limit,
      }),
      prisma.record.count({ where }),
    ])

    return NextResponse.json({
      data: records,
      pagination: {
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching records:', error)
    return NextResponse.json({ error: 'Failed to fetch records' }, { status: 500 })
  }
}
