"use client";

import React from "react";
import { useProjects } from "@/contexts/projects-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  CheckCircle2,
  Clock,
  AlertCircle,
  DollarSign,
  Users,
  Target,
  Zap,
  ArrowRight,
  Plus,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/projects";

export function ProjectsDashboard() {
  const {
    projects,
    tasks,
    activeProjects,
    recentProjects,
    teamMembers,
    getProjectInsights,
    aiInsights,
    selectProject,
    setView,
  } = useProjects();

  // Calculate statistics
  const totalProjects = projects.length;
  const activeCount = activeProjects.length;
  const completedProjects = projects.filter((p) => p.status === "completed").length;
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress").length;
  const overdueTasks = tasks.filter(
    (t) => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== "completed"
  ).length;

  // Calculate total budget
  const totalBudget = activeProjects.reduce((sum, p) => sum + (p.budget?.total || 0), 0);
  const totalSpent = activeProjects.reduce((sum, p) => sum + (p.budget?.spent || 0), 0);
  const budgetUtilization = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  // Active insights
  const activeInsights = aiInsights.filter((i) => !i.dismissed);

  return (
    <ScrollArea className="h-full">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Projects Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Overview of all your projects and tasks
            </p>
          </div>
          <Button size="lg">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>

        {/* AI Insights Banner */}
        {activeInsights.length > 0 && (
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">AI Insights</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeInsights.slice(0, 3).map((insight) => (
                <div key={insight.id} className="flex items-start gap-3 p-3 rounded-lg bg-background">
                  <div className={cn(
                    "p-2 rounded-lg",
                    insight.type === "warning" && "bg-amber-500/10 text-amber-600",
                    insight.type === "suggestion" && "bg-blue-500/10 text-blue-600",
                    insight.type === "prediction" && "bg-purple-500/10 text-purple-600",
                    insight.type === "recommendation" && "bg-green-500/10 text-green-600"
                  )}>
                    {insight.type === "warning" && <AlertCircle className="h-4 w-4" />}
                    {insight.type === "suggestion" && <Zap className="h-4 w-4" />}
                    {insight.type === "prediction" && <TrendingUp className="h-4 w-4" />}
                    {insight.type === "recommendation" && <CheckCircle2 className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-sm">{insight.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {insight.confidence}% confident
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Active Projects"
            value={activeCount}
            total={totalProjects}
            icon={Activity}
            trend={+12}
            color="blue"
          />
          <MetricCard
            title="Tasks Completed"
            value={completedTasks}
            total={totalTasks}
            icon={CheckCircle2}
            trend={+8}
            color="green"
          />
          <MetricCard
            title="In Progress"
            value={inProgressTasks}
            total={totalTasks}
            icon={Clock}
            color="amber"
          />
          <MetricCard
            title="Overdue"
            value={overdueTasks}
            total={totalTasks}
            icon={AlertCircle}
            trend={-5}
            color="red"
          />
        </div>

        {/* Secondary Metrics */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Budget Utilization</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {budgetUtilization.toFixed(1)}%
              </div>
              <Progress value={budgetUtilization} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2">
                ${totalSpent.toLocaleString()} of ${totalBudget.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Team Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamMembers.length}</div>
              <p className="text-xs text-muted-foreground mt-2">
                {teamMembers.filter((m) => m.status === "active").length} active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0}%
              </div>
              <Progress 
                value={totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0} 
                className="mt-2" 
              />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Recent Projects */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Projects</CardTitle>
                  <CardDescription>Your most recently updated projects</CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setView("list")}>
                  View All
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentProjects.slice(0, 5).map((project) => (
                <ProjectCard 
                  key={project.id} 
                  project={project}
                  onClick={() => selectProject(project.id)}
                />
              ))}
            </CardContent>
          </Card>

          {/* Active Projects */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Active Projects</CardTitle>
                  <CardDescription>Currently in progress</CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setView("board")}>
                  View Board
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeProjects.slice(0, 5).map((project) => (
                <ProjectCard 
                  key={project.id} 
                  project={project}
                  onClick={() => selectProject(project.id)}
                />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Project Health Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Project Health Overview</CardTitle>
            <CardDescription>Status of all active projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeProjects.map((project) => (
                <div key={project.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-3 w-3 rounded-full"
                        {...(project.color && { style: { backgroundColor: project.color } })}
                      />
                      <div>
                        <p className="font-medium text-sm">{project.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {project.completedTasks} of {project.totalTasks} tasks
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {project.health && (
                        <Badge
                          variant="outline"
                          className={cn(
                            project.health.overall === "excellent" && "border-green-500 text-green-600",
                            project.health.overall === "good" && "border-blue-500 text-blue-600",
                            project.health.overall === "at-risk" && "border-amber-500 text-amber-600",
                            project.health.overall === "critical" && "border-red-500 text-red-600"
                          )}
                        >
                          {project.health.overall}
                        </Badge>
                      )}
                      <span className="text-sm font-medium">{project.progress}%</span>
                    </div>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}

// ===========================
// METRIC CARD COMPONENT
// ===========================

interface MetricCardProps {
  title: string;
  value: number;
  total?: number;
  icon: React.ElementType;
  trend?: number;
  color: "blue" | "green" | "amber" | "red";
}

function MetricCard({ title, value, total, icon: Icon, trend, color }: MetricCardProps) {
  const colorClasses = {
    blue: "text-blue-600 bg-blue-500/10",
    green: "text-green-600 bg-green-500/10",
    amber: "text-amber-600 bg-amber-500/10",
    red: "text-red-600 bg-red-500/10",
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={cn("p-2 rounded-lg", colorClasses[color])}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {value}
          {total && <span className="text-sm font-normal text-muted-foreground">/{total}</span>}
        </div>
        {trend !== undefined && (
          <div className="flex items-center gap-1 mt-1">
            {trend > 0 ? (
              <TrendingUp className="h-3 w-3 text-green-600" />
            ) : trend < 0 ? (
              <TrendingDown className="h-3 w-3 text-red-600" />
            ) : null}
            <span className={cn(
              "text-xs font-medium",
              trend > 0 && "text-green-600",
              trend < 0 && "text-red-600",
              trend === 0 && "text-muted-foreground"
            )}>
              {trend > 0 && "+"}{trend}%
            </span>
            <span className="text-xs text-muted-foreground">from last month</span>
          </div>
        )}
        {total && (
          <Progress value={(value / total) * 100} className="mt-2 h-1" />
        )}
      </CardContent>
    </Card>
  );
}

// ===========================
// PROJECT CARD COMPONENT
// ===========================

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

function ProjectCard({ project, onClick }: ProjectCardProps) {
  const statusColors = {
    planning: "bg-blue-500/10 text-blue-600",
    active: "bg-green-500/10 text-green-600",
    "on-hold": "bg-amber-500/10 text-amber-600",
    completed: "bg-purple-500/10 text-purple-600",
    archived: "bg-gray-500/10 text-gray-600",
    cancelled: "bg-red-500/10 text-red-600",
  };

  return (
    <div
      className="flex items-center gap-3 p-3 rounded-lg border hover:bg-accent cursor-pointer transition-colors"
      onClick={onClick}
    >
      <div
        className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-semibold"
        {...(project.color && { style: { backgroundColor: project.color } })}
      >
        {project.name.substring(0, 2).toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium text-sm truncate">{project.name}</p>
          <Badge variant="outline" className={cn("text-xs", statusColors[project.status])}>
            {project.status}
          </Badge>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <Progress value={project.progress} className="h-1.5 flex-1" />
          <span className="text-xs text-muted-foreground">{project.progress}%</span>
        </div>
      </div>
    </div>
  );
}
