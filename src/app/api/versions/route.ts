// src/app/api/versions/route.ts
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { PAGINATION } from '@/lib/constants'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Math.max(1, Number(searchParams.get('page')) || 1)
    const limit = Math.min(PAGINATION.maxPageSize, Number(searchParams.get('limit')) || PAGINATION.defaultPageSize)
    const edition = searchParams.get('edition')
    const releaseType = searchParams.get('releaseType')

    const skip = (page - 1) * limit

    const where = {
      ...(edition && { edition }),
      ...(releaseType && { releaseType }),
    }

    const [versions, total] = await Promise.all([
      prisma.minecraftVersion.findMany({
        where,
        orderBy: { releaseDate: 'desc' },
        skip,
        take: limit,
      }),
      prisma.minecraftVersion.count({ where }),
    ])

    return NextResponse.json({
      data: versions,
      pagination: {
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching versions:', error)
    return NextResponse.json({ error: 'Failed to fetch versions' }, { status: 500 })
  }
}
