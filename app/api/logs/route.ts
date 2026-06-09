import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

const DATA_PATH = path.join(process.cwd(), '..', 'data', 'logs.json')

function readLogs() {
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'))
}

function writeLogs(data: object) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2))
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type')
  const level = searchParams.get('level')
  const since = searchParams.get('since')

  const data = readLogs()
  let logs = [...data.logs].reverse()

  if (type) logs = logs.filter((l: { type: string }) => l.type === type)
  if (level) logs = logs.filter((l: { level: string }) => l.level === level)
  if (since) logs = logs.filter((l: { timestamp: string }) => l.timestamp > since)

  return NextResponse.json({ logs })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const data = readLogs()

  const entry = {
    id: `log-${uuidv4().slice(0, 8)}`,
    timestamp: new Date().toISOString(),
    type: body.type || 'agent',
    level: body.level || 'info',
    message: body.message || '',
    meta: body.meta || {},
  }

  data.logs.push(entry)
  writeLogs(data)

  return NextResponse.json({ log: entry }, { status: 201 })
}
