"use client"

import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts"
import { TrendingDown, TrendingUp, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface BurndownDataPoint {
  date: string // "Nov 1", "Nov 2", etc.
  day: number // Sprint day number (1, 2, 3, ...)
  idealRemaining: number // Ideal remaining work
  actualRemaining: number // Actual remaining work
  completed: number // Work completed that day
}

interface BurndownChartProps {
  data: BurndownDataPoint[]
  sprintName?: string
  startDate?: Date
  endDate?: Date
  totalWork?: number // Total story points or hours
  unit?: "points" | "hours"
  showIdealLine?: boolean
  showTrend?: boolean
  className?: string
}

export function BurndownChart({
  data,
  sprintName = "Current Sprint",
  startDate,
  endDate,
  totalWork = 100,
  unit = "points",
  showIdealLine = true,
  showTrend = true,
  className,
}: BurndownChartProps) {
  // Calculate metrics
  const currentDay = data.length
  const totalDays = data[data.length - 1]?.day || currentDay
  const actualRemaining = data[data.length - 1]?.actualRemaining || 0
  const idealRemaining = data[data.length - 1]?.idealRemaining || 0
  const completed = totalWork - actualRemaining
  const completionRate = (completed / totalWork) * 100
  
  // Determine if we're ahead or behind schedule
  const isAhead = actualRemaining < idealRemaining
  const variance = Math.abs(actualRemaining - idealRemaining)
  
  // Calculate velocity (work completed per day)
  const velocity = currentDay > 0 ? completed / currentDay : 0
  const projectedCompletion = velocity > 0 ? actualRemaining / velocity : Infinity
  const daysRemaining = totalDays - currentDay

  // Format data for display
  const formatValue = (value: number) => {
    return `${Math.round(value)} ${unit === "points" ? "pts" : "hrs"}`
  }

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">{sprintName} Burndown</CardTitle>
            <CardDescription>
              {startDate && endDate && (
                <>
                  {startDate.toLocaleDateString()} - {endDate.toLocaleDateString()}
                </>
              )}
            </CardDescription>
          </div>
          
          {/* Status badge */}
          <Badge
            variant={isAhead ? "default" : "destructive"}
            className="gap-1"
          >
            {isAhead ? (
              <>
                <TrendingDown className="h-3 w-3" />
                Ahead of schedule
              </>
            ) : (
              <>
                <TrendingUp className="h-3 w-3" />
                Behind schedule
              </>
            )}
          </Badge>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Completed</p>
            <p className="text-xl font-bold text-green-600">
              {formatValue(completed)}
            </p>
            <p className="text-xs text-muted-foreground">
              {Math.round(completionRate)}% done
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Remaining</p>
            <p className="text-xl font-bold">
              {formatValue(actualRemaining)}
            </p>
            <p className="text-xs text-muted-foreground">
              of {formatValue(totalWork)}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Velocity</p>
            <p className="text-xl font-bold">
              {velocity.toFixed(1)}
            </p>
            <p className="text-xs text-muted-foreground">
              {unit}/day
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Variance</p>
            <p className={cn(
              "text-xl font-bold",
              isAhead ? "text-green-600" : "text-red-600"
            )}>
              {isAhead ? "-" : "+"}{formatValue(variance)}
            </p>
            <p className="text-xs text-muted-foreground">
              vs ideal
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorIdeal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              className="text-muted-foreground"
            />
            
            <YAxis
              tick={{ fontSize: 12 }}
              className="text-muted-foreground"
              label={{
                value: unit === "points" ? "Story Points" : "Hours",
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
              formatter={(value: number) => [formatValue(value), ""]}
            />
            
            <Legend
              wrapperStyle={{ fontSize: 12 }}
              iconType="line"
            />

            {/* Ideal burndown line */}
            {showIdealLine && (
              <Area
                type="monotone"
                dataKey="idealRemaining"
                stroke="#94a3b8"
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="url(#colorIdeal)"
                name="Ideal Burndown"
              />
            )}

            {/* Actual burndown area */}
            <Area
              type="monotone"
              dataKey="actualRemaining"
              stroke="#3b82f6"
              strokeWidth={3}
              fill="url(#colorActual)"
              name="Actual Burndown"
            />
          </AreaChart>
        </ResponsiveContainer>

        {/* Projection warning */}
        {!isAhead && projectedCompletion > daysRemaining && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-2">
            <AlertCircle className="h-4 w-4 text-red-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-600">Sprint at Risk</p>
              <p className="text-xs text-muted-foreground mt-1">
                At current velocity ({velocity.toFixed(1)} {unit}/day), remaining work will take{" "}
                {projectedCompletion.toFixed(1)} days, exceeding the sprint by{" "}
                {(projectedCompletion - daysRemaining).toFixed(1)} days.
              </p>
            </div>
          </div>
        )}

        {/* Success message */}
        {isAhead && completionRate > 50 && (
          <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg flex items-start gap-2">
            <TrendingDown className="h-4 w-4 text-green-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-green-600">On Track</p>
              <p className="text-xs text-muted-foreground mt-1">
                Team is ahead of schedule by {formatValue(variance)}. At current velocity, sprint will complete{" "}
                {(daysRemaining - projectedCompletion).toFixed(1)} days early.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

/**
 * Generate mock burndown data for testing
 */
export function generateMockBurndownData(
  totalWork: number = 100,
  days: number = 14,
  velocityVariance: number = 0.15
): BurndownDataPoint[] {
  const data: BurndownDataPoint[] = []
  const idealBurnRate = totalWork / days
  
  let actualRemaining = totalWork
  
  for (let day = 0; day <= days; day++) {
    const idealRemaining = Math.max(0, totalWork - (idealBurnRate * day))
    
    // Simulate varying velocity with some randomness
    if (day > 0) {
      const variance = (Math.random() - 0.5) * 2 * velocityVariance
      const dailyWork = idealBurnRate * (1 + variance)
      actualRemaining = Math.max(0, actualRemaining - dailyWork)
    }
    
    data.push({
      date: `Day ${day}`,
      day,
      idealRemaining: Math.round(idealRemaining),
      actualRemaining: Math.round(actualRemaining),
      completed: Math.round(totalWork - actualRemaining),
    })
  }
  
  return data
}
