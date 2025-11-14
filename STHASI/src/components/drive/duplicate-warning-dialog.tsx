'use client';

import React from 'react';
import { DriveFile } from '@/types/drive';
import { AlertTriangle, FileX2, Replace } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { formatFileSize } from '@/lib/drive-utils';
import { Badge } from '@/components/ui/badge';

interface DuplicateFile {
  file: File;
  existingFile: DriveFile;
}

interface DuplicateWarningDialogProps {
  duplicates: DuplicateFile[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReplace: (files: File[]) => void;
  onKeepBoth: (files: File[]) => void;
  onSkip: () => void;
}

export function DuplicateWarningDialog({
  duplicates,
  open,
  onOpenChange,
  onReplace,
  onKeepBoth,
  onSkip,
}: DuplicateWarningDialogProps) {
  const [selectedAction, setSelectedAction] = React.useState<'replace' | 'keep-both' | null>(null);

  const handleConfirm = () => {
    const files = duplicates.map(d => d.file);
    
    if (selectedAction === 'replace') {
      onReplace(files);
    } else if (selectedAction === 'keep-both') {
      onKeepBoth(files);
    }
    
    setSelectedAction(null);
    onOpenChange(false);
  };

  const handleSkip = () => {
    onSkip();
    setSelectedAction(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            Duplicate Files Detected
          </DialogTitle>
          <DialogDescription>
            {duplicates.length === 1
              ? 'A file with the same name already exists in this location.'
              : `${duplicates.length} files with the same names already exist in this location.`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Duplicate Files List */}
          <div className="max-h-60 overflow-y-auto space-y-3 border rounded-lg p-3 bg-muted/20">
            {duplicates.map((dup, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-background border">
                <FileX2 className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">{dup.file.name}</p>
                    <Badge variant="outline" className="text-xs">
                      Duplicate
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                    <span>New: {formatFileSize(dup.file.size)}</span>
                    <span>•</span>
                    <span>Existing: {formatFileSize(dup.existingFile.size)}</span>
                    {dup.file.size !== dup.existingFile.size && (
                      <>
                        <span>•</span>
                        <span className="text-yellow-600">
                          {dup.file.size > dup.existingFile.size ? 'Larger' : 'Smaller'}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Options */}
          <div className="space-y-2">
            <p className="text-sm font-medium mb-3">What would you like to do?</p>
            
            <button
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                selectedAction === 'replace'
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50 hover:bg-accent/50'
              }`}
              onClick={() => setSelectedAction('replace')}
            >
              <div className="flex items-start gap-3">
                <Replace className="h-5 w-5 text-primary mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Replace existing files</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    The new files will replace the existing ones. The old files will be lost.
                  </p>
                </div>
              </div>
            </button>

            <button
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                selectedAction === 'keep-both'
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50 hover:bg-accent/50'
              }`}
              onClick={() => setSelectedAction('keep-both')}
            >
              <div className="flex items-start gap-3">
                <FileX2 className="h-5 w-5 text-green-500 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Keep both files</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Both files will be saved. The new files will be renamed automatically (e.g., "file (1).pdf").
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={handleSkip}>
            Skip These Files
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!selectedAction}
          >
            {selectedAction === 'replace' && 'Replace Files'}
            {selectedAction === 'keep-both' && 'Keep Both'}
            {!selectedAction && 'Choose an Action'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
