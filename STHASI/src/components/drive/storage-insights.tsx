'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import { formatFileSize } from '@/lib/drive-utils';
import { HardDrive, AlertTriangle, Trash2, Archive, FileX2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

export function StorageInsights() {
  const { files, storageQuota } = useDrive();

  // Calculate largest files
  const largestFiles = React.useMemo(() => {
    return [...files]
      .sort((a, b) => b.size - a.size)
      .slice(0, 10);
  }, [files]);

  // Calculate duplicate files (by name and size)
  const duplicates = React.useMemo(() => {
    const fileMap = new Map<string, typeof files>();
    files.forEach(file => {
      const key = `${file.name}-${file.size}`;
      if (!fileMap.has(key)) {
        fileMap.set(key, []);
      }
      fileMap.get(key)!.push(file);
    });
    
    return Array.from(fileMap.values())
      .filter(group => group.length > 1)
      .slice(0, 5);
  }, [files]);

  // Calculate unused files (not accessed in 90 days)
  const unusedFiles = React.useMemo(() => {
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
    
    return files
      .filter(f => new Date(f.accessedAt) < ninetyDaysAgo)
      .sort((a, b) => b.size - a.size)
      .slice(0, 10);
  }, [files]);

  const usagePercentage = (storageQuota.used / storageQuota.total) * 100;
  const isLowStorage = usagePercentage > 80;
  const potentialSavings = duplicates.reduce((sum, group) => 
    sum + group.slice(1).reduce((s, f) => s + f.size, 0), 0
  ) + unusedFiles.reduce((sum, f) => sum + f.size, 0);

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-bold mb-1">Storage Insights</h2>
        <p className="text-muted-foreground">
          Optimize your storage and manage your files efficiently
        </p>
      </div>

      {/* Storage Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="h-5 w-5" />
            Storage Usage
          </CardTitle>
          <CardDescription>
            {formatFileSize(storageQuota.used)} of {formatFileSize(storageQuota.total)} used
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>{usagePercentage.toFixed(1)}% used</span>
              {isLowStorage && (
                <Badge variant="destructive" className="gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  Low storage
                </Badge>
              )}
            </div>
            <Progress 
              value={usagePercentage} 
              className={cn(
                'h-2',
                isLowStorage && '[&>div]:bg-destructive'
              )}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground">Available</div>
              <div className="text-2xl font-bold">
                {formatFileSize(storageQuota.total - storageQuota.used)}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground">Total Files</div>
              <div className="text-2xl font-bold">{files.length}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Optimization Suggestions */}
      {potentialSavings > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Optimization Suggestions
            </CardTitle>
            <CardDescription>
              You could save up to {formatFileSize(potentialSavings)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {duplicates.length > 0 && (
              <div className="p-3 rounded-lg border bg-muted/50">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <FileX2 className="h-4 w-4 text-orange-500" />
                    <span className="font-medium text-sm">Delete duplicates</span>
                  </div>
                  <Badge variant="secondary">
                    Save {formatFileSize(
                      duplicates.reduce((sum, group) => 
                        sum + group.slice(1).reduce((s, f) => s + f.size, 0), 0
                      )
                    )}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {duplicates.length} duplicate file groups found
                </p>
              </div>
            )}

            {unusedFiles.length > 0 && (
              <div className="p-3 rounded-lg border bg-muted/50">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Archive className="h-4 w-4 text-blue-500" />
                    <span className="font-medium text-sm">Archive old files</span>
                  </div>
                  <Badge variant="secondary">
                    Save {formatFileSize(unusedFiles.reduce((sum, f) => sum + f.size, 0))}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {unusedFiles.length} files not accessed in 90+ days
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Largest Files */}
      <Card>
        <CardHeader>
          <CardTitle>Largest Files</CardTitle>
          <CardDescription>
            Files taking up the most space
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[300px]">
            <div className="space-y-2">
              {largestFiles.map((file, index) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="text-sm text-muted-foreground w-6">
                      {index + 1}.
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {file.type.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{formatFileSize(file.size)}</p>
                    <p className="text-xs text-muted-foreground">
                      {((file.size / storageQuota.used) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Duplicates List */}
      {duplicates.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Duplicate Files</CardTitle>
            <CardDescription>
              Files with the same name and size
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {duplicates.map((group, index) => (
                <div key={index} className="p-3 rounded-lg border bg-muted/30">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{group[0].name}</p>
                      <p className="text-xs text-muted-foreground">
                        {group.length} copies • {formatFileSize(group[0].size)} each
                      </p>
                    </div>
                    <Button size="sm" variant="destructive" className="ml-2">
                      <Trash2 className="h-3 w-3 mr-1" />
                      Clean
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Save {formatFileSize(group.slice(1).reduce((sum, f) => sum + f.size, 0))} by keeping only one
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
