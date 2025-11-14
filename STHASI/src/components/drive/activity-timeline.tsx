'use client';

import React from 'react';
import { ActivityLog } from '@/types/drive';
import { mockActivityLogs } from '@/lib/mock-drive-data';
import { Upload, Download, Trash2, Share2, Edit, FolderInput } from 'lucide-react';
import { formatRelativeTime } from '@/lib/drive-utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface ActivityTimelineProps {
  className?: string;
}

const activityIcons = {
  upload: Upload,
  download: Download,
  delete: Trash2,
  share: Share2,
  rename: Edit,
  move: FolderInput,
  edit: Edit,
};

const activityColors = {
  upload: 'text-green-500',
  download: 'text-blue-500',
  delete: 'text-red-500',
  share: 'text-purple-500',
  rename: 'text-yellow-500',
  move: 'text-orange-500',
  edit: 'text-cyan-500',
};

export function ActivityTimeline({ className }: ActivityTimelineProps) {
  const activities = mockActivityLogs;

  // Group activities by date
  const groupedActivities = React.useMemo(() => {
    const groups = new Map<string, ActivityLog[]>();
    
    activities.forEach(activity => {
      const date = new Date(activity.timestamp);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      let key: string;
      if (date.toDateString() === today.toDateString()) {
        key = 'Today';
      } else if (date.toDateString() === yesterday.toDateString()) {
        key = 'Yesterday';
      } else {
        key = date.toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric',
          year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined 
        });
      }
      
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key)!.push(activity);
    });
    
    return Array.from(groups.entries());
  }, [activities]);

  return (
    <ScrollArea className={cn('h-full', className)}>
      <div className="p-6 space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-1">Activity Timeline</h3>
          <p className="text-sm text-muted-foreground">
            Recent file activity in your drive
          </p>
        </div>

        {groupedActivities.map(([date, activities]) => (
          <div key={date} className="space-y-3">
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              {date}
            </h4>
            
            <div className="space-y-3 relative before:absolute before:left-5 before:top-0 before:bottom-0 before:w-px before:bg-border">
              {activities.map((activity, index) => {
                const Icon = activityIcons[activity.type];
                const colorClass = activityColors[activity.type];
                const initials = activity.userName
                  .split(' ')
                  .map(n => n[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2);

                return (
                  <div key={activity.id} className="flex gap-3 relative">
                    {/* Avatar/Icon */}
                    <div className="relative z-10">
                      <Avatar className="h-10 w-10 border-2 border-background">
                        <AvatarFallback className="text-xs">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className={cn(
                        'absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-background flex items-center justify-center border border-border',
                        colorClass
                      )}>
                        <Icon className="h-3 w-3" />
                      </div>
                    </div>

                    {/* Activity Content */}
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm">
                            <span className="font-medium">{activity.userName}</span>
                            {' '}
                            <span className="text-muted-foreground">
                              {activity.type === 'upload' && 'uploaded'}
                              {activity.type === 'download' && 'downloaded'}
                              {activity.type === 'delete' && 'deleted'}
                              {activity.type === 'share' && 'shared'}
                              {activity.type === 'rename' && 'renamed'}
                              {activity.type === 'move' && 'moved'}
                              {activity.type === 'edit' && 'edited'}
                            </span>
                          </p>
                          <p className="text-sm font-medium truncate">
                            {activity.fileName}
                          </p>
                          {activity.details && (
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {activity.details}
                            </p>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {formatRelativeTime(activity.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {activities.length === 0 && (
          <div className="text-center py-12">
            <Upload className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No activity yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Your file activity will appear here
            </p>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
