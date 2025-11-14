"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  FileText,
  Users,
  Settings,
  Target,
  Calendar,
  DollarSign,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectPriority, ProjectVisibility, TeamMember } from "@/types/projects";

interface CreateProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teamMembers: TeamMember[];
  templates?: ProjectTemplate[];
  onCreate?: (project: NewProject) => void;
}

interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  tasks: number;
  milestones: number;
}

interface NewProject {
  name: string;
  description: string;
  priority: ProjectPriority;
  visibility: ProjectVisibility;
  templateId?: string;
  startDate: Date;
  endDate: Date;
  budget?: {
    total: number;
    currency: string;
  };
  teamMembers: string[];
  settings: {
    enableTimeTracking: boolean;
    enableBudgetTracking: boolean;
    enableClientAccess: boolean;
    defaultView: "board" | "list" | "gantt" | "calendar" | "timeline";
  };
}

const defaultTemplates: ProjectTemplate[] = [
  {
    id: "blank",
    name: "Blank Project",
    description: "Start from scratch with a clean slate",
    icon: "📄",
    category: "General",
    tasks: 0,
    milestones: 0,
  },
  {
    id: "software-dev",
    name: "Software Development",
    description: "Agile sprint planning with dev tasks",
    icon: "💻",
    category: "Development",
    tasks: 15,
    milestones: 4,
  },
  {
    id: "marketing-campaign",
    name: "Marketing Campaign",
    description: "Launch and track marketing initiatives",
    icon: "📢",
    category: "Marketing",
    tasks: 12,
    milestones: 3,
  },
  {
    id: "product-launch",
    name: "Product Launch",
    description: "Coordinate product go-to-market strategy",
    icon: "🚀",
    category: "Product",
    tasks: 20,
    milestones: 5,
  },
  {
    id: "website-redesign",
    name: "Website Redesign",
    description: "Plan and execute website updates",
    icon: "🎨",
    category: "Design",
    tasks: 18,
    milestones: 4,
  },
  {
    id: "event-planning",
    name: "Event Planning",
    description: "Organize conferences and events",
    icon: "🎉",
    category: "Events",
    tasks: 10,
    milestones: 3,
  },
];

