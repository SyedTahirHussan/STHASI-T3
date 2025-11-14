"use client"

import React, { useState } from "react"
import { MoreVertical, Reply, Edit2, Trash2, Heart, ThumbsUp, Star, Smile } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { MentionInput } from "./mention-input"
import { Badge } from "@/components/ui/badge"
import type { Comment, TeamMember, Reaction } from "@/types/projects"

interface CommentThreadProps {
  comments: Comment[]
  teamMembers: TeamMember[]
  currentUserId: string
  onAddComment?: (content: string, parentId?: string) => void
  onEditComment?: (commentId: string, content: string) => void
  onDeleteComment?: (commentId: string) => void
  onAddReaction?: (commentId: string, emoji: string) => void
  className?: string
}

const REACTION_EMOJIS = ["👍", "❤️", "😄", "🎉", "🚀", "👀", "🔥", "✅"]

export function CommentThread({
  comments,
  teamMembers,
  currentUserId,
  onAddComment,
  onEditComment,
  onDeleteComment,
  onAddReaction,
  className = "",
}: CommentThreadProps) {
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [editing, setEditing] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState("")
  const [editContent, setEditContent] = useState("")

  // Group comments by parent
  const rootComments = comments.filter((c) => !c.parentId)
  const getReplies = (parentId: string) =>
    comments.filter((c) => c.parentId === parentId)

  const getAuthor = (authorId: string) =>
    teamMembers.find((m) => m.id === authorId)

  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return date.toLocaleDateString()
  }

  const handleReply = (parentId: string) => {
    if (!replyContent.trim()) return
    onAddComment?.(replyContent, parentId)
    setReplyContent("")
    setReplyingTo(null)
  }

  const handleEdit = (commentId: string) => {
    if (!editContent.trim()) return
    onEditComment?.(commentId, editContent)
    setEditContent("")
    setEditing(null)
  }

  const renderComment = (comment: Comment, depth = 0) => {
    const author = getAuthor(comment.authorId)
    const isEditing = editing === comment.id
    const isReplying = replyingTo === comment.id
    const replies = getReplies(comment.id)
    const canEdit = comment.authorId === currentUserId

    // Group reactions by emoji
    const groupedReactions: Record<string, { count: number; userIds: string[] }> = {}
    comment.reactions?.forEach((reaction) => {
      if (!groupedReactions[reaction.emoji]) {
        groupedReactions[reaction.emoji] = { count: 0, userIds: [] }
      }
      groupedReactions[reaction.emoji].count++
      groupedReactions[reaction.emoji].userIds.push(reaction.userId)
    })

    return (
      <div key={comment.id} className={depth > 0 ? "ml-8 mt-3" : "mb-4"}>
        <div className="flex gap-3">
          <Avatar className="w-8 h-8 flex-shrink-0">
            <AvatarImage src={author?.avatar} alt={author?.name} />
            <AvatarFallback className="text-xs">
              {author?.name
                .split(" ")
                .map((n) => n[0])
                .join("") || "?"}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="bg-secondary/50 rounded-lg p-3">
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm">
                      {author?.name || "Unknown"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(comment.createdAt)}
                    </span>
                    {comment.updatedAt && (
                      <Badge variant="outline" className="text-xs">
                        Edited
                      </Badge>
                    )}
                  </div>
                  {author?.role && (
                    <div className="text-xs text-muted-foreground">
                      {author.role}
                    </div>
                  )}
                </div>

                {canEdit && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <MoreVertical className="w-3 h-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          setEditing(comment.id)
                          setEditContent(comment.content)
                        }}
                      >
                        <Edit2 className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDeleteComment?.(comment.id)}
                        className="text-destructive"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>

              {isEditing ? (
                <div className="space-y-2">
                  <MentionInput
                    value={editContent}
                    onChange={setEditContent}
                    teamMembers={teamMembers}
                    rows={2}
                    placeholder="Edit your comment..."
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleEdit(comment.id)}>
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditing(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-sm whitespace-pre-wrap break-words">
                  {comment.content}
                </div>
              )}
            </div>

            {/* Reactions and Actions */}
            <div className="flex items-center gap-2 mt-2">
              {/* Reaction Badges */}
              {Object.entries(groupedReactions).map(([emoji, { count, userIds }]) => {
                const hasReacted = userIds.includes(currentUserId)
                return (
                  <button
                    key={emoji}
                    onClick={() => onAddReaction?.(comment.id, emoji)}
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border transition-colors ${
                      hasReacted
                        ? "bg-primary/10 border-primary"
                        : "bg-secondary border-border hover:border-primary/50"
                    }`}
                  >
                    <span>{emoji}</span>
                    <span className="font-medium">{count}</span>
                  </button>
                )
              })}

              {/* Add Reaction */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-6 px-2">
                    <Smile className="w-3 h-3 mr-1" />
                    <span className="text-xs">React</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-2">
                  <div className="flex gap-1">
                    {REACTION_EMOJIS.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => onAddReaction?.(comment.id, emoji)}
                        className="w-8 h-8 rounded hover:bg-accent flex items-center justify-center text-lg transition-colors"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>

              {/* Reply Button */}
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2"
                onClick={() => setReplyingTo(comment.id)}
              >
                <Reply className="w-3 h-3 mr-1" />
                <span className="text-xs">Reply</span>
              </Button>
            </div>

            {/* Reply Input */}
            {isReplying && (
              <div className="mt-3 space-y-2">
                <MentionInput
                  value={replyContent}
                  onChange={setReplyContent}
                  teamMembers={teamMembers}
                  rows={2}
                  placeholder={`Reply to ${author?.name}...`}
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleReply(comment.id)}>
                    Reply
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setReplyingTo(null)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {/* Nested Replies */}
            {replies.length > 0 && (
              <div className="mt-3">
                {replies.map((reply) => renderComment(reply, depth + 1))}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {rootComments.map((comment) => renderComment(comment))}
      {rootComments.length === 0 && (
        <div className="text-center py-8 text-muted-foreground text-sm">
          No comments yet. Be the first to comment!
        </div>
      )}
    </div>
  )
}
