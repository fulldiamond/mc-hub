// scripts/scrapers/minecraft-versions.ts
import prisma from '../../src/lib/prisma'
import { fetchMinecraftVersions, parseVersionType } from '../../src/services/minecraft-scraper'

async function scrapeMinecraftVersions() {
  console.log('🔄 Starting Minecraft versions scraper...')
  const startTime = Date.now()

  try {
    const versions = await fetchMinecraftVersions()
    let newVersions = 0
    let updatedVersions = 0

    for (const version of versions.slice(0, 50)) {
      // Limit to last 50 versions
      const existing = await prisma.minecraftVersion.findUnique({
        where: { versionNumber: version.id },
      })

      const releaseType = parseVersionType(version.type)
      const data = {
        versionNumber: version.id,
        edition: version.id.includes('w') ? 'JAVA' : 'JAVA', // Default to JAVA
        releaseType,
        releaseDate: new Date(version.releaseTime),
        description: `Release ${version.id}`,
        highlights: [releaseType],
        downloads: version.downloads || {},
      }

      if (existing) {
        await prisma.minecraftVersion.update({
          where: { versionNumber: version.id },
          data,
        })
        updatedVersions++
      } else {
        await prisma.minecraftVersion.create({ data })
        newVersions++
      }
    }

    const duration = Date.now() - startTime
    await prisma.cronLog.create({
      data: {
        jobName: 'scrape-minecraft-versions',
        status: 'SUCCESS',
        itemsProcessed: newVersions + updatedVersions,
        duration,
        message: `Created ${newVersions}, Updated ${updatedVersions}`,
      },
    })

    console.log(`✅ Scraper completed in ${duration}ms`)
    console.log(`   📝 New: ${newVersions}, Updated: ${updatedVersions}`)
  } catch (error) {
    console.error('❌ Scraper error:', error)
    await prisma.cronLog.create({
      data: {
        jobName: 'scrape-minecraft-versions',
        status: 'ERROR',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
    })
  }
}

scrapeMinecraftVersions().then(() => process.exit(0))
