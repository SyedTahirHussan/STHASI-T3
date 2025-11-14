'use client';

import React from 'react';
import { DriveFile, Folder } from '@/types/drive';
import { useDrive } from '@/contexts/drive-context';
import { SwipeableFileCard } from './swipeable-file-card';
import { Star, FolderIcon } from 'lucide-react';
import { formatFileSize, formatRelativeTime, getFileIcon } from '@/lib/drive-utils';
import { EmptyState } from './empty-state';
import { cn } from '@/lib/utils';

interface MobileFileGridProps {
  files: DriveFile[];
  folders?: Folder[];
  onPreview?: (file: DriveFile) => void;
  onShare?: (file: DriveFile) => void;
  onRename?: (file: DriveFile) => void;
  onMove?: (file: DriveFile) => void;
  onUpload?: () => void;
  onCreateFolder?: () => void;
}

export function MobileFileGrid({
  files,
  folders = [],
  onPreview,
  onShare,
  onRename,
  onMove,
  onUpload,
  onCreateFolder,
}: MobileFileGridProps) {
  const { navigateToFolder, selectFile } = useDrive();

  const items = [
    ...folders.map(f => ({ type: 'folder' as const, data: f })),
    ...files.map(f => ({ type: 'file' as const, data: f })),
  ];

  if (items.length === 0) {
    return (
      <EmptyState
        type="empty-folder"
        onUpload={onUpload}
        onCreateFolder={onCreateFolder}
      />
    );
  }

  return (
    <div className="divide-y">
      {items.map(item => {
        if (item.type === 'folder') {
          const folder = item.data;
          
          return (
            <div
              key={`folder-${folder.id}`}
              className="flex items-center gap-3 p-4 active:bg-accent transition-colors"
              onClick={() => navigateToFolder(folder.id)}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center">
                <FolderIcon className="w-6 h-6 text-blue-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-base truncate">{folder.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {folder.fileCount} {folder.fileCount === 1 ? 'item' : 'items'} •{' '}
                  {formatRelativeTime(folder.modifiedAt)}
                </p>
              </div>
            </div>
          );
        }

        // File rendering with swipe actions
        const file = item.data;
        const Icon = getFileIcon(file.type);

        return (
          <SwipeableFileCard
            key={file.id}
            file={file}
            onPreview={() => onPreview?.(file)}
            onShare={() => onShare?.(file)}
            onDelete={() => {}}
          >
            <div className="flex items-center gap-3 p-4">
              <div
                className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/50 flex items-center justify-center"
                onClick={() => selectFile(file.id)}
              >
                {file.thumbnailUrl ? (
                  <img
                    src={file.thumbnailUrl}
                    alt={file.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <Icon className="w-6 h-6" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  {file.isStarred && (
                    <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500 flex-shrink-0" />
                  )}
                  <h3 className="font-medium text-base truncate">{file.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(file.size)} • {formatRelativeTime(file.modifiedAt)}
                </p>
              </div>
            </div>
          </SwipeableFileCard>
        );
      })}
    </div>
  );
}
