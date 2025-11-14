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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DriveFile } from '@/types/drive';
import { FileSignature, Upload, Type, Pen } from 'lucide-react';

interface SignFileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  file: DriveFile | null;
}

export function SignFileDialog({ open, onOpenChange, file }: SignFileDialogProps) {
  const [signatureType, setSignatureType] = React.useState<'draw' | 'type' | 'upload'>('draw');
  const [signatureText, setSignatureText] = React.useState('');

  if (!file) return null;

  const handleSign = () => {
    // TODO: Implement signature
    console.log('Signing file:', file.name, 'with type:', signatureType);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileSignature className="h-5 w-5" />
            Add signature to {file.name}
          </DialogTitle>
          <DialogDescription>
            Create and add your digital signature to this document
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="flex gap-2">
            <Button
              variant={signatureType === 'draw' ? 'default' : 'outline'}
              onClick={() => setSignatureType('draw')}
              className="flex-1"
            >
              <Pen className="mr-2 h-4 w-4" />
              Draw
            </Button>
            <Button
              variant={signatureType === 'type' ? 'default' : 'outline'}
              onClick={() => setSignatureType('type')}
              className="flex-1"
            >
              <Type className="mr-2 h-4 w-4" />
              Type
            </Button>
            <Button
              variant={signatureType === 'upload' ? 'default' : 'outline'}
              onClick={() => setSignatureType('upload')}
              className="flex-1"
            >
              <Upload className="mr-2 h-4 w-4" />
              Upload
            </Button>
          </div>

          {signatureType === 'draw' && (
            <div className="border-2 border-dashed rounded-lg p-8 bg-muted/30">
              <div className="text-center space-y-2">
                <Pen className="h-8 w-8 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Draw your signature using mouse or touch
                </p>
                <div className="h-32 bg-background rounded border-2 border-border flex items-center justify-center">
                  <span className="text-muted-foreground">Drawing area</span>
                </div>
              </div>
            </div>
          )}

          {signatureType === 'type' && (
            <div className="space-y-2">
              <Label htmlFor="signature-text">Type your signature</Label>
              <Input
                id="signature-text"
                placeholder="John Doe"
                value={signatureText}
                onChange={(e) => setSignatureText(e.target.value)}
                className="text-2xl font-signature"
                autoFocus
              />
              <p className="text-xs text-muted-foreground">
                Your typed signature will appear in a handwritten font
              </p>
            </div>
          )}

          {signatureType === 'upload' && (
            <div className="border-2 border-dashed rounded-lg p-8 bg-muted/30">
              <div className="text-center space-y-2">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                <p className="text-sm font-medium">Upload signature image</p>
                <p className="text-xs text-muted-foreground">
                  Supports PNG, JPG (max 2MB)
                </p>
                <Button variant="outline" size="sm">
                  Choose file
                </Button>
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSign}>
            Add signature
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
