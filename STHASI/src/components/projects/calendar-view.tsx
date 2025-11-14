"use client"

import React, { useState } from "react"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Task, Milestone, TeamMember } from "@/types/projects"

interface CalendarViewProps {
  tasks: Task[]
  milestones: Milestone[]
  teamMembers: TeamMember[]
  onTaskClick?: (task: Task) => void
  onDateClick?: (date: Date) => void
}

export function CalendarView({
  tasks,
  milestones,
  teamMembers,
  onTaskClick,
  onDateClick,
}: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Get first and last day of month
  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const daysInMonth = lastDayOfMonth.getDate()
  const firstDayOfWeek = firstDayOfMonth.getDay()

  // Generate calendar days
  const calendarDays: (Date | null)[] = []
  
  // Add empty cells for days before month starts
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarDays.push(null)
  }
  
  // Add days of month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(new Date(year, month, day))
  }

  // Get tasks and milestones for a specific date
  const getItemsForDate = (date: Date) => {
    const dayTasks = tasks.filter((task) => {
      if (!task.dueDate) return false
      const taskDate = task.dueDate
      return (
        taskDate.getDate() === date.getDate() &&
        taskDate.getMonth() === date.getMonth() &&
        taskDate.getFullYear() === date.getFullYear()
      )
    })

    const dayMilestones = milestones.filter((milestone) => {
      const milestoneDate = milestone.dueDate
      return (
        milestoneDate.getDate() === date.getDate() &&
        milestoneDate.getMonth() === date.getMonth() &&
        milestoneDate.getFullYear() === date.getFullYear()
      )
    })

    return { tasks: dayTasks, milestones: dayMilestones }
  }

  const getAssigneeAvatar = (assigneeId: string) => {
    return teamMembers.find((m) => m.id === assigneeId)
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold">{monthName}</h2>
          <Button variant="outline" size="sm" onClick={goToToday}>
            Today
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={previousMonth}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextMonth}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 flex flex-col p-4 overflow-auto">
        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div
              key={day}
              className="text-center text-sm font-semibold text-muted-foreground py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2 flex-1 auto-rows-fr">
          {calendarDays.map((date, index) => {
            if (!date) {
              return (
                <div
                  key={`empty-${index}`}
                  className="border rounded-lg bg-secondary/20"
                />
              )
            }

            const { tasks: dayTasks, milestones: dayMilestones } = getItemsForDate(date)
            const isCurrentDay = isToday(date)

            return (
              <div
                key={index}
                className={`border rounded-lg p-2 hover:bg-accent/50 cursor-pointer transition-colors flex flex-col ${
                  isCurrentDay ? "border-primary border-2 bg-primary/5" : ""
                }`}
                onClick={() => onDateClick?.(date)}
              >
                {/* Date Number */}
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-sm font-semibold ${
                      isCurrentDay ? "text-primary" : ""
                    }`}
                  >
                    {date.getDate()}
                  </span>
                  {(dayTasks.length > 0 || dayMilestones.length > 0) && (
                    <Badge variant="secondary" className="h-5 text-xs px-1">
                      {dayTasks.length + dayMilestones.length}
                    </Badge>
                  )}
                </div>

                {/* Items */}
                <div className="space-y-1 flex-1 overflow-y-auto">
                  {/* Milestones */}
                  {dayMilestones.map((milestone) => (
                    <div
                      key={milestone.id}
                      className="text-xs p-1 rounded bg-purple-500/10 border border-purple-500/20 truncate"
                    >
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-purple-500 flex-shrink-0" />
                        <span className="truncate font-medium">
                          {milestone.name}
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Tasks */}
                  {dayTasks.slice(0, 3).map((task) => {
                    const assignee = task.assigneeIds?.[0]
                      ? getAssigneeAvatar(task.assigneeIds[0])
                      : null

                    const statusColors: Record<Task["status"], string> = {
                      "backlog": "bg-slate-400/10 border-slate-400/20",
                      "todo": "bg-gray-400/10 border-gray-400/20",
                      "in-progress": "bg-blue-500/10 border-blue-500/20",
                      "in-review": "bg-yellow-500/10 border-yellow-500/20",
                      "blocked": "bg-red-500/10 border-red-500/20",
                      "completed": "bg-green-500/10 border-green-500/20",
                      "cancelled": "bg-gray-300/10 border-gray-300/20",
                    }

                    return (
                      <div
                        key={task.id}
                        className={`text-xs p-1 rounded border truncate ${
                          statusColors[task.status] || ""
                        }`}
                        onClick={(e) => {
                          e.stopPropagation()
                          onTaskClick?.(task)
                        }}
                      >
                        <div className="flex items-center gap-1">
                          {assignee && (
                            <Avatar className="w-3 h-3 flex-shrink-0">
                              <AvatarImage
                                src={assignee.avatar}
                                alt={assignee.name}
                              />
                              <AvatarFallback className="text-[8px]">
                                {assignee.name[0]}
                              </AvatarFallback>
                            </Avatar>
                          )}
                          <span className="truncate">{task.title}</span>
                        </div>
                      </div>
                    )
                  })}

                  {/* Show more indicator */}
                  {dayTasks.length > 3 && (
                    <div className="text-xs text-muted-foreground text-center py-1">
                      +{dayTasks.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="border-t p-3 flex gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-500/20 border border-blue-500/20" />
          <span>In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500/20 border border-green-500/20" />
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-500" />
          <span>Milestone</span>
        </div>
      </div>
    </div>
  )
}
