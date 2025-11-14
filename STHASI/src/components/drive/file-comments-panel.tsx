'use client';

import React, { useState } from 'react';
import { DriveFile } from '@/types/drive';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Check, MoreHorizontal, Reply, Edit, Trash2 } from 'lucide-react';
import { formatRelativeTime } from '@/lib/drive-utils';
import { cn } from '@/lib/utils';
import { CommentThread } from './comment-thread';
import { MentionInput } from './mention-input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
  isResolved: boolean;
  replies: Comment[];
  mentions: string[];
}

interface FileCommentsPanelProps {
  file: DriveFile;
  className?: string;
}

// Mock comments data
const mockComments: Comment[] = [
  {
    id: '1',
    userId: 'user1',
    userName: 'Sarah Chen',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    content: 'Can you review the latest changes to the design section? @John Davis',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    isResolved: false,
    mentions: ['John Davis'],
    replies: [
      {
        id: '1-1',
        userId: 'user2',
        userName: 'John Davis',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
        content: 'Looks good! Just one minor suggestion about the color palette.',
        createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
        isResolved: false,
        mentions: [],
        replies: [],
      },
    ],
  },
  {
    id: '2',
    userId: 'user3',
    userName: 'Mike Johnson',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    content: 'The budget calculations on page 3 need to be updated before the meeting.',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    isResolved: true,
    mentions: [],
    replies: [],
  },
  {
    id: '3',
    userId: 'user4',
    userName: 'Emily Rodriguez',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    content: 'Great work on the Q4 analysis! @Sarah Chen @John Davis',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    isResolved: false,
    mentions: ['Sarah Chen', 'John Davis'],
    replies: [
      {
        id: '3-1',
        userId: 'user1',
        userName: 'Sarah Chen',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        content: 'Thanks Emily! Let me know if you need any clarifications.',
        createdAt: new Date(Date.now() - 23 * 60 * 60 * 1000),
        isResolved: false,
        mentions: [],
        replies: [],
      },
    ],
  },
];

// Mock users for mentions
export const mockUsers = [
  { id: 'user1', name: 'Sarah Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 'user2', name: 'John Davis', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
  { id: 'user3', name: 'Mike Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' },
  { id: 'user4', name: 'Emily Rodriguez', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
  { id: 'user5', name: 'David Kim', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
];

export function FileCommentsPanel({ file, className }: FileCommentsPanelProps) {
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [newComment, setNewComment] = useState('');
  const [showResolved, setShowResolved] = useState(false);

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    // Extract mentions from content
    const mentionRegex = /@(\w+\s\w+)/g;
    const mentions = [...newComment.matchAll(mentionRegex)].map(match => match[1]);

    const comment: Comment = {
      id: Date.now().toString(),
      userId: 'current-user',
      userName: 'You',
      content: newComment,
      createdAt: new Date(),
      isResolved: false,
      mentions,
      replies: [],
    };

    setComments([comment, ...comments]);
    setNewComment('');
    toast.success('Comment added');
  };

  const handleResolveComment = (commentId: string) => {
    setComments(prevComments =>
      prevComments.map(comment =>
        comment.id === commentId
          ? { ...comment, isResolved: !comment.isResolved }
          : comment
      )
    );
    toast.success('Comment resolved');
  };

  const handleDeleteComment = (commentId: string) => {
    setComments(prevComments =>
      prevComments.filter(comment => comment.id !== commentId)
    );
    toast.success('Comment deleted');
  };

  const handleEditComment = (commentId: string) => {
    toast.info('Edit comment', {
      description: 'Edit functionality will be implemented',
    });
  };

  const activeComments = showResolved
    ? comments
    : comments.filter(c => !c.isResolved);

  const unresolvedCount = comments.filter(c => !c.isResolved).length;
  const resolvedCount = comments.filter(c => c.isResolved).length;

  return (
    <div className={cn('flex flex-col h-full', className)}>
      {/* Header */}
      <div className="p-4 border-b space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            <h3 className="font-semibold">Comments</h3>
            <Badge variant="secondary">{comments.length}</Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowResolved(!showResolved)}
          >
            {showResolved ? 'Hide' : 'Show'} Resolved ({resolvedCount})
          </Button>
        </div>

        {/* Stats */}
        <div className="flex gap-4 text-sm text-muted-foreground">
          <span>{unresolvedCount} unresolved</span>
          <span>•</span>
          <span>{resolvedCount} resolved</span>
        </div>
      </div>

      {/* Comments List */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {activeComments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">
                {showResolved
                  ? 'No resolved comments'
                  : 'No comments yet. Start a conversation!'}
              </p>
            </div>
          ) : (
            activeComments.map(comment => (
              <CommentThread
                key={comment.id}
                comment={comment}
                onResolve={() => handleResolveComment(comment.id)}
                onEdit={() => handleEditComment(comment.id)}
                onDelete={() => handleDeleteComment(comment.id)}
              />
            ))
          )}
        </div>
      </ScrollArea>

      {/* New Comment Input */}
      <div className="p-4 border-t">
        <div className="space-y-2">
          <MentionInput
            value={newComment}
            onChange={setNewComment}
            placeholder="Add a comment... Use @ to mention someone"
            users={mockUsers}
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setNewComment('')}
              disabled={!newComment.trim()}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleAddComment}
              disabled={!newComment.trim()}
            >
              Comment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
