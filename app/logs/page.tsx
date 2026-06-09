'use client'

import { useEffect, useState, useCallback } from 'react'

interface LogEntry {
  id: string
  timestamp: string
  type: string
  level: string
  message: string
  meta: Record<string, unknown>
}

const TYPE_OPTS = ['all', 'task', 'cron', 'agent', 'tool', 'error']
const LEVEL_OPTS = ['all', 'info', 'success', 'warning', 'error']

const LEVEL_STYLES: Record<string, string> = {
  info: 'text-blue-400 bg-blue-950/40',
  success: 'text-green-400 bg-green-950/40',
  warning: 'text-yellow-400 bg-yellow-950/40',
  error: 'text-red-400 bg-red-950/40',
}

const TYPE_STYLES: Record<string, string> = {
  task: 'text-purple-400 bg-purple-950/40',
  cron: 'text-cyan-400 bg-cyan-950/40',
  agent: 'text-indigo-400 bg-indigo-950/40',
  tool: 'text-orange-400 bg-orange-950/40',
  error: 'text-red-400 bg-red-950/40',
}

const ROW_STYLES: Record<string, string> = {
  info: '',
  success: 'bg-green-950/10',
  warning: 'bg-yellow-950/20',
  error: 'bg-red-950/20',
}

function formatTime(iso: string) {
  try {
    return new Date(iso).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
  } catch {
    return iso
  }
}

export default function LogsPage() {
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [typeFilter, setTypeFilter] = useState('all')
  const [levelFilter, setLevelFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const fetchLogs = useCallback(async () => {
    const params = new URLSearchParams()
    if (typeFilter !== 'all') params.set('type', typeFilter)
    if (levelFilter !== 'all') params.set('level', levelFilter)

    const res = await fetch(`/api/logs?${params}`)
    const data = await res.json()
    setLogs(data.logs)
    setLoading(false)
  }, [typeFilter, levelFilter])

  useEffect(() => {
    fetchLogs()
    const interval = setInterval(fetchLogs, 10000)
    return () => clearInterval(interval)
  }, [fetchLogs])

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold">Logs</h1>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" title="Auto-refresh every 10s" />
        </div>
        <div className="flex items-center gap-3">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-[#1a1a1a] border border-[#333] text-sm text-[#ccc] rounded-md px-2 py-1 focus:outline-none"
          >
            {TYPE_OPTS.map((t) => (
              <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>
            ))}
          </select>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="bg-[#1a1a1a] border border-[#333] text-sm text-[#ccc] rounded-md px-2 py-1 focus:outline-none"
          >
            {LEVEL_OPTS.map((l) => (
              <option key={l} value={l}>{l === 'all' ? 'All Levels' : l}</option>
            ))}
          </select>
          <span className="text-xs text-[#555]">{logs.length} entries</span>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center h-32 text-[#555]">Loading logs...</div>
        ) : logs.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-[#555]">No logs found</div>
        ) : (
          <table className="w-full text-sm border-collapse">
            <thead className="sticky top-0 bg-[#111] z-10">
              <tr className="text-left text-xs text-[#555] border-b border-[#2a2a2a]">
                <th className="px-4 py-3 font-medium w-44">Timestamp</th>
                <th className="px-4 py-3 font-medium w-24">Type</th>
                <th className="px-4 py-3 font-medium w-24">Level</th>
                <th className="px-4 py-3 font-medium">Message</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <>
                  <tr
                    key={log.id}
                    className={`border-b border-[#1a1a1a] cursor-pointer hover:bg-[#1a1a1a] transition-colors ${ROW_STYLES[log.level] || ''}`}
                    onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}
                  >
                    <td className="px-4 py-2.5 text-[#555] font-mono text-xs whitespace-nowrap">
                      {formatTime(log.timestamp)}
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${TYPE_STYLES[log.type] || 'text-[#888] bg-[#222]'}`}>
                        {log.type}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${LEVEL_STYLES[log.level] || 'text-[#888] bg-[#222]'}`}>
                        {log.level}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-[#ccc]">{log.message}</td>
                  </tr>
                  {expandedId === log.id && Object.keys(log.meta || {}).length > 0 && (
                    <tr key={`${log.id}-meta`} className="bg-[#0f0f0f]">
                      <td colSpan={4} className="px-6 py-3">
                        <pre className="text-[11px] text-[#888] font-mono overflow-x-auto">
                          {JSON.stringify(log.meta, null, 2)}
                        </pre>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
