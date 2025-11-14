"use client";

import React from "react";
import { useProjects } from "@/contexts/projects-context";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Star,
  Archive,
  Trash2,
  Copy,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/projects";

export function ProjectsGrid() {
  const {
    filteredProjects,
    selectProject,
    teamMembers,
  } = useProjects();

  const getTeamMembersByIds = (ids: string[]) => {
    return ids.map(id => teamMembers.find(m => m.id === id)).filter(Boolean);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 md:p-6 pb-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-bold">All Projects</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}
            </p>
          </div>
          <Button size="sm" className="md:size-default">Create Project</Button>
        </div>
      </div>

      {/* Grid */}
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 pt-4">
          {filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[400px] text-center">
              <p className="text-muted-foreground">No projects found</p>
              <Button className="mt-4">Create Your First Project</Button>
            </div>
          ) : (
            <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProjects.map((project) => (
                <ProjectGridCard
                  key={project.id}
                  project={project}
                  teamMembers={getTeamMembersByIds(project.teamMembers)}
                  onSelect={() => selectProject(project.id)}
                />
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

// ===========================
// PROJECT GRID CARD COMPONENT
// ===========================

interface ProjectGridCardProps {
  project: Project;
  teamMembers: any[];
  onSelect: () => void;
}

function ProjectGridCard({ project, teamMembers, onSelect }: ProjectGridCardProps) {
  const statusColors = {
    planning: "bg-blue-500/10 text-blue-600 border-blue-200",
    active: "bg-green-500/10 text-green-600 border-green-200",
    "on-hold": "bg-amber-500/10 text-amber-600 border-amber-200",
    completed: "bg-purple-500/10 text-purple-600 border-purple-200",
    archived: "bg-gray-500/10 text-gray-600 border-gray-200",
    cancelled: "bg-red-500/10 text-red-600 border-red-200",
  };

  const priorityBadgeColors = {
    low: "bg-gray-500/10 text-gray-600",
    medium: "bg-blue-500/10 text-blue-600",
    high: "bg-orange-500/10 text-orange-600",
    urgent: "bg-red-500/10 text-red-600",
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const daysRemaining = Math.ceil(
    (new Date(project.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <Card 
      className="group hover:shadow-lg transition-all cursor-pointer relative overflow-hidden"
      onClick={onSelect}
    >
      {/* Color accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        {...(project.color && { style: { backgroundColor: project.color } })}
      />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg line-clamp-1">{project.name}</CardTitle>
            <CardDescription className="line-clamp-2 mt-1">
              {project.description}
            </CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <ExternalLink className="h-4 w-4 mr-2" />
                Open
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Star className="h-4 w-4 mr-2" />
                Add to Favorites
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Copy className="h-4 w-4 mr-2" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Archive className="h-4 w-4 mr-2" />
                Archive
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <Badge variant="outline" className={statusColors[project.status]}>
            {project.status}
          </Badge>
          {project.priority !== "medium" && (
            <Badge variant="outline" className={priorityBadgeColors[project.priority]}>
              {project.priority}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="pb-3 space-y-4">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-2" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span className="text-muted-foreground">
              {project.completedTasks}/{project.totalTasks} tasks
            </span>
          </div>
          {project.budget && (
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-4 w-4 text-blue-600" />
              <span className="text-muted-foreground">
                ${(project.budget.spent / 1000).toFixed(0)}k
              </span>
            </div>
          )}
        </div>

        {/* Timeline */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>
            {formatDate(project.startDate)} - {formatDate(project.endDate)}
          </span>
        </div>

        {daysRemaining > 0 && daysRemaining < 30 && (
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-amber-600" />
            <span className="text-amber-600 font-medium">
              {daysRemaining} day{daysRemaining !== 1 ? "s" : ""} remaining
            </span>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-3">
        {/* Team Members */}
        <div className="flex items-center justify-between w-full">
          <div className="flex -space-x-2">
            {teamMembers.slice(0, 4).map((member) => (
              <Avatar key={member.id} className="h-8 w-8 border-2 border-background">
                <AvatarImage src={member.avatar} alt={member.name} />
                <AvatarFallback className="text-xs">
                  {member.name.split(" ").map((n: string) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
            ))}
            {teamMembers.length > 4 && (
              <div className="h-8 w-8 rounded-full border-2 border-background bg-muted flex items-center justify-center">
                <span className="text-xs font-medium">+{teamMembers.length - 4}</span>
              </div>
            )}
          </div>

          {project.health && (
            <Badge
              variant="outline"
              className={cn(
                "text-xs",
                project.health.overall === "excellent" && "border-green-500 text-green-600",
                project.health.overall === "good" && "border-blue-500 text-blue-600",
                project.health.overall === "at-risk" && "border-amber-500 text-amber-600",
                project.health.overall === "critical" && "border-red-500 text-red-600"
              )}
            >
              {project.health.overall}
            </Badge>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
