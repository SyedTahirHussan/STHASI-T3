"use client";

import React, { useState } from "react";
import { useProjects } from "@/contexts/projects-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  Users,
  Target,
  TrendingUp,
  AlertCircle,
  Settings,
  MoreHorizontal,
  Plus,
  CheckCircle2,
  Clock,
  Activity as ActivityIcon,
  FileText,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/projects";
import { BudgetTab } from "./budget-tab";
import { ProjectFilesTab } from "./project-files-tab";

interface ProjectDetailsProps {
  project: Project;
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const {
    selectProject,
    teamMembers,
    getProjectTasks,
    getProjectMilestones,
    getProjectActivities,
    getProjectAnalytics,
    getProjectInsights,
  } = useProjects();

  const [activeTab, setActiveTab] = useState("overview");

  const projectTasks = getProjectTasks(project.id);
  const milestones = getProjectMilestones(project.id);
  const activities = getProjectActivities(project.id);
  const analytics = getProjectAnalytics(project.id);
  const insights = getProjectInsights(project.id);

  const projectTeam = project.teamMembers
    .map((id) => teamMembers.find((m) => m.id === id))
    .filter(Boolean);

  const statusColors = {
    planning: "bg-blue-500/10 text-blue-600 border-blue-200",
    active: "bg-green-500/10 text-green-600 border-green-200",
    "on-hold": "bg-amber-500/10 text-amber-600 border-amber-200",
    completed: "bg-purple-500/10 text-purple-600 border-purple-200",
    archived: "bg-gray-500/10 text-gray-600 border-gray-200",
    cancelled: "bg-red-500/10 text-red-600 border-red-200",
  };

  const healthColors = {
    excellent: "text-green-600",
    good: "text-blue-600",
    "at-risk": "text-amber-600",
    critical: "text-red-600",
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: project.budget?.currency || "USD",
    }).format(amount);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => selectProject(null)}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold">{project.name}</h1>
                <Badge variant="outline" className={statusColors[project.status]}>
                  {project.status}
                </Badge>
                {project.health && (
                  <Badge
                    variant="outline"
                    className={cn(
                      healthColors[project.health.overall],
                      "border-current"
                    )}
                  >
                    {project.health.overall}
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground mt-2">{project.description}</p>
              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {formatDate(project.startDate)} - {formatDate(project.endDate)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  <span>{project.teamMembers.length} members</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Overall Progress</span>
            <span className="font-medium">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-2" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {project.completedTasks} of {project.totalTasks} tasks completed
            </span>
            <span>{project.totalTasks - project.completedTasks} remaining</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="border-b px-6">
          <TabsList className="h-12">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tasks">
              Tasks
              <Badge variant="secondary" className="ml-2 h-5">
                {projectTasks.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="milestones">
              Milestones
              <Badge variant="secondary" className="ml-2 h-5">
                {milestones.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="budget">Budget</TabsTrigger>
            <TabsTrigger value="files">Files</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-6">
            <TabsContent value="overview" className="mt-0 space-y-6">
              {/* AI Insights */}
              {insights.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">AI Insights</CardTitle>
                    <CardDescription>
                      Intelligent recommendations for your project
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {insights.map((insight) => (
                      <div
                        key={insight.id}
                        className="flex items-start gap-3 p-3 rounded-lg border"
                      >
                        <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-sm">{insight.title}</h4>
                            <Badge variant="outline" className="text-xs">
                              {insight.confidence}% confident
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {insight.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Key Metrics */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                  title="Completion Rate"
                  value={project.progress}
                  suffix="%"
                  icon={Target}
                  color="blue"
                />
                <MetricCard
                  title="Tasks Completed"
                  value={project.completedTasks}
                  total={project.totalTasks}
                  icon={CheckCircle2}
                  color="green"
                />
                {project.budget && (
                  <>
                    <MetricCard
                      title="Budget Spent"
                      value={((project.budget.spent / project.budget.total) * 100)}
                      suffix="%"
                      icon={DollarSign}
                      color="purple"
                    />
                    <MetricCard
                      title="Remaining Budget"
                      value={formatCurrency(project.budget.remaining)}
                      icon={DollarSign}
                      color="amber"
                    />
                  </>
                )}
              </div>

              {/* Team & Milestones */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Team Members</CardTitle>
                      <Button variant="ghost" size="sm">
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {projectTeam.slice(0, 5).map((member: any) => (
                      <div key={member.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={member.avatar} alt={member.name} />
                            <AvatarFallback>
                              {member.name.split(" ").map((n: string) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{member.name}</p>
                            <p className="text-xs text-muted-foreground">{member.role}</p>
                          </div>
                        </div>
                        <Badge variant="outline">{member.status}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Upcoming Milestones</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {milestones.filter((m) => m.status !== "completed").slice(0, 5).map((milestone) => (
                      <div key={milestone.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">{milestone.name}</p>
                          <Badge variant="outline" className="text-xs">
                            {formatDate(milestone.dueDate)}
                          </Badge>
                        </div>
                        <Progress value={milestone.progress} className="h-1.5" />
                      </div>
                    ))}
                    {milestones.filter((m) => m.status !== "completed").length === 0 && (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No upcoming milestones
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="tasks" className="mt-0">
              <div className="text-muted-foreground text-center py-8">
                Task list view coming soon...
              </div>
            </TabsContent>

            <TabsContent value="milestones" className="mt-0">
              <div className="text-muted-foreground text-center py-8">
                Milestones view coming soon...
              </div>
            </TabsContent>

            <TabsContent value="team" className="mt-0">
              <div className="text-muted-foreground text-center py-8">
                Team management view coming soon...
              </div>
            </TabsContent>

            <TabsContent value="budget" className="mt-0">
              {project.budget ? (
                <BudgetTab
                  projectId={project.id}
                  budget={project.budget}
                  expenses={[]}
                />
              ) : (
                <div className="text-muted-foreground text-center py-8">
                  No budget configured for this project
                </div>
              )}
            </TabsContent>

            <TabsContent value="files" className="mt-0">
              <ProjectFilesTab
                projectId={project.id}
                files={[]}
              />
            </TabsContent>

            <TabsContent value="activity" className="mt-0">
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={teamMembers.find((m) => m.id === activity.userId)?.avatar}
                        alt=""
                      />
                      <AvatarFallback className="text-xs">
                        {teamMembers.find((m) => m.id === activity.userId)?.name.split(" ").map((n: string) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-medium">
                          {teamMembers.find((m) => m.id === activity.userId)?.name}
                        </span>{" "}
                        <span className="text-muted-foreground">{activity.description}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
    </div>
  );
}

// ===========================
// METRIC CARD COMPONENT
// ===========================

interface MetricCardProps {
  title: string;
  value: number | string;
  total?: number;
  suffix?: string;
  icon: React.ElementType;
  color: "blue" | "green" | "purple" | "amber";
}

function MetricCard({ title, value, total, suffix, icon: Icon, color }: MetricCardProps) {
  const colorClasses = {
    blue: "text-blue-600 bg-blue-500/10",
    green: "text-green-600 bg-green-500/10",
    purple: "text-purple-600 bg-purple-500/10",
    amber: "text-amber-600 bg-amber-500/10",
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
          {value}{suffix}
          {total && <span className="text-sm font-normal text-muted-foreground">/{total}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
