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
import { Link } from 'lucide-react';

interface WebShortcutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function WebShortcutDialog({ open, onOpenChange }: WebShortcutDialogProps) {
  const [name, setName] = React.useState('');
  const [url, setUrl] = React.useState('');

  const handleCreate = async () => {
    if (name.trim() && url.trim()) {
      // TODO: Implement web shortcut creation
      console.log('Creating web shortcut:', { name, url });
      setName('');
      setUrl('');
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Link className="h-5 w-5" />
            Create web shortcut
          </DialogTitle>
          <DialogDescription>
            Create a shortcut to a web page or URL
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="shortcut-name">Name</Label>
            <Input
              id="shortcut-name"
              placeholder="My Website"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="shortcut-url">URL</Label>
            <Input
              id="shortcut-url"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleCreate();
                }
              }}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={!name.trim() || !url.trim()}>
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
