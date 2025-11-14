// ===========================
// PROJECT TYPES & INTERFACES
// ===========================

export type ProjectStatus = 
  | "planning" 
  | "active" 
  | "on-hold" 
  | "completed" 
  | "archived" 
  | "cancelled";

export type ProjectPriority = "low" | "medium" | "high" | "urgent";

export type ProjectVisibility = "private" | "team" | "organization" | "public";

export type TaskStatus = 
  | "backlog" 
  | "todo" 
  | "in-progress" 
  | "in-review" 
  | "blocked" 
  | "completed" 
  | "cancelled";

export type TaskPriority = "low" | "medium" | "high" | "urgent";

export type TimeEntryType = "task" | "meeting" | "admin" | "break";

export type BudgetType = "fixed" | "time-and-materials" | "retainer";

export type MilestoneStatus = "upcoming" | "in-progress" | "completed" | "overdue";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type ActivityType = 
  | "project_created"
  | "project_updated" 
  | "task_created"
  | "task_updated"
  | "task_completed"
  | "member_added"
  | "member_removed"
  | "comment_added"
  | "file_uploaded"
  | "milestone_reached"
  | "budget_updated"
  | "status_changed";

export type IntegrationType = 
  | "github" 
  | "gitlab" 
  | "slack" 
  | "teams" 
  | "jira" 
  | "trello" 
  | "asana"
  | "google-calendar"
  | "outlook"
  | "zoom"
  | "figma";

export type ReportType = 
  | "progress" 
  | "time-tracking" 
  | "budget" 
  | "team-performance"
  | "executive-summary"
  | "custom";

export type WorkflowTrigger = 
  | "task_created"
  | "task_completed"
  | "status_changed"
  | "milestone_reached"
  | "budget_threshold"
  | "deadline_approaching"
  | "member_assigned";

export type AutomationAction = 
  | "send_notification"
  | "assign_task"
  | "update_status"
  | "create_task"
  | "send_email"
  | "post_comment"
  | "update_field";

// ===========================
// TEAM & USER TYPES
// ===========================

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
  department?: string;
  skills: string[];
  availability: number; // Percentage (0-100)
  hourlyRate?: number;
  currentWorkload: number; // Hours per week
  maxCapacity: number; // Hours per week
  timezone: string;
  status: "active" | "away" | "busy" | "offline";
  joinedAt: Date;
}

export interface ProjectRole {
  id: string;
  memberId: string;
  projectId: string;
  role: "owner" | "admin" | "member" | "viewer" | "client";
  permissions: Permission[];
  allocatedHours?: number; // Hours per week
}

export interface Permission {
  resource: string;
  actions: ("view" | "create" | "edit" | "delete")[];
}

// ===========================
// PROJECT TYPES
// ===========================

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  visibility: ProjectVisibility;
  color?: string;
  icon?: string;
  
  // Dates
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
  
  // Team
  ownerId: string;
  teamMembers: string[]; // Member IDs
  clientId?: string;
  
  // Progress
  progress: number; // 0-100
  completedTasks: number;
  totalTasks: number;
  
  // Financial
  budget?: Budget;
  
  // Metadata
  tags: string[];
  customFields?: Record<string, any>;
  templateId?: string;
  
  // Settings
  settings: ProjectSettings;
  
  // Analytics
  health?: ProjectHealth;
  
  // Integrations
  integrations?: Integration[];
}

export interface ProjectSettings {
  defaultView: "board" | "list" | "gantt" | "calendar" | "timeline";
  enableTimeTracking: boolean;
  enableBudgetTracking: boolean;
  enableClientAccess: boolean;
  autoArchiveCompletedTasks: boolean;
  notifications: NotificationSettings;
  workflowStages: WorkflowStage[];
  customStatuses?: TaskStatus[];
}

export interface NotificationSettings {
  emailNotifications: boolean;
  slackNotifications: boolean;
  taskAssignments: boolean;
  statusChanges: boolean;
  comments: boolean;
  deadlines: boolean;
  budgetAlerts: boolean;
}

export interface WorkflowStage {
  id: string;
  name: string;
  color: string;
  order: number;
  isDefault?: boolean;
}

