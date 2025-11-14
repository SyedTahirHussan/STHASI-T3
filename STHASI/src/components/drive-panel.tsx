'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import { useDriveShortcuts } from '@/hooks/use-drive-shortcuts';
import { FileGrid } from './drive/file-grid';
import { FileList } from './drive/file-list';
import { FileUpload } from './drive/file-upload';
import { FilePreview } from './drive/file-preview';
import { ShareDialog } from './drive/share-dialog';
import { KeyboardShortcutsInfo } from './drive/keyboard-shortcuts-info';
import { QuickActions } from './drive/quick-actions';
import { SelectionToolbar } from './drive/selection-toolbar';
import { MultiShareDialog } from './drive/multi-share-dialog';
import { FilterTabs, FilterTab } from './drive/filter-tabs';
import { DriveNavigation } from './drive/drive-navigation';
import { BreadcrumbNav } from './drive/breadcrumb-nav';
import { DriveFile } from '@/types/drive';
import { 
  X,
  LayoutGrid,
  List,
  Settings,
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { filterFiles, sortFiles } from '@/lib/drive-utils';
import { cn } from '@/lib/utils';

interface DrivePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DrivePanel({ isOpen, onClose }: DrivePanelProps) {
  const {
    files,
    currentFolderId,
    viewMode,
    setViewMode,
    sortBy,
    sortOrder,
    searchFilter,
    folders,
  } = useDrive();

  const [showUpload, setShowUpload] = React.useState(false);
  const [previewFile, setPreviewFile] = React.useState<DriveFile | null>(null);
  const [shareFile, setShareFile] = React.useState<DriveFile | null>(null);
  const [showShortcutsHelp, setShowShortcutsHelp] = React.useState(false);
  const [showMultiShare, setShowMultiShare] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<FilterTab>('recents');
  const [activeView, setActiveView] = React.useState<'all-files' | 'photos' | 'shared' | 'file-requests' | 'deleted'>('all-files');
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  // Filter and sort files
  const currentFolderFiles = files.filter(f => f.folderId === currentFolderId);
  const filteredFiles = filterFiles(currentFolderFiles, searchFilter);
  
  // Apply tab filtering
  const tabFilteredFiles = React.useMemo(() => {
    switch (activeTab) {
      case 'recents':
        // Files accessed in last 7 days
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        return filteredFiles.filter(f => new Date(f.accessedAt) > sevenDaysAgo);
      case 'starred':
        return filteredFiles.filter(f => f.isStarred);
      default:
        return filteredFiles;
    }
  }, [filteredFiles, activeTab]);
  
  const sortedFiles = sortFiles(tabFilteredFiles, sortBy, sortOrder);

  const handlePreview = (file: DriveFile) => {
    setPreviewFile(file);
  };

  const handleShare = (file: DriveFile) => {
    setShareFile(file);
  };

  const handleNextFile = () => {
    if (!previewFile) return;
    const currentIndex = sortedFiles.findIndex(f => f.id === previewFile.id);
    if (currentIndex < sortedFiles.length - 1) {
      setPreviewFile(sortedFiles[currentIndex + 1]);
    }
  };

  const handlePreviousFile = () => {
    if (!previewFile) return;
    const currentIndex = sortedFiles.findIndex(f => f.id === previewFile.id);
    if (currentIndex > 0) {
      setPreviewFile(sortedFiles[currentIndex - 1]);
    }
  };

  // Keyboard shortcuts
  useDriveShortcuts({
    onOpenUpload: () => setShowUpload(true),
    onOpenSearch: () => searchInputRef.current?.focus(),
    onCloseModal: () => {
      if (previewFile) setPreviewFile(null);
      if (shareFile) setShareFile(null);
      if (showShortcutsHelp) setShowShortcutsHelp(false);
    },
    onNavigateNext: previewFile ? handleNextFile : undefined,
    onNavigatePrevious: previewFile ? handlePreviousFile : undefined,
    onShowHelp: () => setShowShortcutsHelp(true),
    enabled: isOpen,
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Top Bar */}
      <div className="border-b px-6 py-3 flex items-center justify-between bg-background">
        <h1 className="text-xl font-semibold">Drive</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowShortcutsHelp(true)}
            className="text-muted-foreground"
          >
            <span className="text-xs">Press ? for shortcuts</span>
          </Button>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Main Content - Dropbox Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Navigation */}
        <DriveNavigation activeView={activeView} onViewChange={setActiveView} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Quick Actions Bar */}
          <QuickActions
            onUpload={() => setShowUpload(!showUpload)}
            onCreateFolder={() => {
              console.log('Create folder');
            }}
          />

          {/* Upload Area (collapsible) */}
          {showUpload && (
            <div className="px-6 pt-4 border-b pb-4">
              <FileUpload 
                folderId={currentFolderId || undefined}
                maxSize={104857600} // 100MB
              />
            </div>
          )}

          {/* Breadcrumb Navigation */}
          <div className="px-6 py-3 border-b bg-muted/20">
            <BreadcrumbNav />
          </div>

          {/* All Files Header with Settings and User Badge */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-semibold">All files</h2>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Settings className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full">
              <Avatar className="h-5 w-5 bg-red-500">
                <AvatarFallback className="text-[10px] text-white bg-red-500">K</AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">Only you</span>
            </div>
          </div>

          {/* Filter Tabs and View Toggle */}
          <div className="flex items-center justify-between px-6 py-3 border-b">
            <FilterTabs activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setViewMode('grid')}
                className={cn('h-8 w-8', viewMode === 'grid' && 'bg-muted')}
              >
                <LayoutGrid className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setViewMode('list')}
                className={cn('h-8 w-8', viewMode === 'list' && 'bg-muted')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* File Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {viewMode === 'grid' ? (
              <FileGrid
                files={sortedFiles}
                folders={folders}
                onPreview={handlePreview}
                onShare={handleShare}
                viewMode={viewMode}
              />
            ) : (
              <FileList
                files={sortedFiles}
                onPreview={handlePreview}
                onShare={handleShare}
              />
            )}
          </div>
        </div>
      </div>

      {/* File Preview Modal */}
      {previewFile && (
        <FilePreview
          file={previewFile}
          open={!!previewFile}
          onOpenChange={(open) => !open && setPreviewFile(null)}
          onNext={handleNextFile}
          onPrevious={handlePreviousFile}
          onShare={() => handleShare(previewFile)}
        />
      )}

      {/* Share Dialog */}
      {shareFile && (
        <ShareDialog
          file={shareFile}
          open={!!shareFile}
          onOpenChange={(open) => !open && setShareFile(null)}
        />
      )}

      {/* Keyboard Shortcuts Help */}
      <KeyboardShortcutsInfo
        open={showShortcutsHelp}
        onOpenChange={setShowShortcutsHelp}
      />

      {/* Multi-File Share Dialog */}
      <MultiShareDialog
        open={showMultiShare}
        onOpenChange={setShowMultiShare}
      />

      {/* Selection Toolbar */}
      <SelectionToolbar onShare={() => setShowMultiShare(true)} />
    </div>
  );
}
