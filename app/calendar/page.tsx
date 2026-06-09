'use client'

import { useEffect, useState, useCallback } from 'react'

interface CronJob {
  id?: string
  name?: string
  schedule?: string
  cron?: string
  status?: string
  lastRun?: string
  nextRun?: string
  description?: string
  [key: string]: unknown
}

interface Task {
  id: string
  title: string
  status: string
  createdAt: string
  assignee: string
}

type SourceFilter = 'all' | 'cron' | 'tasks'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function getCronStatusColor(status: string) {
  if (status === 'completed' || status === 'success') return 'bg-green-500'
  if (status === 'failed' || status === 'error') return 'bg-red-500'
  return 'bg-indigo-500'
}

function getTaskDotColor(status: string) {
  if (status === 'completed') return 'bg-green-500'
  if (status === 'in-progress') return 'bg-yellow-500'
  if (status === 'pending') return 'bg-yellow-600'
  return 'bg-green-600'
}

// Seed cron jobs for demo when API returns empty
const DEMO_CRONS: CronJob[] = [
  { id: 'youtube-fetch', name: 'YouTube Metrics Fetch', schedule: '0 12,17 * * *', status: 'scheduled', description: 'Fetches YouTube analytics for Your Brand and SecondaryChannel' },
  { id: 'x-fetch', name: 'X Metrics Fetch', schedule: '0 8,15 * * *', status: 'scheduled', description: 'Fetches X analytics for all 3 accounts' },
  { id: 'market-brief', name: 'Daily Market Brief', schedule: '0 7 * * *', status: 'success', description: 'Generates daily market intelligence report' },
  { id: 'community-report', name: 'Community Health Report', schedule: '0 9 * * 1', status: 'scheduled', description: 'Weekly community engagement summary' },
  { id: 'discord-scrape', name: 'Discord Signal Scraper', schedule: '0 */4 * * *', status: 'success', description: 'Scrapes and indexes Discord signals' },
]

