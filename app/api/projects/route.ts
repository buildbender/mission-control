import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

const DATA_PATH = path.join(process.cwd(), '..', 'data', 'projects.json')
const TASKS_PATH = path.join(process.cwd(), '..', 'data', 'tasks.json')

function readProjects() {
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'))
}

function writeProjects(data: object) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2))
}

function calcProgress(project: { manualProgress: number | null; taskIds: string[] }) {
  if (project.manualProgress !== null) return project.manualProgress
  if (!project.taskIds || project.taskIds.length === 0) return 0

  const tasks = JSON.parse(fs.readFileSync(TASKS_PATH, 'utf-8')).tasks
  const projectTasks = tasks.filter((t: { id: string }) => project.taskIds.includes(t.id))
  if (projectTasks.length === 0) return 0
  const completed = projectTasks.filter((t: { status: string }) => t.status === 'completed').length
  return Math.round((completed / projectTasks.length) * 100)
}

export async function GET() {
  const data = readProjects()
  const projects = data.projects.map((p: { manualProgress: number | null; taskIds: string[] }) => ({
    ...p,
    progress: calcProgress(p),
  }))
  return NextResponse.json({ projects })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const data = readProjects()

  const project = {
    id: `proj-${uuidv4().slice(0, 8)}`,
    name: body.name || 'Untitled Project',
    description: body.description || '',
    status: body.status || 'active',
    manualProgress: body.manualProgress ?? null,
    taskIds: body.taskIds || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  data.projects.push(project)
  writeProjects(data)

  return NextResponse.json({ project }, { status: 201 })
}
