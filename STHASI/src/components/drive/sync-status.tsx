'use client';

import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Cloud, CloudOff, Check, X, Clock, Upload, Download } from 'lucide-react';
import { formatFileSize } from '@/lib/drive-utils';
import { cn } from '@/lib/utils';

interface SyncItem {
  id: string;
  fileName: string;
  type: 'upload' | 'download' | 'update';
  status: 'pending' | 'syncing' | 'completed' | 'failed';
  progress: number;
  size: number;
  error?: string;
}

interface SyncStatusProps {
  className?: string;
}

// Mock sync queue
const mockSyncQueue: SyncItem[] = [
  {
    id: '1',
    fileName: 'Project_Proposal.pdf',
    type: 'upload',
    status: 'completed',
    progress: 100,
    size: 2456000,
  },
  {
    id: '2',
    fileName: 'Meeting_Notes.docx',
    type: 'update',
    status: 'syncing',
    progress: 65,
    size: 128000,
  },
  {
    id: '3',
    fileName: 'Budget_2024.xlsx',
    type: 'upload',
    status: 'pending',
    progress: 0,
    size: 456000,
  },
  {
    id: '4',
    fileName: 'Design_Assets.zip',
    type: 'download',
    status: 'failed',
    progress: 45,
    size: 15600000,
    error: 'Connection lost',
  },
];

export function SyncStatus({ className }: SyncStatusProps) {
  const [syncQueue] = useState<SyncItem[]>(mockSyncQueue);
  const [isOnline] = useState(true);

  const pendingCount = syncQueue.filter(item => item.status === 'pending').length;
  const syncingCount = syncQueue.filter(item => item.status === 'syncing').length;
  const failedCount = syncQueue.filter(item => item.status === 'failed').length;

  const isSyncing = syncingCount > 0;
  const hasPending = pendingCount > 0 || failedCount > 0;

  const getTypeIcon = (type: SyncItem['type']) => {
    switch (type) {
      case 'upload':
        return <Upload className="h-3 w-3" />;
      case 'download':
        return <Download className="h-3 w-3" />;
      case 'update':
        return <Cloud className="h-3 w-3" />;
    }
  };

  const getStatusIcon = (status: SyncItem['status']) => {
    switch (status) {
      case 'completed':
        return <Check className="h-3 w-3 text-green-500" />;
      case 'failed':
        return <X className="h-3 w-3 text-destructive" />;
      case 'pending':
        return <Clock className="h-3 w-3 text-muted-foreground" />;
      case 'syncing':
        return <Cloud className="h-3 w-3 text-blue-500 animate-pulse" />;
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn('gap-2', className)}
        >
          {isOnline ? (
            isSyncing ? (
              <Cloud className="h-4 w-4 animate-pulse text-blue-500" />
            ) : (
              <Cloud className="h-4 w-4 text-green-500" />
            )
          ) : (
            <CloudOff className="h-4 w-4 text-destructive" />
          )}
          <span className="text-xs">
            {isSyncing ? 'Syncing...' : isOnline ? 'Synced' : 'Offline'}
          </span>
          {hasPending && (
            <Badge variant="secondary" className="h-5 min-w-[20px] px-1">
              {pendingCount + failedCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96" align="end">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Sync Status</h4>
            <Badge variant={isOnline ? 'secondary' : 'destructive'}>
              {isOnline ? 'Online' : 'Offline'}
            </Badge>
          </div>

          {/* Stats */}
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-blue-500" />
              <span className="text-muted-foreground">{syncingCount} syncing</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-muted-foreground" />
              <span className="text-muted-foreground">{pendingCount} pending</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-destructive" />
              <span className="text-muted-foreground">{failedCount} failed</span>
            </div>
          </div>

          {/* Sync Queue */}
          <ScrollArea className="h-64">
            <div className="space-y-3">
              {syncQueue.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Cloud className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">All files synced</p>
                </div>
              ) : (
                syncQueue.map(item => (
                  <div
                    key={item.id}
                    className="space-y-2 p-3 rounded-lg border bg-card"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 flex-1 min-w-0">
                        {getTypeIcon(item.type)}
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">
                            {item.fileName}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {formatFileSize(item.size)}
                          </div>
                        </div>
                      </div>
                      {getStatusIcon(item.status)}
                    </div>

                    {item.status === 'syncing' && (
                      <div className="space-y-1">
                        <Progress value={item.progress} className="h-1" />
                        <div className="text-xs text-muted-foreground text-right">
                          {item.progress}%
                        </div>
                      </div>
                    )}

                    {item.status === 'failed' && item.error && (
                      <div className="text-xs text-destructive">
                        Error: {item.error}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </ScrollArea>

          {/* Actions */}
          {failedCount > 0 && (
            <div className="flex justify-end gap-2 pt-2 border-t">
              <Button variant="outline" size="sm">
                Retry Failed
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
