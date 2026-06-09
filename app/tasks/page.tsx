'use client'

import { useEffect, useState, useCallback } from 'react'
import Avatar from '@/components/Avatar'

interface Task {
  id: string
  title: string
  description: string
  status: string
  assignee: string
  projectId: string | null
  createdAt: string
  updatedAt: string
  completedAt: string | null
  tags: string[]
  source: string
  resolution?: string
}

const STATUSES = ['backlog', 'in-progress', 'pending', 'completed', 'failed'] as const
const STATUS_LABELS: Record<string, string> = {
  backlog: 'Backlog',
  'in-progress': 'In Progress',
  pending: 'Pending',
  completed: 'Completed',
  failed: 'Failed',
}
const STATUS_COLORS: Record<string, string> = {
  backlog: 'text-[#888] border-[#333]',
  'in-progress': 'text-blue-400 border-blue-900',
  pending: 'text-yellow-400 border-yellow-900',
  completed: 'text-green-400 border-green-900',
  failed: 'text-red-400 border-red-900',
}
const STATUS_HEADER_COLORS: Record<string, string> = {
  backlog: 'bg-[#2a2a2a] text-[#aaa]',
  'in-progress': 'bg-blue-950 text-blue-300',
  pending: 'bg-yellow-950 text-yellow-300',
  completed: 'bg-green-950 text-green-300',
  failed: 'bg-red-950 text-red-300',
}
const STATUS_DOT: Record<string, string> = {
  backlog: 'bg-[#555]',
  'in-progress': 'bg-blue-500',
  pending: 'bg-yellow-500',
  completed: 'bg-green-500',
  failed: 'bg-red-500',
}

const ASSIGNEES = ['chief', 'owner', 'social', 'community', 'analyst']

const EMPTY_FORM = {
  title: '',
  description: '',
  assignee: 'chief',
  projectId: '',
  tags: '',
  status: 'backlog',
  resolution: '',
}

function formatRelTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

