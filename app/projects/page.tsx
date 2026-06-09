'use client'

import { useEffect, useState, useCallback } from 'react'

interface Project {
  id: string
  name: string
  description: string
  status: string
  manualProgress: number | null
  taskIds: string[]
  progress: number
  createdAt: string
  updatedAt: string
}

interface Task {
  id: string
  title: string
  status: string
  assignee: string
}

const STATUS_BADGE: Record<string, string> = {
  active: 'bg-green-950 text-green-400 border border-green-900',
  completed: 'bg-[#222] text-[#888] border border-[#333]',
  paused: 'bg-yellow-950 text-yellow-400 border border-yellow-900',
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [projectTasks, setProjectTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const fetchProjects = useCallback(async () => {
    const res = await fetch('/api/projects')
    const data = await res.json()
    setProjects(data.projects)
    setLoading(false)
  }, [])

  const fetchProjectTasks = useCallback(async (projectId: string) => {
    const res = await fetch('/api/tasks')
    const data = await res.json()
    const tasks = data.tasks.filter((t: Task & { projectId: string }) => t.projectId === projectId)
    setProjectTasks(tasks)
  }, [])

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  useEffect(() => {
    if (selectedProject) {
      fetchProjectTasks(selectedProject.id)
    }
  }, [selectedProject, fetchProjectTasks])

  const updateProgress = async (projectId: string, value: number | null) => {
    await fetch(`/api/projects/${projectId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ manualProgress: value }),
    })
    fetchProjects()
  }

  if (loading) {
    return <div className="flex items-center justify-center h-full text-[#555]">Loading projects...</div>
  }

  if (selectedProject) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-[#2a2a2a]">
          <button
            onClick={() => setSelectedProject(null)}
            className="text-[#555] hover:text-[#aaa] text-sm transition-colors"
          >
            ← Projects
          </button>
          <span className="text-[#333]">/</span>
          <h1 className="text-lg font-semibold">{selectedProject.name}</h1>
          <span className={`text-xs px-2 py-0.5 rounded ${STATUS_BADGE[selectedProject.status]}`}>
            {selectedProject.status}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl">
            <p className="text-[#888] text-sm mb-6">{selectedProject.description}</p>

            <div className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#aaa]">Progress</span>
                <span className="text-sm font-semibold text-white">{selectedProject.progress}%</span>
              </div>
              <div className="h-2 bg-[#2a2a2a] rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all"
                  style={{ width: `${selectedProject.progress}%` }}
                />
              </div>
              <div className="flex items-center gap-3">
                <label className="text-xs text-[#555]">Manual override:</label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={selectedProject.manualProgress ?? selectedProject.progress}
                  onChange={(e) => updateProgress(selectedProject.id, parseInt(e.target.value))}
                  className="flex-1 accent-indigo-500"
                />
                {selectedProject.manualProgress !== null && (
                  <button
                    onClick={() => updateProgress(selectedProject.id, null)}
                    className="text-xs text-[#555] hover:text-red-400 transition-colors"
                  >
                    reset
                  </button>
                )}
              </div>
            </div>

            <h2 className="text-sm font-semibold text-[#aaa] mb-3">Tasks ({projectTasks.length})</h2>
            {projectTasks.length === 0 ? (
              <p className="text-[#555] text-sm">No tasks linked to this project.</p>
            ) : (
              <div className="space-y-2">
                {projectTasks.map((task) => (
                  <div key={task.id} className="bg-[#161616] border border-[#2a2a2a] rounded-md px-4 py-3 flex items-center justify-between">
                    <span className="text-sm text-[#e8e8e8]">{task.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#555] capitalize">{task.assignee}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded ${
                        task.status === 'completed' ? 'bg-green-950 text-green-400' :
                        task.status === 'in-progress' ? 'bg-blue-950 text-blue-400' :
                        task.status === 'failed' ? 'bg-red-950 text-red-400' :
                        task.status === 'pending' ? 'bg-yellow-950 text-yellow-400' :
                        'bg-[#222] text-[#888]'
                      }`}>{task.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
        <h1 className="text-lg font-semibold">Projects</h1>
        <span className="text-sm text-[#555]">{projects.length} projects</span>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-[#161616] border border-[#2a2a2a] rounded-lg p-5 cursor-pointer hover:border-[#3a3a3a] transition-all hover:bg-[#1a1a1a]"
            >
              <div className="flex items-start justify-between mb-3">
                <h2 className="text-sm font-semibold text-white leading-snug">{project.name}</h2>
                <span className={`text-xs px-2 py-0.5 rounded flex-shrink-0 ml-2 ${STATUS_BADGE[project.status]}`}>
                  {project.status}
                </span>
              </div>

              <p className="text-xs text-[#666] mb-4 leading-relaxed line-clamp-2">{project.description}</p>

              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs text-[#555]">{project.taskIds.length} tasks</span>
                <span className="text-xs font-medium text-[#aaa]">{project.progress}%</span>
              </div>
              <div className="h-1.5 bg-[#2a2a2a] rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    project.progress === 100 ? 'bg-green-500' : 'bg-indigo-500'
                  }`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
