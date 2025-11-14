'use client';

import React from 'react';
import { FileText, Table, Presentation, FileSpreadsheet, FolderPlus, Plus } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface Template {
  id: string;
  name: string;
  type: 'document' | 'spreadsheet' | 'presentation' | 'folder';
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const templates: Template[] = [
  {
    id: 'blank-doc',
    name: 'Blank Document',
    type: 'document',
    icon: FileText,
    description: 'Start with an empty document',
  },
  {
    id: 'meeting-notes',
    name: 'Meeting Notes',
    type: 'document',
    icon: FileText,
    description: 'Template for meeting notes',
  },
  {
    id: 'project-plan',
    name: 'Project Plan',
    type: 'spreadsheet',
    icon: Table,
    description: 'Track project tasks and timeline',
  },
  {
    id: 'budget-tracker',
    name: 'Budget Tracker',
    type: 'spreadsheet',
    icon: FileSpreadsheet,
    description: 'Monitor expenses and income',
  },
  {
    id: 'presentation',
    name: 'Presentation',
    type: 'presentation',
    icon: Presentation,
    description: 'Create a new presentation',
  },
];

interface TemplateCreateMenuProps {
  onCreateFolder?: () => void;
}

export function TemplateCreateMenu({ onCreateFolder }: TemplateCreateMenuProps) {
  const [showTemplateDialog, setShowTemplateDialog] = React.useState(false);
  const [selectedTemplate, setSelectedTemplate] = React.useState<Template | null>(null);
  const [fileName, setFileName] = React.useState('');

  const handleSelectTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setFileName('');
    setShowTemplateDialog(true);
  };

  const handleCreate = () => {
    if (!selectedTemplate || !fileName.trim()) return;

    toast.success(`Created ${selectedTemplate.name}`, {
      description: fileName,
    });
    
    setShowTemplateDialog(false);
    setSelectedTemplate(null);
    setFileName('');
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-64">
          <DropdownMenuLabel>Create New</DropdownMenuLabel>
          <DropdownMenuSeparator />
          
          {onCreateFolder && (
            <>
              <DropdownMenuItem onClick={onCreateFolder}>
                <FolderPlus className="mr-2 h-4 w-4 text-blue-500" />
                <div className="flex flex-col items-start">
                  <span>Folder</span>
                  <span className="text-xs text-muted-foreground">
                    Organize your files
                  </span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuLabel className="text-xs text-muted-foreground">
            From Template
          </DropdownMenuLabel>
          
          {templates.map((template) => {
            const Icon = template.icon;
            return (
              <DropdownMenuItem
                key={template.id}
                onClick={() => handleSelectTemplate(template)}
              >
                <Icon className="mr-2 h-4 w-4 text-primary" />
                <div className="flex flex-col items-start">
                  <span>{template.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {template.description}
                  </span>
                </div>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Template Creation Dialog */}
      <Dialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create {selectedTemplate?.name}</DialogTitle>
            <DialogDescription>
              {selectedTemplate?.description}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="filename">File name</Label>
              <Input
                id="filename"
                placeholder={`Untitled ${selectedTemplate?.type}`}
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && fileName.trim()) {
                    handleCreate();
                  }
                }}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowTemplateDialog(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!fileName.trim()}
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
