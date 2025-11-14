"use client"

import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Line, ComposedChart } from "recharts"
import { TrendingUp, TrendingDown, Activity, Target } from "lucide-react"
import { cn } from "@/lib/utils"

interface VelocityDataPoint {
  sprint: string // "Sprint 1", "Sprint 2", etc.
  planned: number // Planned story points
  completed: number // Actually completed story points
  velocity: number // Completion velocity
  commitmentAccuracy: number // % of planned work completed
}

interface VelocityChartProps {
  data: VelocityDataPoint[]
  teamName?: string
  showTrendLine?: boolean
  showCommitmentAccuracy?: boolean
  targetVelocity?: number
  className?: string
}

export function VelocityChart({
  data,
  teamName = "Team",
  showTrendLine = true,
  showCommitmentAccuracy = true,
  targetVelocity,
  className,
}: VelocityChartProps) {
  // Calculate metrics
  const avgVelocity = data.reduce((sum, d) => sum + d.completed, 0) / data.length
  const lastSprint = data[data.length - 1]
  const previousSprint = data[data.length - 2]
  
  const velocityTrend = previousSprint
    ? ((lastSprint.completed - previousSprint.completed) / previousSprint.completed) * 100
    : 0
  
  const avgCommitmentAccuracy =
    data.reduce((sum, d) => sum + d.commitmentAccuracy, 0) / data.length
  
  const isImproving = velocityTrend > 0
  
  // Calculate trend line data (simple moving average)
  const trendLineData = calculateTrendLine(data)

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">{teamName} Velocity</CardTitle>
            <CardDescription>
              Story points completed per sprint
            </CardDescription>
          </div>

          {/* Trend badge */}
          <Badge
            variant={isImproving ? "default" : "secondary"}
            className="gap-1"
          >
            {isImproving ? (
              <>
                <TrendingUp className="h-3 w-3" />
                +{velocityTrend.toFixed(1)}%
              </>
            ) : (
              <>
                <TrendingDown className="h-3 w-3" />
                {velocityTrend.toFixed(1)}%
              </>
            )}
          </Badge>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Activity className="h-4 w-4 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Avg Velocity</p>
            </div>
            <p className="text-2xl font-bold text-blue-600">
              {avgVelocity.toFixed(1)}
            </p>
            <p className="text-xs text-muted-foreground">
              points/sprint
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <Target className="h-4 w-4 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Last Sprint</p>
            </div>
            <p className="text-2xl font-bold">
              {lastSprint.completed}
            </p>
            <p className="text-xs text-muted-foreground">
              of {lastSprint.planned} planned
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Commitment</p>
            <p className={cn(
              "text-2xl font-bold",
              avgCommitmentAccuracy >= 90 ? "text-green-600" :
              avgCommitmentAccuracy >= 70 ? "text-yellow-600" :
              "text-red-600"
            )}>
              {avgCommitmentAccuracy.toFixed(0)}%
            </p>
            <p className="text-xs text-muted-foreground">
              accuracy
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Trend</p>
            <p className={cn(
              "text-2xl font-bold",
              isImproving ? "text-green-600" : "text-red-600"
            )}>
              {isImproving ? "↑" : "↓"} {Math.abs(velocityTrend).toFixed(1)}%
            </p>
            <p className="text-xs text-muted-foreground">
              vs last sprint
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Chart */}
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={data}>
            <defs>
              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.3}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />

            <XAxis
              dataKey="sprint"
              tick={{ fontSize: 12 }}
              className="text-muted-foreground"
            />

            <YAxis
              tick={{ fontSize: 12 }}
              className="text-muted-foreground"
              label={{
                value: "Story Points",
                angle: -90,
                position: "insideLeft",
                style: { fontSize: 12, fill: "currentColor" }
              }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--background))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
              formatter={(value: number, name: string) => {
                if (name === "commitmentAccuracy") {
                  return [`${value.toFixed(0)}%`, "Commitment"]
                }
                return [`${value} pts`, name === "completed" ? "Completed" : "Planned"]
              }}
            />

            <Legend
              wrapperStyle={{ fontSize: 12 }}
            />

            {/* Planned points bar */}
            <Bar
              dataKey="planned"
              fill="#94a3b8"
              opacity={0.5}
              name="Planned"
              radius={[4, 4, 0, 0]}
            />

            {/* Completed points bar */}
            <Bar
              dataKey="completed"
              fill="url(#colorCompleted)"
              name="Completed"
              radius={[4, 4, 0, 0]}
            />

            {/* Target velocity line */}
            {targetVelocity && (
              <Line
                type="monotone"
                dataKey={() => targetVelocity}
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Target"
              />
            )}

            {/* Trend line */}
            {showTrendLine && trendLineData.length > 0 && (
              <Line
                type="monotone"
                data={trendLineData}
                dataKey="trend"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={false}
                name="Trend"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>

        {/* Insights */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Velocity insight */}
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Activity className="h-4 w-4 text-blue-600" />
              <p className="text-sm font-medium text-blue-600">Velocity Pattern</p>
            </div>
            <p className="text-xs text-muted-foreground">
              {isImproving
                ? `Team velocity is increasing. Consider taking on more work in upcoming sprints.`
                : `Team velocity is declining. Review team capacity and remove blockers.`}
            </p>
          </div>

          {/* Commitment insight */}
          <div className={cn(
            "p-3 border rounded-lg",
            avgCommitmentAccuracy >= 90
              ? "bg-green-500/10 border-green-500/20"
              : avgCommitmentAccuracy >= 70
              ? "bg-yellow-500/10 border-yellow-500/20"
              : "bg-red-500/10 border-red-500/20"
          )}>
            <div className="flex items-center gap-2 mb-1">
              <Target className="h-4 w-4" />
              <p className="text-sm font-medium">Sprint Planning</p>
            </div>
            <p className="text-xs text-muted-foreground">
              {avgCommitmentAccuracy >= 90
                ? `Excellent commitment accuracy! Team is reliably delivering planned work.`
                : avgCommitmentAccuracy >= 70
                ? `Moderate commitment accuracy. Consider refining estimation process.`
                : `Low commitment accuracy. Review sprint planning and capacity allocation.`}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Calculate trend line using simple moving average
 */
function calculateTrendLine(data: VelocityDataPoint[]): Array<{ sprint: string; trend: number }> {
  if (data.length < 2) return []

  const windowSize = Math.min(3, data.length)
  const trendData: Array<{ sprint: string; trend: number }> = []

  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - windowSize + 1)
    const window = data.slice(start, i + 1)
    const avg = window.reduce((sum, d) => sum + d.completed, 0) / window.length

    trendData.push({
      sprint: data[i].sprint,
      trend: Math.round(avg * 10) / 10,
    })
  }

  return trendData
}

/**
 * Generate mock velocity data for testing
 */
export function generateMockVelocityData(sprints: number = 6): VelocityDataPoint[] {
  const data: VelocityDataPoint[] = []
  let baseVelocity = 30

  for (let i = 1; i <= sprints; i++) {
    // Add some variance
    const variance = (Math.random() - 0.5) * 10
    const planned = Math.round(baseVelocity + variance)
    const completed = Math.round(planned * (0.7 + Math.random() * 0.3))
    
    data.push({
      sprint: `Sprint ${i}`,
      planned,
      completed,
      velocity: completed,
      commitmentAccuracy: (completed / planned) * 100,
    })

    // Gradually increase base velocity (team improving)
    baseVelocity += Math.random() * 2
  }

  return data
}
