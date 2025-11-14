"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Bell,
  X,
  Check,
  CheckCheck,
  MessageSquare,
  UserPlus,
  FileText,
  AlertCircle,
  Clock,
  Trash2,
  Settings,
  Filter,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { formatDistanceToNow } from "date-fns"

export type NotificationType = 
  | "comment"
  | "mention"
  | "assignment"
  | "status_change"
  | "deadline"
  | "member_added"
  | "file_upload"
  | "project_update"
  | "alert"

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  timestamp: Date
  read: boolean
  actionUrl?: string
  projectId?: string
  taskId?: string
  userId?: string
  avatar?: string
  priority?: "low" | "medium" | "high"
}

interface NotificationCenterProps {
  notifications: Notification[]
  onMarkAsRead: (id: string) => void
  onMarkAllAsRead: () => void
  onDelete: (id: string) => void
  onClearAll: () => void
  className?: string
}

const notificationIcons: Record<NotificationType, React.ReactNode> = {
  comment: <MessageSquare className="h-4 w-4" />,
  mention: <MessageSquare className="h-4 w-4 text-blue-600" />,
  assignment: <UserPlus className="h-4 w-4 text-green-600" />,
  status_change: <FileText className="h-4 w-4 text-purple-600" />,
  deadline: <Clock className="h-4 w-4 text-orange-600" />,
  member_added: <UserPlus className="h-4 w-4 text-cyan-600" />,
  file_upload: <FileText className="h-4 w-4 text-indigo-600" />,
  project_update: <Bell className="h-4 w-4 text-blue-600" />,
  alert: <AlertCircle className="h-4 w-4 text-red-600" />,
}

