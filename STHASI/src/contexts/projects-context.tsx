"use client";

import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import type {
  Project,
  Task,
  TeamMember,
  Milestone,
  Activity,
  Comment,
  ProjectFilters,
  TaskFilters,
  SavedView,
  AIInsight,
  Notification,
  ProjectAnalytics,
  ViewPreferences,
  Subtask,
  Expense,
  ProjectDocument,
  TaskDependency,
} from "@/types/projects";
import {
  mockProjects,
  mockTasks,
  mockTeamMembers,
  mockMilestones,
  mockActivities,
  mockComments,
  mockAIInsights,
  mockNotifications,
  mockProjectAnalytics,
  mockSavedViews,
  getProjectById,
  getTasksByProjectId,
  getMilestonesByProjectId,
  getActivitiesByProjectId,
  getCommentsByTaskId,
  getAIInsightsByProjectId,
} from "@/lib/mock-projects-data";

// ===========================
// CONTEXT TYPES
// ===========================

interface ProjectsContextType {
  // State
  projects: Project[];
  tasks: Task[];
  teamMembers: TeamMember[];
  milestones: Milestone[];
  activities: Activity[];
  comments: Comment[];
  aiInsights: AIInsight[];
  notifications: Notification[];
  savedViews: SavedView[];
  expenses: Expense[];
  projectDocuments: ProjectDocument[];
  
  // Current selections
  selectedProject: Project | null;
  selectedTask: Task | null;
  selectedView: "dashboard" | "list" | "grid" | "board" | "gantt" | "calendar" | "timeline";
  
  // Filters
  projectFilters: ProjectFilters;
  taskFilters: TaskFilters;
  
  // View preferences
  viewPreferences: ViewPreferences;
  
  // Actions - Projects
  selectProject: (projectId: string | null) => void;
  createProject: (project: Partial<Project>) => void;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  deleteProject: (projectId: string) => void;
  duplicateProject: (projectId: string) => void;
  archiveProject: (projectId: string) => void;
  
  // Actions - Tasks
  selectTask: (taskId: string | null) => void;
  createTask: (task: Partial<Task>) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  moveTask: (taskId: string, newStatus: Task["status"]) => void;
  assignTask: (taskId: string, assigneeIds: string[]) => void;
  
  // Actions - Subtasks
  addSubtask: (parentTaskId: string, subtask: Partial<Subtask>) => Task;
  updateSubtask: (taskId: string, updates: Partial<Task>) => void;
  deleteSubtask: (subtaskId: string) => void;
  reorderSubtasks: (parentTaskId: string, subtaskIds: string[]) => void;
  getSubtasks: (parentTaskId: string) => Task[];
  
  // Actions - Team
  addTeamMember: (projectId: string, memberId: string) => void;
  removeTeamMember: (projectId: string, memberId: string) => void;
  
  // Actions - Comments
  addComment: (comment: Partial<Comment>) => Comment;
  updateComment: (commentId: string, content: string) => void;
  deleteComment: (commentId: string) => void;
  addReaction: (commentId: string, emoji: string, userId: string) => void;
  removeReaction: (commentId: string, emoji: string, userId: string) => void;
  
  // Actions - Expenses
  addExpense: (expense: Partial<Expense>) => Expense;
  updateExpense: (expenseId: string, updates: Partial<Expense>) => void;
  deleteExpense: (expenseId: string) => void;
  approveExpense: (expenseId: string, approverId: string) => void;
  rejectExpense: (expenseId: string, approverId: string, reason?: string) => void;
  getProjectExpenses: (projectId: string) => Expense[];
  
  // Actions - Files
  attachFile: (file: Partial<ProjectDocument>) => ProjectDocument;
  updateFile: (fileId: string, updates: Partial<ProjectDocument>) => void;
  removeFile: (fileId: string) => void;
  getProjectFiles: (projectId: string) => ProjectDocument[];
  getTaskFiles: (taskId: string) => ProjectDocument[];
  
  // Actions - Dependencies
  addDependency: (taskId: string, dependsOnTaskId: string, type?: TaskDependency["type"]) => void;
  removeDependency: (taskId: string, dependsOnTaskId: string) => void;
  getDependencies: (taskId: string) => TaskDependency[];
  getBlockedTasks: (taskId: string) => Task[];
  