export interface ProjectHealth {
  overall: "excellent" | "good" | "at-risk" | "critical";
  schedule: "on-track" | "at-risk" | "delayed";
  budget: "on-budget" | "at-risk" | "over-budget";
  scope: "on-scope" | "expanding" | "reduced";
  teamMorale: "high" | "medium" | "low";
  riskScore: number; // 0-100
  lastUpdated: Date;
}

// ===========================
// TASK TYPES
// ===========================

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  
  // Assignment
  assigneeIds: string[];
  reporterId: string;
  
  // Dates
  startDate?: Date;
  dueDate?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  
  // Progress
  progress: number; // 0-100
  estimatedHours?: number;
  actualHours?: number;
  
  // Relationships
  parentTaskId?: string;
  subtasks?: string[]; // Task IDs
  dependencies?: TaskDependency[];
  
  // Metadata
  tags: string[];
  labels?: string[];
  customFields?: Record<string, any>;
  
  // Collaboration
  commentCount: number;
  attachmentCount: number;
  
  // Tracking
  timeEntries?: TimeEntry[];
  checklistItems?: ChecklistItem[];
}

export interface TaskDependency {
  taskId: string;
  type: "blocks" | "blocked-by" | "related-to";
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  assigneeId?: string;
  createdAt: Date;
}

export interface Subtask extends Omit<Task, 'subtasks'> {
  parentTaskId: string;
}

// ===========================
// TIME TRACKING
// ===========================

export interface TimeEntry {
  id: string;
  taskId: string;
  projectId: string;
  userId: string;
  type: TimeEntryType;
  
  // Time
  startTime: Date;
  endTime?: Date;
  duration: number; // Minutes
  
  // Details
  description?: string;
  billable: boolean;
  rate?: number;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export interface Timesheet {
  id: string;
  userId: string;
  weekStart: Date;
  weekEnd: Date;
  entries: TimeEntry[];
  totalHours: number;
  billableHours: number;
  status: "draft" | "submitted" | "approved" | "rejected";
  submittedAt?: Date;
  approvedBy?: string;
  approvedAt?: Date;
}

// ===========================
// BUDGET & FINANCIAL
// ===========================

export interface Budget {
  total: number;
  spent: number;
  remaining: number;
  currency: string;
  type: BudgetType;
  
  // Breakdown
  categories?: BudgetCategory[];
  
  // Tracking
  startDate: Date;
  endDate: Date;
  lastUpdated: Date;
  
  // Alerts
  alertThreshold?: number; // Percentage
  isOverBudget: boolean;
}

export interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  description?: string;
}

export interface Expense {
  id: string;
  projectId: string;
  categoryId?: string;
  amount: number;
  currency: string;
  description: string;
  date: Date;
  submittedBy: string;
  approvedBy?: string;
  status: "pending" | "approved" | "rejected";
  receipt?: string; // File URL
  billable: boolean;
  createdAt: Date;
}

export interface Invoice {
  id: string;
  projectId: string;
  invoiceNumber: string;
  clientId: string;
  amount: number;
  currency: string;
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
  issueDate: Date;
  dueDate: Date;
  paidDate?: Date;
  items: InvoiceItem[];
  notes?: string;
  createdAt: Date;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
  taskId?: string;
}

// ===========================
// MILESTONES & GOALS
// ===========================

export interface Milestone {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  dueDate: Date;
  completedAt?: Date;
  status: MilestoneStatus;
  progress: number; // 0-100
  
  // Dependencies
  dependentTasks?: string[]; // Task IDs
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

export interface Goal {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  target: number;
  current: number;
  unit: string; // e.g., "tasks", "revenue", "users"
  deadline?: Date;
  status: "in-progress" | "achieved" | "missed";
  createdAt: Date;
}

// ===========================
// DOCUMENTS & FILES
// ===========================

export interface ProjectDocument {
  id: string;
  projectId: string;
  taskId?: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedBy: string;
  uploadedAt: Date;
  folderId?: string;
  tags?: string[];
  version?: number;
  versionHistory?: DocumentVersion[];
}

export interface DocumentVersion {
  version: number;
  uploadedBy: string;
  uploadedAt: Date;
  changes?: string;
  url: string;
}

// ===========================
// COMMENTS & COLLABORATION
// ===========================

export interface Comment {
  id: string;
  projectId: string;
  taskId?: string;
  documentId?: string;
  parentId?: string; // For threaded replies
  
