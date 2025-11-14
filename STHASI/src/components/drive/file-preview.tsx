'use client';

import React from 'react';
import { DriveFile } from '@/types/drive';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Download,
  X,
  Share2,
  Star,
  ChevronLeft,
  ChevronRight,
  FileText,
  Image as ImageIcon,
  Code,
  FileCode,
} from 'lucide-react';
import {
  formatFileSize,
  formatDate,
  getFileIcon,
  getFileTypeColor,
} from '@/lib/drive-utils';
import { useDrive } from '@/contexts/drive-context';
import { cn } from '@/lib/utils';

interface FilePreviewProps {
  file: DriveFile;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNext?: () => void;
  onPrevious?: () => void;
  onShare?: () => void;
}

export function FilePreview({ file, open, onOpenChange, onNext, onPrevious, onShare }: FilePreviewProps) {
  const { downloadFiles, starFile } = useDrive();

  const handleDownload = async () => {
    await downloadFiles([file.id]);
  };

  const handleStar = async () => {
    await starFile(file.id, !file.isStarred);
  };

  const renderPreview = () => {
    switch (file.type) {
      case 'image':
        return (
          <div className="flex items-center justify-center bg-muted/50 rounded-lg p-4">
            {file.thumbnailUrl || file.url ? (
              <img
                src={file.thumbnailUrl || file.url}
                alt={file.name}
                className="max-w-full max-h-[60vh] object-contain rounded"
              />
            ) : (
              <div className="text-center py-12">
                <ImageIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Image preview not available</p>
              </div>
            )}
          </div>
        );

      case 'video':
        return (
          <div className="flex items-center justify-center bg-muted/50 rounded-lg p-4">
            <video
              controls
              className="max-w-full max-h-[60vh] rounded"
              src={file.url}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        );

      case 'audio':
        return (
          <div className="flex items-center justify-center bg-muted/50 rounded-lg p-8">
            <div className="w-full max-w-md">
              <div className="text-center mb-6">
                <FileText className="w-16 h-16 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold">{file.name}</h3>
              </div>
              <audio controls className="w-full" src={file.url}>
                Your browser does not support the audio tag.
              </audio>
            </div>
          </div>
        );

      case 'code':
        return (
          <div className="bg-muted/50 rounded-lg p-6 overflow-auto max-h-[60vh]">
            <div className="flex items-center gap-2 mb-4">
              <Code className="w-5 h-5 text-cyan-500" />
              <span className="text-sm font-mono text-muted-foreground">{file.extension}</span>
            </div>
            <pre className="text-sm">
              <code className="language-typescript">
                {`// ${file.name}\n// Mock preview - in production, fetch actual file content\n\nimport React from 'react';\n\nexport function ExampleComponent() {\n  return (\n    <div className="container">\n      <h1>Hello World</h1>\n    </div>\n  );\n}`}
              </code>
            </pre>
          </div>
        );

      case 'pdf':
        return (
          <div className="flex items-center justify-center bg-muted/50 rounded-lg p-8">
            <div className="text-center">
              <FileText className="w-16 h-16 mx-auto mb-4 text-red-500" />
              <h3 className="font-semibold mb-2">{file.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                PDF preview not available in this demo
              </p>
              <Button onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download to view
              </Button>
            </div>
          </div>
        );

      case 'document':
      case 'spreadsheet':
      case 'presentation':
        return (
          <div className="flex items-center justify-center bg-muted/50 rounded-lg p-8">
            <div className="text-center">
              <FileCode className="w-16 h-16 mx-auto mb-4 text-blue-500" />
              <h3 className="font-semibold mb-2">{file.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Document preview not available in this demo
              </p>
              <Button onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download to view
              </Button>
            </div>
          </div>
        );

      default:
        const Icon = getFileIcon(file.type);
        return (
          <div className="flex items-center justify-center bg-muted/50 rounded-lg p-8">
            <div className="text-center">
              <Icon className={cn('w-16 h-16 mx-auto mb-4', getFileTypeColor(file.type))} />
              <h3 className="font-semibold mb-2">{file.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Preview not available for this file type
              </p>
              <Button onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download file
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0">
        {/* Header */}
        <DialogHeader className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0 mr-4">
              <DialogTitle className="truncate">{file.name}</DialogTitle>
              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                <span>{formatFileSize(file.size)}</span>
                <span>•</span>
                <span>Modified {formatDate(file.modifiedAt)}</span>
                {file.uploadedBy && (
                  <>
                    <span>•</span>
                    <span>{file.uploadedBy}</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleStar}
                className={file.isStarred ? 'text-yellow-500' : ''}
              >
                <Star className={cn('w-4 h-4', file.isStarred && 'fill-current')} />
              </Button>
              {onShare && (
                <Button variant="ghost" size="icon" onClick={onShare}>
                  <Share2 className="w-4 h-4" />
                </Button>
              )}
              <Button variant="ghost" size="icon" onClick={handleDownload}>
                <Download className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        {/* Preview Content */}
        <div className="px-6 py-4 overflow-auto">
          {renderPreview()}
        </div>

        {/* Footer with Navigation */}
        <div className="px-6 py-4 border-t">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {file.tags.length > 0 && (
                <div className="flex items-center gap-1">
                  {file.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                  {file.tags.length > 3 && (
                    <span className="text-xs text-muted-foreground">
                      +{file.tags.length - 3} more
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              {onPrevious && (
                <Button variant="outline" size="sm" onClick={onPrevious}>
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </Button>
              )}
              {onNext && (
                <Button variant="outline" size="sm" onClick={onNext}>
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              )}
            </div>
          </div>

          {file.description && (
            <p className="text-sm text-muted-foreground mt-4 pt-4 border-t">
              {file.description}
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
