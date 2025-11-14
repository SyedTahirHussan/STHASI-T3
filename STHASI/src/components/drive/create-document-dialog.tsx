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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { FileText, Presentation, Sheet } from 'lucide-react';

type DocumentType = 'document' | 'presentation' | 'spreadsheet';

interface CreateDocumentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: DocumentType;
}

export function CreateDocumentDialog({ open, onOpenChange, type }: CreateDocumentDialogProps) {
  const [documentName, setDocumentName] = React.useState('');

  const getTitle = () => {
    switch (type) {
      case 'document':
        return 'Create new document';
      case 'presentation':
        return 'Create new presentation';
      case 'spreadsheet':
        return 'Create new spreadsheet';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'document':
        return <FileText className="h-5 w-5" />;
      case 'presentation':
        return <Presentation className="h-5 w-5" />;
      case 'spreadsheet':
        return <Sheet className="h-5 w-5" />;
    }
  };

  const getPlaceholder = () => {
    switch (type) {
      case 'document':
        return 'Untitled document';
      case 'presentation':
        return 'Untitled presentation';
      case 'spreadsheet':
        return 'Untitled spreadsheet';
    }
  };

  const handleCreate = async () => {
    if (documentName.trim()) {
      // TODO: Implement document creation
      console.log(`Creating ${type}:`, documentName);
      setDocumentName('');
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getIcon()}
            {getTitle()}
          </DialogTitle>
          <DialogDescription>
            Enter a name for your new {type}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="document-name">Name</Label>
            <Input
              id="document-name"
              placeholder={getPlaceholder()}
              value={documentName}
              onChange={(e) => setDocumentName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleCreate();
                }
              }}
              autoFocus
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={!documentName.trim()}>
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