  // Content
  content: string;
  mentions?: string[]; // User IDs
  
  // User
  authorId: string;
  
  // Metadata
  createdAt: Date;
  updatedAt?: Date;
  editHistory?: CommentEdit[];
  reactions?: Reaction[];
}

export interface CommentEdit {
  content: string;
  editedAt: Date;
}

export interface Reaction {
  emoji: string;
  userId: string;
  createdAt: Date;
}

// ===========================
// ACTIVITY & HISTORY
// ===========================

export interface Activity {
  id: string;
  projectId: string;
  type: ActivityType;
  userId: string;
  timestamp: Date;
  
  // Details
  description: string;
  metadata?: Record<string, any>;
  
  // References
  taskId?: string;
  documentId?: string;
  commentId?: string;
}

// ===========================
// ANALYTICS & REPORTS
// ===========================

export interface ProjectAnalytics {
  projectId: string;
  period: {
    start: Date;
    end: Date;
  };
  
  // Completion metrics
  tasksCompleted: number;
  tasksInProgress: number;
  tasksOverdue: number;
  completionRate: number; // Percentage
  velocityTrend: number[]; // Tasks per week
  
  // Time metrics
  totalTimeLogged: number; // Hours
  averageTaskDuration: number; // Hours
  timeByCategory: Record<string, number>;
  
  // Budget metrics
  budgetUtilization: number; // Percentage
  costPerTask: number;
  projectedOverage?: number;
  
  // Team metrics
  teamUtilization: number; // Percentage
  memberContributions: MemberContribution[];
  
  // Quality metrics
  taskRevisionRate: number; // Percentage
  onTimeDeliveryRate: number; // Percentage
  
  // Predictions (AI)
  predictedCompletion?: Date;
  riskFactors?: RiskFactor[];
  recommendations?: string[];
}

export interface MemberContribution {
  memberId: string;
  tasksCompleted: number;
  hoursLogged: number;
  commentsPosted: number;
  filesUploaded: number;
}

export interface RiskFactor {
  type: string;
  level: RiskLevel;
  description: string;
  impact: string;
  mitigation?: string;
  probability: number; // 0-100
}

export interface Report {
  id: string;
  projectId?: string;
  type: ReportType;
  name: string;
  description?: string;
  
  // Configuration
  filters?: ReportFilters;
  dateRange: {
    start: Date;
    end: Date;
  };
  
  // Data
  data: any;
  generatedAt: Date;
  generatedBy: string;
  
  // Sharing
  isPublic: boolean;
  sharedWith?: string[]; // User IDs
  
  // Scheduling
  schedule?: ReportSchedule;
}

export interface ReportFilters {
  projects?: string[];
  members?: string[];
  statuses?: TaskStatus[];
  priorities?: TaskPriority[];
  tags?: string[];
}

export interface ReportSchedule {
  frequency: "daily" | "weekly" | "monthly" | "quarterly";
  recipients: string[];
  enabled: boolean;
  lastSent?: Date;
  nextSend: Date;
}

// ===========================
// TEMPLATES
// ===========================

export interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon?: string;
  color?: string;
  
  // Template data
  defaultSettings: ProjectSettings;
  defaultTasks: TaskTemplate[];
  defaultMilestones: MilestoneTemplate[];
  
  // Metadata
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  usageCount: number;
  isPublic: boolean;
  tags: string[];
}

export interface TaskTemplate {
  title: string;
  description?: string;
  priority: TaskPriority;
  estimatedHours?: number;
  dependencies?: number[]; // Index references to other tasks
  assignToRole?: string;
}

export interface MilestoneTemplate {
  name: string;
  description?: string;
  daysFromStart: number;
}

// ===========================
// INTEGRATIONS
// ===========================

export interface Integration {
  id: string;
  type: IntegrationType;
  projectId: string;
  enabled: boolean;
  
  // Configuration
  config: Record<string, any>;
  
  // Status
  status: "connected" | "disconnected" | "error";
  lastSync?: Date;
  errorMessage?: string;
  
  // Metadata
  connectedAt: Date;
  connectedBy: string;
}

// ===========================
// AUTOMATION & WORKFLOWS
// ===========================

