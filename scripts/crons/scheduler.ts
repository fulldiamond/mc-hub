// scripts/crons/scheduler.ts
import cron from 'node-cron'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

const JOBS = {
  // Every day at midnight
  'VERSIONS': '0 0 * * *',
  // Every 6 hours
  'RECORDS': '0 */6 * * *',
  // Every 12 hours
  'ESPORTS': '0 */12 * * *',
}

async function runJob(jobName: string, command: string) {
  console.log(`\n🕐 [${new Date().toISOString()}] Running: ${jobName}`)
  try {
    const { stdout, stderr } = await execAsync(command)
    if (stdout) console.log(stdout)
    if (stderr) console.error(stderr)
  } catch (error) {
    console.error(`❌ Job failed: ${jobName}`, error)
  }
}

console.log('🚀 Minecraft Hub Cron Scheduler started')
console.log('📅 Scheduled jobs:')
console.log('   • Versions: Daily at 00:00')
console.log('   • Records: Every 6 hours')
console.log('   • Esports: Every 12 hours')

// Schedule jobs
cron.schedule(JOBS.VERSIONS, () => {
  runJob('VERSIONS', 'npm run scraper:versions')
})

cron.schedule(JOBS.RECORDS, () => {
  runJob('RECORDS', 'npm run scraper:records')
})

cron.schedule(JOBS.ESPORTS, () => {
  runJob('ESPORTS', 'npm run scraper:esports')
})

// Keep process alive
process.on('SIGINT', () => {
  console.log('\n🛑 Scheduler stopped')
  process.exit(0)
})
