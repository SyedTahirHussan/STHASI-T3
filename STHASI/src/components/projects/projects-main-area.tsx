"use client";

import React from "react";
import { useProjects } from "@/contexts/projects-context";
import { ProjectsDashboard } from "./projects-dashboard";
import { ProjectsList } from "./projects-list";
import { ProjectsGrid } from "./projects-grid";
import { KanbanBoard } from "./kanban-board";
import { ProjectDetails } from "./project-details";
import { GanttChartView } from "./gantt-chart-view";
import { CalendarView } from "./calendar-view";
import { TimelineView } from "./timeline-view";

export function ProjectsMainArea() {
  const { 
    selectedView, 
    selectedProject, 
    projects,
    tasks,
    milestones,
    teamMembers,
    selectTask,
  } = useProjects();

  // If a project is selected, show project details
  if (selectedProject) {
    return <ProjectDetails project={selectedProject} />;
  }

  // Get all tasks and milestones (can be filtered by project if needed)
  const allTasks = tasks;
  const allMilestones = milestones;

  // Otherwise show the selected view
  switch (selectedView) {
    case "dashboard":
      return <ProjectsDashboard />;
    case "list":
      return <ProjectsList />;
    case "grid":
      return <ProjectsGrid />;
    case "board":
      return <KanbanBoard />;
    case "gantt":
      // Use the first active project for gantt view, or a default
      const ganttProject = projects.find(p => p.status === "active") || projects[0];
      if (!ganttProject) {
        return <div className="flex items-center justify-center h-full text-muted-foreground">No projects available</div>;
      }
      const ganttTasks = allTasks.filter(t => t.projectId === ganttProject.id);
      const ganttMilestones = allMilestones.filter(m => m.projectId === ganttProject.id);
      return (
        <GanttChartView
          project={ganttProject}
          tasks={ganttTasks}
          milestones={ganttMilestones}
          onTaskClick={(task) => selectTask(task.id)}
        />
      );
    case "calendar":
      return (
        <CalendarView
          tasks={allTasks}
          milestones={allMilestones}
          teamMembers={teamMembers}
          onTaskClick={(task) => selectTask(task.id)}
        />
      );
    case "timeline":
      return (
        <TimelineView
          tasks={allTasks}
          milestones={allMilestones}
          teamMembers={teamMembers}
          onTaskClick={(task) => selectTask(task.id)}
        />
      );
    default:
      return <ProjectsDashboard />;
  }
}
