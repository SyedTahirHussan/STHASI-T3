'use client';

import React from 'react';
import { DriveFile } from '@/types/drive';
import { useDrive } from '@/contexts/drive-context';
import { Eye, Info, Sparkles } from 'lucide-react';
import { formatRelativeTime, getFileIcon } from '@/lib/drive-utils';
import { cn } from '@/lib/utils';

interface SuggestedFilesProps {
  onFileClick?: (file: DriveFile) => void;
}

export function SuggestedFiles({ onFileClick }: SuggestedFilesProps) {
  const { files } = useDrive();

  // Get suggested files based on recent activity and starred status
  const suggestedFiles = React.useMemo(() => {
    const recentlyModified = [...files]
      .filter(f => !f.isStarred) // Exclude starred (shown in quick access)
      .sort((a, b) => new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime())
      .slice(0, 3);

    return recentlyModified;
  }, [files]);

  if (suggestedFiles.length === 0) {
    return null;
  }

  return (
    <div className="px-6 py-4 border-b bg-muted/5">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Suggested for you</h3>
        <Eye className="w-4 h-4 text-muted-foreground ml-auto" />
      </div>

      <p className="text-xs text-muted-foreground mb-4">
        As you use Drive, suggested items will automatically show up here.{' '}
        <a href="#" className="text-primary hover:underline">Learn more</a>
      </p>

      <div className="grid grid-cols-3 gap-3">
        {suggestedFiles.map(file => {
          const Icon = getFileIcon(file.type);
          return (
            <button
              key={file.id}
              onClick={() => onFileClick?.(file)}
              className="group relative flex flex-col items-center p-4 rounded-lg border bg-card hover:bg-accent/50 transition-all hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xs font-medium text-center line-clamp-1 w-full">
                {file.name}
              </span>
              <span className="text-[10px] text-muted-foreground">
                Modified {formatRelativeTime(file.modifiedAt)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
