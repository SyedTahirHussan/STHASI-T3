'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import {
  Download,
  Trash2,
  FolderInput,
  Share2,
  Tag,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function BatchOperations() {
  const { selectedFiles, files, deleteFiles, downloadFiles, clearSelection } = useDrive();

  const selectedFileObjects = files.filter(f => selectedFiles.includes(f.id));

  if (selectedFiles.length === 0) {
    return null;
  }

  const handleBatchDownload = async () => {
    await downloadFiles(selectedFiles);
  };

  const handleBatchDelete = async () => {
    if (confirm(`Are you sure you want to delete ${selectedFiles.length} file(s)?`)) {
      await deleteFiles(selectedFiles);
    }
  };

  const handleBatchMove = () => {
    // In a real app, open a folder selection dialog
    console.log('Move files:', selectedFiles);
  };

  const handleBatchShare = () => {
    // In a real app, open share dialog
    console.log('Share files:', selectedFiles);
  };

  const handleBatchTag = () => {
    // In a real app, open tag dialog
    console.log('Tag files:', selectedFiles);
  };

  return (
    <div className="sticky top-0 z-10 bg-primary text-primary-foreground rounded-lg p-3 shadow-lg mb-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold">{selectedFiles.length}</span>
            <span className="text-sm">selected</span>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={handleBatchDownload}
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={handleBatchShare}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={handleBatchMove}
            >
              <FolderInput className="w-4 h-4 mr-2" />
              Move
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={handleBatchTag}
            >
              <Tag className="w-4 h-4 mr-2" />
              Tag
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-destructive hover:bg-destructive/20"
              onClick={handleBatchDelete}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
          onClick={clearSelection}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
