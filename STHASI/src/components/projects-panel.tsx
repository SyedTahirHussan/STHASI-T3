"use client";

import React from "react";
import { ProjectsSidebarNav } from "@/components/projects/projects-sidebar-nav";
import { ProjectsMainArea } from "@/components/projects/projects-main-area";

export function ProjectsPanel() {
  return (
    <div className="flex h-full">
      {/* Projects Sidebar Navigation */}
      <ProjectsSidebarNav />
      
      {/* Main Content Area */}
      <ProjectsMainArea />
    </div>
  );
}
