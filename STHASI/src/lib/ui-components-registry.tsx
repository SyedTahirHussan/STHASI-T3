"use client"

/**
 * UI Components Registry
 * Renderers for all AI-generated interactive UI components
 */

import { useState, useCallback } from "react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
  Filter,
  CheckCircle2,
  Circle,
  AlertCircle,
  Info,
  AlertTriangle,
  XCircle,
} from "lucide-react"
import type {
  GenerativeUIComponent,
  ChartData,
  FormData,
  TableData,
  CardData,
  ListData,
  SlidesData,
  ReportData,
  StatsGridData,
  TimelineData,
  MetricData,
  UIAction,
} from "@/types/generative-ui"

// ============================================================================
// Chart Renderer
// ============================================================================

export function ChartRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as ChartData
  const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#6366f1", "#ef4444", "#14b8a6"]

  const renderChart = () => {
    const commonProps = {
      data: data.data,
      margin: { top: 5, right: 30, left: 20, bottom: 5 },
    }

    switch (data.type) {
      case "line":
        return (
          <LineChart {...commonProps}>
            {data.showGrid && <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />}
            <XAxis dataKey={data.xAxisKey || "name"} className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
            {data.showLegend && <Legend />}
            {(data.yAxisKeys || Object.keys(data.data[0] || {}).filter((k) => k !== (data.xAxisKey || "name"))).map(
              (key, index) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={data.colors?.[index] || COLORS[index % COLORS.length]}
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              )
            )}
          </LineChart>
        )

      case "bar":
        return (
          <BarChart {...commonProps}>
            {data.showGrid && <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />}
            <XAxis dataKey={data.xAxisKey || "name"} className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
            {data.showLegend && <Legend />}
            {(data.yAxisKeys || Object.keys(data.data[0] || {}).filter((k) => k !== (data.xAxisKey || "name"))).map(
              (key, index) => (
                <Bar key={key} dataKey={key} fill={data.colors?.[index] || COLORS[index % COLORS.length]} radius={[4, 4, 0, 0]} />
              )
            )}
          </BarChart>
        )

      case "area":
        return (
          <AreaChart {...commonProps}>
            {data.showGrid && <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />}
            <XAxis dataKey={data.xAxisKey || "name"} className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
            {data.showLegend && <Legend />}
            {(data.yAxisKeys || Object.keys(data.data[0] || {}).filter((k) => k !== (data.xAxisKey || "name"))).map(
              (key, index) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={data.colors?.[index] || COLORS[index % COLORS.length]}
                  fill={data.colors?.[index] || COLORS[index % COLORS.length]}
                  fillOpacity={0.6}
                />
              )
            )}
          </AreaChart>
        )

      case "pie":
      case "donut":
        return (
          <PieChart>
            <Pie
              data={data.data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={data.type === "donut" ? 100 : 120}
              innerRadius={data.type === "donut" ? 60 : 0}
              label
            >
              {data.data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={data.colors?.[index] || COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
            {data.showLegend && <Legend />}
          </PieChart>
        )

      case "radar":
        return (
          <RadarChart {...commonProps} cx="50%" cy="50%" outerRadius="80%">
            <PolarGrid />
            <PolarAngleAxis dataKey={data.xAxisKey || "name"} />
            <PolarRadiusAxis />
            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
            {(data.yAxisKeys || Object.keys(data.data[0] || {}).filter((k) => k !== (data.xAxisKey || "name"))).map(
              (key, index) => (
                <Radar
                  key={key}
                  name={key}
                  dataKey={key}
                  stroke={data.colors?.[index] || COLORS[index % COLORS.length]}
                  fill={data.colors?.[index] || COLORS[index % COLORS.length]}
                  fillOpacity={0.6}
                />
              )
            )}
          </RadarChart>
        )

      default:
        return <div className="text-muted-foreground">Unsupported chart type: {data.type}</div>
    }
  }

  return (
    <Card className="w-full">
      {(data.title || data.description) && (
        <CardHeader>
          {data.title && <CardTitle>{data.title}</CardTitle>}
          {data.description && <CardDescription>{data.description}</CardDescription>}
        </CardHeader>
      )}
      <CardContent>
        <ResponsiveContainer width="100%" height={data.height || 300}>
          {renderChart()}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Form Renderer
// ============================================================================

export function FormRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as FormData
  const [formValues, setFormValues] = useState<Record<string, any>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // TODO: Trigger action handler
    console.log("Form submitted:", formValues)
    setTimeout(() => setIsSubmitting(false), 1000)
  }

  const renderField = (field: any) => {
    const value = formValues[field.id] || field.defaultValue || ""

    switch (field.type) {
      case "textarea":
        return (
          <Textarea
            id={field.id}
            name={field.name}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => setFormValues({ ...formValues, [field.id]: e.target.value })}
            required={field.required}
          />
        )

      case "select":
        return (
          <Select value={value} onValueChange={(val) => setFormValues({ ...formValues, [field.id]: val })}>
            <SelectTrigger>
              <SelectValue placeholder={field.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((opt: any) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )

      case "checkbox":
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              id={field.id}
              checked={value}
              onCheckedChange={(checked) => setFormValues({ ...formValues, [field.id]: checked })}
            />
            <label htmlFor={field.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {field.label}
            </label>
          </div>
        )

      case "switch":
        return (
          <div className="flex items-center justify-between">
            <Label htmlFor={field.id}>{field.label}</Label>
            <Switch id={field.id} checked={value} onCheckedChange={(checked) => setFormValues({ ...formValues, [field.id]: checked })} />
          </div>
        )

      case "slider":
        return (
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor={field.id}>{field.label}</Label>
              <span className="text-sm text-muted-foreground">{value}</span>
            </div>
            <Slider
              id={field.id}
              min={field.validation?.min || 0}
              max={field.validation?.max || 100}
              step={1}
              value={[value]}
              onValueChange={(vals) => setFormValues({ ...formValues, [field.id]: vals[0] })}
            />
          </div>
        )

      default:
        return (
          <Input
            id={field.id}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => setFormValues({ ...formValues, [field.id]: e.target.value })}
            required={field.required}
            min={field.validation?.min}
            max={field.validation?.max}
            minLength={field.validation?.minLength}
            maxLength={field.validation?.maxLength}
            pattern={field.validation?.pattern}
          />
        )
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{data.title}</CardTitle>
        {data.description && <CardDescription>{data.description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {data.fields.map((field) => (
            <div key={field.id} className="space-y-2">
              {field.type !== "checkbox" && field.type !== "switch" && <Label htmlFor={field.id}>{field.label}{field.required && <span className="text-destructive ml-1">*</span>}</Label>}
              {renderField(field)}
              {field.helperText && <p className="text-xs text-muted-foreground">{field.helperText}</p>}
            </div>
          ))}
          <div className="flex gap-2 pt-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : (data.submitLabel || "Submit")}
            </Button>
            {data.cancelLabel && (
              <Button type="button" variant="outline">
                {data.cancelLabel}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Table Renderer
// ============================================================================

export function TableRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as TableData
  const [searchQuery, setSearchQuery] = useState("")
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  const filteredRows = data.searchable
    ? data.rows.filter((row) => Object.values(row).some((val) => String(val).toLowerCase().includes(searchQuery.toLowerCase())))
    : data.rows

  const sortedRows = sortColumn
    ? [...filteredRows].sort((a, b) => {
        const aVal = a[sortColumn]
        const bVal = b[sortColumn]
        const comparison = aVal > bVal ? 1 : aVal < bVal ? -1 : 0
        return sortDirection === "asc" ? comparison : -comparison
      })
    : filteredRows

  const handleSort = (columnKey: string) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(columnKey)
      setSortDirection("asc")
    }
  }

  return (
    <Card className="w-full">
      {(data.title || data.description || data.searchable) && (
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              {data.title && <CardTitle>{data.title}</CardTitle>}
              {data.description && <CardDescription>{data.description}</CardDescription>}
            </div>
            {data.searchable && (
              <div className="relative w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
            )}
          </div>
        </CardHeader>
      )}
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                {data.columns.map((col) => (
                  <TableHead
                    key={col.key}
                    className={col.sortable ? "cursor-pointer select-none" : ""}
                    style={{ width: col.width, textAlign: col.align || "left" }}
                    onClick={() => col.sortable && handleSort(col.key)}
                  >
                    <div className="flex items-center gap-2">
                      {col.header}
                      {col.sortable && sortColumn === col.key && (sortDirection === "asc" ? "↑" : "↓")}
                    </div>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedRows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={data.columns.length} className="text-center text-muted-foreground">
                    No results found
                  </TableCell>
                </TableRow>
              ) : (
                sortedRows.map((row, idx) => (
                  <TableRow key={idx}>
                    {data.columns.map((col) => (
                      <TableCell key={col.key} style={{ textAlign: col.align || "left" }}>
                        {col.render === "badge" ? (
                          <Badge variant={row[col.key]?.variant || "default"}>{row[col.key]?.label || row[col.key]}</Badge>
                        ) : col.render === "progress" ? (
                          <Progress value={row[col.key]} className="h-2" />
                        ) : (
                          row[col.key]
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Card Renderer
// ============================================================================

export function CardRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as CardData

  return (
    <Card className={`w-full ${data.variant === "elevated" ? "shadow-lg" : data.variant === "bordered" ? "border-2" : ""}`}>
      {data.image && (
        <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
          <img src={data.image} alt={data.title} className="h-full w-full object-cover" />
        </div>
      )}
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle>{data.title}</CardTitle>
          {data.badge && <Badge>{data.badge}</Badge>}
        </div>
        {data.description && <CardDescription>{data.description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {typeof data.content === "string" ? (
          <p className="text-sm text-muted-foreground">{data.content}</p>
        ) : (
          <div className="space-y-2">
            {Object.entries(data.content).map(([key, value]) => (
              <div key={key} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{key}:</span>
                <span className="font-medium">{String(value)}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      {(data.footer || data.actions) && (
        <CardFooter className="flex justify-between">
          {data.footer && <p className="text-xs text-muted-foreground">{data.footer}</p>}
          {data.actions && (
            <div className="flex gap-2">
              {data.actions.map((action) => (
                <Button key={action.id} variant={action.variant as any} size="sm" disabled={action.disabled}>
                  {action.label}
                </Button>
              ))}
            </div>
          )}
        </CardFooter>
      )}
    </Card>
  )
}

// ============================================================================
// List Renderer
// ============================================================================

export function ListRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as ListData
  const [searchQuery, setSearchQuery] = useState("")

  const filteredItems = data.searchable
    ? data.items.filter((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.description?.toLowerCase().includes(searchQuery.toLowerCase()))
    : data.items

  return (
    <Card className="w-full">
      <CardHeader>
        {data.title && <CardTitle>{data.title}</CardTitle>}
        {data.description && <CardDescription>{data.description}</CardDescription>}
        {data.searchable && (
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-8" />
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className={`space-y-${data.variant === "compact" ? "1" : "2"}`}>
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className={`flex items-center justify-between p-3 rounded-lg hover:bg-accent cursor-pointer ${
                data.variant === "bordered" ? "border" : data.variant === "divided" && idx !== 0 ? "border-t" : ""
              }`}
            >
              <div className="flex items-center gap-3 flex-1">
                {item.icon && <div className="text-muted-foreground">{item.icon}</div>}
                <div className="flex-1">
                  <div className="font-medium">{item.title}</div>
                  {item.description && <div className="text-sm text-muted-foreground">{item.description}</div>}
                </div>
                {item.badge && <Badge variant="secondary">{item.badge}</Badge>}
              </div>
              {item.actions && (
                <div className="flex gap-1 ml-2">
                  {item.actions.map((action) => (
                    <Button key={action.id} variant="ghost" size="sm">
                      {action.label}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Slides Renderer
// ============================================================================

export function SlidesRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as SlidesData
  const [currentSlide, setCurrentSlide] = useState(0)

  const slide = data.slides[currentSlide]

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{data.title}</CardTitle>
            {data.author && (
              <CardDescription>
                {data.author} {data.date && `• ${data.date}`}
              </CardDescription>
            )}
          </div>
          <div className="text-sm text-muted-foreground">
            {currentSlide + 1} / {data.slides.length}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="aspect-video bg-muted rounded-lg p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-2">{slide.title}</h2>
          {slide.subtitle && <h3 className="text-xl text-muted-foreground mb-6">{slide.subtitle}</h3>}
          {slide.image && (
            <div className="mb-4">
              <img src={slide.image} alt={slide.title} className="max-h-64 rounded-lg" />
            </div>
          )}
          {typeof slide.content === "string" ? (
            <div className="prose prose-sm">{slide.content}</div>
          ) : slide.layout === "bullets" && Array.isArray(slide.content) ? (
            <ul className="space-y-2">
              {slide.content.map((item: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2">
                  <Circle className="h-2 w-2 mt-1.5 fill-current" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" size="sm" onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))} disabled={currentSlide === 0}>
          <ChevronLeft className="h-4 w-4 mr-1" />
          Previous
        </Button>
        <div className="flex gap-1">
          {data.slides.map((_, idx) => (
            <button
              key={idx}
              className={`h-2 w-2 rounded-full ${idx === currentSlide ? "bg-primary" : "bg-muted"}`}
              onClick={() => setCurrentSlide(idx)}
            />
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentSlide(Math.min(data.slides.length - 1, currentSlide + 1))}
          disabled={currentSlide === data.slides.length - 1}
        >
          Next
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </CardFooter>
    </Card>
  )
}

// ============================================================================
// Report Renderer
// ============================================================================

export function ReportRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as ReportData

  const renderSection = (section: any) => {
    switch (section.type) {
      case "heading":
        const HeadingTag = `h${section.level || 2}` as keyof JSX.IntrinsicElements
        return <HeadingTag className={`font-bold mb-2 ${section.level === 1 ? "text-2xl" : section.level === 2 ? "text-xl" : "text-lg"}`}>{section.content}</HeadingTag>
      case "paragraph":
        return <p className="mb-4 text-muted-foreground">{section.content}</p>
      case "divider":
        return <Separator className="my-4" />
      case "image":
        return <img src={section.content} alt="" className="rounded-lg mb-4 max-w-full" />
      default:
        return null
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl">{data.title}</CardTitle>
            {data.subtitle && <CardDescription className="text-base mt-1">{data.subtitle}</CardDescription>}
            {(data.author || data.date) && (
              <div className="text-sm text-muted-foreground mt-2">
                {data.author} {data.date && `• ${data.date}`}
              </div>
            )}
          </div>
          {data.downloadable && (
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          )}
        </div>
        {data.summary && (
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <h4 className="font-semibold mb-2">Executive Summary</h4>
            <p className="text-sm text-muted-foreground">{data.summary}</p>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-4">
            {data.sections.map((section, idx) => (
              <div key={idx}>{renderSection(section)}</div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Stats Grid Renderer
// ============================================================================

export function StatsGridRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as StatsGridData

  const getTrendIcon = (trend?: "up" | "down" | "neutral") => {
    if (trend === "up") return <TrendingUp className="h-4 w-4 text-green-500" />
    if (trend === "down") return <TrendingDown className="h-4 w-4 text-red-500" />
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  return (
    <div className="w-full space-y-4">
      {data.title && <h3 className="text-lg font-semibold">{data.title}</h3>}
      <div className={`grid grid-cols-1 md:grid-cols-${data.columns || 2} lg:grid-cols-${data.columns || 4} gap-4`}>
        {data.metrics.map((metric, idx) => (
          <Card key={idx}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
              {getTrendIcon(metric.trend)}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              {metric.change !== undefined && (
                <p className={`text-xs flex items-center gap-1 mt-1 ${metric.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                  {metric.change >= 0 ? "+" : ""}
                  {metric.change}%
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// ============================================================================
// Timeline Renderer
// ============================================================================

export function TimelineRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as TimelineData

  return (
    <Card className="w-full">
      {data.title && (
        <CardHeader>
          <CardTitle>{data.title}</CardTitle>
        </CardHeader>
      )}
      <CardContent>
        <div className="space-y-4">
          {data.events.map((event, idx) => (
            <div key={event.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full ${event.color ? `bg-${event.color}-500` : "bg-primary"} flex items-center justify-center text-white`}>
                  {idx + 1}
                </div>
                {idx !== data.events.length - 1 && <div className="w-0.5 h-full bg-border mt-2" />}
              </div>
              <div className="flex-1 pb-8">
                <div className="flex items-baseline gap-2 mb-1">
                  <h4 className="font-semibold">{event.title}</h4>
                  <span className="text-xs text-muted-foreground">{event.date}</span>
                  {event.time && <span className="text-xs text-muted-foreground">• {event.time}</span>}
                </div>
                {event.description && <p className="text-sm text-muted-foreground">{event.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Metric Renderer
// ============================================================================

export function MetricRenderer({ component }: { component: GenerativeUIComponent }) {
  const data = component.data as MetricData

  const getVariantStyles = () => {
    switch (data.variant) {
      case "success":
        return "border-green-500 bg-green-500/10"
      case "warning":
        return "border-yellow-500 bg-yellow-500/10"
      case "danger":
        return "border-red-500 bg-red-500/10"
      default:
        return ""
    }
  }

  return (
    <Card className={`w-full ${getVariantStyles()}`}>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-1">{data.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{data.value}</span>
              {data.unit && <span className="text-muted-foreground">{data.unit}</span>}
            </div>
            {data.target && (
              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Progress to target</span>
                  <span>{((Number(data.value) / data.target) * 100).toFixed(0)}%</span>
                </div>
                <Progress value={(Number(data.value) / data.target) * 100} className="h-2" />
              </div>
            )}
          </div>
          {data.change !== undefined && (
            <div className={`flex items-center gap-1 ${data.change >= 0 ? "text-green-500" : "text-red-500"}`}>
              {data.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span className="text-sm font-medium">{Math.abs(data.change)}%</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// ============================================================================
// Component Registry Map
// ============================================================================

export const UI_COMPONENTS_REGISTRY: Record<string, React.ComponentType<{ component: GenerativeUIComponent }>> = {
  chart: ChartRenderer,
  form: FormRenderer,
  table: TableRenderer,
  card: CardRenderer,
  list: ListRenderer,
  slides: SlidesRenderer,
  report: ReportRenderer,
  "stats-grid": StatsGridRenderer,
  timeline: TimelineRenderer,
  metric: MetricRenderer,
}