export default function CalendarPage() {
  const [jobs, setJobs] = useState<CronJob[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [today] = useState(new Date())
  const [viewDate, setViewDate] = useState(new Date())
  const [selectedJob, setSelectedJob] = useState<CronJob | null>(null)
  const [loading, setLoading] = useState(true)
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all')

  const fetchCrons = useCallback(async () => {
    try {
      const res = await fetch('/api/cron')
      const data = await res.json()
      setJobs(data.jobs?.length > 0 ? data.jobs : DEMO_CRONS)
    } catch {
      setJobs(DEMO_CRONS)
    }
  }, [])

  const fetchTasks = useCallback(async () => {
    try {
      const res = await fetch('/api/tasks')
      const data = await res.json()
      // Only show incomplete tasks
      const activeTasks = (data.tasks || []).filter(
        (t: Task) => t.status !== 'completed' && t.status !== 'failed'
      )
      setTasks(activeTasks)
    } catch {
      setTasks([])
    }
  }, [])

  useEffect(() => {
    Promise.all([fetchCrons(), fetchTasks()]).then(() => setLoading(false))
  }, [fetchCrons, fetchTasks])

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1))
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1))

  function getCronJobsForDay(day: number) {
    return jobs.filter((job) => {
      const sched = job.schedule || job.cron || ''
      const parts = sched.split(' ')
      if (parts.length < 5) return false
      const [, , dom, , dow] = parts
      if (dom !== '*') {
        return parseInt(dom) === day
      }
      if (dow !== '*') {
        const d = new Date(year, month, day).getDay()
        const dowVal = parseInt(dow)
        return d === dowVal
      }
      return true // daily
    })
  }

  function getTasksForDay(day: number) {
    return tasks.filter((task) => {
      const taskDate = new Date(task.createdAt)
      return (
        taskDate.getDate() === day &&
        taskDate.getMonth() === month &&
        taskDate.getFullYear() === year
      )
    })
  }

  function getEventsForDay(day: number) {
    const cronEvents = sourceFilter !== 'tasks' ? getCronJobsForDay(day) : []
    const taskEvents = sourceFilter !== 'cron' ? getTasksForDay(day) : []
    return { cronEvents, taskEvents }
  }

  const activeCronCount = sourceFilter !== 'tasks' ? jobs.length : 0
  const activeTaskCount = sourceFilter !== 'cron' ? tasks.length : 0

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
        <h1 className="text-lg font-semibold">Calendar</h1>
        <div className="flex items-center gap-3">
          <button onClick={prevMonth} className="p-1.5 hover:bg-[#2a2a2a] rounded transition-colors text-[#888]">←</button>
          <span className="text-sm font-medium w-36 text-center">{MONTHS[month]} {year}</span>
          <button onClick={nextMonth} className="p-1.5 hover:bg-[#2a2a2a] rounded transition-colors text-[#888]">→</button>
          {/* Source toggle */}
          <div className="flex gap-0.5 bg-[#1a1a1a] p-0.5 rounded-md border border-[#2a2a2a]">
            {(['all', 'cron', 'tasks'] as SourceFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setSourceFilter(f)}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  sourceFilter === f
                    ? 'bg-[#2a2a2a] text-white'
                    : 'text-[#666] hover:text-[#aaa]'
                }`}
              >
                {f === 'all' ? 'All' : f === 'cron' ? 'Cron Jobs' : 'Task Deadlines'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Calendar Grid */}
        <div className="flex-1 flex flex-col overflow-hidden p-4">
          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map((d) => (
              <div key={d} className="text-center text-xs text-[#555] font-medium py-1">{d}</div>
            ))}
          </div>

          {/* Date cells */}
          <div className="flex-1 grid grid-cols-7 auto-rows-fr gap-px bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#2a2a2a]">
            {/* Empty cells for offset */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="bg-[#0d0d0d]" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const isToday =
                today.getDate() === day &&
                today.getMonth() === month &&
                today.getFullYear() === year
              const { cronEvents, taskEvents } = getEventsForDay(day)
              const totalEvents = cronEvents.length + taskEvents.length

              return (
                <div
                  key={day}
                  className={`bg-[#111] p-1.5 cursor-pointer hover:bg-[#1a1a1a] transition-colors min-h-[80px] ${
                    isToday ? 'ring-1 ring-indigo-500 ring-inset' : ''
                  }`}
                >
                  <span className={`text-xs font-medium ${isToday ? 'text-indigo-400' : 'text-[#555]'}`}>{day}</span>
                  <div className="mt-1 space-y-0.5">
                    {/* Cron events */}
                    {cronEvents.slice(0, 2).map((job, idx) => (
                      <div
                        key={`cron-${idx}`}
                        onClick={() => setSelectedJob(job)}
                        className="flex items-center gap-1 px-1 py-0.5 rounded text-[9px] text-white truncate cursor-pointer bg-indigo-950/40 hover:bg-indigo-900/40"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${getCronStatusColor(job.status || 'scheduled')}`} />
                        <span className="truncate">⏰ {job.name || job.id}</span>
                      </div>
                    ))}
                    {/* Task events */}
                    {taskEvents.slice(0, 2).map((task, idx) => (
                      <div
                        key={`task-${idx}`}
                        className="flex items-center gap-1 px-1 py-0.5 rounded text-[9px] text-white truncate bg-green-950/30 hover:bg-green-900/30 cursor-default"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${getTaskDotColor(task.status)}`} />
                        <span className="truncate">✓ {task.title}</span>
                      </div>
                    ))}
                    {totalEvents > 4 && (
                      <span className="text-[9px] text-[#555]">+{totalEvents - 4} more</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-64 border-l border-[#2a2a2a] flex flex-col">
          {/* Scheduled Crons */}
          {sourceFilter !== 'tasks' && (
            <>
              <div className="px-4 py-3 border-b border-[#2a2a2a]">
                <h2 className="text-sm font-semibold text-[#aaa]">Scheduled ({activeCronCount})</h2>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {loading ? (
                  <p className="text-xs text-[#555]">Loading...</p>
                ) : (
                  jobs.map((job, idx) => (
                    <div
                      key={job.id || idx}
                      onClick={() => setSelectedJob(job)}
                      className={`p-3 rounded-md border cursor-pointer transition-all ${
                        selectedJob?.id === job.id
                          ? 'border-indigo-700 bg-indigo-950/30'
                          : 'border-[#2a2a2a] bg-[#161616] hover:border-[#3a3a3a]'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${getCronStatusColor(job.status || 'scheduled')}`} />
                        <span className="text-xs font-medium text-[#ddd] truncate">{job.name || job.id}</span>
                      </div>
                      <p className="text-[10px] text-[#555] font-mono">{job.schedule || job.cron || '—'}</p>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* Active Tasks */}
          {sourceFilter !== 'cron' && (
            <>
              <div className={`px-4 py-3 border-b border-[#2a2a2a] ${sourceFilter !== 'tasks' ? 'border-t' : ''}`}>
                <h2 className="text-sm font-semibold text-[#aaa]">Active Tasks ({activeTaskCount})</h2>
              </div>
              <div className={`${sourceFilter === 'tasks' ? 'flex-1' : ''} overflow-y-auto p-3 space-y-2`}>
                {loading ? (
                  <p className="text-xs text-[#555]">Loading...</p>
                ) : tasks.length === 0 ? (
                  <p className="text-xs text-[#555]">No active tasks</p>
                ) : (
                  tasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-3 rounded-md border border-[#2a2a2a] bg-[#161616] hover:border-[#3a3a3a] transition-all"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${getTaskDotColor(task.status)}`} />
                        <span className="text-xs font-medium text-[#ddd] truncate">{task.title}</span>
                      </div>
                      <p className="text-[10px] text-[#555]">{task.status}</p>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Job detail modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-6 w-[420px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold">{selectedJob.name || selectedJob.id}</h2>
              <button onClick={() => setSelectedJob(null)} className="text-[#555] hover:text-[#aaa]">✕</button>
            </div>

            <div className="space-y-3">
              {selectedJob.description && (
                <p className="text-sm text-[#888]">{selectedJob.description as string}</p>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] text-[#555] mb-1">Schedule</p>
                  <p className="text-xs font-mono text-[#aaa]">{selectedJob.schedule || selectedJob.cron || '—'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#555] mb-1">Status</p>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${getCronStatusColor(selectedJob.status || 'scheduled')}`} />
                    <span className="text-xs text-[#aaa] capitalize">{selectedJob.status || 'scheduled'}</span>
                  </div>
                </div>
                {selectedJob.lastRun && (
                  <div>
                    <p className="text-[10px] text-[#555] mb-1">Last Run</p>
                    <p className="text-xs text-[#aaa]">{selectedJob.lastRun as string}</p>
                  </div>
                )}
                {selectedJob.nextRun && (
                  <div>
                    <p className="text-[10px] text-[#555] mb-1">Next Run</p>
                    <p className="text-xs text-[#aaa]">{selectedJob.nextRun as string}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