export function NotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete,
  onClearAll,
  className,
}: NotificationCenterProps) {
  const [filter, setFilter] = useState<"all" | "unread" | "mentions">("all")
  const [isOpen, setIsOpen] = useState(false)

  const unreadCount = notifications.filter((n) => !n.read).length

  // Filter notifications
  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "unread") return !notification.read
    if (filter === "mentions") return notification.type === "mention"
    return true
  })

  // Group notifications by date
  const groupedNotifications = groupNotificationsByDate(filteredNotifications)

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-[400px] p-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <h3 className="font-semibold">Notifications</h3>
            {unreadCount > 0 && (
              <Badge variant="secondary">{unreadCount}</Badge>
            )}
          </div>

          <div className="flex items-center gap-1">
            {/* Filter dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Filter className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setFilter("all")}>
                  All Notifications
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilter("unread")}>
                  Unread Only
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilter("mentions")}>
                  Mentions
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Settings */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Settings className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onMarkAllAsRead} disabled={unreadCount === 0}>
                  <CheckCheck className="h-4 w-4 mr-2" />
                  Mark all as read
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onClearAll} className="text-red-600">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear all
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Notifications list */}
        <ScrollArea className="h-[500px]">
          {filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Bell className="h-12 w-12 text-muted-foreground/50 mb-3" />
              <p className="text-sm font-medium text-muted-foreground">
                {filter === "unread" 
                  ? "No unread notifications"
                  : filter === "mentions"
                  ? "No mentions"
                  : "No notifications yet"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                You're all caught up!
              </p>
            </div>
          ) : (
            <div className="divide-y">
              {Object.entries(groupedNotifications).map(([date, items]) => (
                <div key={date}>
                  <div className="px-4 py-2 bg-muted/50">
                    <p className="text-xs font-medium text-muted-foreground">{date}</p>
                  </div>
                  {items.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onMarkAsRead={onMarkAsRead}
                      onDelete={onDelete}
                    />
                  ))}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {/* Footer */}
        {filteredNotifications.length > 0 && (
          <div className="p-3 border-t">
            <Button
              variant="ghost"
              size="sm"
              className="w-full"
              onClick={() => {
                setIsOpen(false)
                // Navigate to full notifications page
                window.location.href = "/notifications"
              }}
            >
              View all notifications
            </Button>
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function NotificationItem({
  notification,
  onMarkAsRead,
  onDelete,
}: {
  notification: Notification
  onMarkAsRead: (id: string) => void
  onDelete: (id: string) => void
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn(
        "flex gap-3 p-4 hover:bg-accent/50 transition-colors cursor-pointer relative group",
        !notification.read && "bg-blue-500/5"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        if (!notification.read) {
          onMarkAsRead(notification.id)
        }
        if (notification.actionUrl) {
          window.location.href = notification.actionUrl
        }
      }}
    >
      {/* Unread indicator */}
      {!notification.read && (
        <div className="absolute left-2 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-blue-600" />
      )}

      {/* Icon */}
      <div className={cn(
        "flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center",
        notification.priority === "high" ? "bg-red-500/10" :
        notification.priority === "medium" ? "bg-orange-500/10" :
        "bg-primary/10"
      )}>
        {notificationIcons[notification.type]}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <p className="text-sm font-medium line-clamp-1">
              {notification.title}
            </p>
            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
              {notification.message}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
            </p>
          </div>

          {/* Actions */}
          {isHovered && (
            <div className="flex items-center gap-1">
              {!notification.read && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.stopPropagation()
                    onMarkAsRead(notification.id)
                  }}
                >
                  <Check className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-red-600 hover:text-red-700"
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(notification.id)
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Group notifications by relative date
 */
function groupNotificationsByDate(
  notifications: Notification[]
): Record<string, Notification[]> {
  const grouped: Record<string, Notification[]> = {}

  notifications.forEach((notification) => {
    const date = getRelativeDate(notification.timestamp)
    if (!grouped[date]) {
      grouped[date] = []
    }
    grouped[date].push(notification)
  })

  return grouped
}

/**
 * Get relative date label
 */
function getRelativeDate(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return "Today"
  if (days === 1) return "Yesterday"
  if (days < 7) return "This Week"
  if (days < 30) return "This Month"
  return "Older"
}

/**
 * Generate mock notifications for testing
 */
export function generateMockNotifications(count: number = 10): Notification[] {
  const types: NotificationType[] = [
    "comment",
    "mention",
    "assignment",
    "status_change",
    "deadline",
    "member_added",
    "file_upload",
    "project_update",
    "alert",
  ]

  const notifications: Notification[] = []

  for (let i = 0; i < count; i++) {
    const type = types[Math.floor(Math.random() * types.length)]
    const hoursAgo = Math.floor(Math.random() * 72)

    notifications.push({
      id: `notif-${i}`,
      type,
      title: getNotificationTitle(type),
      message: getNotificationMessage(type),
      timestamp: new Date(Date.now() - hoursAgo * 60 * 60 * 1000),
      read: Math.random() > 0.5,
      priority: Math.random() > 0.7 ? "high" : "medium",
    })
  }

  return notifications.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
}

function getNotificationTitle(type: NotificationType): string {
  const titles: Record<NotificationType, string> = {
    comment: "New comment on your task",
    mention: "You were mentioned",
    assignment: "New task assigned to you",
    status_change: "Task status updated",
    deadline: "Upcoming deadline",
    member_added: "New team member added",
    file_upload: "New file uploaded",
    project_update: "Project updated",
    alert: "Action required",
  }
  return titles[type]
}

function getNotificationMessage(type: NotificationType): string {
  const messages: Record<NotificationType, string> = {
    comment: "Sarah Chen commented on 'Design new landing page'",
    mention: "@you mentioned in a comment on 'Backend API integration'",
    assignment: "John Doe assigned you to 'Fix login bug'",
    status_change: "'Database migration' moved to In Progress",
    deadline: "'User testing session' is due in 2 hours",
    member_added: "Alex Kim joined the Engineering team",
    file_upload: "Maria Garcia uploaded design-mockups.fig",
    project_update: "E-commerce Platform Redesign progress updated to 75%",
    alert: "Budget threshold exceeded for Marketing Campaign",
  }
  return messages[type]
}
