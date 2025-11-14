'use client';

import React from 'react';
import { DriveFile, Permission } from '@/types/drive';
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
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Copy,
  Check,
  Mail,
  Globe,
  Lock,
  Calendar,
  Key,
  Users,
  FileIcon,
  X,
} from 'lucide-react';
import { useDrive } from '@/contexts/drive-context';
import { generateShareLink } from '@/lib/drive-utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface MultiShareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MultiShareDialog({ open, onOpenChange }: MultiShareDialogProps) {
  const { files, selectedFiles, shareFiles, selectFile } = useDrive();
  const [shareMode, setShareMode] = React.useState<'anyone' | 'restricted'>('restricted');
  const [permission, setPermission] = React.useState<Permission>('view');
  const [expirationDays, setExpirationDays] = React.useState<string>('30');
  const [requirePassword, setRequirePassword] = React.useState(false);
  const [password, setPassword] = React.useState('');
  const [allowDownload, setAllowDownload] = React.useState(true);
  const [allowComments, setAllowComments] = React.useState(true);
  const [emailToShare, setEmailToShare] = React.useState('');
  const [sharedEmails, setSharedEmails] = React.useState<Array<{email: string; permission: Permission}>>([]);
  const [copied, setCopied] = React.useState(false);

  const selectedFileObjects = files.filter(f => selectedFiles.includes(f.id));
  const hasSelection = selectedFiles.length > 0;
  const isSingleFile = selectedFiles.length === 1;
  const shareLink = isSingleFile ? generateShareLink(selectedFiles[0]) : '';

  const handleCopyLink = () => {
    if (shareLink) {
      navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleAddEmail = () => {
    if (emailToShare && !sharedEmails.find(e => e.email === emailToShare)) {
      setSharedEmails([...sharedEmails, { email: emailToShare, permission }]);
      setEmailToShare('');
    }
  };

  const handleRemoveEmail = (email: string) => {
    setSharedEmails(sharedEmails.filter(e => e.email !== email));
  };

  const handleShare = async () => {
    if (!hasSelection) return;

    const expiresAt = expirationDays !== 'never'
      ? new Date(Date.now() + parseInt(expirationDays) * 24 * 60 * 60 * 1000)
      : undefined;

    for (const fileId of selectedFiles) {
      await shareFiles([fileId], {
        fileId,
        isPublic: shareMode === 'anyone',
        shareLink: generateShareLink(fileId),
        expiresAt,
        password: requirePassword ? password : undefined,
        permissions: [permission],
        sharedWith: sharedEmails.map(e => ({
          userId: `temp-${nanoid()}`,
          email: e.email,
          name: e.email.split('@')[0],
          permission: e.permission,
          sharedAt: new Date(),
        })),
        allowDownload,
        allowComments,
      });
    }

    onOpenChange(false);
    setSharedEmails([]);
    setShareMode('restricted');
    setPassword('');
    setRequirePassword(false);
  };

  const nanoid = () => Math.random().toString(36).substr(2, 9);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Share {hasSelection ? `${selectedFiles.length} ${selectedFiles.length === 1 ? 'file' : 'files'}` : 'files'}
          </DialogTitle>
          <DialogDescription>
            Choose how you want to share with others
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Selected Files Preview */}
          {hasSelection && (
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Selected files</Label>
              <div className="border rounded-lg p-3 bg-muted/30 max-h-32 overflow-y-auto">
                <div className="space-y-2">
                  {selectedFileObjects.map(file => (
                    <div key={file.id} className="flex items-center gap-2 text-sm">
                      <FileIcon className="w-4 h-4 text-muted-foreground" />
                      <span className="flex-1 truncate">{file.name}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => selectFile(file.id)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!hasSelection && (
            <div className="text-center py-8 text-muted-foreground">
              <FileIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No files selected</p>
              <p className="text-sm">Select files from your drive to share them</p>
            </div>
          )}

          {hasSelection && (
            <>
              {/* Share Mode Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold">Who has access</Label>
                
                {/* Restricted Access */}
                <div
                  className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    shareMode === 'restricted' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => setShareMode('restricted')}
                >
                  <Lock className="w-5 h-5 mt-0.5 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="font-semibold">Restricted</div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Only people with access can view
                    </p>
                  </div>
                </div>

                {/* Anyone with Link */}
                <div
                  className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    shareMode === 'anyone' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => setShareMode('anyone')}
                >
                  <Globe className="w-5 h-5 mt-0.5 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="font-semibold">Anyone with the link</div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Anyone on the internet with the link can view
                    </p>
                  </div>
                </div>
              </div>

              {/* Share Link (if anyone) */}
              {shareMode === 'anyone' && isSingleFile && (
                <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                  <Label className="text-xs font-semibold">Share link</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      value={shareLink}
                      readOnly
                      className="flex-1 font-mono text-xs"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCopyLink}
                      className="flex-shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-2" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {shareMode === 'anyone' && !isSingleFile && (
                <div className="p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground">
                  Each file will get its own shareable link after sharing.
                </div>
              )}

              {/* Permission and Settings */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="permission" className="text-xs mb-2 block">
                    Permission Level
                  </Label>
                  <Select value={permission} onValueChange={(v: string) => setPermission(v as Permission)}>
                    <SelectTrigger id="permission">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="view">Viewer</SelectItem>
                      <SelectItem value="comment">Commenter</SelectItem>
                      <SelectItem value="edit">Editor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="expiration" className="text-xs mb-2 block flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    Link expires
                  </Label>
                  <Select value={expirationDays} onValueChange={setExpirationDays}>
                    <SelectTrigger id="expiration">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 day</SelectItem>
                      <SelectItem value="7">7 days</SelectItem>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                      <SelectItem value="never">Never</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Password Protection (for anyone mode) */}
              {shareMode === 'anyone' && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="password-protect"
                      checked={requirePassword}
                      onCheckedChange={(checked) => setRequirePassword(checked as boolean)}
                    />
                    <Label htmlFor="password-protect" className="text-sm cursor-pointer flex items-center gap-2">
                      <Key className="w-3 h-3" />
                      Require password
                    </Label>
                  </div>
                  {requirePassword && (
                    <Input
                      type="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="text-sm"
                    />
                  )}
                </div>
              )}

              {/* Additional Options */}
              <div className="space-y-2 pt-2 border-t">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="allow-download"
                    checked={allowDownload}
                    onCheckedChange={(checked) => setAllowDownload(checked as boolean)}
                  />
                  <Label htmlFor="allow-download" className="text-sm cursor-pointer">
                    Allow downloads
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="allow-comments"
                    checked={allowComments}
                    onCheckedChange={(checked) => setAllowComments(checked as boolean)}
                  />
                  <Label htmlFor="allow-comments" className="text-sm cursor-pointer">
                    Allow comments
                  </Label>
                </div>
              </div>

              {/* Add People */}
              <div className="space-y-3 pt-4 border-t">
                <Label className="text-sm font-semibold flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Add people
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="email"
                    placeholder="Enter email address"
                    value={emailToShare}
                    onChange={(e) => setEmailToShare(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && emailToShare) {
                        handleAddEmail();
                      }
                    }}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddEmail}
                    disabled={!emailToShare}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Add
                  </Button>
                </div>

                {/* List of added emails */}
                {sharedEmails.length > 0 && (
                  <div className="space-y-2 mt-3">
                    {sharedEmails.map((item) => (
                      <div key={item.email} className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs bg-primary/10">
                            {item.email[0].toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{item.email}</div>
                          <div className="text-xs text-muted-foreground">{item.permission}</div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleRemoveEmail(item.email)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleShare} disabled={!hasSelection}>
            {sharedEmails.length > 0 ? 'Share & Invite' : 'Share'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
