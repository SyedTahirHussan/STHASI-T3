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
import { CloudUpload, CheckCircle, Loader2 } from 'lucide-react';

interface GoogleDriveImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GoogleDriveImportDialog({ open, onOpenChange }: GoogleDriveImportDialogProps) {
  const [isConnected, setIsConnected] = React.useState(false);
  const [isConnecting, setIsConnecting] = React.useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsConnected(true);
    setIsConnecting(false);
  };

  const handleImport = async () => {
    // TODO: Implement Google Drive import
    console.log('Importing from Google Drive');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CloudUpload className="h-5 w-5" />
            Import from Google Drive
          </DialogTitle>
          <DialogDescription>
            Connect your Google account to import files
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-6">
          {!isConnected ? (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="rounded-full bg-muted p-4">
                  <CloudUpload className="h-8 w-8 text-muted-foreground" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Connect to Google Drive</h3>
                <p className="text-sm text-muted-foreground">
                  You'll be redirected to Google to authorize access to your files
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 dark:bg-green-900 p-4">
                  <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Connected successfully</h3>
                <p className="text-sm text-muted-foreground">
                  You can now select files to import from Google Drive
                </p>
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {!isConnected ? (
            <Button onClick={handleConnect} disabled={isConnecting}>
              {isConnecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Connect to Google
            </Button>
          ) : (
            <Button onClick={handleImport}>
              Import files
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
