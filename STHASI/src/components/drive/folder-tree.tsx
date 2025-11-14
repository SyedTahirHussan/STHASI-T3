'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import { Folder as FolderType } from '@/types/drive';
import {
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  Plus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function FolderTree() {
  const { folders, currentFolderId, navigateToFolder, createFolder } = useDrive();
  const [expandedFolders, setExpandedFolders] = React.useState<Set<string>>(new Set());

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  };

  const handleCreateFolder = async () => {
    const name = prompt('Enter folder name:');
    if (name) {
      await createFolder(name, currentFolderId || undefined);
    }
  };

  const renderFolder = (folder: FolderType, level: number = 0) => {
    const isExpanded = expandedFolders.has(folder.id);
    const isActive = currentFolderId === folder.id;
    const childFolders = folders.filter(f => f.parentId === folder.id);
    const hasChildren = childFolders.length > 0;

    return (
      <div key={folder.id}>
        <div
          className={cn(
            'flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer hover:bg-accent transition-colors',
            isActive && 'bg-accent font-medium'
          )}
          style={{ paddingLeft: `${level * 12 + 8}px` }}
        >
          {hasChildren ? (
            <button
              onClick={() => toggleFolder(folder.id)}
              className="p-0.5 hover:bg-accent-foreground/10 rounded"
            >
              {isExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          ) : (
            <span className="w-4" />
          )}

          <div
            className="flex items-center gap-2 flex-1 min-w-0"
            onClick={() => navigateToFolder(folder.id)}
          >
            {isExpanded || isActive ? (
              <FolderOpen className="w-4 h-4 flex-shrink-0" style={{ color: folder.color }} />
            ) : (
              <Folder className="w-4 h-4 flex-shrink-0" style={{ color: folder.color }} />
            )}
            <span className="text-sm truncate">{folder.name}</span>
            <span className="text-xs text-muted-foreground ml-auto">
              {folder.fileCount}
            </span>
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div>
            {childFolders.map(child => renderFolder(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const rootFolders = folders.filter(f => f.parentId === null);

  return (
    <div className="space-y-1">
      {/* All Files */}
      <div
        className={cn(
          'flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer hover:bg-accent transition-colors',
          currentFolderId === null && 'bg-accent font-medium'
        )}
        onClick={() => navigateToFolder(null)}
      >
        <Folder className="w-4 h-4" />
        <span className="text-sm flex-1">All Files</span>
      </div>

      {/* Folder Tree */}
      {rootFolders.map(folder => renderFolder(folder))}

      {/* Create Folder Button */}
      <Button
        variant="ghost"
        size="sm"
        className="w-full justify-start gap-2 h-8"
        onClick={handleCreateFolder}
      >
        <Plus className="w-4 h-4" />
        <span className="text-sm">New Folder</span>
      </Button>
    </div>
  );
}
