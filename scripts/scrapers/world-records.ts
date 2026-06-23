// scripts/scrapers/world-records.ts
import prisma from '../../src/lib/prisma'
import { fetchWorldRecords, parseTimeString } from '../../src/services/speedrun-scraper'

async function scrapeWorldRecords() {
  console.log('🔄 Starting World Records scraper...')
  const startTime = Date.now()

  try {
    const records = await fetchWorldRecords()
    let newRecords = 0
    let errors = 0

    for (const record of records.slice(0, 100)) {
      try {
        // Get or create player
        const playerName = record.run.players?.[0]?.id || 'Unknown'
        let player = await prisma.player.findUnique({
          where: { username: playerName },
        })

        if (!player) {
          player = await prisma.player.create({
            data: { username: playerName },
          })
        }

        // Parse time
        const timeMs = parseTimeString(record.run.times.primary)

        // Check if record exists
        const existing = await prisma.record.findFirst({
          where: {
            playerId: player.id,
            category: 'ANY_PERCENT',
            timeMs: timeMs,
            date: new Date(record.run.date),
          },
        })

        if (!existing && timeMs > 0) {
          await prisma.record.create({
            data: {
              playerId: player.id,
              category: 'ANY_PERCENT',
              timeMs,
              timeDisplay: record.run.times.primary,
              date: new Date(record.run.date),
              version: 'Latest',
              description: record.run.comment,
              videoUrl: record.run.videos?.links?.[0]?.uri,
              isWorldRecord: true,
            },
          })
          newRecords++
        }
      } catch (err) {
        errors++
        console.warn('Error processing record:', err)
      }
    }

    const duration = Date.now() - startTime
    await prisma.cronLog.create({
      data: {
        jobName: 'scrape-world-records',
        status: errors > 0 ? 'PARTIAL_ERROR' : 'SUCCESS',
        itemsProcessed: newRecords,
        duration,
        message: `Created ${newRecords}, Errors: ${errors}`,
      },
    })

    console.log(`✅ Scraper completed in ${duration}ms`)
    console.log(`   🏆 New records: ${newRecords}`)
  } catch (error) {
    console.error('❌ Scraper error:', error)
    await prisma.cronLog.create({
      data: {
        jobName: 'scrape-world-records',
        status: 'ERROR',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
    })
  }
}

scrapeWorldRecords().then(() => process.exit(0))
