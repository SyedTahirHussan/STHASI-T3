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
} from 'lucide-react';
import { useDrive } from '@/contexts/drive-context';
import { generateShareLink } from '@/lib/drive-utils';

interface ShareDialogProps {
  file: DriveFile;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ShareDialog({ file, open, onOpenChange }: ShareDialogProps) {
  const { shareFiles } = useDrive();
  const [isPublic, setIsPublic] = React.useState(file?.isShared || false);
  const [permission, setPermission] = React.useState<Permission>('view');
  const [expirationDays, setExpirationDays] = React.useState<string>('30');
  const [requirePassword, setRequirePassword] = React.useState(false);
  const [password, setPassword] = React.useState('');
  const [allowDownload, setAllowDownload] = React.useState(true);
  const [allowComments, setAllowComments] = React.useState(true);
  const [emailToShare, setEmailToShare] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const shareLink = generateShareLink(file.id);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const expiresAt = expirationDays
      ? new Date(Date.now() + parseInt(expirationDays) * 24 * 60 * 60 * 1000)
      : undefined;

    await shareFiles([file.id], {
      fileId: file.id,
      isPublic,
      shareLink,
      expiresAt,
      password: requirePassword ? password : undefined,
      permissions: [permission],
      sharedWith: emailToShare
        ? [
            {
              userId: 'temp-id',
              email: emailToShare,
              name: emailToShare.split('@')[0],
              permission,
              sharedAt: new Date(),
            },
          ]
        : [],
      allowDownload,
      allowComments,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Share &quot;{file.name}&quot;</DialogTitle>
          <DialogDescription>
            Choose how you want to share this file with others
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Public Link Toggle */}
          <div className="flex items-start gap-3 p-4 border rounded-lg">
            <div className="flex-shrink-0 mt-0.5">
              <Checkbox
                id="public-link"
                checked={isPublic}
                onCheckedChange={(checked) => setIsPublic(checked as boolean)}
              />
            </div>
            <div className="flex-1 min-w-0">
              <Label
                htmlFor="public-link"
                className="text-sm font-semibold cursor-pointer flex items-center gap-2"
              >
                <Globe className="w-4 h-4" />
                Enable public link
              </Label>
              <p className="text-xs text-muted-foreground mt-1">
                Anyone with the link can access this file
              </p>
            </div>
          </div>

          {/* Share Link (if public) */}
          {isPublic && (
            <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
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

              {/* Permission Level */}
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
                      <SelectItem value="view">View only</SelectItem>
                      <SelectItem value="comment">Can comment</SelectItem>
                      <SelectItem value="edit">Can edit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="expiration" className="text-xs mb-2 block flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    Expires in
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

              {/* Password Protection */}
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
            </div>
          )}

          {/* Share with specific people */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold flex items-center gap-2">
              <Users className="w-4 h-4" />
              Share with specific people
            </Label>
            <div className="flex items-center gap-2">
              <Input
                type="email"
                placeholder="Enter email address"
                value={emailToShare}
                onChange={(e) => setEmailToShare(e.target.value)}
                className="flex-1"
              />
              <Button variant="outline" size="sm" disabled={!emailToShare}>
                <Mail className="w-4 h-4 mr-2" />
                Invite
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Send an email invitation to share this file
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleShare}>
            Share File
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