  // Actions - Milestones
  createMilestone: (milestone: Partial<Milestone>) => Milestone;
  updateMilestone: (milestoneId: string, updates: Partial<Milestone>) => void;
  deleteMilestone: (milestoneId: string) => void;
  
  // Actions - Filters & Views
  setProjectFilters: (filters: Partial<ProjectFilters>) => void;
  setTaskFilters: (filters: Partial<TaskFilters>) => void;
  clearFilters: () => void;
  setView: (view: ProjectsContextType["selectedView"]) => void;
  saveView: (view: Partial<SavedView>) => void;
  loadView: (viewId: string) => void;
  
  // Actions - Notifications
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  dismissInsight: (insightId: string) => void;
  
  // Getters
  getProjectAnalytics: (projectId: string) => ProjectAnalytics | undefined;
  getProjectTasks: (projectId: string) => Task[];
  getProjectMilestones: (projectId: string) => Milestone[];
  getProjectActivities: (projectId: string) => Activity[];
  getTaskComments: (taskId: string) => Comment[];
  getUnreadNotifications: () => Notification[];
  getProjectInsights: (projectId: string) => AIInsight[];
  
  // Computed values
  filteredProjects: Project[];
  filteredTasks: Task[];
  activeProjects: Project[];
  recentProjects: Project[];
  favoriteProjects: Project[];
}

// ===========================
// CONTEXT
// ===========================

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined);

// ===========================
// PROVIDER
// ===========================

