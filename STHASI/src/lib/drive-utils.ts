import { DriveFile, FileType, SearchFilter } from '@/types/drive';
import {
  FileText,
  Image,
  Video,
  Music,
  FileSpreadsheet,
  Presentation,
  FileCode,
  Archive,
  File,
} from 'lucide-react';

/**
 * Format bytes to human-readable file size
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Get file type from extension
 */
export function getFileType(extension: string): FileType {
  const ext = extension.toLowerCase();
  
  // Images
  if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg', 'webp', 'ico'].includes(ext)) {
    return 'image';
  }
  
  // Videos
  if (['mp4', 'avi', 'mov', 'wmv', 'flv', 'mkv', 'webm'].includes(ext)) {
    return 'video';
  }
  
  // Audio
  if (['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a'].includes(ext)) {
    return 'audio';
  }
  
  // Documents
  if (['doc', 'docx', 'txt', 'rtf', 'odt'].includes(ext)) {
    return 'document';
  }
  
  // Spreadsheets
  if (['xls', 'xlsx', 'csv', 'ods'].includes(ext)) {
    return 'spreadsheet';
  }
  
  // Presentations
  if (['ppt', 'pptx', 'odp', 'key'].includes(ext)) {
    return 'presentation';
  }
  
  // PDFs
  if (ext === 'pdf') {
    return 'pdf';
  }
  
  // Code
  if ([
    'js', 'jsx', 'ts', 'tsx', 'py', 'java', 'c', 'cpp', 'cs', 'php',
    'rb', 'go', 'rs', 'swift', 'kt', 'dart', 'html', 'css', 'scss',
    'json', 'xml', 'yaml', 'yml', 'md', 'sql', 'sh', 'bash'
  ].includes(ext)) {
    return 'code';
  }
  
  // Archives
  if (['zip', 'rar', '7z', 'tar', 'gz', 'bz2', 'xz'].includes(ext)) {
    return 'archive';
  }
  
  return 'other';
}

/**
 * Get icon component for file type
 */
export function getFileIcon(type: FileType) {
  switch (type) {
    case 'image':
      return Image;
    case 'video':
      return Video;
    case 'audio':
      return Music;
    case 'document':
    case 'pdf':
      return FileText;
    case 'spreadsheet':
      return FileSpreadsheet;
    case 'presentation':
      return Presentation;
    case 'code':
      return FileCode;
    case 'archive':
      return Archive;
    default:
      return File;
  }
}

/**
 * Get color for file type
 */
export function getFileTypeColor(type: FileType): string {
  switch (type) {
    case 'image':
      return 'text-green-500';
    case 'video':
      return 'text-purple-500';
    case 'audio':
      return 'text-pink-500';
    case 'document':
      return 'text-blue-500';
    case 'spreadsheet':
      return 'text-emerald-500';
    case 'presentation':
      return 'text-orange-500';
    case 'pdf':
      return 'text-red-500';
    case 'code':
      return 'text-cyan-500';
    case 'archive':
      return 'text-yellow-500';
    default:
      return 'text-gray-500';
  }
}

/**
 * Format date to relative time
 */
export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  
  if (diffSec < 60) return 'Just now';
  if (diffMin < 60) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
  if (diffHour < 24) return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
  if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
  if (diffDay < 30) return `${Math.floor(diffDay / 7)} week${Math.floor(diffDay / 7) > 1 ? 's' : ''} ago`;
  if (diffDay < 365) return `${Math.floor(diffDay / 30)} month${Math.floor(diffDay / 30) > 1 ? 's' : ''} ago`;
  return `${Math.floor(diffDay / 365)} year${Math.floor(diffDay / 365) > 1 ? 's' : ''} ago`;
}

/**
 * Format date to readable string
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Filter files based on search criteria
 */
