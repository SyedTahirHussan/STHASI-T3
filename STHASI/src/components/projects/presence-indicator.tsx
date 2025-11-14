"use client"

import React, { useState, useEffect } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Eye, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import type { TeamMember } from "@/types/projects"

interface PresenceUser {
  userId: string
  name: string
  avatar?: string
  location: {
    projectId?: string
    taskId?: string
  }
  lastSeen: Date
  color?: string // For cursor color
}

interface PresenceIndicatorProps {
  projectId?: string
  taskId?: string
  teamMembers: TeamMember[]
  currentUserId: string
  maxAvatars?: number
  showCount?: boolean
  className?: string
}

export function PresenceIndicator({
  projectId,
  taskId,
  teamMembers,
  currentUserId,
  maxAvatars = 3,
  showCount = true,
  className,
}: PresenceIndicatorProps) {
  const [activeUsers, setActiveUsers] = useState<PresenceUser[]>([])

  // Mock active users for now - will be replaced with WebSocket data
  useEffect(() => {
    // Simulate some active users (in production, this comes from WebSocket)
    const mockActiveUsers: PresenceUser[] = teamMembers
      .filter((m) => m.id !== currentUserId)
      .slice(0, 2)
      .map((member) => ({
        userId: member.id,
        name: member.name,
        avatar: member.avatar,
        location: { projectId, taskId },
        lastSeen: new Date(),
        color: generateUserColor(member.id),
      }))

    setActiveUsers(mockActiveUsers)
  }, [projectId, taskId, teamMembers, currentUserId])

  // Filter users in current location
  const usersInLocation = activeUsers.filter((user) => {
    if (taskId) {
      return user.location.taskId === taskId
    }
    if (projectId) {
      return user.location.projectId === projectId && !user.location.taskId
    }
    return false
  })

  if (usersInLocation.length === 0) {
    return null
  }

  const visibleUsers = usersInLocation.slice(0, maxAvatars)
  const remainingCount = usersInLocation.length - maxAvatars

  return (
    <TooltipProvider>
      <div className={cn("flex items-center gap-2", className)}>
        {/* Eye icon */}
        <Eye className="h-4 w-4 text-muted-foreground" />

        {/* User avatars */}
        <div className="flex -space-x-2">
          {visibleUsers.map((user) => (
            <Tooltip key={user.userId}>
              <TooltipTrigger asChild>
                <div className="relative">
                  <Avatar className="h-7 w-7 border-2 border-background ring-2 ring-primary/20">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="text-xs">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  {/* Online indicator */}
                  <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-green-500 border border-background" />
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">Currently viewing</p>
              </TooltipContent>
            </Tooltip>
          ))}

          {/* Remaining count */}
          {remainingCount > 0 && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center justify-center h-7 w-7 rounded-full bg-muted border-2 border-background text-xs font-medium">
                  +{remainingCount}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs">
                  {remainingCount} more {remainingCount === 1 ? "person" : "people"} viewing
                </p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>

        {/* Count badge */}
        {showCount && (
          <Badge variant="secondary" className="text-xs">
            <Users className="h-3 w-3 mr-1" />
            {usersInLocation.length}
          </Badge>
        )}
      </div>
    </TooltipProvider>
  )
}

/**
 * Get user initials from name
 */
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Generate a consistent color for a user ID
 */
function generateUserColor(userId: string): string {
  const colors = [
    "#EF4444", // red
    "#F59E0B", // amber
    "#10B981", // green
    "#3B82F6", // blue
    "#8B5CF6", // violet
    "#EC4899", // pink
    "#14B8A6", // teal
    "#F97316", // orange
  ]

  // Simple hash function to get consistent color
  let hash = 0
  for (let i = 0; i < userId.length; i++) {
    hash = userId.charCodeAt(i) + ((hash << 5) - hash)
  }

  return colors[Math.abs(hash) % colors.length]
}

/**
 * Compact version for smaller spaces
 */
export function PresenceIndicatorCompact({
  count,
  className,
}: {
  count: number
  className?: string
}) {
  if (count === 0) return null

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant="secondary" className={cn("text-xs gap-1", className)}>
            <Eye className="h-3 w-3" />
            {count}
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          <p className="text-xs">
            {count} {count === 1 ? "person" : "people"} viewing
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
