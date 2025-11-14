'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { DriveFile } from '@/types/drive';
import { 
  FilePen, 
  Highlighter, 
  Type, 
  MessageSquare, 
  Pencil,
  Square,
  Circle,
  ArrowRight
} from 'lucide-react';

interface AnnotateFileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  file: DriveFile | null;
}

export function AnnotateFileDialog({ open, onOpenChange, file }: AnnotateFileDialogProps) {
  const [activeTool, setActiveTool] = React.useState<string | null>(null);

  if (!file) return null;

  const handleOpenAnnotator = () => {
    // TODO: Open annotation editor
    console.log('Opening annotation editor for:', file.name);
    onOpenChange(false);
  };

  const tools = [
    { id: 'highlight', icon: Highlighter, label: 'Highlight', color: 'bg-yellow-200' },
    { id: 'text', icon: Type, label: 'Add text', color: 'bg-blue-200' },
    { id: 'draw', icon: Pencil, label: 'Free draw', color: 'bg-red-200' },
    { id: 'comment', icon: MessageSquare, label: 'Comment', color: 'bg-green-200' },
    { id: 'rectangle', icon: Square, label: 'Rectangle', color: 'bg-purple-200' },
    { id: 'circle', icon: Circle, label: 'Circle', color: 'bg-pink-200' },
    { id: 'arrow', icon: ArrowRight, label: 'Arrow', color: 'bg-orange-200' },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FilePen className="h-5 w-5" />
            Annotate {file.name}
          </DialogTitle>
          <DialogDescription>
            Add comments, highlights, and markup to your document
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <h3 className="text-sm font-semibold mb-3">Available tools</h3>
            <div className="grid grid-cols-2 gap-2">
              {tools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Button
                    key={tool.id}
                    variant={activeTool === tool.id ? 'default' : 'outline'}
                    className="justify-start h-auto py-3"
                    onClick={() => setActiveTool(tool.id)}
                  >
                    <div className={`p-1.5 rounded mr-2 ${tool.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span>{tool.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg bg-muted p-4">
            <h4 className="text-sm font-semibold mb-2">Features</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Add highlights and comments</li>
              <li>• Draw shapes and arrows</li>
              <li>• Insert text boxes</li>
              <li>• Collaborate in real-time</li>
              <li>• Export annotated version</li>
            </ul>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleOpenAnnotator}>
            Open annotation editor
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