export function CreateProjectDialog({
  open,
  onOpenChange,
  teamMembers,
  templates = defaultTemplates,
  onCreate,
}: CreateProjectDialogProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<NewProject>>({
    name: "",
    description: "",
    priority: "medium",
    visibility: "team",
    startDate: new Date(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    teamMembers: [],
    settings: {
      enableTimeTracking: true,
      enableBudgetTracking: false,
      enableClientAccess: false,
      defaultView: "board",
    },
  });

  const steps = [
    { number: 1, title: "Template", icon: Sparkles },
    { number: 2, title: "Details", icon: FileText },
    { number: 3, title: "Team", icon: Users },
    { number: 4, title: "Settings", icon: Settings },
  ];

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateSettings = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      settings: { ...prev.settings!, [field]: value },
    }));
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCreate = () => {
    if (onCreate && formData.name) {
      onCreate(formData as NewProject);
      onOpenChange(false);
      // Reset form
      setStep(1);
      setFormData({
        name: "",
        description: "",
        priority: "medium",
        visibility: "team",
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        teamMembers: [],
        settings: {
          enableTimeTracking: true,
          enableBudgetTracking: false,
          enableClientAccess: false,
          defaultView: "board",
        },
      });
    }
  };

  const toggleTeamMember = (memberId: string) => {
    const currentMembers = formData.teamMembers || [];
    if (currentMembers.includes(memberId)) {
      updateField(
        "teamMembers",
        currentMembers.filter((id) => id !== memberId)
      );
    } else {
      updateField("teamMembers", [...currentMembers, memberId]);
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return true; // Template is optional
      case 2:
        return formData.name && formData.name.length > 0;
      case 3:
        return true; // Team members are optional
      case 4:
        return true; // Settings have defaults
      default:
        return false;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-4 border-b">
          <DialogTitle className="text-2xl">Create New Project</DialogTitle>
          <DialogDescription>
            Follow the steps to set up your project
          </DialogDescription>
        </DialogHeader>

        {/* Progress Stepper */}
        <div className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            {steps.map((s, idx) => {
              const StepIcon = s.icon;
              const isActive = s.number === step;
              const isCompleted = s.number < step;

              return (
                <React.Fragment key={s.number}>
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={cn(
                        "h-10 w-10 rounded-full flex items-center justify-center border-2 transition-colors",
                        isActive && "border-primary bg-primary text-primary-foreground",
                        isCompleted && "border-green-500 bg-green-500 text-white",
                        !isActive && !isCompleted && "border-muted-foreground/25 text-muted-foreground"
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-5 w-5" />
                      ) : (
                        <StepIcon className="h-5 w-5" />
                      )}
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium",
                        isActive && "text-foreground",
                        !isActive && "text-muted-foreground"
                      )}
                    >
                      {s.title}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div
                      className={cn(
                        "flex-1 h-0.5 mx-2 transition-colors",
                        s.number < step ? "bg-green-500" : "bg-muted-foreground/25"
                      )}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <ScrollArea className="flex-1 max-h-[400px]">
          <div className="p-6">
            {/* Step 1: Template Selection */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Choose a Template</h3>
                  <p className="text-sm text-muted-foreground">
                    Select a template to get started quickly, or start with a blank project
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      onClick={() => updateField("templateId", template.id)}
                      className={cn(
                        "p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md",
                        formData.templateId === template.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-3xl">{template.icon}</div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium">{template.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {template.description}
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                            <span>{template.tasks} tasks</span>
                            <span>•</span>
                            <span>{template.milestones} milestones</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Project Details */}
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Project Details</h3>
                  <p className="text-sm text-muted-foreground">
                    Provide basic information about your project
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Project Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="Enter project name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => updateField("description", e.target.value)}
                      placeholder="Describe your project..."
                      rows={4}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="priority">Priority</Label>
                      <Select
                        value={formData.priority}
                        onValueChange={(value) => updateField("priority", value)}
                      >
                        <SelectTrigger id="priority">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="visibility">Visibility</Label>
                      <Select
                        value={formData.visibility}
                        onValueChange={(value) => updateField("visibility", value)}
                      >
                        <SelectTrigger id="visibility">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="private">Private</SelectItem>
                          <SelectItem value="team">Team</SelectItem>
                          <SelectItem value="organization">Organization</SelectItem>
                          <SelectItem value="public">Public</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={formData.startDate?.toISOString().split("T")[0]}
                        onChange={(e) => updateField("startDate", new Date(e.target.value))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="endDate">End Date</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={formData.endDate?.toISOString().split("T")[0]}
                        onChange={(e) => updateField("endDate", new Date(e.target.value))}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Team Selection */}
            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Add Team Members</h3>
                  <p className="text-sm text-muted-foreground">
                    Select team members who will work on this project
                  </p>
                </div>

                <div className="space-y-2">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      onClick={() => toggleTeamMember(member.id)}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
                        formData.teamMembers?.includes(member.id)
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <Checkbox
                        checked={formData.teamMembers?.includes(member.id)}
                        onCheckedChange={() => toggleTeamMember(member.id)}
                      />
                      <Avatar>
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback>
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.role}</p>
                      </div>
                      <Badge variant="outline">{member.status}</Badge>
                    </div>
                  ))}
                </div>

                <div className="text-sm text-muted-foreground">
                  {formData.teamMembers?.length || 0} member(s) selected
                </div>
              </div>
            )}

            {/* Step 4: Settings */}
            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Project Settings</h3>
                  <p className="text-sm text-muted-foreground">
                    Configure project preferences and features
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="defaultView">Default View</Label>
                    <Select
                      value={formData.settings?.defaultView}
                      onValueChange={(value) => updateSettings("defaultView", value)}
                    >
                      <SelectTrigger id="defaultView">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="board">Kanban Board</SelectItem>
                        <SelectItem value="list">List View</SelectItem>
                        <SelectItem value="gantt">Gantt Chart</SelectItem>
                        <SelectItem value="calendar">Calendar</SelectItem>
                        <SelectItem value="timeline">Timeline</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="timeTracking">Time Tracking</Label>
                        <p className="text-xs text-muted-foreground">
                          Track time spent on tasks
                        </p>
                      </div>
                      <Checkbox
                        id="timeTracking"
                        checked={formData.settings?.enableTimeTracking}
                        onCheckedChange={(checked) =>
                          updateSettings("enableTimeTracking", checked)
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="budgetTracking">Budget Tracking</Label>
                        <p className="text-xs text-muted-foreground">
                          Monitor project budget and expenses
                        </p>
                      </div>
                      <Checkbox
                        id="budgetTracking"
                        checked={formData.settings?.enableBudgetTracking}
                        onCheckedChange={(checked) =>
                          updateSettings("enableBudgetTracking", checked)
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="clientAccess">Client Access</Label>
                        <p className="text-xs text-muted-foreground">
                          Allow clients to view project progress
                        </p>
                      </div>
                      <Checkbox
                        id="clientAccess"
                        checked={formData.settings?.enableClientAccess}
                        onCheckedChange={(checked) =>
                          updateSettings("enableClientAccess", checked)
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <DialogFooter className="p-6 pt-4 border-t">
          <div className="flex items-center justify-between w-full">
            <Button variant="outline" onClick={handleBack} disabled={step === 1}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              {step < 4 ? (
                <Button onClick={handleNext} disabled={!isStepValid()}>
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleCreate} disabled={!isStepValid()}>
                  <Check className="h-4 w-4 mr-2" />
                  Create Project
                </Button>
              )}
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
