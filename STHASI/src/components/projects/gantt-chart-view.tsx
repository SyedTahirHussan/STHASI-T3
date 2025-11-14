"use client"

import React, { useState, useRef, useEffect } from "react"
import {  ZoomIn, ZoomOut, Calendar, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Task, Milestone, Project } from "@/types/projects"

interface GanttChartViewProps {
  project: Project
  tasks: Task[]
  milestones: Milestone[]
  onTaskClick?: (task: Task) => void
  onMilestoneClick?: (milestone: Milestone) => void
}

type ZoomLevel = "day" | "week" | "month"

export function GanttChartView({
  project,
  tasks,
  milestones,
  onTaskClick,
  onMilestoneClick,
}: GanttChartViewProps) {
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>("week")
  const [currentDate, setCurrentDate] = useState(new Date())
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const startDate = project.startDate
  const endDate = project.endDate
  const totalDays = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  )

  // Calculate timeline columns based on zoom level
  const getTimelineColumns = () => {
    const columns: { label: string; date: Date }[] = []
    const current = new Date(startDate)

    switch (zoomLevel) {
      case "day":
        while (current <= endDate) {
          columns.push({
            label: current.getDate().toString(),
            date: new Date(current),
          })
          current.setDate(current.getDate() + 1)
        }
        break
      case "week":
        while (current <= endDate) {
          const weekNum = Math.ceil(
            (current.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 7)
          )
          columns.push({
            label: `W${weekNum + 1}`,
            date: new Date(current),
          })
          current.setDate(current.getDate() + 7)
        }
        break
      case "month":
        while (current <= endDate) {
          columns.push({
            label: current.toLocaleDateString("en-US", { month: "short" }),
            date: new Date(current),
          })
          current.setMonth(current.getMonth() + 1)
        }
        break
    }
    return columns
  }

  const columns = getTimelineColumns()
  const columnWidth = zoomLevel === "day" ? 40 : zoomLevel === "week" ? 80 : 120

  // Calculate task bar position and width
  const getTaskBarStyle = (task: Task) => {
    if (!task.startDate || !task.dueDate) return null

    const taskStart = task.startDate.getTime()
    const taskEnd = task.dueDate.getTime()
    const projectStart = startDate.getTime()
    const dayMs = 1000 * 60 * 60 * 24

    const startOffset = Math.max(0, (taskStart - projectStart) / dayMs)
    const duration = (taskEnd - taskStart) / dayMs

    let left: number, width: number
    switch (zoomLevel) {
      case "day":
        left = startOffset * 40
        width = duration * 40
        break
      case "week":
        left = (startOffset / 7) * 80
        width = (duration / 7) * 80
        break
      case "month":
        left = (startOffset / 30) * 120
        width = (duration / 30) * 120
        break
    }

    return {
      left: `${left}px`,
      width: `${Math.max(width, 20)}px`,
    }
  }

  // Get status color
  const getStatusColor = (status: Task["status"]) => {
    const colors: Record<Task["status"], string> = {
      "backlog": "bg-slate-400",
      "todo": "bg-gray-400",
      "in-progress": "bg-blue-500",
      "in-review": "bg-yellow-500",
      "blocked": "bg-red-500",
      "completed": "bg-green-500",
      "cancelled": "bg-gray-300",
    }
    return colors[status] || "bg-gray-400"
  }

  const tasksWithDates = tasks.filter((t) => t.startDate && t.dueDate)

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setZoomLevel("day")}>
            Day
          </Button>
          <Button variant="outline" size="sm" onClick={() => setZoomLevel("week")}>
            Week
          </Button>
          <Button variant="outline" size="sm" onClick={() => setZoomLevel("month")}>
            Month
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {startDate.toLocaleDateString()} - {endDate.toLocaleDateString()}
          </span>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" onClick={() => {}}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Today
            </Button>
            <Button variant="outline" size="icon" onClick={() => {}}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Gantt Chart */}
      <div className="flex-1 flex overflow-hidden">
        {/* Task Names Column */}
        <div className="w-64 border-r bg-secondary/20 flex-shrink-0 overflow-y-auto">
          <div className="h-12 border-b flex items-center px-4 font-semibold bg-secondary">
            Tasks
          </div>
          {tasksWithDates.map((task) => (
            <div
              key={task.id}
              className="h-12 border-b flex items-center px-4 hover:bg-accent cursor-pointer"
              onClick={() => onTaskClick?.(task)}
            >
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{task.title}</div>
                <div className="text-xs text-muted-foreground">
                  {task.assigneeIds?.length || 0} assigned
                </div>
              </div>
            </div>
          ))}

          {/* Milestones Section */}
          {milestones.length > 0 && (
            <>
              <div className="h-8 border-b flex items-center px-4 text-xs font-semibold bg-secondary/50 mt-4">
                Milestones
              </div>
              {milestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className="h-12 border-b flex items-center px-4 hover:bg-accent cursor-pointer"
                  onClick={() => onMilestoneClick?.(milestone)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">
                      {milestone.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {milestone.status}
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Timeline Grid */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-auto"
          style={{ scrollBehavior: "smooth" }}
        >
          <div style={{ minWidth: `${columns.length * columnWidth}px` }}>
            {/* Timeline Header */}
            <div className="h-12 border-b bg-secondary flex sticky top-0 z-10">
              {columns.map((col, i) => (
                <div
                  key={i}
                  className="border-r flex items-center justify-center text-xs font-medium"
                  style={{ width: `${columnWidth}px` }}
                >
                  {col.label}
                </div>
              ))}
            </div>

            {/* Task Bars */}
            <div className="relative">
              {tasksWithDates.map((task, index) => {
                const barStyle = getTaskBarStyle(task)
                if (!barStyle) return null

                return (
                  <div
                    key={task.id}
                    className="h-12 border-b relative"
                    style={{
                      background:
                        index % 2 === 0
                          ? "transparent"
                          : "hsl(var(--secondary) / 0.1)",
                    }}
                  >
                    {/* Grid lines */}
                    <div className="absolute inset-0 flex">
                      {columns.map((_, i) => (
                        <div
                          key={i}
                          className="border-r"
                          style={{ width: `${columnWidth}px` }}
                        />
                      ))}
                    </div>

                    {/* Task Bar */}
                    <div
                      className={`absolute top-2 h-8 rounded-md ${getStatusColor(
                        task.status
                      )} cursor-pointer hover:opacity-80 transition-opacity flex items-center px-2`}
                      style={barStyle}
                      onClick={() => onTaskClick?.(task)}
                    >
                      <span className="text-xs text-white font-medium truncate">
                        {task.title}
                      </span>
                      {task.progress > 0 && (
                        <Badge
                          variant="secondary"
                          className="ml-auto text-xs h-5"
                        >
                          {task.progress}%
                        </Badge>
                      )}
                    </div>
                  </div>
                )
              })}

              {/* Milestone Markers */}
              {milestones.length > 0 && (
                <div className="mt-4">
                  {milestones.map((milestone) => {
                    const milestoneDate = milestone.dueDate.getTime()
                    const projectStart = startDate.getTime()
                    const dayMs = 1000 * 60 * 60 * 24
                    const offset = (milestoneDate - projectStart) / dayMs

                    let left: number
                    switch (zoomLevel) {
                      case "day":
                        left = offset * 40
                        break
                      case "week":
                        left = (offset / 7) * 80
                        break
                      case "month":
                        left = (offset / 30) * 120
                        break
                    }

                    return (
                      <div
                        key={milestone.id}
                        className="h-12 border-b relative"
                      >
                        {/* Grid lines */}
                        <div className="absolute inset-0 flex">
                          {columns.map((_, i) => (
                            <div
                              key={i}
                              className="border-r"
                              style={{ width: `${columnWidth}px` }}
                            />
                          ))}
                        </div>

                        {/* Milestone Diamond */}
                        <div
                          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer"
                          style={{ left: `${left}px` }}
                          onClick={() => onMilestoneClick?.(milestone)}
                        >
                          <div className="w-4 h-4 rotate-45 bg-purple-500 border-2 border-white shadow-md" />
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="border-t p-3 flex gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-500" />
          <span>In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-yellow-500" />
          <span>In Review</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rotate-45 bg-purple-500" />
          <span>Milestone</span>
        </div>
      </div>
    </div>
  )
}
