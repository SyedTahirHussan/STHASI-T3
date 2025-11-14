'use client';

import React, { useRef } from 'react';
import { useDrive } from '@/contexts/drive-context';
import { FolderInput, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FolderUploadProps {
  folderId?: string;
  className?: string;
}

export function FolderUpload({ folderId, className }: FolderUploadProps) {
  const { uploadFiles } = useDrive();
  const folderInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleFolderSelect = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);
    await uploadFiles(fileArray, folderId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const items = e.dataTransfer.items;
    const fileArray: File[] = [];

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.kind === 'file') {
        const entry = item.webkitGetAsEntry();
        if (entry?.isDirectory) {
          await traverseDirectory(entry as FileSystemDirectoryEntry, fileArray);
        }
      }
    }

    if (fileArray.length > 0) {
      await uploadFiles(fileArray, folderId);
    }
  };

  const traverseDirectory = async (
    dirEntry: FileSystemDirectoryEntry,
    files: File[]
  ): Promise<void> => {
    const reader = dirEntry.createReader();
    
    return new Promise((resolve) => {
      reader.readEntries(async (entries) => {
        for (const entry of entries) {
          if (entry.isFile) {
            const fileEntry = entry as FileSystemFileEntry;
            fileEntry.file((file) => {
              files.push(file);
            });
          } else if (entry.isDirectory) {
            await traverseDirectory(entry as FileSystemDirectoryEntry, files);
          }
        }
        resolve();
      });
    });
  };

  const handleClick = () => {
    folderInputRef.current?.click();
  };

  return (
    <div className={cn('space-y-4', className)}>
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors',
          isDragging
            ? 'border-primary bg-primary/5'
            : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-accent/50'
        )}
      >
        <FolderInput className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-semibold mb-2">
          {isDragging ? 'Drop folder here' : 'Upload folder'}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Drag and drop a folder here, or click to browse
        </p>
        <p className="text-xs text-muted-foreground">
          The folder structure will be preserved
        </p>
      </div>

      <input
        ref={folderInputRef}
        type="file"
        // @ts-ignore - webkitdirectory is not in standard types
        webkitdirectory=""
        directory=""
        multiple
        onChange={e => handleFolderSelect(e.target.files)}
        className="hidden"
      />
    </div>
  );
}
