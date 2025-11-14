'use client';

import React, { useMemo } from 'react';
// @ts-ignore - react-window type issues
import { FixedSizeGrid as Grid } from 'react-window';
import { DriveFile, Folder } from '@/types/drive';
import { useDrive } from '@/contexts/drive-context';
import { useDragDrop } from '@/hooks/use-drag-drop';
import { FileActions } from './file-actions';
import { Star, FileIcon, Lock, Users, Globe, Folder as FolderIcon, Download, Share2, Eye, Trash2, Edit, FolderInput } from 'lucide-react';
import {
  formatFileSize,
  formatRelativeTime,
  getFileIcon,
  getFileTypeColor,
} from '@/lib/drive-utils';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { EmptyState } from './empty-state';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import { toast } from 'sonner';

interface VirtualizedFileGridProps {
  files: DriveFile[];
  folders?: Folder[];
  onPreview?: (file: DriveFile) => void;
  onShare?: (file: DriveFile) => void;
  onRename?: (file: DriveFile) => void;
  onMove?: (file: DriveFile) => void;
  onUpload?: () => void;
  onCreateFolder?: () => void;
  containerWidth?: number;
  containerHeight?: number;
}

// Card dimensions
const CARD_WIDTH = 240;
const CARD_HEIGHT = 280;
const GAP = 16;

