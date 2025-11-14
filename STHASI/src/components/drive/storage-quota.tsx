'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import { HardDrive } from 'lucide-react';
import { formatFileSize, calculateStoragePercentage } from '@/lib/drive-utils';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface StorageQuotaProps {
  className?: string;
  showBreakdown?: boolean;
}

export function StorageQuota({ className, showBreakdown = true }: StorageQuotaProps) {
  const { storageQuota } = useDrive();
  const percentage = calculateStoragePercentage(storageQuota.used, storageQuota.total);

  const breakdown = [
    { label: 'Images', value: storageQuota.breakdown.images, color: 'bg-green-500' },
    { label: 'Videos', value: storageQuota.breakdown.videos, color: 'bg-purple-500' },
    { label: 'Documents', value: storageQuota.breakdown.documents, color: 'bg-blue-500' },
    { label: 'Audio', value: storageQuota.breakdown.audio, color: 'bg-pink-500' },
    { label: 'Other', value: storageQuota.breakdown.other, color: 'bg-gray-500' },
  ];

  return (
    <div className={cn('space-y-4', className)}>
      {/* Main Storage Display */}
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <HardDrive className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between mb-1">
            <h3 className="text-sm font-semibold">Storage</h3>
            <span className="text-xs text-muted-foreground">
              {percentage}% used
            </span>
          </div>
          <Progress value={percentage} className="h-2 mb-2" />
          <p className="text-xs text-muted-foreground">
            {formatFileSize(storageQuota.used)} of {formatFileSize(storageQuota.total)} used
          </p>
        </div>
      </div>

      {/* Storage Breakdown */}
      {showBreakdown && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-muted-foreground">Storage Breakdown</h4>
          {breakdown.map(item => {
            const itemPercentage = (item.value / storageQuota.total) * 100;
            return (
              <div key={item.label} className="flex items-center gap-2">
                <div className={cn('w-2 h-2 rounded-full', item.color)} />
                <span className="text-xs flex-1">{item.label}</span>
                <span className="text-xs text-muted-foreground">
                  {formatFileSize(item.value)}
                </span>
                <span className="text-xs text-muted-foreground w-12 text-right">
                  {itemPercentage.toFixed(1)}%
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
