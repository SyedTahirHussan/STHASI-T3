'use client';

import { useState, DragEvent } from 'react';
import { DriveFile } from '@/types/drive';
import { toast } from 'sonner';

export function useDragDrop() {
  const [draggedFile, setDraggedFile] = useState<DriveFile | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);

  const handleDragStart = (e: DragEvent, file: DriveFile) => {
    setDraggedFile(file);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', file.id);
  };

  const handleDragOver = (e: DragEvent, folderId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDropTarget(folderId);
  };

  const handleDragLeave = () => {
    setDropTarget(null);
  };

  const handleDrop = (
    e: DragEvent,
    targetFolderId: string,
    onMove: (fileIds: string[], targetFolderId: string) => void
  ) => {
    e.preventDefault();
    
    if (draggedFile && draggedFile.folderId !== targetFolderId) {
      onMove([draggedFile.id], targetFolderId);
      toast.success('File moved', {
        description: `"${draggedFile.name}" moved successfully`,
      });
    }
    
    setDraggedFile(null);
    setDropTarget(null);
  };

  return {
    draggedFile,
    dropTarget,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
}