function isResolutionPositive(text: string) {
  return /fixed|resolved/i.test(text)
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [logs, setLogs] = useState<{ id: string; timestamp: string; message: string; level: string }[]>([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [loading, setLoading] = useState(true)
  const [expandedTask, setExpandedTask] = useState<string | null>(null)
  const [movingTask, setMovingTask] = useState<string | null>(null)

  const fetchTasks = useCallback(async () => {
    const res = await fetch('/api/tasks')
    const data = await res.json()
    setTasks(data.tasks)
    setLoading(false)
  }, [])

  const fetchLogs = useCallback(async () => {
    const res = await fetch('/api/logs')
    const data = await res.json()
    setLogs(data.logs.slice(0, 20))
  }, [])

  useEffect(() => {
    fetchTasks()
    fetchLogs()
    const interval = setInterval(() => {
      fetchLogs()
    }, 10000)
    return () => clearInterval(interval)
  }, [fetchTasks, fetchLogs])

  const createTask = async () => {
    if (!form.title.trim()) return
    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        projectId: form.projectId || null,
        resolution: form.resolution || null,
      }),
    })
    setForm(EMPTY_FORM)
    setShowModal(false)
    fetchTasks()
  }

  const moveTask = async (taskId: string, newStatus: string) => {
    setMovingTask(taskId)
    await fetch(`/api/tasks/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
    await fetchTasks()
    setMovingTask(null)
  }

  const markCompleted = async (taskId: string) => {
    setMovingTask(taskId)
    await fetch(`/api/tasks/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'completed' }),
    })
    await fetchTasks()
    setMovingTask(null)
  }

  const deleteTask = async (taskId: string) => {
    await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' })
    fetchTasks()
  }

  const grouped: Record<string, Task[]> = {}
  for (const s of STATUSES) {
    grouped[s] = tasks.filter((t) => t.status === s)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-[#555]">
        Loading tasks...
      </div>
    )
  }

  return (
    <div className="flex h-full">
      {/* Main Kanban */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
          <h1 className="text-lg font-semibold">Tasks</h1>
          <button
            onClick={() => setShowModal(true)}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded-md font-medium transition-colors"
          >
            + New Task
          </button>
        </div>

        <div className="flex-1 flex gap-3 p-4 overflow-x-auto">
          {STATUSES.map((status) => (
            <div key={status} className="flex-shrink-0 w-64 flex flex-col">
              <div className={`flex items-center gap-2 px-3 py-2 rounded-t-md mb-2 ${STATUS_HEADER_COLORS[status]}`}>
                <div className={`w-2 h-2 rounded-full ${STATUS_DOT[status]}`} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {STATUS_LABELS[status]}
                </span>
                <span className="ml-auto text-xs opacity-60">{grouped[status].length}</span>
              </div>

              <div className="flex-1 flex flex-col gap-2 min-h-[100px]">
                {grouped[status].map((task) => (
                  <div
                    key={task.id}
                    className={`bg-[#161616] border border-[#2a2a2a] rounded-md p-3 cursor-pointer hover:border-[#3a3a3a] transition-all group ${
                      movingTask === task.id ? 'opacity-50' : ''
                    }`}
                    onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="text-sm font-medium text-[#e8e8e8] leading-snug">{task.title}</p>
                      <Avatar name={task.assignee} size={20} className="flex-shrink-0 mt-0.5" />
                    </div>

                    {task.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {task.tags.map((tag) => (
                          <span key={tag} className="px-1.5 py-0.5 bg-[#2a2a2a] text-[#888] text-[10px] rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Resolution section for failed tasks */}
                    {task.status === 'failed' && task.resolution && (
                      <div className="bg-red-950/30 border border-red-900/40 rounded p-2 mt-2 text-xs text-red-300">
                        <span className="font-medium">Resolution: </span>
                        {task.resolution}
                        {isResolutionPositive(task.resolution) && (
                          <button
                            onClick={(e) => { e.stopPropagation(); markCompleted(task.id) }}
                            className="block mt-2 w-full px-2 py-1 bg-green-700 hover:bg-green-600 text-white text-[10px] font-medium rounded transition-colors"
                          >
                            Mark as Completed
                          </button>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] text-[#555]">{formatRelTime(task.updatedAt)}</span>
                      {task.source === 'agent' && (
                        <span className="text-[10px] text-indigo-400 bg-indigo-950 px-1.5 py-0.5 rounded">agent</span>
                      )}
                    </div>

                    {expandedTask === task.id && (
                      <div className="mt-3 pt-3 border-t border-[#2a2a2a]">
                        {task.description && (
                          <p className="text-xs text-[#888] mb-3">{task.description}</p>
                        )}
                        <div className="flex flex-wrap gap-1">
                          {STATUSES.filter((s) => s !== task.status).map((s) => (
                            <button
                              key={s}
                              onClick={(e) => { e.stopPropagation(); moveTask(task.id, s) }}
                              className={`text-[10px] px-2 py-1 rounded border ${STATUS_COLORS[s]} hover:bg-[#222] transition-colors`}
                            >
                              → {STATUS_LABELS[s]}
                            </button>
                          ))}
                          <button
                            onClick={(e) => { e.stopPropagation(); deleteTask(task.id) }}
                            className="text-[10px] px-2 py-1 rounded border border-red-900 text-red-500 hover:bg-red-950 transition-colors ml-auto"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Feed Sidebar */}
      <div className="w-64 flex-shrink-0 border-l border-[#2a2a2a] flex flex-col">
        <div className="px-4 py-4 border-b border-[#2a2a2a]">
          <h2 className="text-sm font-semibold text-[#aaa]">Activity</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
          {logs.map((log) => (
            <div key={log.id} className="py-2 border-b border-[#1e1e1e] last:border-0">
              <p className="text-[11px] text-[#ccc] leading-snug">{log.message}</p>
              <p className="text-[10px] text-[#555] mt-0.5">{formatRelTime(log.timestamp)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Create Task Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 w-[480px] shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold">New Task</h2>
              <button onClick={() => setShowModal(false)} className="text-[#555] hover:text-[#aaa]">✕</button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#888] mb-1">Title *</label>
                <input
                  autoFocus
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Task title..."
                  className="w-full bg-[#111] border border-[#333] rounded-md px-3 py-2 text-sm text-white placeholder-[#555] focus:outline-none focus:border-indigo-600"
                />
              </div>
              <div>
                <label className="block text-xs text-[#888] mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Optional description..."
                  rows={3}
                  className="w-full bg-[#111] border border-[#333] rounded-md px-3 py-2 text-sm text-white placeholder-[#555] focus:outline-none focus:border-indigo-600 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#888] mb-1">Assignee</label>
                  <select
                    value={form.assignee}
                    onChange={(e) => setForm({ ...form, assignee: e.target.value })}
                    className="w-full bg-[#111] border border-[#333] rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-600"
                  >
                    {ASSIGNEES.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#888] mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full bg-[#111] border border-[#333] rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-600"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-[#888] mb-1">Tags (comma-separated)</label>
                <input
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  placeholder="engineering, ui, research..."
                  className="w-full bg-[#111] border border-[#333] rounded-md px-3 py-2 text-sm text-white placeholder-[#555] focus:outline-none focus:border-indigo-600"
                />
              </div>
              {form.status === 'failed' && (
                <div>
                  <label className="block text-xs text-[#888] mb-1">Resolution <span className="text-[#555]">(optional)</span></label>
                  <textarea
                    value={form.resolution}
                    onChange={(e) => setForm({ ...form, resolution: e.target.value })}
                    placeholder="What was done to resolve or note the failure..."
                    rows={2}
                    className="w-full bg-[#111] border border-red-900/40 rounded-md px-3 py-2 text-sm text-red-300 placeholder-[#555] focus:outline-none focus:border-red-700 resize-none"
                  />
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 bg-[#222] hover:bg-[#2a2a2a] text-sm rounded-md text-[#aaa] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={createTask}
                className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded-md font-medium transition-colors"
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
