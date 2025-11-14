/**
 * Generative UI Types
 * Type definitions for AI-generated interactive UI components
 */

// ============================================================================
// Core Component Types
// ============================================================================

export type UIComponentType =
  | "chart"
  | "form"
  | "table"
  | "card"
  | "list"
  | "slides"
  | "report"
  | "stats-grid"
  | "gallery"
  | "timeline"
  | "calendar"
  | "kanban"
  | "pricing"
  | "comparison"
  | "metric"
  | "alert"
  | "code-block"

export type ChartType =
  | "line"
  | "bar"
  | "area"
  | "pie"
  | "donut"
  | "scatter"
  | "radar"
  | "composed"
  | "funnel"
  | "treemap"

export type FormFieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "date"
  | "file"
  | "slider"
  | "switch"

// ============================================================================
// Component Data Structures
// ============================================================================

export interface ChartData {
  type: ChartType
  title?: string
  description?: string
  data: Record<string, any>[]
  xAxisKey?: string
  yAxisKeys?: string[]
  colors?: string[]
  showLegend?: boolean
  showGrid?: boolean
  height?: number
  responsive?: boolean
  annotations?: ChartAnnotation[]
}

export interface ChartAnnotation {
  type: "line" | "area" | "label"
  value: number | string
  label?: string
  color?: string
}

export interface FormField {
  id: string
  name: string
  label: string
  type: FormFieldType
  placeholder?: string
  defaultValue?: string | number | boolean
  required?: boolean
  validation?: {
    pattern?: string
    min?: number
    max?: number
    minLength?: number
    maxLength?: number
  }
  options?: Array<{ value: string; label: string }>
  helperText?: string
}

export interface FormData {
  title: string
  description?: string
  fields: FormField[]
  submitLabel?: string
  cancelLabel?: string
  onSubmit?: string // Action ID or handler
}

export interface TableColumn {
  key: string
  header: string
  sortable?: boolean
  filterable?: boolean
  width?: string | number
  align?: "left" | "center" | "right"
  render?: "text" | "badge" | "avatar" | "link" | "progress" | "custom"
}

export interface TableData {
  title?: string
  description?: string
  columns: TableColumn[]
  rows: Record<string, any>[]
  sortable?: boolean
  filterable?: boolean
  pagination?: {
    pageSize: number
    showSizeChanger?: boolean
  }
  searchable?: boolean
  actions?: UIAction[]
}

export interface CardData {
  title: string
  description?: string
  content: string | Record<string, any>
  image?: string
  badge?: string
  footer?: string
  actions?: UIAction[]
  variant?: "default" | "bordered" | "elevated" | "ghost"
}

export interface ListItem {
  id: string
  title: string
  description?: string
  icon?: string
  badge?: string
  metadata?: Record<string, any>
  actions?: UIAction[]
}

export interface ListData {
  title?: string
  description?: string
  items: ListItem[]
  variant?: "default" | "bordered" | "divided" | "compact"
  selectable?: boolean
  searchable?: boolean
}

export interface Slide {
  id: string
  title: string
  subtitle?: string
  content: string | Record<string, any>
  layout?: "title" | "content" | "split" | "full-image" | "bullets"
  image?: string
  notes?: string
}

export interface SlidesData {
  title: string
  author?: string
  date?: string
  slides: Slide[]
  theme?: "light" | "dark" | "auto"
}

export interface ReportSection {
  id: string
  type: "heading" | "paragraph" | "chart" | "table" | "list" | "image" | "divider"
  content: any
  level?: number // For headings (1-6)
}

export interface ReportData {
  title: string
  subtitle?: string
  author?: string
  date?: string
  summary?: string
  sections: ReportSection[]
  toc?: boolean // Table of contents
  downloadable?: boolean
}

export interface StatsMetric {
  label: string
  value: string | number
  change?: number
  trend?: "up" | "down" | "neutral"
  icon?: string
  color?: string
}

export interface StatsGridData {
  title?: string
  metrics: StatsMetric[]
  columns?: number
}

export interface TimelineEvent {
  id: string
  title: string
  description?: string
  date: string
  time?: string
  icon?: string
  color?: string
  metadata?: Record<string, any>
}

export interface TimelineData {
  title?: string
  events: TimelineEvent[]
  orientation?: "vertical" | "horizontal"
}

export interface MetricData {
  label: string
  value: string | number
  unit?: string
  target?: number
  change?: number
  trend?: "up" | "down" | "neutral"
  icon?: string
  variant?: "default" | "success" | "warning" | "danger"
}

// ============================================================================
// Actions & Interactivity
// ============================================================================

export interface UIAction {
  id: string
  type: "button" | "link" | "submit" | "custom"
  label: string
  variant?: "default" | "primary" | "secondary" | "destructive" | "ghost" | "link"
  handler?: string // Action handler ID
  href?: string // For link actions
  icon?: string
  disabled?: boolean
  loading?: boolean
  confirm?: {
    title: string
    description: string
  }
}

export interface UIActionHandler {
  id: string
  handler: (data?: any) => void | Promise<void>
  description?: string
}

// ============================================================================
// Component Definition
// ============================================================================

export interface GenerativeUIComponent {
  id: string
  type: UIComponentType
  data:
    | ChartData
    | FormData
    | TableData
    | CardData
    | ListData
    | SlidesData
    | ReportData
    | StatsGridData
    | TimelineData
    | MetricData
    | Record<string, any>
  metadata?: {
    createdAt: number
    streamingComplete: boolean
    order: number // For multiple components
  }
  actions?: UIActionHandler[]
  error?: string
}

// ============================================================================
// Streaming States
// ============================================================================

export type StreamState = "idle" | "streaming-text" | "streaming-ui" | "complete" | "error"

export interface StreamProgress {
  state: StreamState
  currentComponent?: string // ID of component being streamed
  completedComponents: string[] // IDs of completed components
  totalComponents?: number
  textProgress?: number // Characters streamed
}

// ============================================================================
// Configuration
// ============================================================================

export interface GenerativeUIConfig {
  theme?: "light" | "dark" | "auto"
  responsive?: boolean
  animations?: boolean
  maxComponents?: number // Max UI components per message
  streamingDelay?: number // Progressive rendering delay (ms)
  errorBoundary?: boolean
  customRenderers?: Record<string, React.ComponentType<any>>
}

// ============================================================================
// Tool Call Schema (for Gemini)
// ============================================================================

export interface ToolCallResult {
  toolName: string
  toolCallId: string
  result: GenerativeUIComponent | GenerativeUIComponent[]
  state: "partial" | "complete"
}

// ============================================================================
// Mock Data Generators
// ============================================================================

export interface MockDataConfig {
  componentType: UIComponentType
  complexity?: "simple" | "moderate" | "complex"
  count?: number
}
