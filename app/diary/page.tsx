'use client'

import { useEffect, useState, useCallback } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface DiaryEntry {
  filename: string
  excerpt?: string
}

export default function DiaryPage() {
  const [files, setFiles] = useState<string[]>([])
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [content, setContent] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [searchResults, setSearchResults] = useState<DiaryEntry[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [rawMode, setRawMode] = useState(false)

  const fetchList = useCallback(async () => {
    const res = await fetch('/api/diary')
    const data = await res.json()
    setFiles(data.files || [])
    if (data.files?.length > 0 && !selectedFile) {
      setSelectedFile(data.files[0])
      setContent(data.content || '')
    }
    setLoading(false)
  }, [selectedFile])

  const fetchFile = useCallback(async (filename: string) => {
    const date = filename.replace('.md', '')
    const res = await fetch(`/api/diary?date=${date}`)
    const data = await res.json()
    setContent(data.content || '')
  }, [])

  const doSearch = useCallback(async () => {
    if (!search.trim()) {
      setSearchResults(null)
      return
    }
    const res = await fetch(`/api/diary?search=${encodeURIComponent(search)}`)
    const data = await res.json()
    setSearchResults(data.results || [])
  }, [search])

  useEffect(() => {
    fetchList()
  }, [])

  useEffect(() => {
    if (selectedFile) fetchFile(selectedFile)
  }, [selectedFile, fetchFile])

  useEffect(() => {
    if (!search.trim()) {
      setSearchResults(null)
      return
    }
    const timer = setTimeout(doSearch, 400)
    return () => clearTimeout(timer)
  }, [search, doSearch])

  function formatDate(filename: string) {
    const date = filename.replace('.md', '')
    try {
      return new Date(date + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
      })
    } catch {
      return date
    }
  }

  return (
    <div className="flex h-full">
      {/* Left sidebar */}
      <div className="w-56 flex-shrink-0 border-r border-[#2a2a2a] flex flex-col">
        <div className="px-4 py-4 border-b border-[#2a2a2a]">
          <h1 className="text-sm font-semibold mb-3">Diary</h1>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search entries..."
            className="w-full bg-[#1a1a1a] border border-[#333] rounded-md px-3 py-1.5 text-xs text-[#ccc] placeholder-[#555] focus:outline-none focus:border-indigo-600"
          />
        </div>

        <div className="flex-1 overflow-y-auto py-2">
          {loading ? (
            <p className="px-4 text-xs text-[#555]">Loading...</p>
          ) : searchResults !== null ? (
            searchResults.length === 0 ? (
              <p className="px-4 text-xs text-[#555]">No results</p>
            ) : (
              searchResults.map((r) => (
                <button
                  key={r.filename}
                  onClick={() => { setSelectedFile(r.filename); setSearch(''); setSearchResults(null) }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#1a1a1a] transition-colors"
                >
                  <p className="text-xs font-medium text-[#ccc]">{formatDate(r.filename)}</p>
                  {r.excerpt && <p className="text-[10px] text-[#555] mt-0.5 truncate">{r.excerpt}</p>}
                </button>
              ))
            )
          ) : files.length === 0 ? (
            <p className="px-4 text-xs text-[#555]">No diary entries found</p>
          ) : (
            files.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFile(f)}
                className={`w-full text-left px-4 py-2.5 transition-colors ${
                  selectedFile === f
                    ? 'bg-[#1e1e2e] text-white'
                    : 'text-[#888] hover:bg-[#1a1a1a] hover:text-[#ccc]'
                }`}
              >
                <p className="text-xs font-medium">{formatDate(f)}</p>
                <p className="text-[10px] text-[#555] mt-0.5">{f}</p>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {selectedFile && (
          <div className="flex items-center justify-between px-6 py-3 border-b border-[#2a2a2a]">
            <div>
              <p className="text-sm font-medium text-[#e8e8e8]">{formatDate(selectedFile)}</p>
              <p className="text-[10px] text-[#555]">{selectedFile} — read-only</p>
            </div>
            <button
              onClick={() => setRawMode(!rawMode)}
              className={`text-xs px-3 py-1 rounded border transition-colors ${
                rawMode ? 'border-indigo-700 text-indigo-400 bg-indigo-950/30' : 'border-[#333] text-[#666] hover:border-[#444]'
              }`}
            >
              {rawMode ? 'Rendered' : 'Raw'}
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-8 py-6">
          {!selectedFile || content === null ? (
            <div className="flex items-center justify-center h-full text-[#555]">
              Select a diary entry to read
            </div>
          ) : rawMode ? (
            <pre className="text-xs text-[#888] font-mono whitespace-pre-wrap leading-relaxed">{content}</pre>
          ) : (
            <div className="prose max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
