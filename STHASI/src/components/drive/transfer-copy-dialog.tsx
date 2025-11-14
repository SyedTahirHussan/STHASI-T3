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
import { Copy, Mail } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface TransferCopyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TransferCopyDialog({ open, onOpenChange }: TransferCopyDialogProps) {
  const [recipientEmail, setRecipientEmail] = React.useState('');
  const [transferType, setTransferType] = React.useState<'ownership' | 'copy'>('copy');

  const handleTransfer = async () => {
    if (recipientEmail.trim()) {
      // TODO: Implement transfer/copy functionality
      console.log('Transferring:', { recipientEmail, transferType });
      setRecipientEmail('');
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Copy className="h-5 w-5" />
            Transfer a copy
          </DialogTitle>
          <DialogDescription>
            Send a copy of your files to another person's account
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="recipient-email">Recipient email</Label>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <Input
                id="recipient-email"
                type="email"
                placeholder="recipient@example.com"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                autoFocus
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="transfer-type">Transfer type</Label>
            <Select value={transferType} onValueChange={(value: any) => setTransferType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="copy">
                  <div className="flex flex-col items-start">
                    <span>Copy files</span>
                    <span className="text-xs text-muted-foreground">
                      Recipient gets a copy, you keep ownership
                    </span>
                  </div>
                </SelectItem>
                <SelectItem value="ownership">
                  <div className="flex flex-col items-start">
                    <span>Transfer ownership</span>
                    <span className="text-xs text-muted-foreground">
                      Recipient becomes the owner
                    </span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="rounded-lg bg-muted p-3">
            <p className="text-sm text-muted-foreground">
              The recipient will receive an email notification and can access the files immediately.
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleTransfer} disabled={!recipientEmail.trim()}>
            Transfer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
