"use client"

import React, { useState } from "react"
import { Calendar, Flag, CheckCircle2, Circle, Target } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Task, Milestone, TeamMember } from "@/types/projects"

interface TimelineViewProps {
  tasks: Task[]
  milestones: Milestone[]
  teamMembers: TeamMember[]
  onTaskClick?: (task: Task) => void
  onMilestoneClick?: (milestone: Milestone) => void
}

type TimelineItem = {
  type: "task" | "milestone"
  date: Date
  data: Task | Milestone
  status: string
}

export function TimelineView({
  tasks,
  milestones,
  teamMembers,
  onTaskClick,
  onMilestoneClick,
}: TimelineViewProps) {
  // Combine tasks and milestones into timeline items
  const timelineItems: TimelineItem[] = [
    ...tasks
      .filter((t) => t.dueDate)
      .map((task) => ({
        type: "task" as const,
        date: task.dueDate!,
        data: task,
        status: task.status,
      })),
    ...milestones.map((milestone) => ({
      type: "milestone" as const,
      date: milestone.dueDate,
      data: milestone,
      status: milestone.status,
    })),
  ].sort((a, b) => a.date.getTime() - b.date.getTime())

  // Group items by month
  const groupedItems = timelineItems.reduce(
    (acc, item) => {
      const monthKey = `${item.date.getFullYear()}-${item.date.getMonth()}`
      if (!acc[monthKey]) {
        acc[monthKey] = {
          month: item.date.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          }),
          items: [],
        }
      }
      acc[monthKey].items.push(item)
      return acc
    },
    {} as Record<string, { month: string; items: TimelineItem[] }>
  )

  const getAssignees = (task: Task) => {
    return task.assigneeIds
      ?.map((id) => teamMembers.find((m) => m.id === id))
      .filter(Boolean) as TeamMember[]
  }

  const getStatusIcon = (item: TimelineItem) => {
    if (item.type === "milestone") {
      const milestone = item.data as Milestone
      switch (milestone.status) {
        case "completed":
          return <CheckCircle2 className="w-5 h-5 text-green-500" />
        case "in-progress":
          return <Target className="w-5 h-5 text-blue-500" />
        case "overdue":
          return <Flag className="w-5 h-5 text-red-500" />
        default:
          return <Circle className="w-5 h-5 text-gray-400" />
      }
    } else {
      const task = item.data as Task
      switch (task.status) {
        case "completed":
          return <CheckCircle2 className="w-5 h-5 text-green-500" />
        case "in-progress":
          return <Target className="w-5 h-5 text-blue-500" />
        case "blocked":
          return <Flag className="w-5 h-5 text-red-500" />
        default:
          return <Circle className="w-5 h-5 text-gray-400" />
      }
    }
  }

  const isOverdue = (date: Date, status: string) => {
    return (
      date < new Date() &&
      status !== "completed" &&
      status !== "cancelled"
    )
  }

  return (
    <div className="flex flex-col h-full bg-background overflow-auto">
      <div className="max-w-4xl mx-auto w-full p-6 space-y-8">
        {Object.entries(groupedItems).map(([key, group]) => (
          <div key={key} className="space-y-4">
            {/* Month Header */}
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <h3 className="text-lg font-semibold">{group.month}</h3>
              <div className="flex-1 h-px bg-border" />
              <Badge variant="secondary">{group.items.length} items</Badge>
            </div>

            {/* Timeline Items */}
            <div className="space-y-6 pl-6 border-l-2 border-border">
              {group.items.map((item, index) => {
                const overdue = isOverdue(item.date, item.status)

                if (item.type === "milestone") {
                  const milestone = item.data as Milestone
                  return (
                    <div key={milestone.id} className="relative">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[29px] top-0">
                        <div className="w-8 h-8 rounded-full bg-purple-500 border-4 border-background flex items-center justify-center shadow-lg">
                          <Flag className="w-4 h-4 text-white" />
                        </div>
                      </div>

                      {/* Milestone Card */}
                      <div
                        className={`ml-4 p-4 rounded-lg border-2 border-purple-500/30 bg-purple-500/5 cursor-pointer hover:border-purple-500/50 transition-colors ${
                          overdue ? "border-red-500/50" : ""
                        }`}
                        onClick={() => onMilestoneClick?.(milestone)}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge className="bg-purple-500">
                                Milestone
                              </Badge>
                              {overdue && (
                                <Badge variant="destructive">Overdue</Badge>
                              )}
                            </div>
                            <h4 className="font-semibold text-lg">
                              {milestone.name}
                            </h4>
                            {milestone.description && (
                              <p className="text-sm text-muted-foreground">
                                {milestone.description}
                              </p>
                            )}
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Calendar className="w-4 h-4" />
                                {milestone.dueDate.toLocaleDateString()}
                              </div>
                              {milestone.progress > 0 && (
                                <div className="flex items-center gap-2 flex-1 max-w-xs">
                                  <Progress
                                    value={milestone.progress}
                                    className="h-2"
                                  />
                                  <span className="text-xs font-medium">
                                    {milestone.progress}%
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                          {getStatusIcon(item)}
                        </div>
                      </div>
                    </div>
                  )
                } else {
                  const task = item.data as Task
                  const assignees = getAssignees(task)

                  return (
                    <div key={task.id} className="relative">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[25px] top-2">
                        {getStatusIcon(item)}
                      </div>

                      {/* Task Card */}
                      <div
                        className={`ml-4 p-4 rounded-lg border bg-card cursor-pointer hover:bg-accent/50 transition-colors ${
                          overdue ? "border-red-500/50" : ""
                        }`}
                        onClick={() => onTaskClick?.(task)}
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge
                                  variant={
                                    task.priority === "urgent"
                                      ? "destructive"
                                      : task.priority === "high"
                                      ? "default"
                                      : "secondary"
                                  }
                                  className="text-xs capitalize"
                                >
                                  {task.priority}
                                </Badge>
                                {overdue && (
                                  <Badge variant="destructive" className="text-xs">
                                    Overdue
                                  </Badge>
                                )}
                                <Badge variant="outline" className="text-xs capitalize">
                                  {task.status.replace("-", " ")}
                                </Badge>
                              </div>
                              <h4 className="font-medium">{task.title}</h4>
                              {task.description && (
                                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                  {task.description}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {task.dueDate?.toLocaleDateString()}
                              </div>
                              {task.estimatedHours && (
                                <div>Est: {task.estimatedHours}h</div>
                              )}
                            </div>

                            {/* Assignees */}
                            {assignees.length > 0 && (
                              <div className="flex -space-x-2">
                                {assignees.slice(0, 3).map((assignee) => (
                                  <Avatar
                                    key={assignee.id}
                                    className="w-6 h-6 border-2 border-background"
                                  >
                                    <AvatarImage
                                      src={assignee.avatar}
                                      alt={assignee.name}
                                    />
                                    <AvatarFallback className="text-xs">
                                      {assignee.name[0]}
                                    </AvatarFallback>
                                  </Avatar>
                                ))}
                                {assignees.length > 3 && (
                                  <div className="w-6 h-6 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-[10px] font-medium">
                                    +{assignees.length - 3}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          {task.progress > 0 && (
                            <div className="flex items-center gap-2">
                              <Progress
                                value={task.progress}
                                className="h-1.5 flex-1"
                              />
                              <span className="text-xs font-medium text-muted-foreground">
                                {task.progress}%
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                }
              })}
            </div>
          </div>
        ))}

        {timelineItems.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No tasks or milestones scheduled</p>
          </div>
        )}
      </div>
    </div>
  )
}
