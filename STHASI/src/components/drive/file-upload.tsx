'use client';

import React, { useRef } from 'react';
import { useDrive } from '@/contexts/drive-context';
import { Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DuplicateWarningDialog } from './duplicate-warning-dialog';
import { validateFile, formatFileSize } from '@/lib/drive-utils';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface FileUploadProps {
  folderId?: string;
  maxSize?: number; // in bytes
  allowedTypes?: string[];
  className?: string;
}

export function FileUpload({ folderId, maxSize, allowedTypes, className }: FileUploadProps) {
  const { uploadFiles, uploadQueue, files } = useDrive();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [duplicates, setDuplicates] = React.useState<Array<{ file: File; existingFile: any }>>([]);
  const [showDuplicateDialog, setShowDuplicateDialog] = React.useState(false);
  const [pendingFiles, setPendingFiles] = React.useState<File[]>([]);

  const checkForDuplicates = (filesToCheck: File[]) => {
    const found: Array<{ file: File; existingFile: any }> = [];
    
    filesToCheck.forEach(file => {
      const existing = files.find(
        f => f.name === file.name && f.folderId === folderId
      );
      if (existing) {
        found.push({ file, existingFile: existing });
      }
    });
    
    return found;
  };

  const handleFileSelect = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const validFiles: File[] = [];
    const errors: string[] = [];

    Array.from(files).forEach(file => {
      const validation = validateFile(file, maxSize, allowedTypes);
      if (validation.valid) {
        validFiles.push(file);
      } else {
        errors.push(`${file.name}: ${validation.error}`);
      }
    });

    if (errors.length > 0) {
      errors.forEach(error => {
        toast.error('Upload Error', { description: error });
      });
    }

    if (validFiles.length > 0) {
      const duplicateFiles = checkForDuplicates(validFiles);
      
      if (duplicateFiles.length > 0) {
        setDuplicates(duplicateFiles);
        setPendingFiles(validFiles);
        setShowDuplicateDialog(true);
      } else {
        await uploadFiles(validFiles, folderId);
      }
    }
  };

  const handleReplace = async (filesToUpload: File[]) => {
    // In a real app, delete existing files first
    await uploadFiles(filesToUpload, folderId);
    toast.success('Files replaced', {
      description: `${filesToUpload.length} file(s) replaced successfully`,
    });
  };

  const handleKeepBoth = async (filesToUpload: File[]) => {
    // Rename files with (1), (2), etc.
    const renamedFiles = filesToUpload.map(file => {
      const nameParts = file.name.split('.');
      const ext = nameParts.pop();
      const baseName = nameParts.join('.');
      const newName = `${baseName} (1).${ext}`;
      return new File([file], newName, { type: file.type });
    });
    
    await uploadFiles(renamedFiles, folderId);
    toast.success('Files uploaded', {
      description: `${renamedFiles.length} file(s) uploaded with new names`,
    });
  };

  const handleSkip = () => {
    const nonDuplicates = pendingFiles.filter(
      file => !duplicates.some(d => d.file === file)
    );
    
    if (nonDuplicates.length > 0) {
      uploadFiles(nonDuplicates, folderId);
      toast.info('Duplicate files skipped', {
        description: `${duplicates.length} duplicate(s) skipped, ${nonDuplicates.length} uploaded`,
      });
    } else {
      toast.info('Upload cancelled', {
        description: 'All files were duplicates',
      });
    }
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

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    handleFileSelect(files);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Upload Area */}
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
        <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-semibold mb-2">
          {isDragging ? 'Drop files here' : 'Upload files'}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Drag and drop files here, or click to browse
        </p>
        {(maxSize || allowedTypes) && (
          <div className="text-xs text-muted-foreground space-y-1">
            {maxSize && <div>Max file size: {formatFileSize(maxSize)}</div>}
            {allowedTypes && (
              <div>Allowed types: {allowedTypes.join(', ')}</div>
            )}
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={e => handleFileSelect(e.target.files)}
        className="hidden"
        accept={allowedTypes?.map(t => `.${t}`).join(',')}
      />

      {/* Upload Queue */}
      {uploadQueue.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">Uploading {uploadQueue.length} file(s)</h4>
          {uploadQueue.map(item => (
            <div
              key={item.fileId}
              className="flex items-center gap-3 p-3 rounded-lg bg-accent/50 border"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium truncate">{item.fileName}</span>
                  <span className="text-xs text-muted-foreground">
                    {item.progress}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div
                    className="bg-primary h-1.5 rounded-full transition-all"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-muted-foreground">
                    {formatFileSize(item.uploadedBytes)} / {formatFileSize(item.size)}
                  </span>
                  {item.status === 'error' && (
                    <span className="text-xs text-destructive">{item.error}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Duplicate Warning Dialog */}
      <DuplicateWarningDialog
        open={showDuplicateDialog}
        onOpenChange={setShowDuplicateDialog}
        duplicates={duplicates}
        onReplace={() => {
          handleReplace(pendingFiles);
          setShowDuplicateDialog(false);
          setPendingFiles([]);
          setDuplicates([]);
        }}
        onKeepBoth={() => {
          handleKeepBoth(pendingFiles);
          setShowDuplicateDialog(false);
          setPendingFiles([]);
          setDuplicates([]);
        }}
        onSkip={() => {
          handleSkip();
          setShowDuplicateDialog(false);
          setPendingFiles([]);
          setDuplicates([]);
        }}
      />
    </div>
  );
}
