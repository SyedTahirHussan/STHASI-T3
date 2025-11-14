'use client';

import { useEffect } from 'react';
import { useDrive } from '@/contexts/drive-context';

interface UseDriveShortcutsOptions {
  onOpenUpload?: () => void;
  onOpenSearch?: () => void;
  onCloseModal?: () => void;
  onNavigateNext?: () => void;
  onNavigatePrevious?: () => void;
  onShowHelp?: () => void;
  enabled?: boolean;
}

/**
 * Custom hook for Drive keyboard shortcuts
 * 
 * Shortcuts:
 * - Ctrl/Cmd+U: Open upload dialog
 * - Delete/Backspace: Delete selected files
 * - Ctrl/Cmd+A: Select all files
 * - Escape: Close modals/clear selection
 * - Ctrl/Cmd+F: Focus search
 * - Arrow Right: Navigate to next file (in preview)
 * - Arrow Left: Navigate to previous file (in preview)
 */
export function useDriveShortcuts(options: UseDriveShortcutsOptions = {}) {
  const {
    onOpenUpload,
    onOpenSearch,
    onCloseModal,
    onNavigateNext,
    onNavigatePrevious,
    onShowHelp,
    enabled = true,
  } = options;

  const { 
    deleteFiles, 
    selectedFiles, 
    selectFile, 
    files,
    clearSelection 
  } = useDrive();

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const modifierKey = isMac ? e.metaKey : e.ctrlKey;
      
      // Ignore shortcuts when typing in input fields
      const target = e.target as HTMLElement;
      const isInputField = 
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.isContentEditable;

      // Ctrl/Cmd+U: Open upload
      if (modifierKey && e.key.toLowerCase() === 'u' && !isInputField) {
        e.preventDefault();
        onOpenUpload?.();
        return;
      }

      // Ctrl/Cmd+F: Focus search (allow override for search input)
      if (modifierKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        onOpenSearch?.();
        return;
      }

      // Ctrl/Cmd+A: Select all files
      if (modifierKey && e.key.toLowerCase() === 'a' && !isInputField) {
        e.preventDefault();
        files.forEach(file => selectFile(file.id));
        return;
      }

      // Delete/Backspace: Delete selected files
      if ((e.key === 'Delete' || e.key === 'Backspace') && !isInputField) {
        if (selectedFiles.length > 0) {
          e.preventDefault();
          const confirmDelete = window.confirm(
            `Delete ${selectedFiles.length} file${selectedFiles.length > 1 ? 's' : ''}?`
          );
          if (confirmDelete) {
            deleteFiles(selectedFiles);
          }
        }
        return;
      }

      // Escape: Close modal or clear selection
      if (e.key === 'Escape') {
        if (onCloseModal) {
          onCloseModal();
        } else if (selectedFiles.length > 0) {
          clearSelection();
        }
        return;
      }

      // Arrow Right: Navigate to next (in preview)
      if (e.key === 'ArrowRight' && onNavigateNext) {
        e.preventDefault();
        onNavigateNext();
        return;
      }

      // Arrow Left: Navigate to previous (in preview)
      if (e.key === 'ArrowLeft' && onNavigatePrevious) {
        e.preventDefault();
        onNavigatePrevious();
        return;
      }

      // ?: Show keyboard shortcuts help
      if ((e.key === '?' || e.key === '/') && e.shiftKey && !isInputField) {
        e.preventDefault();
        onShowHelp?.();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    enabled,
    onOpenUpload,
    onOpenSearch,
    onCloseModal,
    onNavigateNext,
    onNavigatePrevious,
    onShowHelp,
    deleteFiles,
    selectedFiles,
    selectFile,
    files,
    clearSelection,
  ]);
}
