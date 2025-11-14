'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import { Clock, Star } from 'lucide-react';
import { formatRelativeTime, getFileIcon, getFileTypeColor, formatFileSize } from '@/lib/drive-utils';
import { cn } from '@/lib/utils';

export function RecentFiles() {
  const { files } = useDrive();

  // Get recent files (last 7 days)
  const recentFiles = files
    .filter(file => {
      const daysSinceUpload = (Date.now() - file.uploadedAt.getTime()) / (1000 * 60 * 60 * 24);
      return daysSinceUpload <= 7;
    })
    .sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())
    .slice(0, 5);

  const starredFiles = files
    .filter(file => file.isStarred)
    .sort((a, b) => b.accessedAt.getTime() - a.accessedAt.getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Starred Files */}
      {starredFiles.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
            <h3 className="text-sm font-semibold">Starred</h3>
          </div>
          <div className="space-y-1">
            {starredFiles.map(file => {
              const Icon = getFileIcon(file.type);
              return (
                <div
                  key={file.id}
                  className="flex items-center gap-2 p-2 rounded-md hover:bg-accent cursor-pointer transition-colors group"
                >
                  <Icon className={cn('w-4 h-4', getFileTypeColor(file.type))} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Files */}
      {recentFiles.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4" />
            <h3 className="text-sm font-semibold">Recent</h3>
          </div>
          <div className="space-y-1">
            {recentFiles.map(file => {
              const Icon = getFileIcon(file.type);
              return (
                <div
                  key={file.id}
                  className="flex items-center gap-2 p-2 rounded-md hover:bg-accent cursor-pointer transition-colors group"
                >
                  <Icon className={cn('w-4 h-4', getFileTypeColor(file.type))} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatRelativeTime(file.uploadedAt)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {recentFiles.length === 0 && starredFiles.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p className="text-sm">No recent or starred files</p>
        </div>
      )}
    </div>
  );
}
