import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

const DATA_PATH = path.join(process.cwd(), '..', 'data', 'tasks.json')

function readTasks() {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8')
  return JSON.parse(raw)
}

function writeTasks(data: object) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2))
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status')
  const assignee = searchParams.get('assignee')

  const data = readTasks()
  let tasks = data.tasks

  if (status) tasks = tasks.filter((t: { status: string }) => t.status === status)
  if (assignee) tasks = tasks.filter((t: { assignee: string }) => t.assignee === assignee)

  return NextResponse.json({ tasks })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const data = readTasks()

  const task = {
    id: `task-${uuidv4().slice(0, 8)}`,
    title: body.title || 'Untitled Task',
    description: body.description || '',
    status: body.status || 'backlog',
    assignee: body.assignee || 'chief',
    projectId: body.projectId || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    completedAt: null,
    tags: body.tags || [],
    source: body.source || 'manual',
  }

  data.tasks.push(task)
  writeTasks(data)

  return NextResponse.json({ task }, { status: 201 })
}
