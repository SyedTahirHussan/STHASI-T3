'use client';

import React, { useState } from 'react';
import { DriveFile } from '@/types/drive';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeftRight, Download, Eye } from 'lucide-react';
import { formatRelativeTime, formatFileSize } from '@/lib/drive-utils';
import { cn } from '@/lib/utils';

interface FileVersion {
  id: string;
  version: number;
  modifiedAt: Date;
  modifiedBy: string;
  size: number;
  content?: string; // For text files
  imageUrl?: string; // For image files
}

interface FileComparisonDialogProps {
  file: DriveFile;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Mock version data
const mockVersions: FileVersion[] = [
  {
    id: 'v5',
    version: 5,
    modifiedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    modifiedBy: 'Sarah Chen',
    size: 45600,
    content: `# Project Overview\n\nThis is the latest version of our project documentation.\n\n## Key Features\n- Advanced analytics dashboard\n- Real-time collaboration\n- Cloud storage integration\n\n## Timeline\nQ4 2024: Launch beta version\nQ1 2025: Public release`,
  },
  {
    id: 'v4',
    version: 4,
    modifiedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    modifiedBy: 'John Davis',
    size: 43200,
    content: `# Project Overview\n\nThis is the latest version of our project documentation.\n\n## Key Features\n- Analytics dashboard\n- Real-time collaboration\n- Cloud storage integration\n\n## Timeline\nQ4 2024: Launch beta version`,
  },
  {
    id: 'v3',
    version: 3,
    modifiedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    modifiedBy: 'Mike Johnson',
    size: 41800,
    content: `# Project Overview\n\nThis is our project documentation.\n\n## Key Features\n- Analytics dashboard\n- Cloud storage integration\n\n## Timeline\nQ4 2024: Launch beta version`,
  },
];

export function FileComparisonDialog({
  file,
  open,
  onOpenChange,
}: FileComparisonDialogProps) {
  const [leftVersion, setLeftVersion] = useState<string>(mockVersions[1].id);
  const [rightVersion, setRightVersion] = useState<string>(mockVersions[0].id);

  const leftFile = mockVersions.find(v => v.id === leftVersion);
  const rightFile = mockVersions.find(v => v.id === rightVersion);

  // Simple diff algorithm for demonstration
  const getDiff = (oldText: string = '', newText: string = '') => {
    const oldLines = oldText.split('\n');
    const newLines = newText.split('\n');
    const maxLines = Math.max(oldLines.length, newLines.length);

    const diff: Array<{
      left: string | null;
      right: string | null;
      type: 'same' | 'added' | 'removed' | 'modified';
    }> = [];

    for (let i = 0; i < maxLines; i++) {
      const oldLine = oldLines[i];
      const newLine = newLines[i];

      if (oldLine === newLine) {
        diff.push({ left: oldLine, right: newLine, type: 'same' });
      } else if (oldLine === undefined) {
        diff.push({ left: null, right: newLine, type: 'added' });
      } else if (newLine === undefined) {
        diff.push({ left: oldLine, right: null, type: 'removed' });
      } else {
        diff.push({ left: oldLine, right: newLine, type: 'modified' });
      }
    }

    return diff;
  };

  const diff = getDiff(leftFile?.content, rightFile?.content);

  const addedLines = diff.filter(d => d.type === 'added').length;
  const removedLines = diff.filter(d => d.type === 'removed').length;
  const modifiedLines = diff.filter(d => d.type === 'modified').length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ArrowLeftRight className="h-5 w-5" />
            Compare Versions - {file.name}
          </DialogTitle>
        </DialogHeader>

        {/* Version Selectors */}
        <div className="flex items-center gap-4 p-4 border rounded-lg bg-accent/50">
          <div className="flex-1">
            <label className="text-xs font-medium text-muted-foreground mb-1 block">
              Previous Version
            </label>
            <Select value={leftVersion} onValueChange={setLeftVersion}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mockVersions.map(version => (
                  <SelectItem key={version.id} value={version.id}>
                    Version {version.version} - {formatRelativeTime(version.modifiedAt)} by{' '}
                    {version.modifiedBy}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <ArrowLeftRight className="h-5 w-5 text-muted-foreground mt-6" />

          <div className="flex-1">
            <label className="text-xs font-medium text-muted-foreground mb-1 block">
              Current Version
            </label>
            <Select value={rightVersion} onValueChange={setRightVersion}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mockVersions.map(version => (
                  <SelectItem key={version.id} value={version.id}>
                    Version {version.version} - {formatRelativeTime(version.modifiedAt)} by{' '}
                    {version.modifiedBy}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-4 text-sm">
          <Badge variant="secondary" className="gap-1">
            <span className="text-green-600 dark:text-green-400">+{addedLines}</span> added
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <span className="text-red-600 dark:text-red-400">-{removedLines}</span> removed
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <span className="text-blue-600 dark:text-blue-400">~{modifiedLines}</span> modified
          </Badge>
        </div>

        {/* Side by Side Comparison */}
        <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
          {/* Left Side */}
          <div className="flex flex-col border rounded-lg overflow-hidden">
            <div className="bg-muted p-3 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-sm">
                    Version {leftFile?.version}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatRelativeTime(leftFile?.modifiedAt || new Date())} •{' '}
                    {formatFileSize(leftFile?.size || 0)}
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <ScrollArea className="flex-1">
              <div className="font-mono text-xs">
                {diff.map((line, index) => (
                  <div
                    key={`left-${index}`}
                    className={cn(
                      'px-4 py-1 border-b',
                      line.type === 'removed' &&
                        'bg-red-100 dark:bg-red-950/30 text-red-900 dark:text-red-200',
                      line.type === 'modified' &&
                        'bg-yellow-100 dark:bg-yellow-950/30 text-yellow-900 dark:text-yellow-200',
                      line.left === null && 'bg-muted/50'
                    )}
                  >
                    <span className="text-muted-foreground mr-4 inline-block w-8 text-right">
                      {line.left !== null ? index + 1 : ''}
                    </span>
                    <span className="whitespace-pre-wrap break-all">
                      {line.left || ' '}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Right Side */}
          <div className="flex flex-col border rounded-lg overflow-hidden">
            <div className="bg-muted p-3 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-sm">
                    Version {rightFile?.version}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatRelativeTime(rightFile?.modifiedAt || new Date())} •{' '}
                    {formatFileSize(rightFile?.size || 0)}
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <ScrollArea className="flex-1">
              <div className="font-mono text-xs">
                {diff.map((line, index) => (
                  <div
                    key={`right-${index}`}
                    className={cn(
                      'px-4 py-1 border-b',
                      line.type === 'added' &&
                        'bg-green-100 dark:bg-green-950/30 text-green-900 dark:text-green-200',
                      line.type === 'modified' &&
                        'bg-blue-100 dark:bg-blue-950/30 text-blue-900 dark:text-blue-200',
                      line.right === null && 'bg-muted/50'
                    )}
                  >
                    <span className="text-muted-foreground mr-4 inline-block w-8 text-right">
                      {line.right !== null ? index + 1 : ''}
                    </span>
                    <span className="whitespace-pre-wrap break-all">
                      {line.right || ' '}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Diff
          </Button>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
