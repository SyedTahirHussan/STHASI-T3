"use client";

import React, { useState } from "react";
import { useProjects } from "@/contexts/projects-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  MoreHorizontal,
  Calendar,
  MessageSquare,
  Paperclip,
  AlertCircle,
  CheckCircle2,
  Clock,
  Flag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Task, TaskStatus } from "@/types/projects";

export function KanbanBoard() {
  const {
    selectedProject,
    filteredTasks,
    teamMembers,
    moveTask,
    selectTask,
  } = useProjects();

  const [draggedTask, setDraggedTask] = useState<string | null>(null);

  if (!selectedProject) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-6">
        <div className="max-w-md">
          <h2 className="text-2xl font-bold mb-2">No Project Selected</h2>
          <p className="text-muted-foreground mb-4">
            Select a project from the sidebar to view its Kanban board
          </p>
        </div>
      </div>
    );
  }

  const columns = selectedProject.settings.workflowStages;

  const getTasksByStatus = (status: string) => {
    return filteredTasks.filter((task) => task.status === status as TaskStatus);
  };

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (status: TaskStatus) => {
    if (draggedTask) {
      moveTask(draggedTask, status);
      setDraggedTask(null);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 md:p-6 pb-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-bold">{selectedProject.name}</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {filteredTasks.length} task{filteredTasks.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </Button>
            <Button variant="outline" size="icon" className="sm:hidden">
              <Plus className="h-4 w-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Customize Columns</DropdownMenuItem>
                <DropdownMenuItem>Board Settings</DropdownMenuItem>
                <DropdownMenuItem>Export Board</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Kanban Columns */}
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 h-full">
          <div className="flex gap-3 md:gap-4 h-full min-w-max pb-4">
            {columns.map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
                tasks={getTasksByStatus(column.name.toLowerCase().replace(/\s+/g, "-"))}
                teamMembers={teamMembers}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(column.name.toLowerCase().replace(/\s+/g, "-") as TaskStatus)}
                onTaskDragStart={handleDragStart}
                onTaskClick={selectTask}
              />
            ))}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

// ===========================
// KANBAN COLUMN COMPONENT
// ===========================

interface KanbanColumnProps {
  column: {
    id: string;
    name: string;
    color: string;
    order: number;
  };
  tasks: Task[];
  teamMembers: any[];
  onDragOver: (e: React.DragEvent) => void;
  onDrop: () => void;
  onTaskDragStart: (taskId: string) => void;
  onTaskClick: (taskId: string) => void;
}

function KanbanColumn({
  column,
  tasks,
  teamMembers,
  onDragOver,
  onDrop,
  onTaskDragStart,
  onTaskClick,
}: KanbanColumnProps) {
  return (
    <div
      className="flex-shrink-0 w-72 md:w-80"
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className="flex flex-col h-full bg-muted/30 rounded-lg">
        {/* Column Header */}
        <div className="p-3 md:p-4 pb-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div
                className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full"
                {...(column.color && { style: { backgroundColor: column.color } })}
              />
              <h3 className="font-semibold text-sm md:text-base">{column.name}</h3>
              <Badge variant="secondary" className="h-5 px-1.5">
                {tasks.length}
              </Badge>
            </div>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Tasks */}
        <ScrollArea className="flex-1 px-2">
          <div className="space-y-2 pb-2">
            {tasks.map((task) => (
              <KanbanTaskCard
                key={task.id}
                task={task}
                teamMembers={teamMembers}
                onDragStart={() => onTaskDragStart(task.id)}
                onClick={() => onTaskClick(task.id)}
              />
            ))}
            {tasks.length === 0 && (
              <div className="text-center py-8 text-sm text-muted-foreground">
                No tasks
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// ===========================
// KANBAN TASK CARD COMPONENT
// ===========================

interface KanbanTaskCardProps {
  task: Task;
  teamMembers: any[];
  onDragStart: () => void;
  onClick: () => void;
}

function KanbanTaskCard({ task, teamMembers, onDragStart, onClick }: KanbanTaskCardProps) {
  const priorityColors = {
    low: "text-gray-500",
    medium: "text-blue-500",
    high: "text-orange-500",
    urgent: "text-red-500",
  };

  const priorityIcons = {
    low: Flag,
    medium: Flag,
    high: Flag,
    urgent: AlertCircle,
  };

  const PriorityIcon = priorityIcons[task.priority];

  const assignedMembers = task.assigneeIds
    .map((id) => teamMembers.find((m) => m.id === id))
    .filter(Boolean);

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "completed";

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Card
      draggable
      onDragStart={onDragStart}
      onClick={onClick}
      className="cursor-pointer hover:shadow-md transition-shadow group"
    >
      <CardContent className="p-4 space-y-3">
        {/* Priority & Title */}
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <PriorityIcon 
              className={cn("h-4 w-4 mt-0.5 flex-shrink-0", priorityColors[task.priority])} 
            />
            <h4 className="font-medium text-sm line-clamp-2 flex-1">
              {task.title}
            </h4>
          </div>
        </div>

        {/* Tags */}
        {task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {task.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {task.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{task.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Meta Info */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            {task.dueDate && (
              <div className={cn(
                "flex items-center gap-1",
                isOverdue && "text-red-600 font-medium"
              )}>
                <Calendar className="h-3 w-3" />
                <span>{formatDate(task.dueDate)}</span>
              </div>
            )}
            {task.commentCount > 0 && (
              <div className="flex items-center gap-1">
                <MessageSquare className="h-3 w-3" />
                <span>{task.commentCount}</span>
              </div>
            )}
            {task.attachmentCount > 0 && (
              <div className="flex items-center gap-1">
                <Paperclip className="h-3 w-3" />
                <span>{task.attachmentCount}</span>
              </div>
            )}
          </div>
        </div>

        {/* Progress */}
        {task.progress > 0 && task.progress < 100 && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{task.progress}%</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                {...(task.progress && { style: { width: `${task.progress}%` } })}
              />
            </div>
          </div>
        )}

        {/* Assignees */}
        {assignedMembers.length > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {assignedMembers.slice(0, 3).map((member: any) => (
                <Avatar key={member.id} className="h-6 w-6 border-2 border-background">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback className="text-[10px]">
                    {member.name.split(" ").map((n: string) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
              ))}
              {assignedMembers.length > 3 && (
                <div className="h-6 w-6 rounded-full border-2 border-background bg-muted flex items-center justify-center">
                  <span className="text-[10px] font-medium">+{assignedMembers.length - 3}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Status Indicators */}
        {(task.status === "completed" || task.status === "blocked") && (
          <div className="flex items-center gap-1.5 text-xs">
            {task.status === "completed" && (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                <span className="text-green-600 font-medium">Completed</span>
              </>
            )}
            {task.status === "blocked" && (
              <>
                <AlertCircle className="h-3.5 w-3.5 text-red-600" />
                <span className="text-red-600 font-medium">Blocked</span>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
