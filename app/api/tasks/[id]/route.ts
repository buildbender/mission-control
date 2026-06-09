import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_PATH = path.join(process.cwd(), '..', 'data', 'tasks.json')

function readTasks() {
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'))
}

function writeTasks(data: object) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2))
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json()
  const data = readTasks()
  const idx = data.tasks.findIndex((t: { id: string }) => t.id === params.id)

  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const updated = {
    ...data.tasks[idx],
    ...body,
    updatedAt: new Date().toISOString(),
  }

  if (body.status === 'completed' && !updated.completedAt) {
    updated.completedAt = new Date().toISOString()
  }

  data.tasks[idx] = updated
  writeTasks(data)

  return NextResponse.json({ task: updated })
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const data = readTasks()
  data.tasks = data.tasks.filter((t: { id: string }) => t.id !== params.id)
  writeTasks(data)
  return NextResponse.json({ success: true })
}
