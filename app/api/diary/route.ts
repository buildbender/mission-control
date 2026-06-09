import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const MEMORY_PATH = path.join(process.cwd(), '..', 'memory')

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const date = searchParams.get('date')
  const search = searchParams.get('search')

  if (!fs.existsSync(MEMORY_PATH)) {
    return NextResponse.json({ files: [], content: null })
  }

  const files = fs
    .readdirSync(MEMORY_PATH)
    .filter((f) => /^\d{4}-\d{2}-\d{2}.*\.md$/.test(f))
    .sort()
    .reverse()

  if (date) {
    const filePath = path.join(MEMORY_PATH, `${date}.md`)
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ files, content: null })
    }
    const content = fs.readFileSync(filePath, 'utf-8')
    return NextResponse.json({ files, content, filename: `${date}.md` })
  }

  if (search) {
    const results: { filename: string; excerpt: string }[] = []
    for (const file of files) {
      const content = fs.readFileSync(path.join(MEMORY_PATH, file), 'utf-8')
      if (content.toLowerCase().includes(search.toLowerCase())) {
        const lines = content.split('\n')
        const matchLine = lines.find((l) =>
          l.toLowerCase().includes(search.toLowerCase())
        )
        results.push({ filename: file, excerpt: matchLine?.trim() || '' })
      }
    }
    return NextResponse.json({ files, results })
  }

  // Return most recent file content by default
  if (files.length > 0) {
    const content = fs.readFileSync(path.join(MEMORY_PATH, files[0]), 'utf-8')
    return NextResponse.json({ files, content, filename: files[0] })
  }

  return NextResponse.json({ files: [], content: null })
}
