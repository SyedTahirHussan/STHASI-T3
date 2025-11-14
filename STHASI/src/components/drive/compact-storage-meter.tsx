'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import { HardDrive, TrendingUp } from 'lucide-react';
import { formatFileSize } from '@/lib/drive-utils';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface CompactStorageMeterProps {
  className?: string;
}

export function CompactStorageMeter({ className }: CompactStorageMeterProps) {
  const { storageQuota } = useDrive();

  if (!storageQuota) return null;

  const { used, total } = storageQuota;
  const percentage = (used / total) * 100;
  const isNearLimit = percentage > 80;

  return (
    <div className={cn(
      'fixed bottom-4 left-4 z-40',
      'bg-card border rounded-lg shadow-lg',
      'p-3 min-w-[200px]',
      className
    )}>
      <div className="flex items-center gap-2 mb-2">
        <div className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center',
          isNearLimit ? 'bg-destructive/10' : 'bg-primary/10'
        )}>
          <HardDrive className={cn(
            'w-4 h-4',
            isNearLimit ? 'text-destructive' : 'text-primary'
          )} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium">Storage</p>
          <p className="text-[10px] text-muted-foreground">
            {formatFileSize(used)} of {formatFileSize(total)}
          </p>
        </div>
        {isNearLimit && (
          <TrendingUp className="w-3 h-3 text-destructive" />
        )}
      </div>

      <Progress 
        value={percentage} 
        className={cn(
          'h-1.5',
          isNearLimit && '[&>div]:bg-destructive'
        )}
      />

      {isNearLimit && (
        <p className="text-[10px] text-destructive mt-1.5">
          Running low on storage
        </p>
      )}
    </div>
  );
}
