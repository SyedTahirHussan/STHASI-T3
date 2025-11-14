"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Clock,
  User,
  Tag,
  Flag,
  Link as LinkIcon,
  Paperclip,
  MessageSquare,
  Activity as ActivityIcon,
  Plus,
  X,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  GripVertical,
  Trash2,
  Edit2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Task, TeamMember, TaskStatus, TaskPriority, Subtask } from "@/types/projects";
import { useProjects } from "@/contexts/projects-context";
import { TimeTrackingWidget } from "./time-tracking-widget";
import { CommentSystem } from "./comment-system";

interface TaskDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: Task | null;
  teamMembers: TeamMember[];
  onUpdate?: (task: Partial<Task>) => void;
  onDelete?: (taskId: string) => void;
}

export function TaskDetailDialog({
  open,
  onOpenChange,
  task,
  teamMembers,
  onUpdate,
  onDelete,
}: TaskDetailDialogProps) {
  const [activeTab, setActiveTab] = useState("details");
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState<Partial<Task> | null>(null);
  
  // Subtask states
  const [showSubtaskForm, setShowSubtaskForm] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");
  const [expandedSubtasks, setExpandedSubtasks] = useState(true);
  const [editingSubtaskId, setEditingSubtaskId] = useState<string | null>(null);
  const [editingSubtaskTitle, setEditingSubtaskTitle] = useState("");
  
  const { addSubtask, updateSubtask, deleteSubtask, getSubtasks, tasks, comments, addComment, updateComment, deleteComment, addReaction, removeReaction, getTaskComments } = useProjects();

  if (!task) return null;

  const currentTask = isEditing && editedTask ? { ...task, ...editedTask } : task;

  const assignedMembers = currentTask.assigneeIds
    .map((id) => teamMembers.find((m) => m.id === id))
    .filter(Boolean);

  const reporter = teamMembers.find((m) => m.id === currentTask.reporterId);

  const priorityConfig = {
    low: { label: "Low", color: "text-blue-600 bg-blue-500/10 border-blue-200" },
    medium: { label: "Medium", color: "text-amber-600 bg-amber-500/10 border-amber-200" },
    high: { label: "High", color: "text-orange-600 bg-orange-500/10 border-orange-200" },
    urgent: { label: "Urgent", color: "text-red-600 bg-red-500/10 border-red-200" },
  };

  const statusConfig = {
    backlog: { label: "Backlog", color: "text-gray-600 bg-gray-400/10 border-gray-200" },
    todo: { label: "To Do", color: "text-gray-600 bg-gray-500/10 border-gray-200" },
    "in-progress": { label: "In Progress", color: "text-blue-600 bg-blue-500/10 border-blue-200" },
    "in-review": { label: "In Review", color: "text-purple-600 bg-purple-500/10 border-purple-200" },
    completed: { label: "Completed", color: "text-green-600 bg-green-500/10 border-green-200" },
    blocked: { label: "Blocked", color: "text-red-600 bg-red-500/10 border-red-200" },
    cancelled: { label: "Cancelled", color: "text-gray-600 bg-gray-500/10 border-gray-200" },
  };

  const handleSave = () => {
    if (editedTask && onUpdate) {
      onUpdate(editedTask);
      setIsEditing(false);
      setEditedTask(null);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedTask(null);
  };

  const updateField = (field: string, value: any) => {
    setEditedTask((prev) => ({ ...prev, [field]: value }));
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return "Not set";
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  // Subtask handlers
  const subtasks = task ? getSubtasks(task.id) : [];
  const completedSubtasks = subtasks.filter((s) => s.status === "completed").length;

  const handleAddSubtask = () => {
    if (!task || !newSubtaskTitle.trim()) return;
    
    addSubtask(task.id, {
      title: newSubtaskTitle,
      priority: task.priority,
    });
    
    setNewSubtaskTitle("");
    setShowSubtaskForm(false);
  };

  const handleToggleSubtaskStatus = (subtaskId: string, currentStatus: TaskStatus) => {
    const newStatus: TaskStatus = currentStatus === "completed" ? "todo" : "completed";
    updateSubtask(subtaskId, { status: newStatus });
  };

  const handleEditSubtask = (subtaskId: string, title: string) => {
    setEditingSubtaskId(subtaskId);
    setEditingSubtaskTitle(title);
  };

  const handleSaveSubtaskEdit = () => {
    if (editingSubtaskId && editingSubtaskTitle.trim()) {
      updateSubtask(editingSubtaskId, { title: editingSubtaskTitle });
      setEditingSubtaskId(null);
      setEditingSubtaskTitle("");
    }
  };

  const handleDeleteSubtask = (subtaskId: string) => {
    if (confirm("Are you sure you want to delete this subtask?")) {
      deleteSubtask(subtaskId);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-4 border-b">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0 pr-8">
              {isEditing ? (
                <Input
                  value={currentTask.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  className="text-2xl font-bold border-none px-0 focus-visible:ring-0"
                  placeholder="Task title"
                />
              ) : (
                <DialogTitle className="text-2xl">{currentTask.title}</DialogTitle>
              )}
              <div className="flex items-center gap-2 mt-3">
                <Badge variant="outline" className={cn("text-xs", statusConfig[currentTask.status].color)}>
                  {statusConfig[currentTask.status].label}
                </Badge>
                <Badge variant="outline" className={cn("text-xs", priorityConfig[currentTask.priority].color)}>
                  <Flag className="h-3 w-3 mr-1" />
                  {priorityConfig[currentTask.priority].label}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isEditing ? (
                <>
                  <Button variant="outline" size="sm" onClick={handleCancel}>
                    Cancel
                  </Button>
                  <Button size="sm" onClick={handleSave}>
                    Save
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      onDelete?.(task.id);
                      onOpenChange(false);
                    }}
                  >
                    Delete
                  </Button>
                </>
              )}
            </div>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
          <div className="border-b px-6">
            <TabsList className="h-12 bg-transparent">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="activity">
                Activity
                <Badge variant="secondary" className="ml-2 h-5">
                  {currentTask.commentCount || 0}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="subtasks">
                Subtasks
                <Badge variant="secondary" className="ml-2 h-5">
                  {currentTask.subtasks?.length || 0}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="attachments">
                Files
                <Badge variant="secondary" className="ml-2 h-5">
                  {currentTask.attachmentCount || 0}
                </Badge>
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="h-[500px]">
            <div className="p-6">
              <TabsContent value="details" className="mt-0 space-y-6">
                {/* Description */}
                <div className="space-y-2">
                  <Label>Description</Label>
                  {isEditing ? (
                    <Textarea
                      value={currentTask.description || ""}
                      onChange={(e) => updateField("description", e.target.value)}
                      placeholder="Add a description..."
                      rows={5}
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {currentTask.description || "No description provided"}
                    </p>
                  )}
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Progress</Label>
                    <span className="text-sm font-medium">{currentTask.progress}%</span>
                  </div>
                  <Progress value={currentTask.progress} className="h-2" />
                </div>

                {/* Fields Grid */}
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Status */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <ActivityIcon className="h-4 w-4" />
                      Status
                    </Label>
                    {isEditing ? (
                      <Select
                        value={currentTask.status}
                        onValueChange={(value) => updateField("status", value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(statusConfig).map(([key, { label }]) => (
                            <SelectItem key={key} value={key}>
                              {label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Badge variant="outline" className={statusConfig[currentTask.status].color}>
                        {statusConfig[currentTask.status].label}
                      </Badge>
                    )}
                  </div>

                  {/* Priority */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Flag className="h-4 w-4" />
                      Priority
                    </Label>
                    {isEditing ? (
                      <Select
                        value={currentTask.priority}
                        onValueChange={(value) => updateField("priority", value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(priorityConfig).map(([key, { label }]) => (
                            <SelectItem key={key} value={key}>
                              {label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Badge variant="outline" className={priorityConfig[currentTask.priority].color}>
                        {priorityConfig[currentTask.priority].label}
                      </Badge>
                    )}
                  </div>

                  {/* Start Date */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Start Date
                    </Label>
                    <p className="text-sm">{formatDate(currentTask.startDate)}</p>
                  </div>

                  {/* Due Date */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Due Date
                    </Label>
                    <p className="text-sm">{formatDate(currentTask.dueDate)}</p>
                  </div>

                  {/* Estimated Hours */}
                  <div className="space-y-2">
                    <Label>Estimated Hours</Label>
                    <p className="text-sm">{currentTask.estimatedHours || "Not set"}</p>
                  </div>

                  {/* Actual Hours */}
                  <div className="space-y-2">
                    <Label>Actual Hours</Label>
                    <p className="text-sm">{currentTask.actualHours || 0} hrs</p>
                  </div>
                </div>

                {/* Assignees */}
                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Assignees
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {assignedMembers.map((member: any) => (
                      <div
                        key={member.id}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg border bg-card"
                      >
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={member.avatar} alt={member.name} />
                          <AvatarFallback className="text-xs">
                            {member.name.split(" ").map((n: string) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{member.name}</span>
                      </div>
                    ))}
                    {assignedMembers.length === 0 && (
                      <p className="text-sm text-muted-foreground">No assignees</p>
                    )}
                  </div>
                </div>

                {/* Reporter */}
                {reporter && (
                  <div className="space-y-3">
                    <Label>Reporter</Label>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg border bg-card w-fit">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={reporter.avatar} alt={reporter.name} />
                        <AvatarFallback className="text-xs">
                          {reporter.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{reporter.name}</span>
                    </div>
                  </div>
                )}

                {/* Tags */}
                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Tags
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {currentTask.tags && currentTask.tags.length > 0 ? (
                      currentTask.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No tags</p>
                    )}
                  </div>
                </div>

                {/* Time Tracking */}
                <div className="space-y-3 pt-4 border-t">
                  <TimeTrackingWidget
                    taskId={currentTask.id}
                    estimatedHours={currentTask.estimatedHours}
                    actualHours={currentTask.actualHours}
                    timeEntries={currentTask.timeEntries || []}
                    onAddTimeEntry={(entry) => {
                      const newActualHours = (currentTask.actualHours || 0) + (entry.duration || 0) / 60;
                      onUpdate?.({ 
                        actualHours: newActualHours,
                        timeEntries: [...(currentTask.timeEntries || []), entry as any],
                      });
                    }}
                    onStopTimer={(duration, description) => {
                      const newActualHours = (currentTask.actualHours || 0) + duration / 60;
                      onUpdate?.({ actualHours: newActualHours });
                    }}
                  />
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                <CommentSystem
                  taskId={task.id}
                  projectId={task.projectId}
                  comments={comments}
                  teamMembers={teamMembers}
                  currentUserId="user-1"
                  onAddComment={(content, parentId) => {
                    addComment({
                      taskId: task.id,
                      projectId: task.projectId,
                      content,
                      parentId,
                    });
                  }}
                  onEditComment={(commentId, content) => {
                    updateComment(commentId, content);
                  }}
                  onDeleteComment={(commentId) => {
                    deleteComment(commentId);
                  }}
                  onAddReaction={(commentId, emoji) => {
                    addReaction(commentId, emoji, "user-1");
                  }}
                  onRemoveReaction={(commentId, emoji) => {
                    removeReaction(commentId, emoji, "user-1");
                  }}
                />
              </TabsContent>

              <TabsContent value="subtasks" className="mt-0">
                <div className="space-y-4">
                  {/* Subtasks Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => setExpandedSubtasks(!expandedSubtasks)}
                      >
                        {expandedSubtasks ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </Button>
                      <div>
                        <h3 className="font-medium">Subtasks</h3>
                        <p className="text-xs text-muted-foreground">
                          {completedSubtasks} of {subtasks.length} completed
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowSubtaskForm(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Subtask
                    </Button>
                  </div>

                  {/* Progress Bar */}
                  {subtasks.length > 0 && (
                    <div className="space-y-2">
                      <Progress
                        value={(completedSubtasks / subtasks.length) * 100}
                        className="h-2"
                      />
                    </div>
                  )}

                  {/* Add Subtask Form */}
                  {showSubtaskForm && (
                    <div className="flex items-center gap-2 p-3 border rounded-lg bg-muted/50">
                      <Input
                        placeholder="Enter subtask title..."
                        value={newSubtaskTitle}
                        onChange={(e) => setNewSubtaskTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleAddSubtask();
                          } else if (e.key === "Escape") {
                            setShowSubtaskForm(false);
                            setNewSubtaskTitle("");
                          }
                        }}
                        autoFocus
                        className="flex-1"
                      />
                      <Button size="sm" onClick={handleAddSubtask} disabled={!newSubtaskTitle.trim()}>
                        Add
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setShowSubtaskForm(false);
                          setNewSubtaskTitle("");
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {/* Subtasks List */}
                  {expandedSubtasks && (
                    <div className="space-y-2">
                      {subtasks.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <p className="text-sm">No subtasks yet</p>
                          <p className="text-xs mt-1">Break down this task into smaller steps</p>
                        </div>
                      ) : (
                        subtasks.map((subtask) => (
                          <div
                            key={subtask.id}
                            className={cn(
                              "flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors group",
                              subtask.status === "completed" && "opacity-60"
                            )}
                          >
                            {/* Drag Handle */}
                            <GripVertical className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />

                            {/* Checkbox */}
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0"
                              onClick={() => handleToggleSubtaskStatus(subtask.id, subtask.status)}
                            >
                              {subtask.status === "completed" ? (
                                <CheckCircle2 className="h-5 w-5 text-green-600" />
                              ) : (
                                <div className="h-5 w-5 rounded-full border-2 border-muted-foreground" />
                              )}
                            </Button>

                            {/* Title */}
                            <div className="flex-1 min-w-0">
                              {editingSubtaskId === subtask.id ? (
                                <Input
                                  value={editingSubtaskTitle}
                                  onChange={(e) => setEditingSubtaskTitle(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      handleSaveSubtaskEdit();
                                    } else if (e.key === "Escape") {
                                      setEditingSubtaskId(null);
                                      setEditingSubtaskTitle("");
                                    }
                                  }}
                                  onBlur={handleSaveSubtaskEdit}
                                  autoFocus
                                  className="h-8"
                                />
                              ) : (
                                <p
                                  className={cn(
                                    "text-sm font-medium truncate",
                                    subtask.status === "completed" && "line-through text-muted-foreground"
                                  )}
                                  onDoubleClick={() => handleEditSubtask(subtask.id, subtask.title)}
                                >
                                  {subtask.title}
                                </p>
                              )}
                              {subtask.assigneeIds.length > 0 && (
                                <div className="flex items-center gap-1 mt-1">
                                  <User className="h-3 w-3 text-muted-foreground" />
                                  <span className="text-xs text-muted-foreground">
                                    {subtask.assigneeIds.length} assigned
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Status Badge */}
                            {subtask.status !== "completed" && subtask.status !== "todo" && (
                              <Badge variant="outline" className="text-xs">
                                {statusConfig[subtask.status]?.label || subtask.status}
                              </Badge>
                            )}

                            {/* Actions */}
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => handleEditSubtask(subtask.id, subtask.title)}
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-destructive"
                                onClick={() => handleDeleteSubtask(subtask.id)}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="attachments" className="mt-0">
                <div className="text-center py-8 text-muted-foreground">
                  File attachments coming soon...
                </div>
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
