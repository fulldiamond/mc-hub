// scripts/seeders/seed.ts
import prisma from '../../src/lib/prisma'

async function seedDatabase() {
  console.log('🌱 Starting database seed...')

  try {
    // Clear existing data
    await prisma.record.deleteMany()
    await prisma.player.deleteMany()
    await prisma.minecraftVersion.deleteMany()

    // Seed Minecraft Versions
    const versions = await prisma.minecraftVersion.createMany({
      data: [
        {
          versionNumber: '1.21',
          edition: 'JAVA',
          releaseType: 'RELEASE',
          releaseDate: new Date('2024-06-13'),
          description: 'Trails & Tales Update',
          highlights: ['Mobs', 'Blocks', 'Gameplay'],
        },
        {
          versionNumber: '1.20.5',
          edition: 'JAVA',
          releaseType: 'PRE_RELEASE',
          releaseDate: new Date('2024-04-10'),
          description: 'Pre-release',
          highlights: ['Changes'],
        },
        {
          versionNumber: '1.20',
          edition: 'JAVA',
          releaseType: 'RELEASE',
          releaseDate: new Date('2023-06-07'),
          description: 'Experimental Features',
          highlights: ['Archaeology', 'Mobs', 'Blocks'],
        },
        {
          versionNumber: '1.19',
          edition: 'JAVA',
          releaseType: 'RELEASE',
          releaseDate: new Date('2022-06-07'),
          description: 'The Wild Update',
          highlights: ['New Biomes', 'Mobs', 'Sculk'],
        },
      ],
    })

    console.log(`✅ Created ${versions.count} versions`)

    // Seed Players and Records
    const players = await prisma.player.createMany({
      data: [
        { username: 'dream', country: 'USA' },
        { username: 'speedsilver', country: 'USA' },
        { username: 'awesomedude54', country: 'USA' },
        { username: 'minecrafter', country: 'UK' },
      ],
    })

    console.log(`✅ Created ${players.count} players`)

    // Create some records
    const playersData = await prisma.player.findMany()
    if (playersData.length > 0) {
      const records = await prisma.record.createMany({
        data: [
          {
            playerId: playersData[0].id,
            category: 'ANY_PERCENT',
            timeMs: 342000,
            timeDisplay: '5:42',
            date: new Date('2024-01-15'),
            version: '1.21',
            description: 'World Record run',
            isWorldRecord: true,
          },
          {
            playerId: playersData[1].id,
            category: 'GLITCHLESS',
            timeMs: 425000,
            timeDisplay: '7:05',
            date: new Date('2024-01-10'),
            version: '1.21',
            description: 'Glitchless World Record',
            isWorldRecord: true,
          },
        ],
      })
      console.log(`✅ Created ${records.count} records`)
    }

    // Create DataSources
    const sources = await prisma.dataSource.createMany({
      data: [
        {
          name: 'Minecraft Launcher API',
          type: 'MINECRAFT_OFFICIAL',
          url: 'https://launcher.mojang.com',
          status: 'ACTIVE',
        },
        {
          name: 'Speedrun.com',
          type: 'SPEEDRUN_COM',
          url: 'https://www.speedrun.com/api/v1',
          status: 'ACTIVE',
        },
        {
          name: 'Minecraft Wiki',
          type: 'WIKI',
          url: 'https://minecraft.wiki',
          status: 'ACTIVE',
        },
      ],
    })

    console.log(`✅ Created ${sources.count} data sources`)

    console.log('\n✨ Database seed completed successfully!')
  } catch (error) {
    console.error('❌ Seed error:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

seedDatabase()