export interface Workflow {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  enabled: boolean;
  
  // Rules
  trigger: WorkflowTrigger;
  conditions?: WorkflowCondition[];
  actions: WorkflowAction[];
  
  // Tracking
  executionCount: number;
  lastExecuted?: Date;
  createdAt: Date;
  createdBy: string;
}

export interface WorkflowCondition {
  field: string;
  operator: "equals" | "not-equals" | "contains" | "greater-than" | "less-than";
  value: any;
}

export interface WorkflowAction {
  type: AutomationAction;
  config: Record<string, any>;
}

// ===========================
// CLIENT PORTAL
// ===========================

export interface ClientPortalSettings {
  projectId: string;
  enabled: boolean;
  customDomain?: string;
  brandingColor?: string;
  logo?: string;
  
  // Permissions
  allowedSections: {
    overview: boolean;
    tasks: boolean;
    files: boolean;
    timeline: boolean;
    budget: boolean;
    reports: boolean;
  };
  
  // Communication
  allowComments: boolean;
  allowFileUploads: boolean;
  requireApprovals: boolean;
}

export interface ClientFeedback {
  id: string;
  projectId: string;
  taskId?: string;
  documentId?: string;
  clientId: string;
  
  // Content
  type: "comment" | "approval" | "change-request";
  content: string;
  status: "pending" | "addressed" | "dismissed";
  
  // Metadata
  createdAt: Date;
  resolvedAt?: Date;
  resolvedBy?: string;
}

// ===========================
// NOTIFICATIONS
// ===========================

export interface Notification {
  id: string;
  userId: string;
  type: ActivityType;
  title: string;
  message: string;
  
  // Links
  projectId?: string;
  taskId?: string;
  
  // Status
  read: boolean;
  readAt?: Date;
  
  // Metadata
  createdAt: Date;
  priority: "low" | "medium" | "high";
  actionUrl?: string;
}

// ===========================
// SEARCH & FILTERS
// ===========================

export interface ProjectFilters {
  status?: ProjectStatus[];
  priority?: ProjectPriority[];
  members?: string[];
  tags?: string[];
  startDate?: {
    from?: Date;
    to?: Date;
  };
  endDate?: {
    from?: Date;
    to?: Date;
  };
  searchQuery?: string;
}

export interface TaskFilters {
  status?: TaskStatus[];
  priority?: TaskPriority[];
  assignees?: string[];
  tags?: string[];
  dueDate?: {
    from?: Date;
    to?: Date;
  };
  hasSubtasks?: boolean;
  isOverdue?: boolean;
  searchQuery?: string;
}

export interface SavedView {
  id: string;
  name: string;
  type: "project" | "task";
  filters: ProjectFilters | TaskFilters;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  isDefault?: boolean;
  createdBy: string;
  createdAt: Date;
}

// ===========================
// AI FEATURES
// ===========================

export interface AIInsight {
  id: string;
  projectId: string;
  type: "suggestion" | "warning" | "prediction" | "recommendation";
  category: "timeline" | "budget" | "resources" | "quality" | "risk";
  
  // Content
  title: string;
  description: string;
  confidence: number; // 0-100
  
  // Actions
  actionable: boolean;
  suggestedActions?: string[];
  
  // Metadata
  generatedAt: Date;
  dismissed?: boolean;
  dismissedAt?: Date;
  dismissedBy?: string;
}

export interface SmartSuggestion {
  id: string;
  type: "task" | "assignment" | "timeline" | "priority";
  suggestion: string;
  reasoning: string;
  confidence: number;
  acceptedAt?: Date;
}

// ===========================
// VIEW PREFERENCES
// ===========================

export interface ViewPreferences {
  userId: string;
  projectId?: string;
  
  // Layout
  defaultView: "board" | "list" | "gantt" | "calendar" | "timeline";
  sidebarCollapsed: boolean;
  density: "compact" | "comfortable" | "spacious";
  
  // Display
  showCompletedTasks: boolean;
  groupBy?: "status" | "assignee" | "priority" | "none";
  sortBy?: string;
  sortOrder: "asc" | "desc";
  
  // Filters
  activeFilters?: TaskFilters;
  savedViews?: string[]; // SavedView IDs
}
