"use client";

import React, { useState } from "react";
import { useProjects } from "@/contexts/projects-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowUpDown,
  MoreHorizontal,
  Star,
  Archive,
  Trash2,
  Copy,
  ExternalLink,
  Calendar,
  Users2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/projects";

export function ProjectsList() {
  const {
    filteredProjects,
    selectProject,
    teamMembers,
  } = useProjects();

  const [sortBy, setSortBy] = useState<"name" | "progress" | "updatedAt" | "status">("updatedAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Sort projects
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case "name":
        comparison = a.name.localeCompare(b.name);
        break;
      case "progress":
        comparison = a.progress - b.progress;
        break;
      case "updatedAt":
        comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
        break;
      case "status":
        comparison = a.status.localeCompare(b.status);
        break;
    }
    
    return sortOrder === "asc" ? comparison : -comparison;
  });

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const getTeamMembersByIds = (ids: string[]) => {
    return ids.map(id => teamMembers.find(m => m.id === id)).filter(Boolean);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 pb-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">All Projects</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {sortedProjects.length} project{sortedProjects.length !== 1 ? "s" : ""}
            </p>
          </div>
          <Button>Create Project</Button>
        </div>
      </div>

      {/* Table */}
      <ScrollArea className="flex-1">
        <div className="p-6 pt-4">
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40px]"></TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="-ml-3 h-8"
                      onClick={() => toggleSort("name")}
                    >
                      Project Name
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="-ml-3 h-8"
                      onClick={() => toggleSort("status")}
                    >
                      Status
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="-ml-3 h-8"
                      onClick={() => toggleSort("progress")}
                    >
                      Progress
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>Team</TableHead>
                  <TableHead>Timeline</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="-ml-3 h-8"
                      onClick={() => toggleSort("updatedAt")}
                    >
                      Updated
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedProjects.map((project) => (
                  <ProjectRow
                    key={project.id}
                    project={project}
                    teamMembers={getTeamMembersByIds(project.teamMembers)}
                    onSelect={() => selectProject(project.id)}
                  />
                ))}
                {sortedProjects.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                      No projects found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

// ===========================
// PROJECT ROW COMPONENT
// ===========================

interface ProjectRowProps {
  project: Project;
  teamMembers: any[];
  onSelect: () => void;
}

function ProjectRow({ project, teamMembers, onSelect }: ProjectRowProps) {
  const statusColors = {
    planning: "bg-blue-500/10 text-blue-600 border-blue-200",
    active: "bg-green-500/10 text-green-600 border-green-200",
    "on-hold": "bg-amber-500/10 text-amber-600 border-amber-200",
    completed: "bg-purple-500/10 text-purple-600 border-purple-200",
    archived: "bg-gray-500/10 text-gray-600 border-gray-200",
    cancelled: "bg-red-500/10 text-red-600 border-red-200",
  };

  const priorityIndicators = {
    low: "h-2 w-2 rounded-full bg-gray-400",
    medium: "h-2 w-2 rounded-full bg-blue-500",
    high: "h-2 w-2 rounded-full bg-orange-500",
    urgent: "h-2 w-2 rounded-full bg-red-500 animate-pulse",
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    
    if (seconds < 60) return "just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return formatDate(date);
  };

  return (
    <TableRow className="cursor-pointer hover:bg-muted/50" onClick={onSelect}>
      <TableCell>
        <div className={priorityIndicators[project.priority]} />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-3">
          <div
            className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
            {...(project.color && { style: { backgroundColor: project.color } })}
          >
            {project.name.substring(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-medium truncate">{project.name}</p>
            <p className="text-sm text-muted-foreground truncate max-w-md">
              {project.description}
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <Badge variant="outline" className={statusColors[project.status]}>
          {project.status}
        </Badge>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-3 min-w-[200px]">
          <Progress value={project.progress} className="flex-1 h-2" />
          <span className="text-sm font-medium tabular-nums">{project.progress}%</span>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex -space-x-2">
          {teamMembers.slice(0, 3).map((member) => (
            <Avatar key={member.id} className="h-8 w-8 border-2 border-background">
              <AvatarImage src={member.avatar} alt={member.name} />
              <AvatarFallback className="text-xs">
                {member.name.split(" ").map((n: string) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
          ))}
          {teamMembers.length > 3 && (
            <div className="h-8 w-8 rounded-full border-2 border-background bg-muted flex items-center justify-center">
              <span className="text-xs font-medium">+{teamMembers.length - 3}</span>
            </div>
          )}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(project.startDate)}</span>
          <span>→</span>
          <span>{formatDate(project.endDate)}</span>
        </div>
      </TableCell>
      <TableCell>
        <span className="text-sm text-muted-foreground">
          {getTimeAgo(project.updatedAt)}
        </span>
      </TableCell>
      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="icon" className="h-8 w-8">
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
      </TableCell>
    </TableRow>
  );
}
