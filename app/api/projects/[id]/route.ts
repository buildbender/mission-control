import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_PATH = path.join(process.cwd(), '..', 'data', 'projects.json')

function readProjects() {
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'))
}

function writeProjects(data: object) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2))
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json()
  const data = readProjects()
  const idx = data.projects.findIndex((p: { id: string }) => p.id === params.id)

  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  data.projects[idx] = {
    ...data.projects[idx],
    ...body,
    updatedAt: new Date().toISOString(),
  }

  writeProjects(data)
  return NextResponse.json({ project: data.projects[idx] })
}
