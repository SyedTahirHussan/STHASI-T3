'use client';

import React, { useState } from 'react';
import { DriveFile } from '@/types/drive';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertTriangle, Check, FileText, Cloud, HardDrive } from 'lucide-react';
import { formatFileSize, formatRelativeTime } from '@/lib/drive-utils';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ConflictFile {
  id: string;
  fileName: string;
  localVersion: {
    modifiedAt: Date;
    size: number;
    content?: string;
  };
  remoteVersion: {
    modifiedAt: Date;
    size: number;
    modifiedBy: string;
    content?: string;
  };
}

interface ConflictResolverProps {
  conflicts: ConflictFile[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onResolve?: (resolutions: Record<string, 'local' | 'remote' | 'both'>) => void;
}

export function ConflictResolver({
  conflicts,
  open,
  onOpenChange,
  onResolve,
}: ConflictResolverProps) {
  const [resolutions, setResolutions] = useState<
    Record<string, 'local' | 'remote' | 'both' | null>
  >({});

  const handleResolve = (fileId: string, choice: 'local' | 'remote' | 'both') => {
    setResolutions(prev => ({ ...prev, [fileId]: choice }));
  };

  const handleResolveAll = () => {
    const validResolutions: Record<string, 'local' | 'remote' | 'both'> = {};
    
    conflicts.forEach(conflict => {
      const resolution = resolutions[conflict.id];
      if (resolution && resolution !== null) {
        validResolutions[conflict.id] = resolution;
      }
    });

    if (Object.keys(validResolutions).length === conflicts.length) {
      onResolve?.(validResolutions);
      toast.success('Conflicts resolved', {
        description: `${conflicts.length} file(s) synced successfully`,
      });
      onOpenChange(false);
    } else {
      toast.error('Please resolve all conflicts');
    }
  };

  const resolvedCount = Object.values(resolutions).filter(r => r !== null).length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            <DialogTitle>Resolve Sync Conflicts</DialogTitle>
          </div>
          <DialogDescription>
            Choose which version to keep for each file. You can also keep both versions.
          </DialogDescription>
        </DialogHeader>

        {/* Progress */}
        <div className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
          <div className="text-sm">
            <span className="font-semibold">{resolvedCount}</span> of{' '}
            <span className="font-semibold">{conflicts.length}</span> resolved
          </div>
          <div className="flex-1 bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${(resolvedCount / conflicts.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Conflicts List */}
        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-4">
            {conflicts.map(conflict => {
              const resolution = resolutions[conflict.id];
              
              return (
                <div
                  key={conflict.id}
                  className={cn(
                    'border rounded-lg p-4 space-y-4',
                    resolution && 'border-green-500 bg-green-50 dark:bg-green-950/20'
                  )}
                >
                  {/* File Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <span className="font-semibold">{conflict.fileName}</span>
                    </div>
                    {resolution && (
                      <Badge variant="secondary" className="gap-1">
                        <Check className="h-3 w-3" />
                        Resolved
                      </Badge>
                    )}
                  </div>

                  {/* Version Comparison */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Local Version */}
                    <div
                      className={cn(
                        'border rounded-lg p-4 space-y-3 cursor-pointer transition-all',
                        resolution === 'local'
                          ? 'border-primary bg-primary/5 ring-2 ring-primary'
                          : 'hover:border-primary/50'
                      )}
                      onClick={() => handleResolve(conflict.id, 'local')}
                    >
                      <div className="flex items-center gap-2">
                        <HardDrive className="h-4 w-4 text-blue-500" />
                        <span className="font-semibold text-sm">Your Version (Local)</span>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div>Modified: {formatRelativeTime(conflict.localVersion.modifiedAt)}</div>
                        <div>Size: {formatFileSize(conflict.localVersion.size)}</div>
                      </div>
                      {conflict.localVersion.content && (
                        <div className="p-2 rounded bg-muted text-xs font-mono max-h-24 overflow-hidden">
                          {conflict.localVersion.content.slice(0, 150)}...
                        </div>
                      )}
                    </div>

                    {/* Remote Version */}
                    <div
                      className={cn(
                        'border rounded-lg p-4 space-y-3 cursor-pointer transition-all',
                        resolution === 'remote'
                          ? 'border-primary bg-primary/5 ring-2 ring-primary'
                          : 'hover:border-primary/50'
                      )}
                      onClick={() => handleResolve(conflict.id, 'remote')}
                    >
                      <div className="flex items-center gap-2">
                        <Cloud className="h-4 w-4 text-green-500" />
                        <span className="font-semibold text-sm">Server Version (Remote)</span>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div>Modified: {formatRelativeTime(conflict.remoteVersion.modifiedAt)}</div>
                        <div>Size: {formatFileSize(conflict.remoteVersion.size)}</div>
                        <div>By: {conflict.remoteVersion.modifiedBy}</div>
                      </div>
                      {conflict.remoteVersion.content && (
                        <div className="p-2 rounded bg-muted text-xs font-mono max-h-24 overflow-hidden">
                          {conflict.remoteVersion.content.slice(0, 150)}...
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Keep Both Option */}
                  <div
                    className={cn(
                      'border rounded-lg p-3 cursor-pointer transition-all text-center',
                      resolution === 'both'
                        ? 'border-primary bg-primary/5 ring-2 ring-primary'
                        : 'hover:border-primary/50'
                    )}
                    onClick={() => handleResolve(conflict.id, 'both')}
                  >
                    <span className="text-sm font-medium">
                      Keep both versions (creates copy)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>

        {/* Actions */}
        <div className="flex justify-between gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleResolveAll}
            disabled={resolvedCount !== conflicts.length}
          >
            Resolve All Conflicts
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Mock conflict data for demo
export const mockConflicts: ConflictFile[] = [
  {
    id: '1',
    fileName: 'Project_Plan.docx',
    localVersion: {
      modifiedAt: new Date(Date.now() - 30 * 60 * 1000),
      size: 128000,
      content: '# Project Plan\n\nUpdated timeline with Q1 milestones...',
    },
    remoteVersion: {
      modifiedAt: new Date(Date.now() - 15 * 60 * 1000),
      size: 135000,
      modifiedBy: 'Sarah Chen',
      content: '# Project Plan\n\nUpdated timeline with Q1 and Q2 milestones...',
    },
  },
  {
    id: '2',
    fileName: 'Budget_2024.xlsx',
    localVersion: {
      modifiedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      size: 45600,
    },
    remoteVersion: {
      modifiedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      size: 46800,
      modifiedBy: 'John Davis',
    },
  },
];
