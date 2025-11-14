'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import {
  DriveFile,
  Folder,
  DriveContextType,
  DriveState,
  ViewMode,
  SortBy,
  SortOrder,
  SearchFilter,
  StorageQuota,
  UploadProgress,
  ShareSettings,
} from '@/types/drive';
import { mockFiles, mockFolders, mockStorageQuota } from '@/lib/mock-drive-data';
import { nanoid } from 'nanoid';
import { getFileType } from '@/lib/drive-utils';

const DriveContext = createContext<DriveContextType | undefined>(undefined);

export function DriveProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<DriveFile[]>(mockFiles);
  const [folders, setFolders] = useState<Folder[]>(mockFolders);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [viewMode, setViewModeState] = useState<ViewMode>('grid');
  const [sortBy, setSortByState] = useState<SortBy>('date');
  const [sortOrder, setSortOrderState] = useState<SortOrder>('desc');
  const [searchFilter, setSearchFilterState] = useState<SearchFilter | null>(null);
  const [uploadQueue, setUploadQueue] = useState<UploadProgress[]>([]);
  const [storageQuota, setStorageQuota] = useState<StorageQuota>(mockStorageQuota);
  const [isLoading, setIsLoading] = useState(false);

  // File operations
  const uploadFiles = useCallback(async (filesToUpload: File[], folderId?: string) => {
    setIsLoading(true);
    
    const newFiles: DriveFile[] = [];
    const progressItems: UploadProgress[] = [];

    for (const file of filesToUpload) {
      const fileId = nanoid();
      const extension = file.name.split('.').pop() || '';
      const fileType = getFileType(extension);
      
      // Create upload progress
      progressItems.push({
        fileId,
        fileName: file.name,
        progress: 0,
        status: 'uploading',
        size: file.size,
        uploadedBytes: 0,
      });

      // Simulate upload progress
      const driveFile: DriveFile = {
        id: fileId,
        name: file.name,
        type: fileType,
        extension,
        size: file.size,
        mimeType: file.type,
        url: URL.createObjectURL(file),
        folderId: folderId || currentFolderId,
        isStarred: false,
        isShared: false,
        tags: [],
        uploadedAt: new Date(),
        modifiedAt: new Date(),
        accessedAt: new Date(),
        uploadedBy: 'current-user@example.com',
        version: 1,
      };

      newFiles.push(driveFile);
    }

    setUploadQueue(progressItems);

    // Simulate upload completion
    setTimeout(() => {
      setFiles(prev => [...newFiles, ...prev]);
      setUploadQueue([]);
      setStorageQuota(prev => ({
        ...prev,
        used: prev.used + newFiles.reduce((sum, f) => sum + f.size, 0),
      }));
      setIsLoading(false);
    }, 2000);
  }, [currentFolderId]);

  const deleteFiles = useCallback(async (fileIds: string[]) => {
    setIsLoading(true);
    
    // Calculate freed space
    const deletedFiles = files.filter(f => fileIds.includes(f.id));
    const freedSpace = deletedFiles.reduce((sum, f) => sum + f.size, 0);
    
    setFiles(prev => prev.filter(file => !fileIds.includes(file.id)));
    setSelectedFiles([]);
    setStorageQuota(prev => ({
      ...prev,
      used: Math.max(0, prev.used - freedSpace),
    }));
    
    setIsLoading(false);
  }, [files]);

  const renameFile = useCallback(async (fileId: string, newName: string) => {
    setFiles(prev =>
      prev.map(file =>
        file.id === fileId
          ? { ...file, name: newName, modifiedAt: new Date() }
          : file
      )
    );
  }, []);

  const moveFiles = useCallback(async (fileIds: string[], targetFolderId: string) => {
    setFiles(prev =>
      prev.map(file =>
        fileIds.includes(file.id)
          ? { ...file, folderId: targetFolderId, modifiedAt: new Date() }
          : file
      )
    );
    setSelectedFiles([]);
  }, []);

  const downloadFiles = useCallback(async (fileIds: string[]) => {
    // Mock download - in real app would trigger actual downloads
    console.log('Downloading files:', fileIds);
    
    // Update access time
    setFiles(prev =>
      prev.map(file =>
        fileIds.includes(file.id)
          ? { ...file, accessedAt: new Date() }
          : file
      )
    );
  }, []);

  const starFile = useCallback(async (fileId: string, starred: boolean) => {
    setFiles(prev =>
      prev.map(file =>
        file.id === fileId
          ? { ...file, isStarred: starred, modifiedAt: new Date() }
          : file
      )
    );
  }, []);

  // Folder operations
  const createFolder = useCallback(async (name: string, parentId?: string) => {
    const newFolder: Folder = {
      id: nanoid(),
      name,
      parentId: parentId || currentFolderId,
      isShared: false,
      createdAt: new Date(),
      modifiedAt: new Date(),
      fileCount: 0,
      size: 0,
    };
    
    setFolders(prev => [...prev, newFolder]);
  }, [currentFolderId]);

  const deleteFolder = useCallback(async (folderId: string) => {
    // Delete folder and all files in it
    const filesToDelete = files.filter(f => f.folderId === folderId);
    const freedSpace = filesToDelete.reduce((sum, f) => sum + f.size, 0);
    
    setFolders(prev => prev.filter(folder => folder.id !== folderId));
    setFiles(prev => prev.filter(file => file.folderId !== folderId));
    setStorageQuota(prev => ({
      ...prev,
      used: Math.max(0, prev.used - freedSpace),
    }));
  }, [files]);

  const renameFolder = useCallback(async (folderId: string, newName: string) => {
    setFolders(prev =>
      prev.map(folder =>
        folder.id === folderId
          ? { ...folder, name: newName, modifiedAt: new Date() }
          : folder
      )
    );
  }, []);

  // Selection
  const selectFile = useCallback((fileId: string) => {
    setSelectedFiles(prev => {
      if (prev.includes(fileId)) {
        return prev.filter(id => id !== fileId);
      }
      return [...prev, fileId];
    });
  }, []);

  const selectMultipleFiles = useCallback((fileIds: string[]) => {
    setSelectedFiles(fileIds);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedFiles([]);
  }, []);

  const selectAll = useCallback(() => {
    const currentFiles = files.filter(f => f.folderId === currentFolderId);
    setSelectedFiles(currentFiles.map(f => f.id));
  }, [files, currentFolderId]);

  // Navigation
  const navigateToFolder = useCallback((folderId: string | null) => {
    setCurrentFolderId(folderId);
    clearSelection();
  }, [clearSelection]);

  // View
  const setViewMode = useCallback((mode: ViewMode) => {
    setViewModeState(mode);
  }, []);

  const setSorting = useCallback((newSortBy: SortBy, order: SortOrder) => {
    setSortByState(newSortBy);
    setSortOrderState(order);
  }, []);

  // Search & Filter
  const setSearchFilter = useCallback((filter: SearchFilter | null) => {
    setSearchFilterState(filter);
  }, []);

  // Share
  const shareFiles = useCallback(async (fileIds: string[], settings: Partial<ShareSettings>) => {
    setFiles(prev =>
      prev.map(file =>
        fileIds.includes(file.id)
          ? { ...file, isShared: true, modifiedAt: new Date() }
          : file
      )
    );
  }, []);

  // Refresh
  const refreshDrive = useCallback(async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  const value: DriveContextType = {
    files,
    folders,
    selectedFiles,
    currentFolderId,
    viewMode,
    sortBy,
    sortOrder,
    searchFilter,
    uploadQueue,
    storageQuota,
    isLoading,
    uploadFiles,
    deleteFiles,
    renameFile,
    moveFiles,
    downloadFiles,
    starFile,
    createFolder,
    deleteFolder,
    renameFolder,
    selectFile,
    selectMultipleFiles,
    clearSelection,
    selectAll,
    navigateToFolder,
    setViewMode,
    setSorting,
    setSearchFilter,
    shareFiles,
    refreshDrive,
  };

  return <DriveContext.Provider value={value}>{children}</DriveContext.Provider>;
}

export function useDrive() {
  const context = useContext(DriveContext);
  if (context === undefined) {
    throw new Error('useDrive must be used within a DriveProvider');
  }
  return context;
}
