'use client';

import React from 'react';
import { DriveFile } from '@/types/drive';
import { useDrive } from '@/contexts/drive-context';
import { toast } from 'sonner';
import {
  Download,
  Share2,
  Star,
  Trash2,
  Edit,
  FolderInput,
  Copy,
  MoreVertical,
  FileSignature,
  FilePen,
  Eye,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface FileActionsProps {
  file: DriveFile;
  onPreview?: () => void;
  onShare?: () => void;
  onRename?: () => void;
  onMove?: () => void;
  onEdit?: () => void;
  onSign?: () => void;
  onAnnotate?: () => void;
}

export function FileActions({ 
  file, 
  onPreview, 
  onShare, 
  onRename, 
  onMove,
  onEdit,
  onSign,
  onAnnotate 
}: FileActionsProps) {
  const { downloadFiles, starFile, deleteFiles } = useDrive();

  const handleDownload = async () => {
    await downloadFiles([file.id]);
  };

  const handleStar = async () => {
    await starFile(file.id, !file.isStarred);
  };

  const handleDelete = async () => {
    if (confirm(`Are you sure you want to delete "${file.name}"?`)) {
      await deleteFiles([file.id]);
    }
  };

  const handleCopyLink = () => {
    // Mock copy link
    const link = `https://drive.example.com/file/${file.id}`;
    navigator.clipboard.writeText(link);
    toast.success('Link copied to clipboard', {
      description: file.name,
    });
  };

  const canEdit = ['document', 'spreadsheet', 'presentation', 'code'].includes(file.type);
  const canSign = file.type === 'pdf' || file.type === 'document';
  const canAnnotate = ['pdf', 'image', 'document'].includes(file.type);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreVertical className="h-4 w-4" />
          <span className="sr-only">File actions</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {onPreview && (
          <>
            <DropdownMenuItem onClick={onPreview}>
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}

        {/* Modify Section */}
        {(canEdit || canSign || canAnnotate) && (
          <>
            <DropdownMenuLabel>Modify</DropdownMenuLabel>
            {canEdit && onEdit && (
              <DropdownMenuItem onClick={onEdit}>
                <Edit className="mr-2 h-4 w-4" />
                <div className="flex flex-col items-start">
                  <span>Edit</span>
                  <span className="text-xs text-muted-foreground">Open in editor</span>
                </div>
              </DropdownMenuItem>
            )}
            {canSign && onSign && (
              <DropdownMenuItem onClick={onSign}>
                <FileSignature className="mr-2 h-4 w-4" />
                <div className="flex flex-col items-start">
                  <span>Sign</span>
                  <span className="text-xs text-muted-foreground">Add digital signature</span>
                </div>
              </DropdownMenuItem>
            )}
            {canAnnotate && onAnnotate && (
              <DropdownMenuItem onClick={onAnnotate}>
                <FilePen className="mr-2 h-4 w-4" />
                <div className="flex flex-col items-start">
                  <span>Annotate</span>
                  <span className="text-xs text-muted-foreground">Add comments and markup</span>
                </div>
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
          </>
        )}
        
        <DropdownMenuItem onClick={handleDownload}>
          <Download className="mr-2 h-4 w-4" />
          Download
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleStar}>
          <Star className={`mr-2 h-4 w-4 ${file.isStarred ? 'fill-current' : ''}`} />
          {file.isStarred ? 'Unstar' : 'Star'}
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {onShare && (
          <DropdownMenuItem onClick={onShare}>
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </DropdownMenuItem>
        )}

        <DropdownMenuItem onClick={handleCopyLink}>
          <Copy className="mr-2 h-4 w-4" />
          Copy link
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {onRename && (
          <DropdownMenuItem onClick={onRename}>
            <Edit className="mr-2 h-4 w-4" />
            Rename
          </DropdownMenuItem>
        )}

        {onMove && (
          <DropdownMenuItem onClick={onMove}>
            <FolderInput className="mr-2 h-4 w-4" />
            Move to
          </DropdownMenuItem>
        )}

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={handleDelete} className="text-destructive">
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
