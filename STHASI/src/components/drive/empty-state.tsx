'use client';

import React from 'react';
import { FileIcon, FolderIcon, StarIcon, SearchX, UploadCloud, FolderPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type EmptyStateType = 
  | 'empty-folder'
  | 'no-search-results'
  | 'no-starred'
  | 'no-shared'
  | 'no-recent';

interface EmptyStateProps {
  type: EmptyStateType;
  searchQuery?: string;
  onUpload?: () => void;
  onCreateFolder?: () => void;
  onClearSearch?: () => void;
  className?: string;
}

const emptyStateConfig = {
  'empty-folder': {
    icon: FolderIcon,
    title: 'This folder is empty',
    description: 'Drag files here to upload, or use the buttons below',
    actions: [
      { label: 'Upload Files', icon: UploadCloud, action: 'upload' as const },
      { label: 'Create Folder', icon: FolderPlus, action: 'createFolder' as const },
    ],
    tip: '💡 Tip: You can also press Ctrl+U to upload files',
  },
  'no-search-results': {
    icon: SearchX,
    title: 'No results found',
    description: 'Try adjusting your search or filters',
    actions: [
      { label: 'Clear Search', icon: SearchX, action: 'clearSearch' as const },
    ],
    tip: null,
  },
  'no-starred': {
    icon: StarIcon,
    title: 'No starred files yet',
    description: 'Star important files to find them quickly later',
    actions: [],
    tip: '⭐ Tip: Click the star icon on any file to add it here',
  },
  'no-shared': {
    icon: FileIcon,
    title: 'No shared files',
    description: 'Files you share with others will appear here',
    actions: [],
    tip: '🔗 Tip: Share files by clicking the share icon in file actions',
  },
  'no-recent': {
    icon: FileIcon,
    title: 'No recent files',
    description: 'Files you\'ve accessed in the last 7 days will appear here',
    actions: [],
    tip: null,
  },
};

export function EmptyState({
  type,
  searchQuery,
  onUpload,
  onCreateFolder,
  onClearSearch,
  className,
}: EmptyStateProps) {
  const config = emptyStateConfig[type];
  const Icon = config.icon;

  const handleAction = (action: 'upload' | 'createFolder' | 'clearSearch') => {
    if (action === 'upload') onUpload?.();
    if (action === 'createFolder') onCreateFolder?.();
    if (action === 'clearSearch') onClearSearch?.();
  };

  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      {/* Icon */}
      <div className="mb-6 relative">
        <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
        <div className="relative bg-muted rounded-full p-6">
          <Icon className="w-12 h-12 text-muted-foreground" />
        </div>
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold mb-2">{config.title}</h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-6 max-w-sm">
        {type === 'no-search-results' && searchQuery
          ? `No files match "${searchQuery}"`
          : config.description}
      </p>

      {/* Action Buttons */}
      {config.actions.length > 0 && (
        <div className="flex gap-3 mb-6">
          {config.actions.map((actionConfig) => {
            const ActionIcon = actionConfig.icon;
            return (
              <Button
                key={actionConfig.action}
                onClick={() => handleAction(actionConfig.action)}
                size="lg"
                className="gap-2"
              >
                <ActionIcon className="w-4 h-4" />
                {actionConfig.label}
              </Button>
            );
          })}
        </div>
      )}

      {/* Tip */}
      {config.tip && (
        <div className="mt-4 px-4 py-3 bg-accent/50 rounded-lg border border-border max-w-md">
          <p className="text-xs text-muted-foreground">{config.tip}</p>
        </div>
      )}
    </div>
  );
}