export function VirtualizedFileGrid({
  files,
  folders = [],
  onPreview,
  onShare,
  onRename,
  onMove,
  onUpload,
  onCreateFolder,
  containerWidth = 1200,
  containerHeight = 800,
}: VirtualizedFileGridProps) {
  const { selectFile, selectedFiles, navigateToFolder, moveFiles } = useDrive();
  const { draggedFile, dropTarget, handleDragStart, handleDragOver, handleDragLeave, handleDrop } = useDragDrop();

  // Combine folders and files for display
  const items = useMemo(
    () => [
      ...folders.map(f => ({ type: 'folder' as const, data: f })),
      ...files.map(f => ({ type: 'file' as const, data: f })),
    ],
    [folders, files]
  );

  // Calculate grid dimensions
  const columnCount = Math.floor((containerWidth - GAP) / (CARD_WIDTH + GAP));
  const rowCount = Math.ceil(items.length / columnCount);

  if (items.length === 0) {
    return (
      <EmptyState
        type="empty-folder"
        onUpload={onUpload}
        onCreateFolder={onCreateFolder}
      />
    );
  }

  // Cell renderer
  const Cell = ({ columnIndex, rowIndex, style }: any) => {
    const index = rowIndex * columnCount + columnIndex;
    if (index >= items.length) return null;

    const item = items[index];

    if (item.type === 'folder') {
      const folder = item.data;
      const isDropTarget = dropTarget === folder.id;

      return (
        <div style={{ ...style, padding: GAP / 2 }}>
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <div
                className={cn(
                  'group relative flex flex-col rounded-lg border bg-card transition-all hover:shadow-md cursor-pointer h-full',
                  isDropTarget && 'ring-2 ring-primary bg-primary/10'
                )}
                onClick={() => navigateToFolder(folder.id)}
                onDragOver={(e) => handleDragOver(e, folder.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, folder.id, moveFiles)}
              >
                {/* Folder Thumbnail */}
                <div className="aspect-square rounded-t-lg bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center">
                  <FolderIcon className="w-16 h-16 text-blue-500" />
                </div>

                {/* Folder Info */}
                <div className="p-3 flex-1 flex flex-col">
                  <div className="flex items-start gap-2 mb-1">
                    <h3 className="text-sm font-medium truncate flex-1" title={folder.name}>
                      {folder.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <p className="text-xs text-muted-foreground">
                      Folder • {folder.fileCount} {folder.fileCount === 1 ? 'item' : 'items'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-2">
                    <span className="text-xs text-muted-foreground">
                      {formatRelativeTime(folder.modifiedAt)}
                    </span>
                  </div>
                </div>
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-48">
              <ContextMenuItem onClick={() => navigateToFolder(folder.id)}>
                <Eye className="mr-2 h-4 w-4" />
                Open
                <ContextMenuShortcut>↵</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem onClick={() => onRename?.(folder as any)}>
                <Edit className="mr-2 h-4 w-4" />
                Rename
                <ContextMenuShortcut>F2</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem onClick={() => onMove?.(folder as any)}>
                <FolderInput className="mr-2 h-4 w-4" />
                Move
                <ContextMenuShortcut>⌘M</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => {
                  toast.success('Folder deleted', {
                    description: `${folder.name} moved to trash`,
                  });
                }}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
                <ContextMenuShortcut>⌫</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </div>
      );
    }

    // File rendering
    const file = item.data;
    const Icon = getFileIcon(file.type);
    const isSelected = selectedFiles.includes(file.id);
    const isDragging = draggedFile?.id === file.id;

    return (
      <div style={{ ...style, padding: GAP / 2 }}>
        <TooltipProvider>
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <div
                className={cn(
                  'group relative flex flex-col rounded-lg border bg-card transition-all hover:shadow-md h-full',
                  isSelected && 'ring-2 ring-primary',
                  isDragging && 'opacity-50 cursor-move'
                )}
                draggable
                onDragStart={(e) => handleDragStart(e, file)}
              >
                {/* Thumbnail/Preview */}
                <div
                  className="aspect-square rounded-t-lg bg-accent/50 flex items-center justify-center cursor-pointer overflow-hidden relative"
                  onClick={() => selectFile(file.id)}
                >
                  {file.thumbnailUrl ? (
                    <img
                      src={file.thumbnailUrl}
                      alt={file.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Icon className={cn('w-12 h-12', getFileTypeColor(file.type))} />
                  )}

                  {/* Hover Quick Actions */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-8 w-8 p-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            onPreview?.(file);
                          }}
                        >
                          <FileIcon className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Preview (Space)</p>
                      </TooltipContent>
                    </Tooltip>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-8 w-8 p-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            onShare?.(file);
                          }}
                        >
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Share (Ctrl+Shift+S)</p>
                      </TooltipContent>
                    </Tooltip>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-8 w-8 p-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            toast.success('Download started');
                          }}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Download</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>

                {/* File Info */}
                <div className="p-3 flex-1 flex flex-col">
                  <div className="flex items-start gap-2 mb-1">
                    {file.isStarred && (
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500 flex-shrink-0 mt-0.5" />
                    )}
                    <h3
                      className="text-sm font-medium truncate flex-1 cursor-pointer"
                      title={file.name}
                      onClick={() => onPreview?.(file)}
                    >
                      {file.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 mb-2">
                    <p className="text-xs text-muted-foreground">
                      {file.type.toUpperCase()} • {formatFileSize(file.size)}
                    </p>
                    {/* Sharing Status Badge */}
                    {file.shareSettings && (
                      <>
                        <span className="text-xs text-muted-foreground">•</span>
                        <div className="flex items-center gap-1">
                          {file.shareSettings.isPublic ? (
                            <>
                              <Globe className="w-3 h-3 text-blue-500" />
                              <span className="text-xs text-blue-500">Public</span>
                            </>
                          ) : file.shareSettings.sharedWith && file.shareSettings.sharedWith.length > 0 ? (
                            <>
                              <Users className="w-3 h-3 text-green-500" />
                              <span className="text-xs text-green-500">Shared</span>
                            </>
                          ) : (
                            <>
                              <Lock className="w-3 h-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">Only you</span>
                            </>
                          )}
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xs text-muted-foreground">
                      {formatRelativeTime(file.modifiedAt)}
                    </span>

                    <div onClick={(e) => e.stopPropagation()}>
                      <FileActions
                        file={file}
                        onPreview={() => onPreview?.(file)}
                        onShare={() => onShare?.(file)}
                        onRename={() => onRename?.(file)}
                        onMove={() => onMove?.(file)}
                      />
                    </div>
                  </div>
                </div>

                {/* Selected Indicator */}
                {isSelected && (
                  <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-primary-foreground"
                      fill="none"
                      strokeWidth="2"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-56">
              <ContextMenuItem onClick={() => onPreview?.(file)}>
                <Eye className="mr-2 h-4 w-4" />
                Open
                <ContextMenuShortcut>⌘O</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem onClick={() => onShare?.(file)}>
                <Share2 className="mr-2 h-4 w-4" />
                Share
                <ContextMenuShortcut>⌘⇧S</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem
                onClick={() => {
                  const link = `https://drive.example.com/file/${file.id}`;
                  navigator.clipboard.writeText(link);
                  toast.success('Link copied', {
                    description: 'File link copied to clipboard',
                  });
                }}
              >
                <Download className="mr-2 h-4 w-4" />
                Download
                <ContextMenuShortcut>⌘D</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem onClick={() => onRename?.(file)}>
                <Edit className="mr-2 h-4 w-4" />
                Rename
                <ContextMenuShortcut>F2</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem onClick={() => onMove?.(file)}>
                <FolderInput className="mr-2 h-4 w-4" />
                Move
                <ContextMenuShortcut>⌘M</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => {
                  toast.success('File deleted', {
                    description: `${file.name} moved to trash`,
                  });
                }}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
                <ContextMenuShortcut>⌫</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </TooltipProvider>
      </div>
    );
  };

  return (
    <Grid
      columnCount={columnCount}
      columnWidth={CARD_WIDTH + GAP}
      height={containerHeight}
      rowCount={rowCount}
      rowHeight={CARD_HEIGHT + GAP}
      width={containerWidth}
      className="scrollbar-thin"
    >
      {Cell}
    </Grid>
  );
}
