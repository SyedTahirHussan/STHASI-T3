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
import { Send, Copy, Check } from 'lucide-react';

interface FileRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FileRequestDialog({ open, onOpenChange }: FileRequestDialogProps) {
  const [title, setTitle] = React.useState('');
  const [emails, setEmails] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [requestLink, setRequestLink] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const handleCreate = async () => {
    if (title.trim()) {
      // TODO: Implement file request creation
      const link = `https://drive.example.com/request/${Math.random().toString(36).substr(2, 9)}`;
      setRequestLink(link);
      console.log('Creating file request:', { title, emails, message });
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(requestLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setTitle('');
    setEmails('');
    setMessage('');
    setRequestLink('');
    onOpenChange(false);
  };

  if (requestLink) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Send className="h-5 w-5" />
              File request created
            </DialogTitle>
            <DialogDescription>
              Share this link with people to request files
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-2">
              <Input value={requestLink} readOnly />
              <Button onClick={handleCopyLink} variant="outline" size="icon">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Anyone with this link can upload files to your request
            </p>
          </div>
          <DialogFooter>
            <Button onClick={handleReset}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Send file request
          </DialogTitle>
          <DialogDescription>
            Request files from others by sharing a link or sending an email
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="request-title">Request title</Label>
            <Input
              id="request-title"
              placeholder="e.g., Team photos for event"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="request-emails">Email addresses (optional)</Label>
            <Input
              id="request-emails"
              placeholder="email@example.com, another@example.com"
              value={emails}
              onChange={(e) => setEmails(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Separate multiple emails with commas
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="request-message">Message (optional)</Label>
            <Input
              id="request-message"
              placeholder="Add a message for recipients"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={!title.trim()}>
            Create request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
