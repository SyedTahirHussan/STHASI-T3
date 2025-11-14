"use client";

import React, { useState } from "react";
import { useProjects } from "@/contexts/projects-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Search,
  LayoutDashboard,
  List,
  Grid3x3,
  Kanban,
  GanttChart,
  Calendar,
  Star,
  Clock,
  Archive,
  Filter,
  ChevronDown,
  ChevronRight,
  MoreHorizontal,
  Folder,
  FolderOpen,
  Circle,
  GitBranch,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/projects";

export function ProjectsSidebarNav() {
  const {
    projects,
    selectedProject,
    selectedView,
    selectProject,
    setView,
    activeProjects,
    recentProjects,
    favoriteProjects,
    projectFilters,
    setProjectFilters,
  } = useProjects();

  const [searchQuery, setSearchQuery] = useState("");
  const [showFavorites, setShowFavorites] = useState(true);
  const [showRecent, setShowRecent] = useState(true);
  const [showActive, setShowActive] = useState(true);
  const [showArchived, setShowArchived] = useState(false);

  // Filter projects based on search
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const archivedProjects = projects.filter((p) => p.status === "archived");

  return (
    <div className="flex h-full flex-col bg-background border-r">
      {/* Header */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Projects</h2>
          <Button size="sm" className="h-8">
            <Plus className="h-4 w-4 mr-1" />
            New
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 h-9"
          />
        </div>

        {/* View Switcher */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-muted rounded-lg">
          <Button
            variant={selectedView === "dashboard" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("dashboard")}
            className="h-8"
          >
            <LayoutDashboard className="h-4 w-4" />
          </Button>
          <Button
            variant={selectedView === "list" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("list")}
            className="h-8"
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant={selectedView === "grid" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("grid")}
            className="h-8"
          >
            <Grid3x3 className="h-4 w-4" />
          </Button>
          <Button
            variant={selectedView === "board" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("board")}
            className="h-8"
          >
            <Kanban className="h-4 w-4" />
          </Button>
        </div>

        {/* Additional Views */}
        <div className="flex gap-1">
          <Button
            variant={selectedView === "gantt" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("gantt")}
            className="h-8 flex-1 text-xs"
          >
            <GanttChart className="h-3.5 w-3.5 mr-1" />
            Gantt
          </Button>
          <Button
            variant={selectedView === "calendar" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("calendar")}
            className="h-8 flex-1 text-xs"
          >
            <Calendar className="h-3.5 w-3.5 mr-1" />
            Calendar
          </Button>
          <Button
            variant={selectedView === "timeline" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("timeline")}
            className="h-8 flex-1 text-xs"
          >
            <GitBranch className="h-3.5 w-3.5 mr-1" />
            Timeline
          </Button>
        </div>
      </div>

      <Separator />

      {/* Project Lists */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-2">
          {/* Favorites */}
          <Collapsible open={showFavorites} onOpenChange={setShowFavorites}>
            <CollapsibleTrigger className="flex items-center justify-between w-full px-2 py-1.5 text-sm font-medium hover:bg-accent rounded-md group">
              <div className="flex items-center gap-2">
                {showFavorites ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span>Favorites</span>
              </div>
              <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                {favoriteProjects.length}
              </Badge>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-0.5 mt-1">
              {favoriteProjects.map((project) => (
                <ProjectItem
                  key={project.id}
                  project={project}
                  isSelected={selectedProject?.id === project.id}
                  onSelect={() => selectProject(project.id)}
                />
              ))}
              {favoriteProjects.length === 0 && (
                <div className="px-2 py-4 text-xs text-muted-foreground text-center">
                  No favorite projects
                </div>
              )}
            </CollapsibleContent>
          </Collapsible>

          {/* Recent */}
          <Collapsible open={showRecent} onOpenChange={setShowRecent}>
            <CollapsibleTrigger className="flex items-center justify-between w-full px-2 py-1.5 text-sm font-medium hover:bg-accent rounded-md group">
              <div className="flex items-center gap-2">
                {showRecent ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
                <Clock className="h-4 w-4" />
                <span>Recent</span>
              </div>
              <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                {recentProjects.length}
              </Badge>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-0.5 mt-1">
              {recentProjects.map((project) => (
                <ProjectItem
                  key={project.id}
                  project={project}
                  isSelected={selectedProject?.id === project.id}
                  onSelect={() => selectProject(project.id)}
                />
              ))}
            </CollapsibleContent>
          </Collapsible>

          {/* Active Projects */}
          <Collapsible open={showActive} onOpenChange={setShowActive}>
            <CollapsibleTrigger className="flex items-center justify-between w-full px-2 py-1.5 text-sm font-medium hover:bg-accent rounded-md group">
              <div className="flex items-center gap-2">
                {showActive ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
                <Folder className="h-4 w-4" />
                <span>Active Projects</span>
              </div>
              <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                {activeProjects.length}
              </Badge>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-0.5 mt-1">
              {activeProjects.map((project) => (
                <ProjectItem
                  key={project.id}
                  project={project}
                  isSelected={selectedProject?.id === project.id}
                  onSelect={() => selectProject(project.id)}
                />
              ))}
            </CollapsibleContent>
          </Collapsible>

          {/* Archived */}
          <Collapsible open={showArchived} onOpenChange={setShowArchived}>
            <CollapsibleTrigger className="flex items-center justify-between w-full px-2 py-1.5 text-sm font-medium hover:bg-accent rounded-md group">
              <div className="flex items-center gap-2">
                {showArchived ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
                <Archive className="h-4 w-4" />
                <span>Archived</span>
              </div>
              <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                {archivedProjects.length}
              </Badge>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-0.5 mt-1">
              {archivedProjects.map((project) => (
                <ProjectItem
                  key={project.id}
                  project={project}
                  isSelected={selectedProject?.id === project.id}
                  onSelect={() => selectProject(project.id)}
                />
              ))}
              {archivedProjects.length === 0 && (
                <div className="px-2 py-4 text-xs text-muted-foreground text-center">
                  No archived projects
                </div>
              )}
            </CollapsibleContent>
          </Collapsible>

          {/* Search Results */}
          {searchQuery && (
            <>
              <Separator className="my-2" />
              <div className="px-2 py-1.5 text-sm font-medium flex items-center gap-2">
                <Search className="h-4 w-4" />
                <span>Search Results</span>
                <Badge variant="secondary" className="h-5 px-1.5 text-xs ml-auto">
                  {filteredProjects.length}
                </Badge>
              </div>
              <div className="space-y-0.5">
                {filteredProjects.map((project) => (
                  <ProjectItem
                    key={project.id}
                    project={project}
                    isSelected={selectedProject?.id === project.id}
                    onSelect={() => selectProject(project.id)}
                  />
                ))}
                {filteredProjects.length === 0 && (
                  <div className="px-2 py-4 text-xs text-muted-foreground text-center">
                    No projects found
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </ScrollArea>

      {/* Footer */}
      <Separator />
      <div className="p-2">
        <Button variant="ghost" size="sm" className="w-full justify-start h-9">
          <Filter className="h-4 w-4 mr-2" />
          Advanced Filters
        </Button>
      </div>
    </div>
  );
}

// ===========================
// PROJECT ITEM COMPONENT
// ===========================

interface ProjectItemProps {
  project: Project;
  isSelected: boolean;
  onSelect: () => void;
}

function ProjectItem({ project, isSelected, onSelect }: ProjectItemProps) {
  const statusColors = {
    planning: "text-blue-500",
    active: "text-green-500",
    "on-hold": "text-amber-500",
    completed: "text-purple-500",
    archived: "text-gray-500",
    cancelled: "text-red-500",
  };

  const priorityColors = {
    low: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
    medium: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    high: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    urgent: "bg-red-500/10 text-red-600 dark:text-red-400",
  };

  return (
    <div
      className={cn(
        "group flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors",
        isSelected
          ? "bg-accent text-accent-foreground"
          : "hover:bg-accent/50"
      )}
      onClick={onSelect}
    >
      <div
        className={cn(
          "h-2 w-2 rounded-full flex-shrink-0",
          !project.color && "bg-blue-500"
        )}
        {...(project.color && { style: { backgroundColor: project.color } })}
      />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium truncate">{project.name}</span>
          {project.priority === "urgent" && (
            <Badge
              variant="outline"
              className={cn("h-4 px-1 text-[10px] leading-none", priorityColors[project.priority])}
            >
              !
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Circle className={cn("h-2.5 w-2.5", statusColors[project.status])} />
            <span>{project.status}</span>
          </div>
          <span className="text-xs text-muted-foreground">·</span>
          <span className="text-xs text-muted-foreground">{project.progress}%</span>
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 opacity-0 group-hover:opacity-100"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <Star className="h-4 w-4 mr-2" />
            Add to Favorites
          </DropdownMenuItem>
          <DropdownMenuItem>
            <FolderOpen className="h-4 w-4 mr-2" />
            Open in New Tab
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Archive className="h-4 w-4 mr-2" />
            Archive Project
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
