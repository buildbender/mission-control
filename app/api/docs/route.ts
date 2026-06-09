import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const WORKSPACE_PATH = path.join(process.cwd(), '..')
const REPORTS_PATH = path.join(process.cwd(), '..', 'reports')
const DOCS_PATH = path.join(process.cwd(), '..', 'docs')

function scanPdfs(dir: string): { name: string; size: number; modified: string; path: string }[] {
  if (!fs.existsSync(dir)) return []
  try {
    return fs.readdirSync(dir)
      .filter((f) => f.toLowerCase().endsWith('.pdf'))
      .map((f) => {
        const fullPath = path.join(dir, f)
        const stat = fs.statSync(fullPath)
        return {
          name: f,
          size: stat.size,
          modified: stat.mtime.toISOString(),
          path: fullPath,
        }
      })
  } catch {
    return []
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const file = searchParams.get('file')
  const search = searchParams.get('search')

  // Serve a specific PDF file
  if (file) {
    // Search for the file in workspace and reports dirs
    const searchDirs = [WORKSPACE_PATH, REPORTS_PATH]
    for (const dir of searchDirs) {
      if (!fs.existsSync(dir)) continue
      const filePath = path.join(dir, file)
      // Security: ensure the resolved path is within allowed dirs
      const resolvedPath = path.resolve(filePath)
      const resolvedWorkspace = path.resolve(WORKSPACE_PATH)
      if (!resolvedPath.startsWith(resolvedWorkspace)) continue
      if (fs.existsSync(filePath) && filePath.toLowerCase().endsWith('.pdf')) {
        const buffer = fs.readFileSync(filePath)
        return new NextResponse(buffer, {
          headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `inline; filename="${file}"`,
          },
        })
      }
    }
    return NextResponse.json({ error: 'PDF not found' }, { status: 404 })
  }

  // Scan for PDFs
  const workspacePdfs = scanPdfs(WORKSPACE_PATH)
  const reportsPdfs = scanPdfs(REPORTS_PATH)

  // Deduplicate by name (reports dir takes priority)
  const seen = new Set<string>()
  const allPdfs = [...reportsPdfs, ...workspacePdfs].filter((f) => {
    if (seen.has(f.name)) return false
    seen.add(f.name)
    return true
  })

  // If no PDF param but search param, fall through to markdown behavior
  if (search && allPdfs.length === 0) {
    if (!fs.existsSync(DOCS_PATH)) {
      return NextResponse.json({ files: [], results: [], pdfs: [] })
    }
    const files = fs
      .readdirSync(DOCS_PATH)
      .filter((f) => f.endsWith('.md'))
      .sort()
    const results: { filename: string; excerpt: string }[] = []
    for (const f of files) {
      const content = fs.readFileSync(path.join(DOCS_PATH, f), 'utf-8')
      if (content.toLowerCase().includes(search.toLowerCase())) {
        const lines = content.split('\n')
        const matchLine = lines.find((l) =>
          l.toLowerCase().includes(search.toLowerCase())
        )
        results.push({ filename: f, excerpt: matchLine?.trim() || '' })
      }
    }
    return NextResponse.json({ files, results, pdfs: [] })
  }

  // Return PDF list
  return NextResponse.json({ pdfs: allPdfs, files: [] })
}
