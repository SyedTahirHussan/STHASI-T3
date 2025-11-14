/**
 * Phase 2 Advanced Features - Integration Example
 * 
 * This file demonstrates how to use the newly implemented features:
 * - WebSocket client for real-time collaboration
 * - Presence indicators
 * - Analytics charts (Burndown & Velocity)
 * - Notification center
 * - Keyboard shortcuts
 * - Mobile-responsive layouts
 */

"use client"

import React, { useEffect, useState } from "react"
import { useProjects } from "@/contexts/projects-context"
import { wsClient } from "@/lib/websocket-client"
import { PresenceIndicator } from "@/components/projects/presence-indicator"
import { BurndownChart, generateMockBurndownData } from "@/components/projects/burndown-chart"
import { VelocityChart, generateMockVelocityData } from "@/components/projects/velocity-chart"
import { NotificationCenter, generateMockNotifications, type Notification } from "@/components/notification-center"
import { useKeyboardShortcuts, defaultProjectShortcuts } from "@/hooks/use-keyboard-shortcuts"
import { KeyboardShortcutsDialog } from "@/components/projects/keyboard-shortcuts-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"

export function Phase2FeaturesDemo() {
  const { selectedProject, teamMembers, createTask } = useProjects()
  const [notifications, setNotifications] = useState<Notification[]>(generateMockNotifications(15))
  const [showShortcutsDialog, setShowShortcutsDialog] = useState(false)
  const [isConnected, setIsConnected] = useState(false)

  // Initialize WebSocket connection
  useEffect(() => {
    wsClient.connect("user-1")
      .then(() => {
        setIsConnected(true)
        toast.success("Connected to real-time collaboration")
      })
      .catch((error) => {
        console.error("WebSocket connection failed:", error)
        toast.error("Failed to connect to collaboration server")
      })

    // Subscribe to real-time events
    const unsubscribeTask = wsClient.on("task:created", (data) => {
      toast.info(`New task created: ${data.task.title}`)
    })

    const unsubscribeComment = wsClient.on("comment:added", (data) => {
      toast.info(`New comment on task`)
      // Add notification
      const newNotif: Notification = {
        id: `notif-${Date.now()}`,
        type: "comment",
        title: "New comment",
        message: data.comment.content,
        timestamp: new Date(),
        read: false,
      }
      setNotifications((prev) => [newNotif, ...prev])
    })

    return () => {
      unsubscribeTask()
      unsubscribeComment()
      wsClient.disconnect()
    }
  }, [])

  // Setup keyboard shortcuts
  const shortcuts = defaultProjectShortcuts({
    onNewTask: () => {
      toast.info("Create new task (Ctrl+N)")
      // Open task creation dialog
    },
    onNewProject: () => {
      toast.info("Create new project (Ctrl+Shift+N)")
      // Open project creation dialog
    },
    onSearch: () => {
      toast.info("Search (Ctrl+/)")
      // Open search
    },
    onCommandPalette: () => {
      toast.info("Command palette (Ctrl+K)")
      // Open command palette
    },
    onHelp: () => {
      setShowShortcutsDialog(true)
    },
    onSave: () => {
      toast.success("Saved (Ctrl+S)")
    },
    onEscape: () => {
      setShowShortcutsDialog(false)
    },
  })

  useKeyboardShortcuts({ shortcuts })

  // Handle notifications
  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    toast.success("All notifications marked as read")
  }

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
    toast.success("Notification deleted")
  }

  const handleClearAll = () => {
    setNotifications([])
    toast.success("All notifications cleared")
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header with connection status and notifications */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Phase 2 Advanced Features</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time collaboration, analytics, and enhanced UX
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isConnected && (
            <span className="text-xs text-green-600 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-green-600 animate-pulse" />
              Connected
            </span>
          )}
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onDelete={handleDeleteNotification}
            onClearAll={handleClearAll}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowShortcutsDialog(true)}
          >
            Keyboard Shortcuts
          </Button>
        </div>
      </div>

      {/* Presence indicator demo */}
      {selectedProject && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Active Collaboration</span>
              <PresenceIndicator
                projectId={selectedProject.id}
                teamMembers={teamMembers}
                currentUserId="user-1"
              />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              See who's currently viewing this project in real-time
            </p>
          </CardContent>
        </Card>
      )}

      {/* Analytics Charts */}
      <Tabs defaultValue="burndown" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="burndown">Burndown Chart</TabsTrigger>
          <TabsTrigger value="velocity">Velocity Chart</TabsTrigger>
        </TabsList>

        <TabsContent value="burndown" className="mt-6">
          <BurndownChart
            data={generateMockBurndownData(100, 14)}
            sprintName="Sprint 5"
            startDate={new Date(2025, 10, 1)}
            endDate={new Date(2025, 10, 15)}
            totalWork={100}
            unit="points"
          />
        </TabsContent>

        <TabsContent value="velocity" className="mt-6">
          <VelocityChart
            data={generateMockVelocityData(6)}
            teamName="Engineering Team"
            targetVelocity={35}
          />
        </TabsContent>
      </Tabs>

      {/* WebSocket Demo */}
      <Card>
        <CardHeader>
          <CardTitle>Real-time Event Testing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground mb-4">
            Test real-time collaboration features (WebSocket events)
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                wsClient.emitTaskCreated({
                  id: "test-1",
                  title: "Test Task",
                  projectId: selectedProject?.id,
                })
                toast.success("Emitted task:created event")
              }}
            >
              Emit Task Created
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                wsClient.emitCommentAdded({
                  id: "comment-1",
                  content: "Test comment",
                  taskId: "task-1",
                })
                toast.success("Emitted comment:added event")
              }}
            >
              Emit Comment Added
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                wsClient.emitPresenceUpdate({
                  projectId: selectedProject?.id,
                })
                toast.success("Emitted presence update")
              }}
            >
              Emit Presence Update
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Keyboard Shortcuts Help */}
      <Card>
        <CardHeader>
          <CardTitle>Keyboard Shortcuts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-medium mb-2">Navigation</p>
              <ul className="space-y-1 text-muted-foreground">
                <li><kbd className="text-xs">Ctrl+K</kbd> - Command palette</li>
                <li><kbd className="text-xs">Ctrl+/</kbd> - Search</li>
                <li><kbd className="text-xs">?</kbd> - Show shortcuts</li>
              </ul>
            </div>
            <div>
              <p className="font-medium mb-2">Actions</p>
              <ul className="space-y-1 text-muted-foreground">
                <li><kbd className="text-xs">Ctrl+N</kbd> - New task</li>
                <li><kbd className="text-xs">Ctrl+Shift+N</kbd> - New project</li>
                <li><kbd className="text-xs">Ctrl+S</kbd> - Save changes</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Keyboard Shortcuts Dialog */}
      <KeyboardShortcutsDialog
        open={showShortcutsDialog}
        onOpenChange={setShowShortcutsDialog}
        shortcuts={shortcuts}
      />
    </div>
  )
}
