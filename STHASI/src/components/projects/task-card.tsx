"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  MoreHorizontal,
  Calendar,
  MessageSquare,
  Paperclip,
  Flag,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { Task, TeamMember, TaskStatus } from "@/types/projects";

interface TaskCardProps {
  task: Task;
  teamMembers: TeamMember[];
  onToggleComplete?: (taskId: string) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
  onViewDetails?: (task: Task) => void;
  compact?: boolean;
}

export function TaskCard({
  task,
  teamMembers,
  onToggleComplete,
  onEdit,
  onDelete,
  onViewDetails,
  compact = false,
}: TaskCardProps) {
  const assignedMembers = task.assigneeIds
    .map((id: string) => teamMembers.find((m) => m.id === id))
    .filter(Boolean);

  const priorityConfig = {
    low: { color: "bg-blue-500/10 text-blue-600 border-blue-200", icon: Flag },
    medium: { color: "bg-amber-500/10 text-amber-600 border-amber-200", icon: Flag },
    high: { color: "bg-orange-500/10 text-orange-600 border-orange-200", icon: Flag },
    urgent: { color: "bg-red-500/10 text-red-600 border-red-200", icon: AlertTriangle },
  };

  const statusConfig: Record<TaskStatus, { color: string }> = {
    backlog: { color: "bg-gray-400/10 text-gray-600 border-gray-200" },
    todo: { color: "bg-gray-500/10 text-gray-600 border-gray-200" },
    "in-progress": { color: "bg-blue-500/10 text-blue-600 border-blue-200" },
    "in-review": { color: "bg-purple-500/10 text-purple-600 border-purple-200" },
    completed: { color: "bg-green-500/10 text-green-600 border-green-200" },
    blocked: { color: "bg-red-500/10 text-red-600 border-red-200" },
    cancelled: { color: "bg-gray-500/10 text-gray-600 border-gray-200" },
  };

  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== "completed";

  const PriorityIcon = priorityConfig[task.priority].icon;

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  if (compact) {
    return (
      <div
        className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
        onClick={() => onViewDetails?.(task)}
      >
        <Checkbox
          checked={task.status === "completed"}
          onCheckedChange={() => onToggleComplete?.(task.id)}
          onClick={(e) => e.stopPropagation()}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p
              className={cn(
                "font-medium text-sm",
                task.status === "completed" && "line-through text-muted-foreground"
              )}
            >
              {task.title}
            </p>
            {task.priority === "urgent" && (
              <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
            )}
          </div>
        </div>
        {assignedMembers.length > 0 && (
          <div className="flex -space-x-2">
            {assignedMembers.slice(0, 2).map((member: any) => (
              <Avatar key={member.id} className="h-6 w-6 border-2 border-background">
                <AvatarImage src={member.avatar} alt={member.name} />
                <AvatarFallback className="text-[10px]">
                  {member.name.split(" ").map((n: string) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
            ))}
          </div>
        )}
        {task.dueDate && (
          <div className={cn("text-xs", isOverdue && "text-red-600 font-medium")}>
            {formatDate(task.dueDate)}
          </div>
        )}
      </div>
    );
  }

  return (
    <Card
      className="p-4 hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onViewDetails?.(task)}
    >
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <Checkbox
              checked={task.status === "completed"}
              onCheckedChange={() => onToggleComplete?.(task.id)}
              onClick={(e) => e.stopPropagation()}
              className="mt-1"
            />
            <div className="flex-1 min-w-0">
              <h4
                className={cn(
                  "font-medium",
                  task.status === "completed" && "line-through text-muted-foreground"
                )}
              >
                {task.title}
              </h4>
              {task.description && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {task.description}
                </p>
              )}
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit?.(task)}>
                Edit task
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onViewDetails?.(task)}>
                View details
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onDelete?.(task.id)}
                className="text-destructive"
              >
                Delete task
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {task.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Progress */}
        {task.progress > 0 && task.status !== "completed" && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{task.progress}%</span>
            </div>
            <Progress value={task.progress} className="h-1.5" />
          </div>
        )}

        {/* Subtasks */}
        {task.subtasks && task.subtasks.length > 0 && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>
              {task.subtasks.length}{" "}
              subtask{task.subtasks.length !== 1 ? 's' : ''}
            </span>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t">
          <div className="flex items-center gap-2">
            {/* Priority */}
            <Badge variant="outline" className={cn("text-xs", priorityConfig[task.priority].color)}>
              <PriorityIcon className="h-3 w-3 mr-1" />
              {task.priority}
            </Badge>

            {/* Status */}
            <Badge variant="outline" className={cn("text-xs", statusConfig[task.status].color)}>
              {task.status}
            </Badge>

            {/* Overdue indicator */}
            {isOverdue && (
              <Badge variant="outline" className="text-xs bg-red-500/10 text-red-600 border-red-200">
                <Clock className="h-3 w-3 mr-1" />
                Overdue
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {/* Time Tracking */}
            {(task.estimatedHours || task.actualHours) && (
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span className={cn(
                  task.actualHours && task.estimatedHours && task.actualHours > task.estimatedHours && "text-red-600 font-medium"
                )}>
                  {task.actualHours?.toFixed(1) || 0}h
                  {task.estimatedHours && ` / ${task.estimatedHours}h`}
                </span>
              </div>
            )}

            {/* Comments */}
            {task.commentCount > 0 && (
              <div className="flex items-center gap-1">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{task.commentCount}</span>
              </div>
            )}

            {/* Attachments */}
            {task.attachmentCount > 0 && (
              <div className="flex items-center gap-1">
                <Paperclip className="h-3.5 w-3.5" />
                <span>{task.attachmentCount}</span>
              </div>
            )}

            {/* Due date */}
            {task.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span className={cn(isOverdue && "text-red-600 font-medium")}>
                  {formatDate(task.dueDate)}
                </span>
              </div>
            )}

            {/* Assigned members */}
            {assignedMembers.length > 0 && (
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
                  <div className="h-6 w-6 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[10px] font-medium">
                    +{assignedMembers.length - 3}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
