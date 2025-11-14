export type FileType = 
  | 'image' 
  | 'video' 
  | 'audio' 
  | 'document' 
  | 'spreadsheet' 
  | 'presentation' 
  | 'pdf' 
  | 'code' 
  | 'archive' 
  | 'other';

export type ViewMode = 'grid' | 'list' | 'timeline';

export type SortBy = 'name' | 'date' | 'size' | 'type' | 'modified';

export type SortOrder = 'asc' | 'desc';

export type Permission = 'view' | 'edit' | 'comment' | 'owner';

export interface DriveFile {
  id: string;
  name: string;
  type: FileType;
  extension: string;
  size: number; // in bytes
  mimeType: string;
  url: string;
  thumbnailUrl?: string;
  folderId: string | null;
  isStarred: boolean;
  isShared: boolean;
  shareSettings?: ShareSettings; // Sharing configuration
  tags: string[];
  uploadedAt: Date;
  modifiedAt: Date;
  accessedAt: Date;
  uploadedBy: string;
  description?: string;
  version: number;
  conversationId?: string; // Link to chat conversation
  messageId?: string; // Link to specific message
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  color?: string;
  icon?: string;
  isShared: boolean;
  fileCount: number; // Number of items in folder
  size: number; // Total size of all files in bytes
  createdAt: Date;
  modifiedAt: Date;
}

export interface ShareSettings {
  fileId: string;
  isPublic: boolean;
  shareLink?: string;
  expiresAt?: Date;
  password?: string;
  permissions: Permission[];
  sharedWith: SharedUser[];
  allowDownload: boolean;
  allowComments: boolean;
}

export interface SharedUser {
  userId: string;
  email: string;
  name: string;
  avatar?: string;
  permission: Permission;
  sharedAt: Date;
}

export interface StorageQuota {
  total: number; // in bytes
  used: number;
  breakdown: {
    images: number;
    videos: number;
    documents: number;
    audio: number;
    other: number;
  };
}

export interface FileVersion {
  id: string;
  fileId: string;
  versionNumber: number;
  size: number;
  url: string;
  createdAt: Date;
  createdBy: string;
  comment?: string;
}

export interface DriveAnalytics {
  totalFiles: number;
  totalFolders: number;
  storageUsage: StorageQuota;
  recentUploads: {
    date: string;
    count: number;
    size: number;
  }[];
  mostAccessedFiles: {
    file: DriveFile;
    accessCount: number;
  }[];
  fileTypeDistribution: {
    type: FileType;
    count: number;
    size: number;
    percentage: number;
  }[];
  unusedFiles: DriveFile[]; // Not accessed in 30+ days
  duplicates: DriveFile[][];
  storageGrowth: {
    date: string;
    used: number;
  }[];
}

export interface SearchFilter {
  query: string;
  fileTypes: FileType[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  sizeRange?: {
    min: number; // in bytes
    max: number;
  };
  tags: string[];
  folderId?: string;
  isStarred?: boolean;
  isShared?: boolean;
  uploadedBy?: string;
}

export interface SavedSearch {
  id: string;
  name: string;
  filter: SearchFilter;
  createdAt: Date;
}

export interface UploadProgress {
  fileId: string;
  fileName: string;
  progress: number; // 0-100
  status: 'pending' | 'uploading' | 'processing' | 'complete' | 'error';
  error?: string;
  size: number;
  uploadedBytes: number;
}

export interface DriveSettings {
  defaultView: ViewMode;
  sortBy: SortBy;
  sortOrder: SortOrder;
  showThumbnails: boolean;
  autoSync: boolean;
  notifyOnShare: boolean;
  compressionEnabled: boolean;
  duplicateDetection: boolean;
  autoTagging: boolean;
  encryption: {
    enabled: boolean;
    type: 'client' | 'server' | 'e2e';
  };
}

export interface ActivityLog {
  id: string;
  type: 'upload' | 'download' | 'delete' | 'share' | 'rename' | 'move' | 'edit';
  fileId: string;
  fileName: string;
  userId: string;
  userName: string;
  timestamp: Date;
  details?: string;
  ipAddress?: string;
}

export interface Comment {
  id: string;
  fileId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
  replies: Comment[];
  isResolved: boolean;
}

export interface DriveState {
  files: DriveFile[];
  folders: Folder[];
  selectedFiles: string[];
  currentFolderId: string | null;
  viewMode: ViewMode;
  sortBy: SortBy;
  sortOrder: SortOrder;
  searchFilter: SearchFilter | null;
  uploadQueue: UploadProgress[];
  storageQuota: StorageQuota;
  isLoading: boolean;
}

export interface DriveContextType extends DriveState {
  // File operations
  uploadFiles: (files: File[], folderId?: string) => Promise<void>;
  deleteFiles: (fileIds: string[]) => Promise<void>;
  renameFile: (fileId: string, newName: string) => Promise<void>;
  moveFiles: (fileIds: string[], targetFolderId: string) => Promise<void>;
  downloadFiles: (fileIds: string[]) => Promise<void>;
  starFile: (fileId: string, starred: boolean) => Promise<void>;
  
  // Folder operations
  createFolder: (name: string, parentId?: string) => Promise<void>;
  deleteFolder: (folderId: string) => Promise<void>;
  renameFolder: (folderId: string, newName: string) => Promise<void>;
  
  // Selection
  selectFile: (fileId: string) => void;
  selectMultipleFiles: (fileIds: string[]) => void;
  clearSelection: () => void;
  selectAll: () => void;
  
  // Navigation
  navigateToFolder: (folderId: string | null) => void;
  
  // View
  setViewMode: (mode: ViewMode) => void;
  setSorting: (sortBy: SortBy, order: SortOrder) => void;
  
  // Search & Filter
  setSearchFilter: (filter: SearchFilter | null) => void;
  
  // Share
  shareFiles: (fileIds: string[], settings: Partial<ShareSettings>) => Promise<void>;
  
  // Refresh
  refreshDrive: () => Promise<void>;
}
