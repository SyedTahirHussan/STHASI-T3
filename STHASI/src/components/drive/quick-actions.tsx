'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Upload,
  Plus,
  FolderPlus,
  Share2,
  Smartphone,
  Copy,
} from 'lucide-react';
import { useDrive } from '@/contexts/drive-context';
import { CreateMenu } from './create-menu';
import { UploadMenu } from './upload-menu';
import { CreateFolderDialog } from './create-folder-dialog';
import { CreateDocumentDialog } from './create-document-dialog';
import { WebShortcutDialog } from './web-shortcut-dialog';
import { FileRequestDialog } from './file-request-dialog';
import { GoogleDriveImportDialog } from './google-drive-import-dialog';
import { GetAppDialog } from './get-app-dialog';
import { TransferCopyDialog } from './transfer-copy-dialog';
import { MultiShareDialog } from './multi-share-dialog';

interface QuickActionsProps {
  onUpload: () => void;
  onCreateFolder: () => void;
}

type DocumentType = 'document' | 'presentation' | 'spreadsheet';

export function QuickActions({ 
  onUpload, 
  onCreateFolder,
}: QuickActionsProps) {
  const { selectedFiles } = useDrive();
  const [showCreateFolder, setShowCreateFolder] = React.useState(false);
  const [showCreateDocument, setShowCreateDocument] = React.useState(false);
  const [documentType, setDocumentType] = React.useState<DocumentType>('document');
  const [showWebShortcut, setShowWebShortcut] = React.useState(false);
  const [showFileRequest, setShowFileRequest] = React.useState(false);
  const [showGoogleDrive, setShowGoogleDrive] = React.useState(false);
  const [showGetApp, setShowGetApp] = React.useState(false);
  const [showTransferCopy, setShowTransferCopy] = React.useState(false);
  const [showShare, setShowShare] = React.useState(false);

  const hasSelection = selectedFiles.length > 0;

  const handleCreateDocument = (type: DocumentType) => {
    setDocumentType(type);
    setShowCreateDocument(true);
  };

  return (
    <>
      <div className="flex items-center gap-3 px-6 py-4 border-b bg-background">
        {/* Primary Action - Upload with menu */}
        <UploadMenu
          onUploadFiles={onUpload}
          onUploadFolder={() => console.log('Upload folder')}
          onSendFileRequest={() => setShowFileRequest(true)}
          onImportFromGoogleDrive={() => setShowGoogleDrive(true)}
        >
          <Button
            variant="outline"
            className="gap-2 h-16 px-6 bg-background hover:bg-accent/50 transition-colors border-2"
          >
            <Upload className="w-5 h-5" />
            <span className="font-medium">Upload or drop</span>
          </Button>
        </UploadMenu>

        {/* Secondary Actions */}
        <CreateMenu
          onCreateFolder={() => setShowCreateFolder(true)}
          onCreateDocument={() => handleCreateDocument('document')}
          onCreatePresentation={() => handleCreateDocument('presentation')}
          onCreateSpreadsheet={() => handleCreateDocument('spreadsheet')}
          onCreateWebShortcut={() => setShowWebShortcut(true)}
        >
          <Button
            variant="ghost"
            className="gap-2 h-16 px-6 bg-muted/30 hover:bg-muted/50 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Create</span>
          </Button>
        </CreateMenu>

        <Button
          variant="ghost"
          className="gap-2 h-16 px-6 bg-muted/30 hover:bg-muted/50 transition-colors"
          onClick={() => setShowCreateFolder(true)}
        >
          <FolderPlus className="w-5 h-5" />
          <span className="font-medium">Create folder</span>
        </Button>

        <Button
          variant="ghost"
          className="gap-2 h-16 px-6 bg-muted/30 hover:bg-muted/50 transition-colors"
          onClick={() => setShowGetApp(true)}
        >
          <Smartphone className="w-5 h-5" />
          <span className="font-medium">Get the app</span>
        </Button>

        <Button
          variant="ghost"
          className="gap-2 h-16 px-6 bg-muted/30 hover:bg-muted/50 transition-colors"
          onClick={() => setShowTransferCopy(true)}
        >
          <Copy className="w-5 h-5" />
          <span className="font-medium">Transfer a copy</span>
        </Button>

        <Button
          variant="ghost"
          className={`gap-2 h-16 px-6 transition-colors ${
            hasSelection 
              ? 'bg-primary/10 hover:bg-primary/20 text-primary' 
              : 'bg-muted/30 hover:bg-muted/50'
          }`}
          onClick={() => setShowShare(true)}
        >
          <Share2 className="w-5 h-5" />
          <span className="font-medium">
            Share {hasSelection && `(${selectedFiles.length})`}
          </span>
        </Button>
      </div>

      {/* Dialogs */}
      <CreateFolderDialog
        open={showCreateFolder}
        onOpenChange={setShowCreateFolder}
      />
      <CreateDocumentDialog
        open={showCreateDocument}
        onOpenChange={setShowCreateDocument}
        type={documentType}
      />
      <WebShortcutDialog
        open={showWebShortcut}
        onOpenChange={setShowWebShortcut}
      />
      <FileRequestDialog
        open={showFileRequest}
        onOpenChange={setShowFileRequest}
      />
      <GoogleDriveImportDialog
        open={showGoogleDrive}
        onOpenChange={setShowGoogleDrive}
      />
      <GetAppDialog
        open={showGetApp}
        onOpenChange={setShowGetApp}
      />
      <TransferCopyDialog
        open={showTransferCopy}
        onOpenChange={setShowTransferCopy}
      />
      <MultiShareDialog
        open={showShare}
        onOpenChange={setShowShare}
      />
    </>
  );
}
