"use client"

import React, { useState, useEffect } from "react"
import { Clock, Play, Pause, Plus, Calendar, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import type { TimeEntry } from "@/types/projects"

interface TimeTrackingWidgetProps {
  taskId: string
  estimatedHours?: number
  actualHours?: number
  timeEntries?: TimeEntry[]
  onAddTimeEntry?: (entry: Partial<TimeEntry>) => void
  onStartTimer?: () => void
  onStopTimer?: (duration: number, description?: string) => void
  compact?: boolean
}

export function TimeTrackingWidget({
  taskId,
  estimatedHours = 0,
  actualHours = 0,
  timeEntries = [],
  onAddTimeEntry,
  onStartTimer,
  onStopTimer,
  compact = false,
}: TimeTrackingWidgetProps) {
  const [isTracking, setIsTracking] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [manualHours, setManualHours] = useState("")
  const [manualDescription, setManualDescription] = useState("")

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTracking) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTracking])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleStartTimer = () => {
    setIsTracking(true)
    setElapsedTime(0)
    onStartTimer?.()
  }

  const handleStopTimer = () => {
    setIsTracking(false)
    const duration = Math.floor(elapsedTime / 60) // Convert to minutes
    onStopTimer?.(duration, `Tracked time: ${formatTime(elapsedTime)}`)
    setElapsedTime(0)
  }

  const handleAddManualTime = () => {
    const hours = parseFloat(manualHours)
    if (isNaN(hours) || hours <= 0) return

    onAddTimeEntry?.({
      taskId,
      duration: hours * 60, // Convert to minutes
      description: manualDescription,
      billable: true,
      type: "task",
      startTime: new Date(),
      endTime: new Date(Date.now() + hours * 60 * 60 * 1000),
    })

    setManualHours("")
    setManualDescription("")
    setShowAddDialog(false)
  }

  const utilizationPercentage = estimatedHours > 0 
    ? Math.min((actualHours / estimatedHours) * 100, 100)
    : 0

  const isOverbudget = actualHours > estimatedHours

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          {actualHours.toFixed(1)}h / {estimatedHours}h
        </span>
        {isOverbudget && (
          <Badge variant="destructive" className="text-xs">
            Over
          </Badge>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Timer Section */}
      <div className="rounded-lg border bg-card p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Time Tracker
          </h4>
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Add Time
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Time Entry</DialogTitle>
                <DialogDescription>
                  Manually log time spent on this task
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Hours</Label>
                  <Input
                    type="number"
                    step="0.5"
                    min="0"
                    placeholder="e.g., 2.5"
                    value={manualHours}
                    onChange={(e) => setManualHours(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Description (Optional)</Label>
                  <Textarea
                    placeholder="What did you work on?"
                    value={manualDescription}
                    onChange={(e) => setManualDescription(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddManualTime}>Add Entry</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Active Timer */}
        {isTracking && (
          <div className="bg-primary/10 rounded-md p-3 mb-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-mono font-bold">
                  {formatTime(elapsedTime)}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Timer running...
                </div>
              </div>
              <Button onClick={handleStopTimer} size="sm">
                <Pause className="w-4 h-4 mr-1" />
                Stop
              </Button>
            </div>
          </div>
        )}

        {/* Start Timer Button */}
        {!isTracking && (
          <Button onClick={handleStartTimer} className="w-full" variant="outline">
            <Play className="w-4 h-4 mr-2" />
            Start Timer
          </Button>
        )}
      </div>

      {/* Time Summary */}
      <div className="rounded-lg border bg-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Time Summary
          </h4>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Estimated</span>
            <span className="font-medium">{estimatedHours}h</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Actual</span>
            <span className={`font-medium ${isOverbudget ? "text-destructive" : ""}`}>
              {actualHours.toFixed(1)}h
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Remaining</span>
            <span className="font-medium">
              {Math.max(0, estimatedHours - actualHours).toFixed(1)}h
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span>{utilizationPercentage.toFixed(0)}%</span>
          </div>
          <Progress 
            value={utilizationPercentage} 
            className={isOverbudget ? "bg-destructive/20" : ""}
          />
        </div>

        {isOverbudget && (
          <div className="text-xs text-destructive bg-destructive/10 rounded p-2">
            ⚠️ Time exceeded estimate by {(actualHours - estimatedHours).toFixed(1)}h
          </div>
        )}
      </div>

      {/* Time Entries Log */}
      {timeEntries.length > 0 && (
        <div className="rounded-lg border bg-card p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Time Entries ({timeEntries.length})
          </h4>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {timeEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="text-xs">
                      {entry.startTime.toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-xs font-medium">
                      {(entry.duration / 60).toFixed(1)}h
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {entry.description || "No description"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
  )
}
