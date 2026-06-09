import { NextResponse } from 'next/server'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

export async function GET() {
  try {
    const { stdout } = await execAsync('openclaw cron list --json 2>/dev/null || echo "{}"')
    let jobs = []
    try {
      const parsed = JSON.parse(stdout.trim())
      jobs = parsed.jobs || parsed.crons || parsed || []
      if (!Array.isArray(jobs)) jobs = []
    } catch {
      jobs = []
    }
    return NextResponse.json({ jobs })
  } catch {
    return NextResponse.json({ jobs: [], error: 'Failed to fetch cron jobs' })
  }
}
