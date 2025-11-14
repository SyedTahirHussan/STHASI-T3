'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { useDrive } from '@/contexts/drive-context';
import {
  Share2,
  Download,
  Trash2,
  FolderInput,
  X,
  Star,
  Copy,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SelectionToolbarProps {
  onShare: () => void;
  className?: string;
}

export function SelectionToolbar({ onShare, className }: SelectionToolbarProps) {
  const { selectedFiles, clearSelection, downloadFiles, deleteFiles, starFile, files } = useDrive();
  const hasSelection = selectedFiles.length > 0;

  const selectedFileObjects = files.filter(f => selectedFiles.includes(f.id));
  const allStarred = selectedFileObjects.every(f => f.isStarred);

  const handleDownload = async () => {
    await downloadFiles(selectedFiles);
  };

  const handleDelete = async () => {
    if (confirm(`Are you sure you want to delete ${selectedFiles.length} file(s)?`)) {
      await deleteFiles(selectedFiles);
    }
  };

  const handleToggleStar = async () => {
    for (const fileId of selectedFiles) {
      await starFile(fileId, !allStarred);
    }
  };

  if (!hasSelection) return null;

  return (
    <div
      className={cn(
        'fixed bottom-6 left-1/2 -translate-x-1/2 z-50',
        'bg-primary text-primary-foreground rounded-full shadow-lg',
        'flex items-center gap-2 px-6 py-3',
        'animate-in slide-in-from-bottom-4 duration-300',
        className
      )}
    >
      {/* Selection count */}
      <div className="flex items-center gap-2 pr-4 border-r border-primary-foreground/20">
        <span className="font-semibold">
          {selectedFiles.length} selected
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 hover:bg-primary-foreground/10 text-primary-foreground"
          onClick={clearSelection}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          className="h-9 hover:bg-primary-foreground/10 text-primary-foreground"
          onClick={onShare}
        >
          <Share2 className="h-4 w-4 mr-2" />
          Share
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="h-9 hover:bg-primary-foreground/10 text-primary-foreground"
          onClick={handleDownload}
        >
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="h-9 hover:bg-primary-foreground/10 text-primary-foreground"
          onClick={handleToggleStar}
        >
          <Star className={cn('h-4 w-4 mr-2', allStarred && 'fill-current')} />
          {allStarred ? 'Unstar' : 'Star'}
        </Button>

        <div className="w-px h-6 bg-primary-foreground/20 mx-1" />

        <Button
          variant="ghost"
          size="sm"
          className="h-9 hover:bg-destructive/90 text-primary-foreground"
          onClick={handleDelete}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete
        </Button>
      </div>
    </div>
  );
}
