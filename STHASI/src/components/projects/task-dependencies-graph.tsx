"use client"

import React, { useEffect, useRef } from "react"
import { AlertCircle, GitBranch, ArrowRight, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Task, TaskDependency } from "@/types/projects"

interface TaskDependenciesGraphProps {
  tasks: Task[]
  currentTaskId?: string
  onTaskClick?: (taskId: string) => void
  className?: string
}

export function TaskDependenciesGraph({
  tasks,
  currentTaskId,
  onTaskClick,
  className = "",
}: TaskDependenciesGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Build dependency map
  const dependencyMap = new Map<string, { blockedBy: string[]; blocks: string[] }>()
  
  tasks.forEach((task) => {
    if (!dependencyMap.has(task.id)) {
      dependencyMap.set(task.id, { blockedBy: [], blocks: [] })
    }
    
    task.dependencies?.forEach((dep) => {
      if (dep.type === "blocked-by") {
        dependencyMap.get(task.id)!.blockedBy.push(dep.taskId)
        
        if (!dependencyMap.has(dep.taskId)) {
          dependencyMap.set(dep.taskId, { blockedBy: [], blocks: [] })
        }
        dependencyMap.get(dep.taskId)!.blocks.push(task.id)
      } else if (dep.type === "blocks") {
        dependencyMap.get(task.id)!.blocks.push(dep.taskId)
        
        if (!dependencyMap.has(dep.taskId)) {
          dependencyMap.set(dep.taskId, { blockedBy: [], blocks: [] })
        }
        dependencyMap.get(dep.taskId)!.blockedBy.push(task.id)
      }
    })
  })

  // Find critical path (simplified - longest path)
  const findCriticalPath = (): string[] => {
    const visited = new Set<string>()
    let longestPath: string[] = []

    const dfs = (taskId: string, path: string[]): void => {
      if (visited.has(taskId)) return
      visited.add(taskId)

      const newPath = [...path, taskId]
      if (newPath.length > longestPath.length) {
        longestPath = newPath
      }

      const deps = dependencyMap.get(taskId)
      deps?.blocks.forEach((blockedId) => {
        dfs(blockedId, newPath)
      })

      visited.delete(taskId)
    }

    // Start from tasks with no dependencies
    tasks.forEach((task) => {
      const deps = dependencyMap.get(task.id)
      if (!deps || deps.blockedBy.length === 0) {
        dfs(task.id, [])
      }
    })

    return longestPath
  }

  const criticalPath = findCriticalPath()

  const getTask = (taskId: string) => tasks.find((t) => t.id === taskId)

  const getTotalDependencies = (taskId: string) => {
    const deps = dependencyMap.get(taskId)
    return (deps?.blockedBy.length || 0) + (deps?.blocks.length || 0)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Dependencies
            </CardTitle>
            <GitBranch className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Array.from(dependencyMap.values()).reduce(
                (sum, deps) => sum + deps.blockedBy.length,
                0
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Across {dependencyMap.size} tasks
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Path</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{criticalPath.length}</div>
            <p className="text-xs text-muted-foreground">Tasks in sequence</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocked Tasks</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {tasks.filter((t) => t.status === "blocked").length}
            </div>
            <p className="text-xs text-muted-foreground">Currently blocked</p>
          </CardContent>
        </Card>
      </div>

      {/* Dependency Tree */}
      <Card>
        <CardHeader>
          <CardTitle>Dependency Graph</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tasks
              .filter((task) => getTotalDependencies(task.id) > 0)
              .sort((a, b) => getTotalDependencies(b.id) - getTotalDependencies(a.id))
              .map((task) => {
                const deps = dependencyMap.get(task.id)!
                const isOnCriticalPath = criticalPath.includes(task.id)

                return (
                  <div
                    key={task.id}
                    className={`p-3 rounded-lg border ${
                      task.id === currentTaskId
                        ? "border-primary bg-primary/5"
                        : isOnCriticalPath
                        ? "border-orange-500/50 bg-orange-500/5"
                        : "border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onTaskClick?.(task.id)}
                            className="font-medium text-sm hover:underline text-left"
                          >
                            {task.title}
                          </button>
                          {isOnCriticalPath && (
                            <Badge variant="secondary" className="text-xs bg-orange-500/10 text-orange-500">
                              Critical Path
                            </Badge>
                          )}
                          <Badge variant="outline" className="text-xs capitalize">
                            {task.status.replace("-", " ")}
                          </Badge>
                        </div>

                        {/* Dependencies */}
                        {deps.blockedBy.length > 0 && (
                          <div className="text-xs space-y-1">
                            <div className="text-muted-foreground font-medium">
                              Blocked by:
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {deps.blockedBy.map((depId) => {
                                const depTask = getTask(depId)
                                if (!depTask) return null
                                return (
                                  <button
                                    key={depId}
                                    onClick={() => onTaskClick?.(depId)}
                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded border hover:bg-accent ${
                                      depTask.status === "completed"
                                        ? "border-green-500/30 bg-green-500/10"
                                        : "border-border"
                                    }`}
                                  >
                                    {depTask.status === "completed" && (
                                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                                    )}
                                    <span>{depTask.title}</span>
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        )}

                        {/* Blocks */}
                        {deps.blocks.length > 0 && (
                          <div className="text-xs space-y-1">
                            <div className="text-muted-foreground font-medium">
                              Blocks:
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {deps.blocks.map((blockedId) => {
                                const blockedTask = getTask(blockedId)
                                if (!blockedTask) return null
                                return (
                                  <button
                                    key={blockedId}
                                    onClick={() => onTaskClick?.(blockedId)}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded border hover:bg-accent border-border"
                                  >
                                    <ArrowRight className="w-3 h-3" />
                                    <span>{blockedTask.title}</span>
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">
                          {getTotalDependencies(task.id)} links
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}

            {tasks.filter((task) => getTotalDependencies(task.id) > 0).length === 0 && (
              <div className="text-center py-8 text-muted-foreground text-sm">
                No task dependencies defined yet
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Critical Path Details */}
      {criticalPath.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>Critical Path</span>
              <Badge variant="secondary" className="bg-orange-500/10 text-orange-500">
                {criticalPath.length} tasks
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-2">
              {criticalPath.map((taskId, index) => {
                const task = getTask(taskId)
                if (!task) return null
                return (
                  <React.Fragment key={taskId}>
                    <button
                      onClick={() => onTaskClick?.(taskId)}
                      className={`px-3 py-1.5 rounded-md border text-sm font-medium ${
                        task.status === "completed"
                          ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400"
                          : "border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-400"
                      }`}
                    >
                      {task.title}
                    </button>
                    {index < criticalPath.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </React.Fragment>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