export function ProjectsProvider({ children }: { children: React.ReactNode }) {
  // State
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [teamMembers] = useState<TeamMember[]>(mockTeamMembers);
  const [milestones, setMilestones] = useState<Milestone[]>(mockMilestones);
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [aiInsights, setAIInsights] = useState<AIInsight[]>(mockAIInsights);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [savedViews, setSavedViews] = useState<SavedView[]>(mockSavedViews);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [projectDocuments, setProjectDocuments] = useState<ProjectDocument[]>([]);
  
  // Selections
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [selectedView, setSelectedView] = useState<ProjectsContextType["selectedView"]>("dashboard");
  
  // Filters
  const [projectFilters, setProjectFiltersState] = useState<ProjectFilters>({});
  const [taskFilters, setTaskFiltersState] = useState<TaskFilters>({});
  
  // View Preferences
  const [viewPreferences, setViewPreferences] = useState<ViewPreferences>({
    userId: "user-1", // Current user
    defaultView: "board",
    sidebarCollapsed: false,
    density: "comfortable",
    showCompletedTasks: false,
    sortOrder: "asc",
  });

  // ===========================
  // DERIVED STATE
  // ===========================

  const selectedProject = useMemo(() => {
    return selectedProjectId ? getProjectById(selectedProjectId) || null : null;
  }, [selectedProjectId]);

  const selectedTask = useMemo(() => {
    return selectedTaskId ? tasks.find((t) => t.id === selectedTaskId) || null : null;
  }, [selectedTaskId, tasks]);

  // ===========================
  // FILTERED DATA
  // ===========================

  const filteredProjects = useMemo(() => {
    let result = [...projects];

    if (projectFilters.status?.length) {
      result = result.filter((p) => projectFilters.status!.includes(p.status));
    }

    if (projectFilters.priority?.length) {
      result = result.filter((p) => projectFilters.priority!.includes(p.priority));
    }

    if (projectFilters.members?.length) {
      result = result.filter((p) =>
        projectFilters.members!.some((memberId) => p.teamMembers.includes(memberId))
      );
    }

    if (projectFilters.tags?.length) {
      result = result.filter((p) =>
        projectFilters.tags!.some((tag) => p.tags.includes(tag))
      );
    }

    if (projectFilters.searchQuery) {
      const query = projectFilters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return result;
  }, [projects, projectFilters]);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (selectedProjectId) {
      result = result.filter((t) => t.projectId === selectedProjectId);
    }

    if (taskFilters.status?.length) {
      result = result.filter((t) => taskFilters.status!.includes(t.status));
    }

    if (taskFilters.priority?.length) {
      result = result.filter((t) => taskFilters.priority!.includes(t.priority));
    }

    if (taskFilters.assignees?.length) {
      result = result.filter((t) =>
        taskFilters.assignees!.some((assigneeId) => t.assigneeIds.includes(assigneeId))
      );
    }

    if (taskFilters.tags?.length) {
      result = result.filter((t) =>
        taskFilters.tags!.some((tag) => t.tags.includes(tag))
      );
    }

    if (taskFilters.isOverdue) {
      const now = new Date();
      result = result.filter(
        (t) => t.dueDate && new Date(t.dueDate) < now && t.status !== "completed"
      );
    }

    if (!viewPreferences.showCompletedTasks) {
      result = result.filter((t) => t.status !== "completed");
    }

    if (taskFilters.searchQuery) {
      const query = taskFilters.searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.description?.toLowerCase().includes(query) ||
          t.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return result;
  }, [tasks, selectedProjectId, taskFilters, viewPreferences.showCompletedTasks]);

  const activeProjects = useMemo(() => {
    return projects.filter((p) => p.status === "active");
  }, [projects]);

  const recentProjects = useMemo(() => {
    return [...projects]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5);
  }, [projects]);

  const favoriteProjects = useMemo(() => {
    // In a real app, this would be based on user favorites
    return projects.filter((p) => p.priority === "urgent" || p.priority === "high").slice(0, 5);
  }, [projects]);

  // ===========================
  // PROJECT ACTIONS
  // ===========================

  const selectProject = useCallback((projectId: string | null) => {
    setSelectedProjectId(projectId);
    setSelectedTaskId(null); // Clear task selection when changing projects
  }, []);

  const createProject = useCallback((project: Partial<Project>) => {
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: project.name || "New Project",
      description: project.description || "",
      status: project.status || "planning",
      priority: project.priority || "medium",
      visibility: project.visibility || "team",
      startDate: project.startDate || new Date(),
      endDate: project.endDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      createdAt: new Date(),
      updatedAt: new Date(),
      ownerId: "user-1",
      teamMembers: project.teamMembers || ["user-1"],
      progress: 0,
      completedTasks: 0,
      totalTasks: 0,
      tags: project.tags || [],
      settings: project.settings || {
        defaultView: "board",
        enableTimeTracking: true,
        enableBudgetTracking: true,
        enableClientAccess: false,
        autoArchiveCompletedTasks: true,
        notifications: {
          emailNotifications: true,
          slackNotifications: false,
          taskAssignments: true,
          statusChanges: true,
          comments: true,
          deadlines: true,
          budgetAlerts: true,
        },
        workflowStages: [
          { id: "1", name: "To Do", color: "#94a3b8", order: 1 },
          { id: "2", name: "In Progress", color: "#3b82f6", order: 2 },
          { id: "3", name: "Done", color: "#10b981", order: 3 },
        ],
      },
      ...project,
    };

    setProjects((prev) => [newProject, ...prev]);
    return newProject;
  }, []);

  const updateProject = useCallback((projectId: string, updates: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, ...updates, updatedAt: new Date() }
          : p
      )
    );
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    setTasks((prev) => prev.filter((t) => t.projectId !== projectId));
    setMilestones((prev) => prev.filter((m) => m.projectId !== projectId));
    if (selectedProjectId === projectId) {
      setSelectedProjectId(null);
    }
  }, [selectedProjectId]);

  const duplicateProject = useCallback((projectId: string) => {
    const project = getProjectById(projectId);
    if (project) {
      const duplicated = createProject({
        ...project,
        name: `${project.name} (Copy)`,
        progress: 0,
        completedTasks: 0,
      });
      
      // Duplicate tasks
      const projectTasks = getTasksByProjectId(projectId);
      projectTasks.forEach((task) => {
        createTask({
          ...task,
          projectId: duplicated.id,
          status: "backlog",
          progress: 0,
          completedAt: undefined,
        });
      });
    }
  }, []);

  const archiveProject = useCallback((projectId: string) => {
    updateProject(projectId, { status: "archived" });
  }, [updateProject]);

  // ===========================
  // TASK ACTIONS
  // ===========================

  const selectTask = useCallback((taskId: string | null) => {
    setSelectedTaskId(taskId);
  }, []);

  const createTask = useCallback((task: Partial<Task>) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      projectId: task.projectId || selectedProjectId || "",
      title: task.title || "New Task",
      status: task.status || "backlog",
      priority: task.priority || "medium",
      assigneeIds: task.assigneeIds || [],
      reporterId: "user-1",
      createdAt: new Date(),
      updatedAt: new Date(),
      progress: 0,
      tags: task.tags || [],
      commentCount: 0,
      attachmentCount: 0,
      ...task,
    };

    setTasks((prev) => [newTask, ...prev]);
    
    // Update project task count
    if (newTask.projectId) {
      updateProject(newTask.projectId, {
        totalTasks: (getProjectById(newTask.projectId)?.totalTasks || 0) + 1,
      });
    }
    
    return newTask;
  }, [selectedProjectId, updateProject]);

  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, ...updates, updatedAt: new Date() }
          : t
      )
    );
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    
    if (task?.projectId) {
      const project = getProjectById(task.projectId);
      if (project) {
        updateProject(task.projectId, {
          totalTasks: project.totalTasks - 1,
          completedTasks: task.status === "completed" 
            ? project.completedTasks - 1 
            : project.completedTasks,
        });
      }
    }
    
    if (selectedTaskId === taskId) {
      setSelectedTaskId(null);
    }
  }, [tasks, selectedTaskId, updateProject]);

  const moveTask = useCallback((taskId: string, newStatus: Task["status"]) => {
    const task = tasks.find((t) => t.id === taskId);
    const wasCompleted = task?.status === "completed";
    const isCompleted = newStatus === "completed";
    
    updateTask(taskId, {
      status: newStatus,
      completedAt: isCompleted ? new Date() : undefined,
      progress: isCompleted ? 100 : task?.progress,
    });
    
    // Update project completion count
    if (task?.projectId && wasCompleted !== isCompleted) {
      const project = getProjectById(task.projectId);
      if (project) {
        const newCompletedCount = isCompleted 
          ? project.completedTasks + 1 
          : project.completedTasks - 1;
        
        updateProject(task.projectId, {
          completedTasks: newCompletedCount,
          progress: Math.round((newCompletedCount / project.totalTasks) * 100),
        });
      }
    }
  }, [tasks, updateTask, updateProject]);

  const assignTask = useCallback((taskId: string, assigneeIds: string[]) => {
    updateTask(taskId, { assigneeIds });
  }, [updateTask]);

  // ===========================
  // SUBTASK ACTIONS
  // ===========================

  const addSubtask = useCallback((parentTaskId: string, subtask: Partial<Subtask>) => {
    const parentTask = tasks.find((t) => t.id === parentTaskId);
    if (!parentTask) {
      throw new Error("Parent task not found");
    }

    const newSubtask: Task = {
      id: `subtask-${Date.now()}`,
      projectId: parentTask.projectId,
      title: subtask.title || "New Subtask",
      status: subtask.status || "todo",
      priority: subtask.priority || parentTask.priority,
      assigneeIds: subtask.assigneeIds || [],
      reporterId: "user-1",
      createdAt: new Date(),
      updatedAt: new Date(),
      progress: 0,
      tags: subtask.tags || [],
      commentCount: 0,
      attachmentCount: 0,
      parentTaskId: parentTaskId,
      ...subtask,
    };

    setTasks((prev) => [...prev, newSubtask]);
    
    // Update parent task's subtasks array
    const currentSubtasks = parentTask.subtasks || [];
    updateTask(parentTaskId, {
      subtasks: [...currentSubtasks, newSubtask.id],
    });
    
    return newSubtask;
  }, [tasks, updateTask]);

  const updateSubtask = useCallback((taskId: string, updates: Partial<Task>) => {
    updateTask(taskId, updates);
    
    // If status changed to completed, check if we should update parent progress
    const subtask = tasks.find((t) => t.id === taskId);
    if (subtask?.parentTaskId && updates.status === "completed") {
      const parentTask = tasks.find((t) => t.id === subtask.parentTaskId);
      if (parentTask?.subtasks) {
        const allSubtasks = tasks.filter((t) => parentTask.subtasks?.includes(t.id));
        const completedCount = allSubtasks.filter((t) => 
          t.id === taskId || t.status === "completed"
        ).length;
        const newProgress = Math.round((completedCount / allSubtasks.length) * 100);
        updateTask(subtask.parentTaskId, { progress: newProgress });
      }
    }
  }, [tasks, updateTask]);

  const deleteSubtask = useCallback((subtaskId: string) => {
    const subtask = tasks.find((t) => t.id === subtaskId);
    if (subtask?.parentTaskId) {
      const parentTask = tasks.find((t) => t.id === subtask.parentTaskId);
      if (parentTask?.subtasks) {
        updateTask(subtask.parentTaskId, {
          subtasks: parentTask.subtasks.filter((id) => id !== subtaskId),
        });
      }
    }
    deleteTask(subtaskId);
  }, [tasks, updateTask, deleteTask]);

  const reorderSubtasks = useCallback((parentTaskId: string, subtaskIds: string[]) => {
    updateTask(parentTaskId, { subtasks: subtaskIds });
  }, [updateTask]);

  const getSubtasks = useCallback((parentTaskId: string) => {
    return tasks.filter((t) => t.parentTaskId === parentTaskId);
  }, [tasks]);

  // ===========================
  // TEAM ACTIONS
  // ===========================

  const addTeamMember = useCallback((projectId: string, memberId: string) => {
    const project = getProjectById(projectId);
    if (project && !project.teamMembers.includes(memberId)) {
      updateProject(projectId, {
        teamMembers: [...project.teamMembers, memberId],
      });
    }
  }, [updateProject]);

  const removeTeamMember = useCallback((projectId: string, memberId: string) => {
    const project = getProjectById(projectId);
    if (project) {
      updateProject(projectId, {
        teamMembers: project.teamMembers.filter((id) => id !== memberId),
      });
    }
  }, [updateProject]);

  // ===========================
  // COMMENT ACTIONS
  // ===========================

  const addComment = useCallback((comment: Partial<Comment>) => {
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      projectId: comment.projectId || selectedProjectId || "",
      content: comment.content || "",
      authorId: "user-1",
      createdAt: new Date(),
      ...comment,
    };

    setComments((prev) => [newComment, ...prev]);
    
    // Update comment count on task
    if (newComment.taskId) {
      const task = tasks.find((t) => t.id === newComment.taskId);
      if (task) {
        updateTask(newComment.taskId, {
          commentCount: task.commentCount + 1,
        });
      }
    }
    
    return newComment;
  }, [selectedProjectId, tasks, updateTask]);

  const updateComment = useCallback((commentId: string, content: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId
          ? {
              ...c,
              content,
              updatedAt: new Date(),
              editHistory: [
                ...(c.editHistory || []),
                { content: c.content, editedAt: new Date() },
              ],
            }
          : c
      )
    );
  }, []);

  const deleteComment = useCallback((commentId: string) => {
    const comment = comments.find((c) => c.id === commentId);
    setComments((prev) => prev.filter((c) => c.id !== commentId));
    
    // Update comment count on task
    if (comment?.taskId) {
      const task = tasks.find((t) => t.id === comment.taskId);
      if (task) {
        updateTask(comment.taskId, {
          commentCount: Math.max(0, task.commentCount - 1),
        });
      }
    }
  }, [comments, tasks, updateTask]);

  const addReaction = useCallback((commentId: string, emoji: string, userId: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId
          ? {
              ...c,
              reactions: [
                ...(c.reactions || []),
                { emoji, userId, createdAt: new Date() },
              ],
            }
          : c
      )
    );
  }, []);

  const removeReaction = useCallback((commentId: string, emoji: string, userId: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId
          ? {
              ...c,
              reactions: (c.reactions || []).filter(
                (r) => !(r.emoji === emoji && r.userId === userId)
              ),
            }
          : c
      )
    );
  }, []);

  // ===========================
  // EXPENSE ACTIONS
  // ===========================

  const addExpense = useCallback((expense: Partial<Expense>) => {
    const newExpense: Expense = {
      id: `expense-${Date.now()}`,
      projectId: expense.projectId || selectedProjectId || "",
      amount: expense.amount || 0,
      currency: expense.currency || "USD",
      description: expense.description || "",
      date: expense.date || new Date(),
      submittedBy: "user-1",
      status: "pending",
      billable: expense.billable ?? true,
      createdAt: new Date(),
      ...expense,
    };

    setExpenses((prev) => [newExpense, ...prev]);
    
    // Update project budget spent
    if (newExpense.projectId && newExpense.status === "approved") {
      const project = getProjectById(newExpense.projectId);
      if (project?.budget) {
        updateProject(newExpense.projectId, {
          budget: {
            ...project.budget,
            spent: project.budget.spent + newExpense.amount,
            remaining: project.budget.remaining - newExpense.amount,
            isOverBudget: (project.budget.spent + newExpense.amount) > project.budget.total,
          },
        });
      }
    }
    
    return newExpense;
  }, [selectedProjectId, updateProject]);

  const updateExpense = useCallback((expenseId: string, updates: Partial<Expense>) => {
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === expenseId ? { ...e, ...updates } : e
      )
    );
  }, []);

  const deleteExpense = useCallback((expenseId: string) => {
    const expense = expenses.find((e) => e.id === expenseId);
    
    // If expense was approved, adjust budget
    if (expense?.status === "approved" && expense.projectId) {
      const project = getProjectById(expense.projectId);
      if (project?.budget) {
        updateProject(expense.projectId, {
          budget: {
            ...project.budget,
            spent: project.budget.spent - expense.amount,
            remaining: project.budget.remaining + expense.amount,
            isOverBudget: (project.budget.spent - expense.amount) > project.budget.total,
          },
        });
      }
    }
    
    setExpenses((prev) => prev.filter((e) => e.id !== expenseId));
  }, [expenses, updateProject]);

  const approveExpense = useCallback((expenseId: string, approverId: string) => {
    const expense = expenses.find((e) => e.id === expenseId);
    
    if (expense) {
      updateExpense(expenseId, {
        status: "approved",
        approvedBy: approverId,
      });
      
      // Update project budget
      const project = getProjectById(expense.projectId);
      if (project?.budget && expense.status !== "approved") {
        updateProject(expense.projectId, {
          budget: {
            ...project.budget,
            spent: project.budget.spent + expense.amount,
            remaining: project.budget.remaining - expense.amount,
            isOverBudget: (project.budget.spent + expense.amount) > project.budget.total,
            lastUpdated: new Date(),
          },
        });
      }
    }
  }, [expenses, updateExpense, updateProject]);

  const rejectExpense = useCallback((expenseId: string, approverId: string, reason?: string) => {
    updateExpense(expenseId, {
      status: "rejected",
      approvedBy: approverId,
    });
    
    // Could add rejection reason to metadata in a real app
    if (reason) {
      // Add to activity log or notification
      console.log(`Expense ${expenseId} rejected: ${reason}`);
    }
  }, [updateExpense]);

  const getProjectExpenses = useCallback((projectId: string) => {
    return expenses.filter((e) => e.projectId === projectId);
  }, [expenses]);

  // ===========================
  // FILE ACTIONS
  // ===========================

  const attachFile = useCallback((file: Partial<ProjectDocument>) => {
    const newFile: ProjectDocument = {
      id: `file-${Date.now()}`,
      projectId: file.projectId || selectedProjectId || "",
      name: file.name || "Untitled",
      type: file.type || "unknown",
      size: file.size || 0,
      url: file.url || "",
      uploadedBy: "user-1",
      uploadedAt: new Date(),
      version: 1,
      ...file,
    };

    setProjectDocuments((prev) => [newFile, ...prev]);
    
    // Update attachment count on task if taskId provided
    if (file.taskId) {
      const task = tasks.find((t) => t.id === file.taskId);
      if (task) {
        updateTask(file.taskId, {
          attachmentCount: task.attachmentCount + 1,
        });
      }
    }
    
    return newFile;
  }, [selectedProjectId, tasks, updateTask]);

  const updateFile = useCallback((fileId: string, updates: Partial<ProjectDocument>) => {
    setProjectDocuments((prev) =>
      prev.map((f) =>
        f.id === fileId ? { ...f, ...updates } : f
      )
    );
  }, []);

  const removeFile = useCallback((fileId: string) => {
    const file = projectDocuments.find((f) => f.id === fileId);
    
    setProjectDocuments((prev) => prev.filter((f) => f.id !== fileId));
    
    // Update attachment count on task
    if (file?.taskId) {
      const task = tasks.find((t) => t.id === file.taskId);
      if (task) {
        updateTask(file.taskId, {
          attachmentCount: Math.max(0, task.attachmentCount - 1),
        });
      }
    }
  }, [projectDocuments, tasks, updateTask]);

  const getProjectFiles = useCallback((projectId: string) => {
    return projectDocuments.filter((f) => f.projectId === projectId);
  }, [projectDocuments]);

  const getTaskFiles = useCallback((taskId: string) => {
    return projectDocuments.filter((f) => (f as any).taskId === taskId);
  }, [projectDocuments]);

  // ===========================
  // DEPENDENCY ACTIONS
  // ===========================

  const addDependency = useCallback(
    (taskId: string, dependsOnTaskId: string, type: TaskDependency["type"] = "blocks") => {
      const task = tasks.find((t) => t.id === taskId);
      if (!task) return;
      
      const newDependency: TaskDependency = {
        taskId: dependsOnTaskId,
        type,
      };
      
      const currentDependencies = task.dependencies || [];
      
      // Check if dependency already exists
      const exists = currentDependencies.some(
        (d) => d.taskId === dependsOnTaskId && d.type === type
      );
      
      if (!exists) {
        updateTask(taskId, {
          dependencies: [...currentDependencies, newDependency],
        });
      }
    },
    [tasks, updateTask]
  );

  const removeDependency = useCallback(
    (taskId: string, dependsOnTaskId: string) => {
      const task = tasks.find((t) => t.id === taskId);
      if (!task?.dependencies) return;
      
      updateTask(taskId, {
        dependencies: task.dependencies.filter((d) => d.taskId !== dependsOnTaskId),
      });
    },
    [tasks, updateTask]
  );

  const getDependencies = useCallback(
    (taskId: string) => {
      const task = tasks.find((t) => t.id === taskId);
      return task?.dependencies || [];
    },
    [tasks]
  );

  const getBlockedTasks = useCallback(
    (taskId: string) => {
      return tasks.filter((t) =>
        t.dependencies?.some((d) => d.taskId === taskId && d.type === "blocked-by")
      );
    },
    [tasks]
  );

  // ===========================
  // MILESTONE ACTIONS
  // ===========================

  const createMilestone = useCallback((milestone: Partial<Milestone>) => {
    const newMilestone: Milestone = {
      id: `milestone-${Date.now()}`,
      projectId: milestone.projectId || selectedProjectId || "",
      name: milestone.name || "New Milestone",
      dueDate: milestone.dueDate || new Date(),
      status: "upcoming",
      progress: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: "user-1",
      ...milestone,
    };

    setMilestones((prev) => [newMilestone, ...prev]);
    return newMilestone;
  }, [selectedProjectId]);

  const updateMilestone = useCallback((milestoneId: string, updates: Partial<Milestone>) => {
    setMilestones((prev) =>
      prev.map((m) =>
        m.id === milestoneId
          ? { ...m, ...updates, updatedAt: new Date() }
          : m
      )
    );
  }, []);

  const deleteMilestone = useCallback((milestoneId: string) => {
    setMilestones((prev) => prev.filter((m) => m.id !== milestoneId));
  }, []);

  // ===========================
  // FILTER & VIEW ACTIONS
  // ===========================

  const setProjectFilters = useCallback((filters: Partial<ProjectFilters>) => {
    setProjectFiltersState((prev) => ({ ...prev, ...filters }));
  }, []);

  const setTaskFilters = useCallback((filters: Partial<TaskFilters>) => {
    setTaskFiltersState((prev) => ({ ...prev, ...filters }));
  }, []);

  const clearFilters = useCallback(() => {
    setProjectFiltersState({});
    setTaskFiltersState({});
  }, []);

  const setView = useCallback((view: ProjectsContextType["selectedView"]) => {
    setSelectedView(view);
  }, []);

  const saveView = useCallback((view: Partial<SavedView>) => {
    const newView: SavedView = {
      id: `view-${Date.now()}`,
      name: view.name || "New View",
      type: view.type || "task",
      filters: view.filters || {},
      createdBy: "user-1",
      createdAt: new Date(),
      ...view,
    };

    setSavedViews((prev) => [newView, ...prev]);
    return newView;
  }, []);

  const loadView = useCallback((viewId: string) => {
    const view = savedViews.find((v) => v.id === viewId);
    if (view) {
      if (view.type === "project") {
        setProjectFiltersState(view.filters as ProjectFilters);
      } else {
        setTaskFiltersState(view.filters as TaskFilters);
      }
    }
  }, [savedViews]);

  // ===========================
  // NOTIFICATION ACTIONS
  // ===========================

  const markNotificationRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === notificationId
          ? { ...n, read: true, readAt: new Date() }
          : n
      )
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true, readAt: new Date() }))
    );
  }, []);

  const dismissInsight = useCallback((insightId: string) => {
    setAIInsights((prev) =>
      prev.map((i) =>
        i.id === insightId
          ? { ...i, dismissed: true, dismissedAt: new Date(), dismissedBy: "user-1" }
          : i
      )
    );
  }, []);

  // ===========================
  // GETTER FUNCTIONS
  // ===========================

  const getProjectAnalytics = useCallback((projectId: string) => {
    return mockProjectAnalytics[projectId];
  }, []);

  const getProjectTasks = useCallback((projectId: string) => {
    return getTasksByProjectId(projectId);
  }, []);

  const getProjectMilestones = useCallback((projectId: string) => {
    return getMilestonesByProjectId(projectId);
  }, []);

  const getProjectActivities = useCallback((projectId: string) => {
    return getActivitiesByProjectId(projectId);
  }, []);

  const getTaskComments = useCallback((taskId: string) => {
    return getCommentsByTaskId(taskId);
  }, []);

  const getUnreadNotifications = useCallback(() => {
    return notifications.filter((n) => !n.read);
  }, [notifications]);

  const getProjectInsights = useCallback((projectId: string) => {
    return getAIInsightsByProjectId(projectId).filter((i) => !i.dismissed);
  }, []);

  // ===========================
  // CONTEXT VALUE
  // ===========================

  const value: ProjectsContextType = {
    // State
    projects,
    tasks,
    teamMembers,
    milestones,
    activities,
    comments,
    aiInsights,
    notifications,
    savedViews,
    expenses,
    projectDocuments,
    
    // Selections
    selectedProject,
    selectedTask,
    selectedView,
    
    // Filters
    projectFilters,
    taskFilters,
    
    // View preferences
    viewPreferences,
    
    // Project actions
    selectProject,
    createProject,
    updateProject,
    deleteProject,
    duplicateProject,
    archiveProject,
    
    // Task actions
    selectTask,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    assignTask,
    
    // Subtask actions
    addSubtask,
    updateSubtask,
    deleteSubtask,
    reorderSubtasks,
    getSubtasks,
    
    // Team actions
    addTeamMember,
    removeTeamMember,
    
    // Comment actions
    addComment,
    updateComment,
    deleteComment,
    addReaction,
    removeReaction,
    
    // Expense actions
    addExpense,
    updateExpense,
    deleteExpense,
    approveExpense,
    rejectExpense,
    getProjectExpenses,
    
    // File actions
    attachFile,
    updateFile,
    removeFile,
    getProjectFiles,
    getTaskFiles,
    
    // Dependency actions
    addDependency,
    removeDependency,
    getDependencies,
    getBlockedTasks,
    
    // Milestone actions
    createMilestone,
    updateMilestone,
    deleteMilestone,
    
    // Filter & view actions
    setProjectFilters,
    setTaskFilters,
    clearFilters,
    setView,
    saveView,
    loadView,
    
    // Notification actions
    markNotificationRead,
    markAllNotificationsRead,
    dismissInsight,
    
    // Getters
    getProjectAnalytics,
    getProjectTasks,
    getProjectMilestones,
    getProjectActivities,
    getTaskComments,
    getUnreadNotifications,
    getProjectInsights,
    
    // Computed values
    filteredProjects,
    filteredTasks,
    activeProjects,
    recentProjects,
    favoriteProjects,
  };

  return (
    <ProjectsContext.Provider value={value}>
      {children}
    </ProjectsContext.Provider>
  );
}

// ===========================
// HOOK
// ===========================

export function useProjects() {
  const context = useContext(ProjectsContext);
  if (!context) {
    throw new Error("useProjects must be used within a ProjectsProvider");
  }
  return context;
}
