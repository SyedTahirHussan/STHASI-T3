'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Smartphone, Apple, Download } from 'lucide-react';

interface GetAppDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GetAppDialog({ open, onOpenChange }: GetAppDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            Get the mobile app
          </DialogTitle>
          <DialogDescription>
            Access your files anywhere with our mobile apps
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid gap-3">
            <Button
              variant="outline"
              className="w-full justify-start h-auto py-3"
              onClick={() => window.open('https://apps.apple.com', '_blank')}
            >
              <Apple className="mr-3 h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold">Download on the</div>
                <div className="text-lg">App Store</div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-auto py-3"
              onClick={() => window.open('https://play.google.com', '_blank')}
            >
              <Download className="mr-3 h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold">GET IT ON</div>
                <div className="text-lg">Google Play</div>
              </div>
            </Button>
          </div>
          <div className="text-center pt-4 border-t">
            <h3 className="font-semibold mb-2">Features</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Access files offline</li>
              <li>• Automatic photo backup</li>
              <li>• Scan documents with your camera</li>
              <li>• Share files on the go</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
