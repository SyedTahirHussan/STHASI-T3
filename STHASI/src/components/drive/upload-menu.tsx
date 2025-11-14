'use client';

import React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Upload,
  Send,
  CloudUpload,
  FolderInput,
} from 'lucide-react';

interface UploadMenuProps {
  onUploadFiles: () => void;
  onUploadFolder: () => void;
  onSendFileRequest: () => void;
  onImportFromGoogleDrive: () => void;
  children: React.ReactNode;
}

export function UploadMenu({
  onUploadFiles,
  onUploadFolder,
  onSendFileRequest,
  onImportFromGoogleDrive,
  children,
}: UploadMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {children}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuItem onClick={onUploadFiles}>
          <Upload className="mr-2 h-4 w-4" />
          <div className="flex flex-col">
            <span>Upload files</span>
            <span className="text-xs text-muted-foreground">Browse and select files</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onUploadFolder}>
          <FolderInput className="mr-2 h-4 w-4" />
          <div className="flex flex-col">
            <span>Upload folder</span>
            <span className="text-xs text-muted-foreground">Upload entire folder structure</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onSendFileRequest}>
          <Send className="mr-2 h-4 w-4" />
          <div className="flex flex-col">
            <span>Send file request</span>
            <span className="text-xs text-muted-foreground">Request files from others</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onImportFromGoogleDrive}>
          <CloudUpload className="mr-2 h-4 w-4" />
          <div className="flex flex-col">
            <span>Import from Google Drive</span>
            <span className="text-xs text-muted-foreground">Connect and import files</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
