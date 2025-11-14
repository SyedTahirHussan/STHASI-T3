'use client';

import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, MoreHorizontal, Reply, Edit, Trash2 } from 'lucide-react';
import { formatRelativeTime } from '@/lib/drive-utils';
import { cn } from '@/lib/utils';
import { MentionInput } from './mention-input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import type { Comment } from './file-comments-panel';
import { mockUsers } from './file-comments-panel';

interface CommentThreadProps {
  comment: Comment;
  onResolve?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isReply?: boolean;
}

export function CommentThread({
  comment,
  onResolve,
  onEdit,
  onDelete,
  isReply = false,
}: CommentThreadProps) {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [replies, setReplies] = useState(comment.replies || []);

  const handleAddReply = () => {
    if (!replyContent.trim()) return;

    const newReply: Comment = {
      id: `${comment.id}-${Date.now()}`,
      userId: 'current-user',
      userName: 'You',
      content: replyContent,
      createdAt: new Date(),
      isResolved: false,
      mentions: [],
      replies: [],
    };

    setReplies([...replies, newReply]);
    setReplyContent('');
    setShowReplyInput(false);
    toast.success('Reply added');
  };

  // Render comment content with highlighted mentions
  const renderContent = (content: string) => {
    const parts = content.split(/(@\w+\s\w+)/g);
    return parts.map((part, index) => {
      if (part.startsWith('@')) {
        return (
          <span key={index} className="text-primary font-medium">
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className={cn('space-y-3', isReply && 'ml-8 pl-4 border-l-2')}>
      {/* Comment */}
      <div
        className={cn(
          'rounded-lg border p-3 space-y-2',
          comment.isResolved && 'bg-muted/50 opacity-75'
        )}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 flex-1 min-w-0">
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarImage src={comment.userAvatar} />
              <AvatarFallback>{comment.userName[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-sm">{comment.userName}</span>
                <span className="text-xs text-muted-foreground">
                  {formatRelativeTime(comment.createdAt)}
                </span>
                {comment.updatedAt && (
                  <Badge variant="outline" className="text-xs">
                    Edited
                  </Badge>
                )}
                {comment.isResolved && (
                  <Badge variant="secondary" className="text-xs">
                    <Check className="h-3 w-3 mr-1" />
                    Resolved
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Actions Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {!isReply && onResolve && (
                <DropdownMenuItem onClick={onResolve}>
                  <Check className="mr-2 h-4 w-4" />
                  {comment.isResolved ? 'Unresolve' : 'Resolve'}
                </DropdownMenuItem>
              )}
              {onEdit && (
                <DropdownMenuItem onClick={onEdit}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
              )}
              {onDelete && (
                <DropdownMenuItem onClick={onDelete} className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Content */}
        <div className="text-sm pl-10">{renderContent(comment.content)}</div>

        {/* Reply Button */}
        {!isReply && !comment.isResolved && (
          <div className="pl-10">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs"
              onClick={() => setShowReplyInput(!showReplyInput)}
            >
              <Reply className="h-3 w-3 mr-1" />
              Reply
            </Button>
          </div>
        )}
      </div>

      {/* Reply Input */}
      {showReplyInput && (
        <div className="ml-10 space-y-2">
          <MentionInput
            value={replyContent}
            onChange={setReplyContent}
            placeholder="Write a reply..."
            users={mockUsers}
            className="text-sm"
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowReplyInput(false);
                setReplyContent('');
              }}
            >
              Cancel
            </Button>
            <Button size="sm" onClick={handleAddReply} disabled={!replyContent.trim()}>
              Reply
            </Button>
          </div>
        </div>
      )}

      {/* Nested Replies */}
      {replies.length > 0 && (
        <div className="space-y-3">
          {replies.map(reply => (
            <CommentThread key={reply.id} comment={reply} isReply />
          ))}
        </div>
      )}
    </div>
  );
}
