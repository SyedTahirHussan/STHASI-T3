'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { DriveFile } from '@/types/drive';
import { Edit, ExternalLink, FileText, Sheet, Presentation } from 'lucide-react';

interface EditFileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  file: DriveFile | null;
}

export function EditFileDialog({ open, onOpenChange, file }: EditFileDialogProps) {
  if (!file) return null;

  const getIcon = () => {
    switch (file.type) {
      case 'document':
        return <FileText className="h-6 w-6" />;
      case 'spreadsheet':
        return <Sheet className="h-6 w-6" />;
      case 'presentation':
        return <Presentation className="h-6 w-6" />;
      default:
        return <Edit className="h-6 w-6" />;
    }
  };

  const handleOpenEditor = () => {
    // TODO: Open in appropriate editor
    console.log('Opening editor for:', file.name);
    onOpenChange(false);
  };

  const handleOpenExternal = () => {
    // TODO: Open in external application
    window.open(file.url, '_blank');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getIcon()}
            Edit {file.name}
          </DialogTitle>
          <DialogDescription>
            Choose how you want to edit this file
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 py-4">
          <Button
            onClick={handleOpenEditor}
            className="w-full justify-start h-auto py-4"
            variant="outline"
          >
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2">
                <Edit className="h-5 w-5" />
                <span className="font-semibold">Open in web editor</span>
              </div>
              <span className="text-xs text-muted-foreground mt-1">
                Edit directly in your browser with real-time collaboration
              </span>
            </div>
          </Button>

          <Button
            onClick={handleOpenExternal}
            className="w-full justify-start h-auto py-4"
            variant="outline"
          >
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2">
                <ExternalLink className="h-5 w-5" />
                <span className="font-semibold">Open in desktop app</span>
              </div>
              <span className="text-xs text-muted-foreground mt-1">
                Use your installed desktop application for advanced features
              </span>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
