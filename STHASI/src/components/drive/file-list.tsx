'use client';

import React from 'react';
import { DriveFile } from '@/types/drive';
import { useDrive } from '@/contexts/drive-context';
import { FileActions } from './file-actions';
import { Star, FileIcon } from 'lucide-react';
import {
  formatFileSize,
  formatDate,
  getFileIcon,
  getFileTypeColor,
} from '@/lib/drive-utils';
import { cn } from '@/lib/utils';

interface FileListProps {
  files: DriveFile[];
  onPreview?: (file: DriveFile) => void;
  onShare?: (file: DriveFile) => void;
  onRename?: (file: DriveFile) => void;
  onMove?: (file: DriveFile) => void;
}

export function FileList({ files, onPreview, onShare, onRename, onMove }: FileListProps) {
  const { selectFile, selectedFiles } = useDrive();

  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <FileIcon className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-1">No files found</h3>
        <p className="text-sm text-muted-foreground">
          Upload files to get started
        </p>
      </div>
    );
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-muted/50 border-b text-xs font-medium text-muted-foreground">
        <div className="col-span-5">Name</div>
        <div className="col-span-2 hidden md:block">Size</div>
        <div className="col-span-2 hidden lg:block">Modified</div>
        <div className="col-span-2 hidden xl:block">Tags</div>
        <div className="col-span-1 text-right">Actions</div>
      </div>

      {/* File Rows */}
      <div className="divide-y">
        {files.map(file => {
          const Icon = getFileIcon(file.type);
          const isSelected = selectedFiles.includes(file.id);

          return (
            <div
              key={file.id}
              className={cn(
                'grid grid-cols-12 gap-4 px-4 py-3 hover:bg-accent/50 transition-colors cursor-pointer',
                isSelected && 'bg-accent'
              )}
              onClick={() => selectFile(file.id)}
            >
              {/* Name */}
              <div className="col-span-5 flex items-center gap-3 min-w-0">
                <div
                  className="w-8 h-8 rounded flex items-center justify-center bg-accent/50 flex-shrink-0"
                  onClick={e => {
                    e.stopPropagation();
                    onPreview?.(file);
                  }}
                >
                  {file.thumbnailUrl ? (
                    <img
                      src={file.thumbnailUrl}
                      alt={file.name}
                      className="w-full h-full object-cover rounded"
                    />
                  ) : (
                    <Icon className={cn('w-4 h-4', getFileTypeColor(file.type))} />
                  )}
                </div>
                
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    {file.isStarred && (
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500 flex-shrink-0" />
                    )}
                    <span
                      className="text-sm font-medium truncate"
                      title={file.name}
                    >
                      {file.name}
                    </span>
                  </div>
                  {file.description && (
                    <p className="text-xs text-muted-foreground truncate">
                      {file.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Size */}
              <div className="col-span-2 hidden md:flex items-center text-sm text-muted-foreground">
                {formatFileSize(file.size)}
              </div>

              {/* Modified */}
              <div className="col-span-2 hidden lg:flex items-center text-sm text-muted-foreground">
                {formatDate(file.modifiedAt)}
              </div>

              {/* Tags */}
              <div className="col-span-2 hidden xl:flex items-center gap-1">
                {file.tags.slice(0, 2).map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs"
                  >
                    {tag}
                  </span>
                ))}
                {file.tags.length > 2 && (
                  <span className="text-xs text-muted-foreground">
                    +{file.tags.length - 2}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div
                className="col-span-1 flex items-center justify-end"
                onClick={e => e.stopPropagation()}
              >
                <FileActions
                  file={file}
                  onPreview={() => onPreview?.(file)}
                  onShare={() => onShare?.(file)}
                  onRename={() => onRename?.(file)}
                  onMove={() => onMove?.(file)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