export function filterFiles(files: DriveFile[], filter: SearchFilter | null): DriveFile[] {
  if (!filter) return files;
  
  return files.filter(file => {
    // Text search
    if (filter.query) {
      const query = filter.query.toLowerCase();
      const matchesName = file.name.toLowerCase().includes(query);
      const matchesTags = file.tags.some(tag => tag.toLowerCase().includes(query));
      const matchesDescription = file.description?.toLowerCase().includes(query);
      
      if (!matchesName && !matchesTags && !matchesDescription) {
        return false;
      }
    }
    
    // File type filter
    if (filter.fileTypes.length > 0 && !filter.fileTypes.includes(file.type)) {
      return false;
    }
    
    // Date range filter
    if (filter.dateRange) {
      const fileDate = new Date(file.uploadedAt);
      if (fileDate < filter.dateRange.start || fileDate > filter.dateRange.end) {
        return false;
      }
    }
    
    // Size range filter
    if (filter.sizeRange) {
      if (file.size < filter.sizeRange.min || file.size > filter.sizeRange.max) {
        return false;
      }
    }
    
    // Tags filter
    if (filter.tags.length > 0) {
      const hasTag = filter.tags.some(tag => file.tags.includes(tag));
      if (!hasTag) return false;
    }
    
    // Folder filter
    if (filter.folderId !== undefined && file.folderId !== filter.folderId) {
      return false;
    }
    
    // Starred filter
    if (filter.isStarred !== undefined && file.isStarred !== filter.isStarred) {
      return false;
    }
    
    // Shared filter
    if (filter.isShared !== undefined && file.isShared !== filter.isShared) {
      return false;
    }
    
    // Uploaded by filter
    if (filter.uploadedBy && file.uploadedBy !== filter.uploadedBy) {
      return false;
    }
    
    return true;
  });
}

/**
 * Sort files based on criteria
 */
export function sortFiles(
  files: DriveFile[],
  sortBy: 'name' | 'date' | 'size' | 'type' | 'modified',
  order: 'asc' | 'desc'
): DriveFile[] {
  const sorted = [...files].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'date':
        comparison = new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
        break;
      case 'size':
        comparison = a.size - b.size;
        break;
      case 'type':
        comparison = a.type.localeCompare(b.type);
        break;
      case 'modified':
        comparison = new Date(a.modifiedAt).getTime() - new Date(b.modifiedAt).getTime();
        break;
    }
    
    return order === 'asc' ? comparison : -comparison;
  });
  
  return sorted;
}

/**
 * Check if file can be previewed
 */
export function canPreviewFile(file: DriveFile): boolean {
  return ['image', 'pdf', 'code', 'document', 'video', 'audio'].includes(file.type);
}

/**
 * Generate share link (mock)
 */
export function generateShareLink(fileId: string): string {
  return `https://drive.example.com/share/${fileId}`;
}

/**
 * Calculate storage percentage
 */
export function calculateStoragePercentage(used: number, total: number): number {
  return Math.round((used / total) * 100);
}

/**
 * Get all unique tags from files
 */
export function extractUniqueTags(files: DriveFile[]): string[] {
  const tags = new Set<string>();
  files.forEach(file => {
    file.tags.forEach(tag => tags.add(tag));
  });
  return Array.from(tags).sort();
}

/**
 * Group files by date
 */
export function groupFilesByDate(files: DriveFile[]): Record<string, DriveFile[]> {
  const groups: Record<string, DriveFile[]> = {
    today: [],
    yesterday: [],
    thisWeek: [],
    thisMonth: [],
    older: [],
  };
  
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);
  const monthAgo = new Date(today);
  monthAgo.setMonth(monthAgo.getMonth() - 1);
  
  files.forEach(file => {
    const fileDate = new Date(file.uploadedAt);
    
    if (fileDate >= today) {
      groups.today.push(file);
    } else if (fileDate >= yesterday) {
      groups.yesterday.push(file);
    } else if (fileDate >= weekAgo) {
      groups.thisWeek.push(file);
    } else if (fileDate >= monthAgo) {
      groups.thisMonth.push(file);
    } else {
      groups.older.push(file);
    }
  });
  
  return groups;
}

/**
 * Validate file before upload
 */
export function validateFile(
  file: File,
  maxSize?: number,
  allowedTypes?: string[]
): { valid: boolean; error?: string } {
  // Check size
  if (maxSize && file.size > maxSize) {
    return {
      valid: false,
      error: `File size exceeds ${formatFileSize(maxSize)}`,
    };
  }
  
  // Check type
  if (allowedTypes && allowedTypes.length > 0) {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !allowedTypes.includes(ext)) {
      return {
        valid: false,
        error: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`,
      };
    }
  }
  
  return { valid: true };
}

/**
 * Download file (mock)
 */
export async function downloadFile(file: DriveFile): Promise<void> {
  // In a real app, this would trigger an actual download
  console.log(`Downloading file: ${file.name}`);
  
  // Simulate download
  const link = document.createElement('a');
  link.href = file.url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Download multiple files as zip (mock)
 */
export async function downloadMultipleFiles(files: DriveFile[]): Promise<void> {
  console.log(`Downloading ${files.length} files as zip`);
  // In a real app, this would create a zip and download
}
