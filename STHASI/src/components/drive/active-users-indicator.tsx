'use client';

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { Eye, Edit3 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ActiveUser {
  id: string;
  name: string;
  avatar?: string;
  color: string;
  status: 'viewing' | 'editing';
  lastActivity: Date;
}

interface ActiveUsersIndicatorProps {
  users: ActiveUser[];
  maxVisible?: number;
  className?: string;
}

// Mock active users
export const mockActiveUsers: ActiveUser[] = [
  {
    id: 'user1',
    name: 'Sarah Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    color: '#3B82F6',
    status: 'editing',
    lastActivity: new Date(Date.now() - 30 * 1000), // 30 seconds ago
  },
  {
    id: 'user2',
    name: 'John Davis',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    color: '#10B981',
    status: 'viewing',
    lastActivity: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
  },
  {
    id: 'user3',
    name: 'Mike Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    color: '#F59E0B',
    status: 'viewing',
    lastActivity: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
  },
  {
    id: 'user4',
    name: 'Emily Rodriguez',
    color: '#8B5CF6',
    status: 'editing',
    lastActivity: new Date(Date.now() - 1 * 60 * 1000), // 1 minute ago
  },
];

export function ActiveUsersIndicator({
  users,
  maxVisible = 5,
  className,
}: ActiveUsersIndicatorProps) {
  const visibleUsers = users.slice(0, maxVisible);
  const remainingCount = Math.max(0, users.length - maxVisible);

  if (users.length === 0) {
    return null;
  }

  const editingCount = users.filter(u => u.status === 'editing').length;
  const viewingCount = users.filter(u => u.status === 'viewing').length;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {/* User Avatars */}
      <TooltipProvider>
        <div className="flex -space-x-2">
          {visibleUsers.map(user => (
            <Tooltip key={user.id}>
              <TooltipTrigger asChild>
                <div className="relative">
                  <Avatar
                    className="h-8 w-8 border-2 border-background cursor-pointer hover:z-10 transition-transform hover:scale-110"
                    style={{ borderColor: user.color }}
                  >
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback
                      className="text-xs"
                      style={{ backgroundColor: user.color + '20', color: user.color }}
                    >
                      {user.name
                        .split(' ')
                        .map(n => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  {/* Status Indicator */}
                  <div
                    className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background flex items-center justify-center"
                    style={{ backgroundColor: user.color }}
                  >
                    {user.status === 'editing' ? (
                      <Edit3 className="h-2 w-2 text-white" />
                    ) : (
                      <Eye className="h-2 w-2 text-white" />
                    )}
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <div className="space-y-1">
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {user.status === 'editing' ? 'Currently editing' : 'Viewing'}
                  </p>
                </div>
              </TooltipContent>
            </Tooltip>
          ))}

          {/* Overflow Indicator */}
          {remainingCount > 0 && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="h-8 w-8 rounded-full border-2 border-background bg-muted flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors">
                  <span className="text-xs font-semibold">+{remainingCount}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>{remainingCount} more user{remainingCount !== 1 ? 's' : ''}</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </TooltipProvider>

      {/* Status Summary */}
      <div className="flex gap-1.5">
        {editingCount > 0 && (
          <Badge variant="secondary" className="text-xs gap-1">
            <Edit3 className="h-3 w-3" />
            {editingCount} editing
          </Badge>
        )}
        {viewingCount > 0 && (
          <Badge variant="outline" className="text-xs gap-1">
            <Eye className="h-3 w-3" />
            {viewingCount} viewing
          </Badge>
        )}
      </div>
    </div>
  );
}
