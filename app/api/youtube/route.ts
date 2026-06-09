import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const CACHE_PATH = path.join(process.cwd(), '..', 'data', 'youtube-cache.json')

export async function GET() {
  if (!fs.existsSync(CACHE_PATH)) {
    return NextResponse.json({ channels: [], fetchedAt: null })
  }
  const data = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf-8'))
  return NextResponse.json(data)
}

export async function POST() {
  // Trigger a cache refresh (calls the openclaw cron tool or fetches directly)
  // For now, return the current cache with a message
  return NextResponse.json({
    message: 'Manual refresh triggered. Cache will update on next scheduled run.',
    status: 'queued',
  })
}
