"use client"

import React, { useState } from "react"
import { MessageSquare, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CommentThread } from "./comment-thread"
import { MentionInput } from "./mention-input"
import type { Comment, TeamMember } from "@/types/projects"

interface CommentSystemProps {
  taskId?: string
  projectId: string
  comments: Comment[]
  teamMembers: TeamMember[]
  currentUserId: string
  onAddComment: (content: string, parentId?: string) => void
  onEditComment: (commentId: string, content: string) => void
  onDeleteComment: (commentId: string) => void
  onAddReaction: (commentId: string, emoji: string) => void
  onRemoveReaction: (commentId: string, emoji: string) => void
  className?: string
}

export function CommentSystem({
  taskId,
  projectId,
  comments,
  teamMembers,
  currentUserId,
  onAddComment,
  onEditComment,
  onDeleteComment,
  onAddReaction,
  onRemoveReaction,
  className = "",
}: CommentSystemProps) {
  const [newComment, setNewComment] = useState("")

  const handleSubmitComment = () => {
    if (!newComment.trim()) return
    onAddComment(newComment)
    setNewComment("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      handleSubmitComment()
    }
  }

  // Filter comments for this task/project
  const relevantComments = taskId
    ? comments.filter((c) => c.taskId === taskId)
    : comments.filter((c) => c.projectId === projectId && !c.taskId)

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-muted-foreground" />
          <h3 className="font-semibold">
            Comments
            {relevantComments.length > 0 && (
              <span className="ml-2 text-sm text-muted-foreground">
                ({relevantComments.length})
              </span>
            )}
          </h3>
        </div>
      </div>

      {/* New Comment Input */}
      <Card className="p-4">
        <div className="space-y-3">
          <MentionInput
            value={newComment}
            onChange={setNewComment}
            teamMembers={teamMembers}
            placeholder="Add a comment... (use @ to mention team members)"
            rows={3}
          />
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              Use @ to mention team members
            </p>
            <Button
              size="sm"
              onClick={handleSubmitComment}
              disabled={!newComment.trim()}
            >
              <Send className="w-4 h-4 mr-2" />
              Comment
            </Button>
          </div>
        </div>
      </Card>

      {/* Comments Thread */}
      {relevantComments.length > 0 ? (
        <ScrollArea className="max-h-[500px] pr-4">
          <CommentThread
            comments={relevantComments}
            teamMembers={teamMembers}
            currentUserId={currentUserId}
            onAddComment={onAddComment}
            onEditComment={onEditComment}
            onDeleteComment={onDeleteComment}
            onAddReaction={onAddReaction}
          />
        </ScrollArea>
      ) : (
        <div className="text-center py-8 text-muted-foreground border rounded-lg">
          <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No comments yet</p>
          <p className="text-xs mt-1">Be the first to share your thoughts</p>
        </div>
      )}
    </div>
  )
}
