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
  FileText,
  Presentation,
  Sheet,
  Link,
  FolderPlus,
} from 'lucide-react';

interface CreateMenuProps {
  onCreateFolder: () => void;
  onCreateDocument: () => void;
  onCreatePresentation: () => void;
  onCreateSpreadsheet: () => void;
  onCreateWebShortcut: () => void;
  children: React.ReactNode;
}

export function CreateMenu({
  onCreateFolder,
  onCreateDocument,
  onCreatePresentation,
  onCreateSpreadsheet,
  onCreateWebShortcut,
  children,
}: CreateMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {children}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuItem onClick={onCreateFolder}>
          <FolderPlus className="mr-2 h-4 w-4" />
          <span>Folder</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onCreateDocument}>
          <FileText className="mr-2 h-4 w-4" />
          <span>Document</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onCreatePresentation}>
          <Presentation className="mr-2 h-4 w-4" />
          <span>Presentation</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onCreateSpreadsheet}>
          <Sheet className="mr-2 h-4 w-4" />
          <span>Spreadsheet</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onCreateWebShortcut}>
          <Link className="mr-2 h-4 w-4" />
          <span>Web shortcut</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
