'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import { ChevronRight, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface BreadcrumbNavProps {
  className?: string;
}

export function BreadcrumbNav({ className }: BreadcrumbNavProps) {
  const { currentFolderId, folders, navigateToFolder } = useDrive();

  // Build breadcrumb path
  const buildPath = React.useMemo(() => {
    if (!currentFolderId) return [];
    
    const path: typeof folders = [];
    let currentId: string | null = currentFolderId;
    
    // Traverse up the folder hierarchy
    while (currentId) {
      const folder = folders.find(f => f.id === currentId);
      if (!folder) break;
      path.unshift(folder);
      currentId = folder.parentId;
    }
    
    return path;
  }, [currentFolderId, folders]);

  return (
    <nav className={cn('flex items-center gap-1 text-sm', className)} aria-label="Breadcrumb">
      <Button
        variant="ghost"
        size="sm"
        className="h-7 px-2 gap-1.5"
        onClick={() => navigateToFolder(null)}
      >
        <Home className="h-3.5 w-3.5" />
        <span>My Drive</span>
      </Button>

      {buildPath.map((folder, index) => (
        <React.Fragment key={folder.id}>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              'h-7 px-2',
              index === buildPath.length - 1 && 'font-medium text-foreground'
            )}
            onClick={() => navigateToFolder(folder.id)}
          >
            {folder.name}
          </Button>
        </React.Fragment>
      ))}
    </nav>
  );
}
