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
  Edit,
  FileSignature,
  FilePen,
} from 'lucide-react';

interface ModifyMenuProps {
  onEdit: () => void;
  onSign: () => void;
  onAnnotate: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

export function ModifyMenu({
  onEdit,
  onSign,
  onAnnotate,
  disabled = false,
  children,
}: ModifyMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={disabled}>
        {children}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuItem onClick={onEdit}>
          <Edit className="mr-2 h-4 w-4" />
          <div className="flex flex-col">
            <span>Edit</span>
            <span className="text-xs text-muted-foreground">Open in editor</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onSign}>
          <FileSignature className="mr-2 h-4 w-4" />
          <div className="flex flex-col">
            <span>Sign</span>
            <span className="text-xs text-muted-foreground">Add digital signature</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onAnnotate}>
          <FilePen className="mr-2 h-4 w-4" />
          <div className="flex flex-col">
            <span>Annotate</span>
            <span className="text-xs text-muted-foreground">Add comments and markup</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
